/* babaanne15.js — Bölüm 15 "Babaannemin Yün Ülkesi": Feza'nın babaannesi (çizim + pozlar + Feza'yı ARKADAN takip).
   Klasik betik. Her şey kendi kapalı işlevinin içinde; dışarıya yalnız babaanne15Ciz ve BABAANNE15 açılır.
   Yalnız BOLUM_NO === 15 iken (ya da deneme sayfasında window.BA15_DENEME varken) tanımlanır.

   Model: ayak tabanı ortası (0,0), sağa bakar, yukarı = -y, birim = dünya birimi (olcek 1). Boy ≈ 126 birim (Feza 80, anne 136).
   Görünüş (ebeveynin fotoğrafı): kulak/çene hizasında dalgalı, hacimli gümüş-beyaz kısa saç; geniş sıcak gülümseme, yumuşak yanaklar;
   bordo hırka, yakası ve ön kapaması siyah şeritli; küçük kırmızı küpe; ince kolye; gözlük yok; koyu pantolon, rahat ayakkabı;
   kolunda örgü sepeti (yumaklar + iki şiş). Babaanne KONUŞMAZ: ağzı konuşur gibi açılıp kapanmaz; duygu yüz ve hareketle.

   babaanne15Ciz(c, x, y, olcek, t, o)  — saf çizim. o = { poz, yon:1|-1, ifade, faz, sepet, pozB, gecis, yuruK, bak }
     poz: dur, yuru, el_salla, isaret, or (ayakta/yürürken örer), otur_or (yün pufa oturup örer), alkis, saril, ort, sasir
     ifade: gulum, mutlu, sasir, sevgi (verilmezse poza göre seçilir)
     faz: yürüyüş döngüsü (0..1 bir tam adım çifti) · sepet: false ise sepet çizilmez
     pozB + gecis (0..1): önceki pozdan yumuşak geçiş · yuruK (0..1): üst gövde pozu yürürken (bacaklar yürür)
   BABAANNE15 = { sifirla(x,y), adim(dt, P, zeminY), ciz(c), poz(ad, sn), devral(kim), birak(kim), st }
     Feza'yı 70–130 birim arkadan izler; önüne geçmez, ışınlanmaz; Feza zıplasa da babaanne yerde yürür.
     Feza durunca durur; ara sıra örgüsüne bakar, Feza'ya gülümser, el sallar. Kare başına yeni nesne/dizi üretilmez. */
'use strict';
(function () {
  const ba15Aktif = (typeof BOLUM_NO !== 'undefined' && (BOLUM_NO === 15 || BOLUM_NO === 16)) || (typeof window !== 'undefined' && window.BA15_DENEME);
  if (!ba15Aktif) return;

  // ── renkler ──
  const R = {
    ten: '#efbf9f', tenG: '#d9a185', tenA: '#ffe0c8', yanak: 'rgba(240,118,112,0.26)', iris: '#7b5134', irisA: '#b5835a', gozBebek: '#1e0f08', sklera: '#fdf8f3', kirpik: '#3a2416',
    sac: '#f1e8d8', sacG: '#d8cbb4', sacK: '#b9a98f', sacA: '#fffaf0',
    hirka: '#9a2638', hirkaG: '#7c1b2c', hirkaA: '#b8414f', serit: '#231b20',
    bluz: '#2a2226', pant: '#3a3a4c', pantG: '#2b2b3a', ayk: '#7a5240', aykG: '#5d3d30', taban: '#e9dccb',
    kontur: '#7a4a4e', konturHirka: '#5c1424', konturPant: '#1d1d2a', konturTen: '#b07a64', konturSac: '#b0a088', konturAyk: '#4a3026',
    hirkaIsik: 'rgba(255,190,190,0.28)', pantIsik: 'rgba(170,170,210,0.22)', tenIsik: 'rgba(255,236,220,0.55)', goz: '#3a2a24', gozA: '#ffffff', kas: '#cbbba6', agiz: '#8c3a3a', dis: '#fffaf4', dil: '#e07c7c',
    kupe: '#e0303a', kolye: '#d9b870',
    sepet: '#d39a5c', sepetG: '#a8723f', sepetA: '#ecc18a',
    yumak1: '#f39ab0', yumak2: '#8fd3c0', yumak3: '#f5c95c', sis: '#c9ced8', sisUc: '#f2a65a',
    orgu: '#7cc6e8', orguG: '#5aa9cf', puf: '#b9a3dc', pufG: '#977fc0',
    bat1: '#f6a6b8', bat2: '#9fdcc8', bat3: '#f8d57a', bat4: '#b8a8e8'
  };
  const PI = Math.PI, P2 = PI * 2;
  const sn = (v, a, b) => v < a ? a : v > b ? b : v;
  const kr = (a, b, k) => a + (b - a) * k;
  const ym = k => { k = sn(k, 0, 1); return k * k * (3 - 2 * k); };
  // poz geçişi: başta küçük hazırlık, sonda %5 kadar aşıp yaylanarak oturur
  const yay = x => { x = sn(x, 0, 1); const c2 = 0.9 * 1.525;
    return x < 0.5 ? (4 * x * x * ((c2 + 1) * 2 * x - c2)) / 2 : ((2 * x - 2) * (2 * x - 2) * ((c2 + 1) * (2 * x - 2) + c2) + 2) / 2; };

  // ── iskelet ölçüleri ──
  const UY = 21, BA = 19, AB = 6;          // uyluk, baldır, bilek yüksekliği → kalça -50
  const KAL0 = -(UY + BA + AB);
  const GOV = 38;                            // kalça → omuz
  const UK = 15, OK = 14;                    // üst kol, ön kol
  const BAS_R = 15;
  const BAS_OLCEK = 1.1;                     // oyun ölçeğinde yüz okunsun diye baş biraz iri (anneyle aynı aile)                        // baş yarıçapı (sevimli, büyük baş)

  // ── poz dizisinin alanları ──
  const G = 0, H = 1, L1 = 2, L1K = 3, L2 = 4, L2K = 5, A1 = 6, A1E = 7, A2 = 8, A2E = 9, BS = 10, OT = 11, SY = 12,
    OR = 13, EA = 14, BT = 15, AY1 = 16, AY2 = 17;
  const OT2 = 18, GS = 19, SD = 20;        // yere/mindere oturma, yelek gösterme, sepet dirsekte
  const N = 21;
  let BA15_U = NaN, BA15_PT = 1;   // BA15_PT: pozun başından beri geçen süre (tepki pozları)
  let BA15_YUM = null;
  let BA15_SK = 0, BA15_SKT = -1;
  let BA15_KAC = 0, BA15_KDER = 0, BA15_KT = -1;   // devralınmışken kaçınma katmanı: yana kayma, arkaya alınma, son zaman   // sepetin yere inme durumu (0 kolda … 1 yerde) ve son çizim zamanı              // sepetteki yumak renkleri (V15.renkler)
  let TB_G = 0, TPX = 0, TPY = 0;   // gövde bükümü: bel az, göğüs çok eğilir   // o.u (ort pozunda indirme miktarı)
  const PA = new Float64Array(N), PB = new Float64Array(N), PW = new Float64Array(N);

  function temel(p) {
    for (let i = 0; i < N; i++) p[i] = 0;
    p[G] = 0.02; p[A1] = 0.12; p[A1E] = 0.25; p[A2] = -0.05; p[A2E] = 0.2; p[L1] = 0.03; p[L2] = -0.04;
  }
  // yürüyüş bacakları (faz kat edilen yoldan)
  function yuruBacak(p, f, k) {
    const a = f * P2, s = Math.sin(a), c = Math.cos(a);
    p[L1] = kr(p[L1], 0.34 * s, k); p[L2] = kr(p[L2], -0.34 * s, k);
    p[L1K] = kr(p[L1K], 0.06 + 0.42 * Math.max(0, -Math.sin(a + 1.3)), k);
    p[L2K] = kr(p[L2K], 0.06 + 0.42 * Math.max(0, Math.sin(a + 1.3)), k);
    p[AY1] = kr(p[AY1], 0.25 * c, k); p[AY2] = kr(p[AY2], -0.25 * c, k);
    p[H] = kr(p[H], -1.4 * Math.abs(c) + 0.7, k);
    p[G] = kr(p[G], 0.06, k);
  }
  // bacak ters kinematiği: kalçadan (0, KAL0+p[H]) verilen bilek noktasına; diz öne kırılır. Açıları poz dizisine yazar.
  function ikBacak(p, iTh, iK, tx, ty) {
    const hy = KAL0 + p[H], dx = tx, dy = ty - hy;
    const d = sn(Math.sqrt(dx * dx + dy * dy), 4, UY + BA - 0.05);
    const a0 = Math.atan2(dx, dy);
    const ca = sn((UY * UY + d * d - BA * BA) / (2 * UY * d), -1, 1);
    const th = a0 + Math.acos(ca);
    const kx = Math.sin(th) * UY, ky = hy + Math.cos(th) * UY;
    const sa = Math.atan2(tx - kx, ty - ky);
    p[iTh] = th; p[iK] = th - sa;
  }
  function pozUret(p, ad, t, f, yuruK) {
    temel(p);
    const nefes = Math.sin(t * 2.1);
    p[H] = nefes * 0.35;
    switch (ad) {
      case 'yuru': {
        yuruBacak(p, f, 1);
        const s = Math.sin(f * P2);
        p[A1] = 0.05 - 0.1 * s; p[A1E] = 0.2;            // yakın kol: sepeti dirsekte taşır, az sallanır
        p[A2] = -0.45 * s; p[A2E] = 0.25 + 0.15 * Math.max(0, -s);
        p[BS] = 0.03 * Math.sin(f * P2 * 2);
        break;
      }
      case 'dur': {
        const ag = Math.sin(t * 0.55);   // ağırlığı yavaşça bir ayaktan ötekine verir
        p[H] += 0.5 * ag; p[G] += 0.015 * ag; p[L1] += 0.035 * ag; p[L2] -= 0.035 * ag; p[L1K] = 0.04 + 0.05 * Math.max(0, -ag); p[L2K] = 0.04 + 0.05 * Math.max(0, ag);
        p[A1] = 0.06; p[A1E] = 0.18; p[A2] = -0.04 + 0.03 * nefes; p[BS] = 0.04 * Math.sin(t * 0.7);
        break;
      }
      case 'mutfak_yogur': {
        const s=Math.sin(t*5.6), k=Math.cos(t*5.6);
        p[A1]=.85+.21*s;p[A1E]=1.15+.29*k;p[A2]=.86-.14*s;p[A2E]=1.04-.27*k;
        p[G]=.11+.035*k;p[BS]=.28;p[H]+=.9*k;p[EA]=1;break;
      }
      case 'mutfak_cevir': {
        const kaldir=Math.max(0,Math.sin(t*3.4));
        p[A1]=1.12+.73*kaldir;p[A1E]=.38+.37*kaldir;p[A2]=.68;p[A2E]=1.13;
        p[BS]=.23-.24*kaldir;p[G]=.08-.06*kaldir;p[EA]=1;break;
      }
      case 'mutfak_sun': {
        const k=.5+.5*Math.sin(t*2.1);
        p[A1]=1.25+.12*k;p[A1E]=.38;p[A2]=1.18+.1*k;p[A2E]=.45;
        p[BS]=.06-.09*k;p[G]=.08+.03*k;p[EA]=1;break;
      }
      case 'el_salla': {
        const s = Math.sin(t * 9);
        p[A2] = 2.55 + 0.1 * s; p[A2E] = 0.55 + 0.35 * s; p[EA] = 1;       // uzak kol havada sallar
        p[A1] = 0.06; p[A1E] = 0.18; p[BS] = -0.08;
        break;
      }
      case 'isaret':
        p[A2] = 1.95; p[A2E] = 0.08; p[EA] = -1;                           // uzak kol ileri-yukarı gösterir
        p[A1] = 0.06; p[A1E] = 0.18; p[G] = 0.05; p[BS] = -0.12;
        break;
      case 'or': {
        const s = Math.sin(t * 7.5);
        p[A1] = 0.45 + 0.07 * s; p[A1E] = 1.75 - 0.08 * s;
        p[A2] = 0.25 - 0.07 * s; p[A2E] = 1.95 + 0.08 * s;
        p[OR] = 1; p[BS] = 0.28 + 0.03 * Math.sin(t * 1.3); p[G] = 0.05;
        break;
      }
      case 'otur_or': {
        const s = Math.sin(t * 7.5);
        p[OT] = 1; p[H] = 18 + nefes * 0.35; p[G] = 0.08;
        p[L1] = 1.45; p[L1K] = 1.5; p[L2] = 1.35; p[L2K] = 1.45; p[AY1] = 0.05; p[AY2] = 0.05;
        p[A1] = 0.4 + 0.07 * s; p[A1E] = 1.8 - 0.08 * s; p[A2] = 0.2 - 0.07 * s; p[A2E] = 2.0 + 0.08 * s;
        p[OR] = 1; p[SY] = 1; p[BS] = 0.3 + 0.03 * Math.sin(t * 1.3);
        break;
      }
      case 'alkis': {
        const s = Math.max(0, Math.sin(t * 10));
        p[A1] = 0.62 - 0.12 * s; p[A1E] = 1.25 - 0.2 * s; p[A2] = 0.72 + 0.12 * s; p[A2E] = 1.3 + 0.18 * s;
        p[EA] = 1; p[SD] = 1; p[BS] = -0.12; p[H] += -1.2 * s;   // sepet dirsekte kalır (alkış kısa)
        break;
      }
      case 'saril':   // dizlerini kırıp alçalır; öne eğilir, iki kol Feza'yı sarar, başı Feza'nın başına yaslanır (Feza x+28'de)
        p[G] = 0.32; p[H] = 14 + nefes * 0.3;
        ikBacak(p, L1, L1K, 13, -AB); ikBacak(p, L2, L2K, -7, -AB); p[AY1] = 0; p[AY2] = 0.15;
        p[A1] = 0.32 + 0.03 * nefes; p[A1E] = 0.8; p[A2] = 0.48 + 0.03 * nefes; p[A2E] = 0.65;
        p[SY] = 1; p[BS] = 0.5 + 0.04 * Math.sin(t * 1.4); p[EA] = 1;
        break;
      case 'otur_saril':   // mindere oturmuş, bacaklar önde; Feza'yı kollarıyla sarar (final)
        p[OT2] = 1; p[H] = 34 + nefes * 0.3; p[G] = 0.12;
        ikBacak(p, L1, L1K, 33, -4.5); ikBacak(p, L2, L2K, 28, -4); p[AY1] = 1.1; p[AY2] = 1.1;
        p[A1] = 0.95 + 0.03 * nefes; p[A1E] = 0.95; p[A2] = 1.1 + 0.03 * nefes; p[A2E] = 0.85;
        p[SY] = 1; p[BS] = 0.38 + 0.04 * Math.sin(t * 1.4); p[EA] = 1;
        if (Number.isFinite(BA15_U)) {   // o.u: uzanan Feza'ya doğru öne eğilir (0 dik … 1 iyice eğik)
          const u = BA15_U; p[G] += 0.55 * u; p[A1] -= 0.4 * u; p[A2] -= 0.4 * u; p[BS] += 0.15 * u;
        }
        break;
      case 'ort': {   // battaniyeyi iki eliyle tutup öne-aşağı, yatan/oturan Feza'nın üstüne serer (o.u 0..1: indirir; yoksa yavaşça kendisi)
        const u = Number.isFinite(BA15_U) ? BA15_U : 0.75 + 0.25 * Math.sin(t * 1.2);
        p[G] = 0.55 + 0.15 * u; p[H] = 4 + 3 * u; ikBacak(p, L1, L1K, 9, -AB); ikBacak(p, L2, L2K, -9, -AB);
        p[A1] = 0.55 - 0.45 * u; p[A1E] = 0.35; p[A2] = 0.7 - 0.45 * u; p[A2E] = 0.3;
        p[SY] = 1; p[BT] = 1; p[BS] = 0.35; p[EA] = 1;
        break;
      }
      case 'goster':   // bitmiş yeleği iki eliyle kaldırıp gösterir
        p[A1] = 1.6 + 0.05 * Math.sin(t * 3); p[A1E] = 0.15; p[A2] = 1.75 + 0.05 * Math.sin(t * 3); p[A2E] = 0.1;
        p[GS] = 1; p[SY] = 1; p[BS] = -0.18; p[G] = -0.04; p[EA] = 1; p[H] -= 0.8 * Math.abs(Math.sin(t * 3));
        break;
      case 'sepette': {   // balon sepetinde ayakta örer (alt yarıyı çağıran sepetle örter)
        const s = Math.sin(t * 7.5);
        p[A1] = 0.45 + 0.07 * s; p[A1E] = 1.75 - 0.08 * s; p[A2] = 0.25 - 0.07 * s; p[A2E] = 1.95 + 0.08 * s;
        p[OR] = 1; p[BS] = 0.22 + 0.05 * Math.sin(t * 0.9); p[G] = 0.03 + 0.02 * Math.sin(t * 0.8);
        break;
      }
      case 'yuru_in': {   // yokuş aşağı dikkatli yürüyüş: küçük adım, geriye hafif yaslanır, boştaki kolla denge
        yuruBacak(p, f, 1);
        p[L1] *= 0.65; p[L2] *= 0.65; p[L1K] += 0.18; p[L2K] += 0.18; p[H] += 2; p[G] = -0.08;
        const s = Math.sin(f * P2);
        p[A1] = 0.08; p[A1E] = 0.2; p[A2] = 0.55 + 0.1 * s; p[A2E] = 0.35; p[EA] = 1; p[BS] = 0.18;
        break;
      }
      case 'opucuk': {   // eli dudağına götürür, sonra öpücüğü Feza'ya doğru üfler (küçük kalp uçar)
        const k = ym((BA15_PT - 0.35) / 0.3);
        p[A1] = kr(2.55, 1.75, k); p[A1E] = kr(2.05, 0.15, k); p[EA] = k > 0.5 ? 1 : 0;
        p[A2] = -0.04; p[A2E] = 0.2; p[SD] = 1; p[BS] = kr(0.05, -0.1, k); p[G] = kr(-0.02, 0.06, k);
        break;
      }
      case 'yumak_goster': {   // sepetten bir yumak alıp havaya kaldırarak gösterir, sevinçle hafifçe sallar
        const k = ym(BA15_PT / 0.35), s = Math.sin(t * 6);
        p[A2] = kr(0.3, 2.45 + 0.06 * s, k); p[A2E] = kr(1.2, 0.35, k); p[EA] = 0;
        p[A1] = 0.35; p[A1E] = 1.2; p[SD] = 1; p[BS] = -0.15; p[H] -= 0.6 * Math.abs(s) * k;
        break;
      }
      case 'sasir':
        p[A2] = 1.5; p[A2E] = 1.95; p[EA] = 1; p[A1] = 0.06; p[A1E] = 0.18; p[G] = -0.06; p[BS] = -0.1; p[H] -= 1;
        break;
    }
    if (yuruK > 0 && ad !== 'yuru' && ad !== 'yuru_in' && ad !== 'otur_or' && ad !== 'otur_saril' && ad !== 'saril' && ad !== 'sepette' && ad !== 'ort') yuruBacak(p, f, yuruK);
  }

  // ── çizim yardımcıları (kare başına nesne üretmez) ──
  let g = null;
  // uçları yuvarlak uzuv: renkle uyumlu ince kenar + önden vuran yumuşak ışık (anne ve Feza gibi boyalı görünüm)
  function uzuv(x1, y1, x2, y2, r, renk, kenar, isik) {
    g.lineCap = 'round';
    g.strokeStyle = kenar || R.kontur; g.lineWidth = r * 2 + 1.1;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.strokeStyle = renk; g.lineWidth = r * 2;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    if (isik) {
      g.strokeStyle = isik; g.lineWidth = r * 0.8;
      g.beginPath(); g.moveTo(x1 + r * 0.35, y1 - r * 0.25); g.lineTo(x2 + r * 0.35, y2 - r * 0.25); g.stroke();
    }
  }
  function daire(x, y, r, renk, kontur) {
    g.beginPath(); g.arc(x, y, r, 0, P2); g.fillStyle = renk; g.fill();
    if (kontur) { g.lineWidth = 0.7; g.strokeStyle = kontur === true ? R.kontur : kontur; g.stroke(); }
  }
  function oval(x, y, rx, ry, a, renk) { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, P2); g.fillStyle = renk; g.fill(); }

  // gövde noktası: bel bölgesi eğimin %30'u, göğüs tamamı kadar döner → gövde tahta gibi değil, omurgadan bükülür
  function tp(x, y) {
    const w = sn(-y / GOV, 0, 1), a = TB_G * (0.3 + 0.7 * w), ca = Math.cos(a), sa = Math.sin(a);
    TPX = x * ca - y * sa; TPY = x * sa + y * ca;
  }
  function M(x, y) { tp(x, y); g.moveTo(TPX, TPY); }
  function L(x, y) { tp(x, y); g.lineTo(TPX, TPY); }
  function Q(cx, cy, x, y) { tp(cx, cy); const qx = TPX, qy = TPY; tp(x, y); g.quadraticCurveTo(qx, qy, TPX, TPY); }
  // eklem konumları (her çizimde doldurulur)
  const J = { hx: 0, hy: 0, sx: 0, sy: 0, bx: 0, by: 0, ux: 0, uy: 0 };
  const E = new Float64Array(16);   // dirsek/el: yakın (0..3), uzak (4..7); diz/bilek: yakın (8..11), uzak (12..15)

  function bacakHesap(p, iTh, iK, o) {
    const th = p[iTh], k = p[iK];
    const kx = J.hx + Math.sin(th) * UY, ky = J.hy + Math.cos(th) * UY;
    const sa = th - k;
    E[o] = kx; E[o + 1] = ky; E[o + 2] = kx + Math.sin(sa) * BA; E[o + 3] = ky + Math.cos(sa) * BA;
  }
  function kolHesap(p, iA, iE, sx, sy, o) {
    const a = p[iA] + p[G], e = p[iE];
    const ex = sx + Math.sin(a) * UK, ey = sy + Math.cos(a) * UK;
    const fa = a + e;
    E[o] = ex; E[o + 1] = ey; E[o + 2] = ex + Math.sin(fa) * OK; E[o + 3] = ey + Math.cos(fa) * OK;
  }
  function bacakCiz(p, o, iAy, uzak) {
    const kx = E[o], ky = E[o + 1], ax = E[o + 2], ay = E[o + 3];
    const pc = uzak ? R.pantG : R.pant;
    uzuv(J.hx, J.hy, kx, ky, 6.2, pc, R.konturPant, uzak ? null : R.pantIsik);
    uzuv(kx, ky, ax, ay, 5, pc, R.konturPant, uzak ? null : R.pantIsik);
    // rahat ayakkabı
    g.save(); g.translate(ax, ay + 2.5); g.rotate(-p[iAy]);
    g.beginPath(); g.moveTo(-4.5, 3.5); g.quadraticCurveTo(-5.5, -3, 0, -3.5); g.quadraticCurveTo(7, -3, 9, 1.5); g.quadraticCurveTo(9.5, 3.5, 7, 3.5); g.closePath();
    g.fillStyle = uzak ? R.aykG : R.ayk; g.fill(); g.lineWidth = 0.7; g.strokeStyle = R.konturAyk; g.stroke();
    g.fillStyle = R.taban; g.fillRect(-4.3, 2.6, 13, 1.2);
    g.restore();
  }
  function el(x, y, dx, dy, ea, uzak) {
    const r = 3.4;
    daire(x + dx * 1.5, y + dy * 1.5, r, uzak ? R.tenG : R.ten, R.konturTen);
    if (ea === -1) uzuv(x + dx * 2, y + dy * 2, x + dx * 7, y + dy * 7, 1.1, uzak ? R.tenG : R.ten, R.konturTen);   // işaret parmağı
    else if (ea > 0.5) {   // açık el: başparmak
      uzuv(x + dx * 1.5 - dy * 2.5, y + dy * 1.5 + dx * 2.5, x + dx * 3.5 - dy * 4, y + dy * 3.5 + dx * 4, 1.1, uzak ? R.tenG : R.ten, R.konturTen);
    }
  }
  function kolCiz(p, o, sx, sy, uzak) {
    const ex = E[o], ey = E[o + 1], wx = E[o + 2], wy = E[o + 3];
    const h = uzak ? R.hirkaG : R.hirka;
    uzuv(sx, sy, ex, ey, 4.4, h, R.konturHirka, uzak ? null : R.hirkaIsik);
    uzuv(ex, ey, wx, wy, 3.9, h, R.konturHirka, uzak ? null : R.hirkaIsik);
    // manşet (siyah şerit)
    const dx = (wx - ex) / OK, dy = (wy - ey) / OK;
    g.strokeStyle = R.serit; g.lineWidth = 7.8; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(wx - dx * 2.2, wy - dy * 2.2); g.lineTo(wx - dx * 0.4, wy - dy * 0.4); g.stroke();
    el(wx, wy, dx, dy, p[EA], uzak);
  }
  // dalgalı hacimli kısa saç: kafanın üstünü ve arkasını saran yumuşak bukleler (çene hizasında biter, yüz açık)
  const SAC_ARKA = new Float64Array([-50, -75, -100, -125, -150, -175, 160, 138]);   // bukle açıları (derece)
  const SAC_ON = new Float64Array([-62, -84, -106, -128]);
  function sacBukle(liste, uz, r, ox, oy, renk, kontur, salin) {
    if (kontur) { g.strokeStyle = R.konturSac; g.lineWidth = 1.4; }
    g.fillStyle = renk;
    for (let k = 0; k < 2; k++) {               // önce kontur, sonra dolgu: tek dış çizgi
      if (k === 0 && !kontur) continue;
      for (let i = 0; i < liste.length; i++) {
        const a = liste[i] * PI / 180, arka = Math.cos(a) < -0.3 ? salin * 0.6 : 0;
        const rr = r + (i % 2 ? 0.8 : -0.4);
        g.beginPath(); g.arc(ox + Math.cos(a) * uz + arka, oy + Math.sin(a) * uz, rr, 0, P2);
        if (k === 0) g.stroke(); else g.fill();
      }
    }
  }
  // açık göz (Feza'nın göz diliyle): beyaz, kahve iris (açık alt yansıma), koyu gözbebeği, iki ışık noktası, üst kirpik çizgisi
  function gozCiz(cx, cy, w, h, uzak) {
    g.save();
    g.beginPath(); g.ellipse(cx, cy, w, h, 0, 0, P2); g.fillStyle = R.sklera; g.fill(); g.clip();
    const ri = h * 0.78, rx = ri * (uzak ? 0.72 : 0.86), ix = cx + w * 0.12, iy = cy + 0.25;
    oval(ix, iy, rx, ri, 0, R.iris);
    oval(ix, iy + ri * 0.32, rx * 0.72, ri * 0.5, 0, R.irisA);
    oval(ix, iy, rx * 0.5, ri * 0.52, 0, R.gozBebek);
    g.fillStyle = 'rgba(70,32,16,0.28)'; g.fillRect(cx - w, cy - h, w * 2, h * 0.55);   // üst kapağın gölgesi
    oval(ix + rx * 0.34, iy - ri * 0.4, ri * 0.33, ri * 0.28, -0.4, '#ffffff');
    daire(ix - rx * 0.35, iy + ri * 0.42, ri * 0.14, '#ffffff');
    g.restore();
    g.strokeStyle = R.kirpik; g.lineWidth = uzak ? 0.75 : 0.9; g.lineCap = 'round';
    g.beginPath(); g.ellipse(cx, cy, w * 1.03, h * 1.03, 0, PI * 1.06, PI * 1.96); g.stroke();
    g.beginPath(); g.moveTo(cx + w * 0.92, cy - h * 0.45); g.lineTo(cx + w * 1.3, cy - h * 0.62); g.stroke();   // dış köşe kıvrımı
  }
  function basCiz(p, t, ifade, kirp, salin, on) {
    // (0,0) = baş merkezi; yüz biraz sağa (3/4 görünüş)
    g.scale(BAS_OLCEK, BAS_OLCEK);
    // saçın arka kütlesi (yüzün arkasında)
    sacBukle(SAC_ARKA, 12.8, 8.2, -0.3, -1.5, R.sacG, true, salin);
    sacBukle(SAC_ARKA, 11.8, 6.6, 0.5, -2.6, R.sac, false, salin);
    // yüz
    g.beginPath(); g.ellipse(1.8, 1.2, BAS_R - 0.4, BAS_R + 0.2, 0, 0, P2);
    g.fillStyle = R.ten; g.fill(); g.lineWidth = 0.8; g.strokeStyle = R.konturTen; g.stroke();
    oval(6.5, -4, 6, 4.5, -0.3, R.tenIsik);   // alın ışığı
    // yüz çizgileri: dönüşün ortasında yüz önden görünür (özellikler ortaya kayar)
    g.save(); g.translate(-4.2 * on, 0);
    // yanaklar
    const sev = ifade === 'sevgi' ? 1.25 : 1;
    oval(10, 5.2, 3 * sev, 2 * sev, 0, R.yanak); oval(10, 5.2, 1.8 * sev, 1.2 * sev, 0, R.yanak);
    oval(-1.2, 5.2, 2.7 * sev, 1.9 * sev, 0, R.yanak); oval(-1.2, 5.2, 1.6 * sev, 1.1 * sev, 0, R.yanak);
    // burun (küçük, sevimli)
    g.beginPath(); g.moveTo(5.6, 0.5); g.quadraticCurveTo(7.6, 3.2, 5.2, 3.6); g.lineWidth = 1.1; g.strokeStyle = R.tenG; g.lineCap = 'round'; g.stroke();
    // gözler
    const gx1 = 0.2, gx2 = 10.2, gy = -1.2;
    const kapali = ifade === 'mutlu' || ifade === 'sevgi' || kirp;
    g.lineCap = 'round';
    if (kapali) {
      g.strokeStyle = R.goz; g.lineWidth = 1.9;
      const bk = ifade === 'sevgi' || (kirp && ifade !== 'mutlu') ? 1 : -1;   // sevgi: aşağı kavis; mutlu: ^ ^
      g.beginPath(); g.moveTo(gx1 - 2.4, gy); g.quadraticCurveTo(gx1, gy + 2.2 * bk, gx1 + 2.4, gy); g.stroke();
      g.beginPath(); g.moveTo(gx2 - 2.1, gy); g.quadraticCurveTo(gx2, gy + 2 * bk, gx2 + 2.1, gy); g.stroke();
    } else {
      const sa = ifade === 'sasir' ? 1.18 : 1;
      gozCiz(gx1, gy, 2.7 * sa, 3.2 * sa, false);
      gozCiz(gx2, gy, 2.45 * sa, 3.0 * sa, true);
      // gülen göz kapakları (alt kapak hafif yukarı: sıcak bakış)
      if (ifade !== 'sasir') {
        g.strokeStyle = R.tenG; g.lineWidth = 0.9;
        g.beginPath(); g.moveTo(gx1 - 2.2, gy + 3.2); g.quadraticCurveTo(gx1, gy + 2.2, gx1 + 2.2, gy + 3.2); g.stroke();
        g.beginPath(); g.moveTo(gx2 - 2, gy + 3.1); g.quadraticCurveTo(gx2, gy + 2.1, gx2 + 2, gy + 3.1); g.stroke();
      }
    }
    // kaşlar (açık gri, yumuşak)
    const ky = ifade === 'sasir' ? -7.8 : -6.4;
    g.strokeStyle = R.kas; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(gx1 - 2.6, ky + 0.6); g.quadraticCurveTo(gx1, ky - 0.8, gx1 + 2.4, ky + 0.2); g.stroke();
    g.beginPath(); g.moveTo(gx2 - 2.2, ky + 0.2); g.quadraticCurveTo(gx2, ky - 0.8, gx2 + 2.4, ky + 0.6); g.stroke();
    // ağız: geniş sıcak gülümseme (konuşmaz)
    const mx = 5.6, my = 7.2;
    if (ifade === 'sasir') {
      g.beginPath(); g.ellipse(mx, my + 0.4, 2.2, 2.4, 0, 0, P2); g.fillStyle = R.agiz; g.fill();
      oval(mx, my + 1.6, 1.4, 0.8, 0, R.dil);
    } else if (ifade === 'mutlu') {
      g.beginPath(); g.moveTo(mx - 5, my - 0.8); g.quadraticCurveTo(mx, my + 6.2, mx + 4.8, my - 1);
      g.quadraticCurveTo(mx, my + 0.4, mx - 5, my - 0.8); g.fillStyle = R.agiz; g.fill();
      g.beginPath(); g.moveTo(mx - 4.2, my - 0.4); g.quadraticCurveTo(mx, my + 1.6, mx + 4, my - 0.6); g.quadraticCurveTo(mx, my + 0.4, mx - 4.2, my - 0.4); g.fillStyle = R.dis; g.fill();
    } else {
      // gülüm / sevgi: dişleri az görünen geniş gülüş
      const w = ifade === 'sevgi' ? 4.2 : 5.2;
      g.beginPath(); g.moveTo(mx - w, my - 0.6); g.quadraticCurveTo(mx, my + 5.2, mx + w, my - 0.8);
      g.quadraticCurveTo(mx, my + 1, mx - w, my - 0.6); g.fillStyle = R.agiz; g.fill();
      if (ifade !== 'sevgi') { g.beginPath(); g.moveTo(mx - w + 0.8, my - 0.3); g.quadraticCurveTo(mx, my + 1.4, mx + w - 0.8, my - 0.5); g.quadraticCurveTo(mx, my + 0.6, mx - w + 0.8, my - 0.3); g.fillStyle = R.dis; g.fill(); }
      // gülümseme çizgileri (yumuşak)
      g.strokeStyle = R.tenG; g.lineWidth = 0.8;
      g.beginPath(); g.moveTo(mx - w - 1.4, my - 2.4); g.quadraticCurveTo(mx - w - 2, my, mx - w - 0.6, my + 1.2); g.stroke();
    }
    g.restore();
    // ön saç: yandan (arka tarafta) ayrık, alına doğru süpürülmüş tek yumuşak dalga; şakakta çene hizasına inen dalgalı tutam
    g.beginPath();
    g.moveTo(-6, -18.5);                       // ayrım çizgisi
    g.quadraticCurveTo(4, -21.5, 11.5, -16.5);
    g.quadraticCurveTo(16.5, -12.5, 15.2, -6.5);   // alnın ön ucu (dalganın kıvrıldığı yer)
    g.quadraticCurveTo(12.5, -9.2, 9.5, -8.6);
    g.quadraticCurveTo(5.5, -7.8, 2.5, -10.8);
    g.quadraticCurveTo(-1.2, -13.8, -4.5, -12.2);
    g.quadraticCurveTo(-5.5, -15.5, -6, -18.5);
    g.closePath();
    g.fillStyle = R.sac; g.fill(); g.lineWidth = 0.8; g.strokeStyle = R.konturSac; g.stroke();
    // ayrımdan arkaya dökülen saç (kulak üstü → çene hizası, dalgalı)
    g.beginPath();
    g.moveTo(-6, -18.5);
    g.quadraticCurveTo(-13.5, -15, -14, -6);
    g.quadraticCurveTo(-15.5, 0, -12.5, 4.5);
    g.quadraticCurveTo(-14.5 - salin * 0.4, 8, -11.5 - salin * 0.4, 10.5);   // çene hizasında dışa kıvrılan uç
    g.quadraticCurveTo(-9.5, 7, -8.6, 3.5);
    g.quadraticCurveTo(-10.5, -3, -7.5, -9);
    g.quadraticCurveTo(-6, -13, -4.5, -12.2);
    g.closePath();
    g.fillStyle = R.sac; g.fill(); g.stroke();
    // dalga çizgileri ve sıcak parlama
    g.strokeStyle = R.sacK; g.lineWidth = 0.8; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-5.5, -17.5); g.quadraticCurveTo(-4.5, -14.5, -3.5, -12.8); g.stroke();   // ayrım
    g.beginPath(); g.moveTo(1, -17.2); g.quadraticCurveTo(7, -17, 11.5, -12.5); g.stroke();
    g.beginPath(); g.moveTo(-11.5, -7); g.quadraticCurveTo(-12.8, -1, -10.8, 3.5); g.stroke();
    g.strokeStyle = R.sacA; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(-2, -19); g.quadraticCurveTo(4, -20.2, 8.5, -17.8); g.stroke();
    g.beginPath(); g.moveTo(-12.2, -10); g.quadraticCurveTo(-13, -6, -12.8, -3); g.stroke();
    // küpe (kulak memesinde küçük kırmızı)
    daire(-5, 9.4 + 0.3 * salin, 1.25, R.kupe, false);
  }

  // örgü sepeti: (x,y) sapın tutunduğu nokta
  function sepetCiz(x, y, sal, t) {
    g.save(); g.translate(x, y); g.rotate(sal);
    // sap
    g.beginPath(); g.moveTo(-7, 9); g.quadraticCurveTo(0, -3, 7, 9); g.lineWidth = 1.8; g.strokeStyle = R.sepetG; g.stroke();
    // yumaklar ve şişler (sepetten taşar)
    uzuv(-2, 8, -7, -2, 0.7, R.sis); uzuv(1, 8, 5, -3, 0.7, R.sis);
    daire(-7, -2.4, 1.1, R.sisUc); daire(5, -3.4, 1.1, R.sisUc);
    const y1 = BA15_YUM && BA15_YUM[0] || R.yumak1, y2 = BA15_YUM && BA15_YUM[1] || R.yumak2, y3 = BA15_YUM && BA15_YUM[2] || R.yumak3;
    daire(-3.6, 8.2, 3.8, y1, 'rgba(90,60,80,0.4)'); daire(2.8, 8.6, 3.6, y2, 'rgba(90,60,80,0.4)'); daire(-0.2, 6.6, 3.2, y3, 'rgba(90,60,80,0.4)');
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 0.7;
    g.beginPath(); g.arc(-3.6, 8.2, 2.3, -2.4, -0.6); g.stroke();
    // gövde (sepet)
    g.beginPath(); g.moveTo(-9, 9); g.lineTo(9, 9); g.lineTo(7.2, 19); g.quadraticCurveTo(0, 20.5, -7.2, 19); g.closePath();
    g.fillStyle = R.sepet; g.fill(); g.lineWidth = 0.8; g.strokeStyle = R.sepetG; g.stroke();
    g.strokeStyle = R.sepetG; g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(-8.4, 12.5); g.lineTo(8.4, 12.5); g.moveTo(-7.8, 16); g.lineTo(7.8, 16); g.stroke();
    g.strokeStyle = R.sepetA; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-9, 9.3); g.lineTo(9, 9.3); g.stroke();
    g.restore();
  }
  // örgü: iki şiş (ellerde), şişlerden sarkan küçük örgü parçası, sepete giden ip
  function orguCiz(p, t, sepX, sepY, orgu, orguRenk, gizle) {
    const x1 = E[2], y1 = E[3], x2 = E[6], y2 = E[7];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const s = Math.sin(t * 7.5);
    // örgü parçası (yeleğin başı) — şişlerin altından sarkar, hafif sallanır
    const boy = orgu && Number.isFinite(orgu.boy) ? sn(orgu.boy, 0, 1) : 0.15;
    const renk = orguRenk || (orgu && orgu.renk) || R.orgu;
    const L = 8 + boy * 26, w = 6 + boy * 5;   // yelek büyüdükçe parça uzar ve genişler
    if (!gizle) {
    g.beginPath();
    g.moveTo(mx - w, my - 1); g.lineTo(mx + w, my - 1.5);
    g.quadraticCurveTo(mx + w + 1 + s, my + L * 0.6, mx + w - 1 + s * 1.5, my + L);
    g.lineTo(mx - w + 1 + s * 1.5, my + L + 0.5); g.quadraticCurveTo(mx - w - 1 + s, my + L * 0.55, mx - w, my - 1);
    g.fillStyle = renk; g.fill(); g.lineWidth = 0.7; g.strokeStyle = 'rgba(60,40,60,0.45)'; g.stroke();
    // örgü dokusu: iri V ilmekleri
    g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 0.8;
    const sat = Math.max(2, Math.floor(L / 3.5));
    for (let i = 0; i < sat; i++) {
      const yy = my + 1.8 + i * 3.4, kx = s * 1.5 * (i / sat);
      g.beginPath();
      for (let j = -w + 2; j < w - 1; j += 3.2) { g.moveTo(mx + j + kx, yy); g.lineTo(mx + j + 1.6 + kx, yy + 1.8); g.lineTo(mx + j + 3.2 + kx, yy); }
      g.stroke();
    }
    }
    // ip: örgüden sepete
    if (sepX !== null) {
      g.beginPath(); g.moveTo(mx + 4, my + L - 1); g.quadraticCurveTo((mx + sepX) / 2 + 4, Math.max(my + L, sepY) + 8, sepX + 2, sepY + 6);
      g.strokeStyle = renk; g.lineWidth = 0.9; g.stroke();
    }
    // şişler: biri yukarı-öne, öteki çapraz; uçları ellerle birlikte tıkırdar
    const a1 = -0.9 + 0.18 * s, a2 = -2.1 - 0.18 * s;
    uzuv(x1 - Math.cos(a1) * 5, y1 - Math.sin(a1) * 5, x1 + Math.cos(a1) * 13, y1 + Math.sin(a1) * 13, 0.75, R.sis);
    daire(x1 - Math.cos(a1) * 5, y1 - Math.sin(a1) * 5, 1.3, R.sisUc);
    uzuv(x2 - Math.cos(a2) * 5, y2 - Math.sin(a2) * 5, x2 + Math.cos(a2) * 13, y2 + Math.sin(a2) * 13, 0.75, R.sis);
    daire(x2 - Math.cos(a2) * 5, y2 - Math.sin(a2) * 5, 1.3, R.sisUc);
  }
  // battaniye: iki elde tutulan üst kenardan öne-aşağı serilen iri kareli örgü (FINAL kendi battaniyesini çizerse o.battaniye:false)
  function battaniyeCiz(t) {
    const x1 = E[2], y1 = E[3], x2 = E[6], y2 = E[7];
    const ux = Math.min(x1, x2) - 3, uy = Math.min(y1, y2) + 1, vx = Math.max(x1, x2) + 3, vy = Math.max(y1, y2) + 1;
    const dal = Math.sin(t * 1.6) * 1.2;
    const ax = vx + 46, ay = -6 + dal, bx = ux + 10, by = -4;   // alt kenar: yerdeki (yatan) Feza'nın üstüne
    g.save();
    g.beginPath(); g.moveTo(ux, uy); g.lineTo(vx, vy);
    g.quadraticCurveTo(vx + 30, (vy + ay) * 0.5 - 6, ax, ay);
    g.quadraticCurveTo((ax + bx) * 0.5, ay + 4, bx, by);
    g.quadraticCurveTo(ux - 4, (uy + by) * 0.5, ux, uy); g.closePath();
    g.fillStyle = R.bat1; g.fill();
    g.clip();
    // iri kareler (çapraz kayan ızgara)
    const kare = 14;
    for (let i = -1; i < 8; i++) for (let j = -1; j < 6; j++) {
      const k = (i + j * 2 + 8) % 4;
      g.fillStyle = k === 0 ? R.bat1 : k === 1 ? R.bat2 : k === 2 ? R.bat3 : R.bat4;
      g.fillRect(ux - 6 + i * kare + j * 3, uy + j * kare, kare - 0.8, kare - 0.8);
    }
    g.restore();
    g.lineWidth = 0.9; g.strokeStyle = 'rgba(90,60,80,0.55)';
    g.beginPath(); g.moveTo(ux, uy); g.lineTo(vx, vy);
    g.quadraticCurveTo(vx + 30, (vy + ay) * 0.5 - 6, ax, ay);
    g.quadraticCurveTo((ax + bx) * 0.5, ay + 4, bx, by);
    g.quadraticCurveTo(ux - 4, (uy + by) * 0.5, ux, uy); g.stroke();
  }
  // gösterilen yelek: iki elin arasından sarkar
  function yelekCiz(renk) {
    const x1 = E[2], y1 = E[3], x2 = E[6], y2 = E[7];
    const mx = (x1 + x2) / 2 + 2, ty = Math.min(y1, y2) + 1;
    g.save(); g.translate(mx, ty); g.scale(1.35, 1.35);
    g.beginPath();
    g.moveTo(-12, 0); g.lineTo(-5, 0); g.quadraticCurveTo(0, 7, 5, 0); g.lineTo(12, 0);   // omuzlar ve V yaka
    g.lineTo(14, 10); g.lineTo(11, 11); g.lineTo(12, 27); g.quadraticCurveTo(0, 29, -12, 27);   // kol oyuğu, etek
    g.lineTo(-11, 11); g.lineTo(-14, 10); g.closePath();
    g.fillStyle = renk; g.fill(); g.lineWidth = 0.8; g.strokeStyle = 'rgba(60,40,60,0.5)'; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 0.9;
    for (let i = 0; i < 5; i++) { const yy = 9 + i * 3.6; g.beginPath(); for (let j = -10; j < 9; j += 3.4) { g.moveTo(j, yy); g.lineTo(j + 1.7, yy + 2); g.lineTo(j + 3.4, yy); } g.stroke(); }
    g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-11.5, 25.5); g.quadraticCurveTo(0, 27.5, 11.5, 25.5); g.stroke();   // lastikli etek
    daire(0, 13, 1.3, 'rgba(255,255,255,0.85)'); daire(0, 19, 1.3, 'rgba(255,255,255,0.85)');   // düğmeler
    g.restore();
  }
  // yere serilen minder (oturup sarılırken)
  function minderCiz(a) {
    g.globalAlpha = a;
    oval(4, -4.5, 27, 6, 0, R.pufG); oval(4, -6, 26, 5, 0, R.puf);
    g.globalAlpha = 1;
  }
  // yün puf (oturarak örerken)
  function pufCiz(a) {
    g.globalAlpha = a;
    g.beginPath(); g.ellipse(-3, -15, 19, 15, 0, 0, P2); g.fillStyle = R.puf; g.fill(); g.lineWidth = 0.8; g.strokeStyle = R.pufG; g.stroke();
    g.strokeStyle = R.pufG; g.lineWidth = 1;
    g.beginPath(); g.ellipse(-3, -15, 13, 15, 0, -1.2, 1.2); g.stroke();
    g.beginPath(); g.ellipse(-3, -15, 6, 15, 0, -1.3, 1.3); g.stroke();
    g.globalAlpha = 1;
  }

  // ana çizim
  function babaanne15Ciz(c, x, y, olcek, t, o) {
    if (!c) return;
    o = o || BA15_BOS;
    t = t || 0;
    const poz = o.poz || 'dur', yon = o.yon === -1 ? -1 : 1, f = Number.isFinite(o.faz) ? o.faz : 0;
    const yk = Number.isFinite(o.yuruK) ? o.yuruK : 0;
    // KAÇINMA KATMANI: babaanne bir durağa devredilmişken (durak kendisi çiziyor) Feza 88'den yakına gelirse durağın verdiği yerden
    // Feza'dan uzağa yumuşakça kayar; oturup örüyorsa (otur_or / o.sabit) yerinden kımıldamaz, belirgin biçimde arkaya alınır.
    // Bilerek yakın anlar (saril, otur_saril, ort) ve balon sepeti hariç.
    if (o !== BA15_O && typeof P !== 'undefined' && P && Number.isFinite(P.x) && !P.ucus && BABAANNE15.st.sahip &&
        poz !== 'sepette' && poz !== 'saril' && poz !== 'otur_saril' && poz !== 'ort') {
      const kdt = t - BA15_KT; BA15_KT = t;
      const kk = kdt > 0 && kdt < 0.5 ? 1 - Math.exp(-kdt * 8) : 1;
      const sabit = o.sabit || poz === 'otur_or' || poz === 'otur';
      const dx = x - P.x, yan = Math.sign(dx) || -(P.f === -1 ? -1 : 1);
      let ist = 0, der = 0;
      if (Math.abs(dx) < 88) { if (sabit) der = 1; else ist = yan * (88 - Math.abs(dx)); }
      BA15_KAC = kr(BA15_KAC, ist, kk); BA15_KDER = kr(BA15_KDER, der, kk);
      const kd = ym(BA15_KDER);
      x += BA15_KAC; y -= 14 * kd; olcek *= 1 - 0.12 * kd;
    } else if (o !== BA15_O) { BA15_KAC = 0; BA15_KDER = 0; }
    BA15_U = Number.isFinite(o.u) ? sn(o.u, 0, 1) : NaN;
    BA15_PT = Number.isFinite(o.pozT) ? o.pozT : (t % 2);
    BA15_YUM = o.yumaklar && o.yumaklar.length ? o.yumaklar : null;
    pozUret(PA, poz, t, f, yk);
    const gc = Number.isFinite(o.gecis) ? (o.gecis >= 1 ? 1 : yay(o.gecis)) : 1;
    if (o.pozB && o.gecis < 1) {
      pozUret(PB, o.pozB, t, f, Number.isFinite(o.yuruKB) ? o.yuruKB : yk);
      for (let i = 0; i < N; i++) PW[i] = kr(PB[i], PA[i], gc);
    } else for (let i = 0; i < N; i++) PW[i] = PA[i];
    const p = PW;
    if (poz === 'otur_saril' && o.opucukYasi>=0 && o.opucukYasi<1.9) {
      const y=o.opucukYasi, kat=ym(y/.3)*(1-ym((y-1.3)/.6)), ileri=ym((y-.39)/.47);
      p[A1]=kr(p[A1],kr(2.5,1.62,ileri),kat); p[A1E]=kr(p[A1E],kr(1.95,.15,ileri),kat);
      p[G]-=.22*kat; p[BS]-=.34*kat; p[EA]=1;
    }
    if (o.oksa && (poz === 'otur_saril' || poz === 'saril')) { const k = Math.sin(t * 2.6); p[A1] += 0.12 * k; p[A1E] -= 0.25 * k; }   // yakın el yavaşça okşar
    let ifade = o.ifade;
    if (!ifade) ifade = poz === 'sasir' ? 'sasir' : poz === 'saril' || poz === 'ort' || poz === 'otur_saril' ? 'sevgi' : poz === 'alkis' || poz === 'el_salla' || poz === 'goster' || poz === 'yumak_goster' ? 'mutlu' : poz === 'opucuk' ? (BA15_PT < 0.55 ? 'sevgi' : 'mutlu') : 'gulum';
    const kirp = ((t + 0.7) % 3.7) < 0.13 && ifade !== 'sevgi' && ifade !== 'mutlu';
    g = c;
    // DÖNÜŞ (~0,26 sn): önce baş döner, gövde arkasından gelir; ortada gövde en çok %64'e daralır (kâğıt gibi sıfıra inmez),
    // yüz önden görünür; saç ve sepet dönüşün ivmesiyle savrulur.
    const don = Number.isFinite(o.don) ? sn(o.don, 0, 1) : 1, yE = o.yonEski === -1 ? -1 : o.yonEski === 1 ? 1 : yon;
    let sB = yon, mB = 1, sH = 1, mH = 1, onH = 0, savur = 0;
    if (don < 1 && yE !== yon) {
      const kb = ym(don), kh = ym(Math.min(1, don * 1.7));
      sB = kb < 0.5 ? yE : yon; mB = Math.max(0.64, Math.abs(Math.cos(PI * kb)));
      const yH = kh < 0.5 ? yE : yon; sH = yH * sB; mH = Math.max(0.9, Math.abs(Math.cos(PI * kh)));
      onH = 1 - Math.abs(Math.cos(PI * kh));
      savur = Math.sin(PI * don);   // savrulma: dönüş boyunca kabarır, sonunda söner
    }
    c.save();
    c.translate(x, y); c.scale(olcek * sB * mB, olcek);
    // yer gölgesi
    oval(0, 0, 20, 3.6, 0, 'rgba(60,40,70,0.18)');
    if (p[OT] > 0.02 && o.puf !== false) pufCiz(sn(p[OT] * 1.5 - 0.3, 0, 1));
    if (p[OT2] > 0.02) minderCiz(sn(p[OT2] * 1.5 - 0.3, 0, 1));
    // iskelet
    J.hx = 0; J.hy = KAL0 + p[H];
    const gv = p[G];
    J.sx = J.hx + Math.sin(gv) * GOV; J.sy = J.hy - Math.cos(gv) * GOV;
    bacakHesap(p, L1, L1K, 8); bacakHesap(p, L2, L2K, 12);
    // yakın omuz biraz önde, uzak omuz biraz arkada
    // yürürken omuz-kalça karşı salınımı: yakın omuz öne giderken uzak omuz geri
    const tw = (poz === 'yuru' || poz === 'yuru_in' ? 1 : yk) * Math.sin(f * P2);
    const s1x = J.sx + 1.5 + 1.8 * tw, s1y = J.sy + 2.5, s2x = J.sx - 2.5 - 1.8 * tw, s2y = J.sy + 1.5;
    kolHesap(p, A1, A1E, s1x, s1y, 0); kolHesap(p, A2, A2E, s2x, s2y, 4);
    // ellerin çağıranın koordinatındaki yeri (battaniye kenarı, yelek vb. için)
    const ox = olcek * sB * mB;
    BABAANNE15_ELLER.onX = x + E[2] * ox; BABAANNE15_ELLER.onY = y + E[3] * olcek;
    BABAANNE15_ELLER.arkaX = x + E[6] * ox; BABAANNE15_ELLER.arkaY = y + E[7] * olcek;
    const salin = Math.sin(t * 2.4) * 0.6 + (poz === 'yuru' || poz === 'yuru_in' ? Math.sin(f * P2 * 2) * 1.2 : 0) + 2.4 * savur;
    // sepet yeri: yakın dirsek kıvrımı ↔ yerde (önde)
    // sepet: boşta/yürürken kolda; yalnız uzun örme/sarılma/örtmede yere iner. Çağıran geçiş vermese de 0,3 sn'de yumuşakça
    // indirilip alınır (ışınlanmaz): hedefe zamanla yaklaşan kendi durumu var.
    const sdt = t - BA15_SKT; BA15_SKT = t;
    if (!(sdt > 0) || sdt > 0.5) BA15_SK = p[SY];
    else BA15_SK = p[SY] > BA15_SK ? Math.min(p[SY], BA15_SK + sdt / 0.3) : Math.max(p[SY], BA15_SK - sdt / 0.3);
    const sy = ym(BA15_SK), sepetVar = o.sepet !== false && poz !== 'sepette';
    const dk = Math.max(p[OR], p[SD]), kolX = kr(E[2] + 1, E[0] + 1.5, dk), kolY = kr(E[3] - 1.5, E[1] + 1, dk);   // sepet sapı yakın elde; örerken dirsekte asılı
    const yerX = p[OT] > 0.5 ? 24 : -20, yerY = -20;
    const sepX = kr(kolX, yerX, sy), sepY = kr(kolY, yerY, sy) + 6 * Math.sin(PI * sy);   // hafif yay çizerek iner
    const sepSal = (1 - sy) * (0.12 * Math.sin(f * P2) + 0.05 * Math.sin(t * 1.7) - 0.45 * savur);
    BABAANNE15_ELLER.sepetX = x + sepX * ox; BABAANNE15_ELLER.sepetY = y + (sepY + 12) * olcek;
    // 1) uzak kol + uzak bacak (gövdenin arkasında)
    bacakCiz(p, 12, AY2, true);
    const uzakOnde = p[A2] > 0.9;   // uzak kol öne kalkınca gövdenin önünde görünür
    if (!uzakOnde) kolCiz(p, 4, s2x, s2y, true);
    if (sepetVar && sy > 0.5 && p[OT] < 0.5) sepetCiz(sepX, sepY, sepSal, t);   // yerde, arkada
    // 2) yakın bacak
    bacakCiz(p, 8, AY1, false);
    // 3) gövde: bordo hırka (göğüs yuvarlak, kalçayı örter), siyah şeritli yaka ve ön kapama
    g.save();
    g.translate(J.hx, J.hy); TB_G = gv;
    const nf = Math.sin(t * 2.1) * 0.5;   // nefes: göğüs hafif kabarır
    const et = (poz === 'yuru' || poz === 'yuru_in' ? Math.sin(f * P2 - 0.6) * 1.6 : 0) + 3 * savur;   // hırka eteği salınımı (adımdan biraz geride; dönüşte savrulur)
    g.beginPath();
    M(-12.5, -GOV + 3);                                   // sırt üstü
    Q(-16, -GOV * 0.5, -15 - et * 0.5, 8);     // sırt
    Q(0, 11, 14 - et * 0.5, 7.5);            // etek
    Q(17.5 + nf, -GOV * 0.45, 11 + nf, -GOV + 4); // göğüs
    Q(0, -GOV - 3, -12.5, -GOV + 3);
    g.closePath();
    g.fillStyle = R.hirka; g.fill(); g.lineWidth = 0.9; g.strokeStyle = R.konturHirka; g.stroke();
    // gölge (sırt) ve ışık (göğüs)
    g.beginPath(); M(-11, -GOV + 5); Q(-13, -GOV * 0.5, -12.5, 6); L(-8, 7); Q(-8.5, -GOV * 0.5, -7, -GOV + 3); g.closePath();
    g.fillStyle = R.hirkaG; g.fill();
    tp(6 + nf * 0.5, -GOV * 0.62); oval(TPX, TPY, 3.6, 7, 0.1 + gv * 0.8, R.hirkaA);
    g.strokeStyle = R.hirkaIsik; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); M(-9.5, -GOV + 4); Q(-1, -GOV - 0.5, 8, -GOV + 4); g.stroke();
    // V yaka: koyu bluz görünür + siyah şerit kenarlar
    g.beginPath(); M(2, -GOV + 1); L(9.6 + nf, -GOV + 15); L(10.4 + nf, -GOV + 2.8); g.closePath(); g.fillStyle = R.bluz; g.fill();
    g.strokeStyle = R.serit; g.lineCap = 'round'; g.lineWidth = 2.3;
    g.beginPath(); M(1.5, -GOV + 0.5); L(9.2 + nf, -GOV + 15);                // yaka şeridi
    Q(15.5 + nf * 0.6, -GOV * 0.4, 13 - et * 0.4, 7.8);                   // ön kapama şeridi
    g.stroke();
    // ince kolye (V'nin içinde)
    g.strokeStyle = R.kolye; g.lineWidth = 0.6;
    g.beginPath(); M(3, -GOV + 1.5); Q(6, -GOV + 10, 10 + nf, -GOV + 5); g.stroke();
    tp(7.2 + nf * 0.5, -GOV + 8.3); daire(TPX, TPY, 0.9, R.kolye);
    if (o.mutfak) {
      g.strokeStyle='#ffe2ba';g.lineWidth=1.4;g.beginPath();M(-2,-GOV+2);Q(0,-GOV+10,5,-GOV+13);g.stroke();
      g.beginPath();M(2,-GOV+11);Q(6,-GOV+9,10,-GOV+11);L(12,-14);Q(13,-4,14,6);Q(4,11,-8,7);L(-5,-10);Q(0,-13,2,-GOV+11);g.closePath();
      g.fillStyle='#ffe1b6';g.fill();g.strokeStyle='#bd865f';g.lineWidth=.8;g.stroke();
      g.strokeStyle='#b94e52';g.lineWidth=1.5;g.beginPath();M(-8,4);Q(1,7,13,4);g.stroke();
      g.beginPath();M(0,-9);Q(4,-7,9,-9);L(8,-4);Q(4,-1,1,-4);g.closePath();g.fillStyle='#8caa91';g.fill();
    }
    // etek ucu şeridi
    g.strokeStyle = R.hirkaG; g.lineWidth = 1.2;
    g.beginPath(); M(-12.6, 5); Q(0, 7.6, 11, 4.6); g.stroke();
    g.restore();
    // 4) boyun + baş (göğsün üstünde)
    const bx = J.sx + Math.sin(gv) * 4 + 1.2, by = J.sy - 4;
    uzuv(J.sx + 0.5, J.sy + 2, bx, by, 3.6, R.tenG);
    const ba = p[BS] + (o.bak ? o.bak * 0.12 : 0);
    g.save(); g.translate(bx + Math.sin(ba) * 10, by - Math.cos(ba) * 10 - 2.5); g.rotate(ba * 0.7);
    if (sH !== 1 || mH !== 1) g.scale(sH * mH / mB, 1);   // baş gövdeden önce döner
    basCiz(p, t, ifade, kirp, salin, onH);
    g.restore();
    // 5) öndeki uzak kol (el sallama, gösterme, alkış, sarılma, örgü)
    if (uzakOnde) kolCiz(p, 4, s2x, s2y, true);
    if (p[OR] > 0.5) orguCiz(p, t, sepetVar ? sepX : null, sepY, o.orgu, o.orguRenk, o.orguGizle === true);
    if (p[BT] > 0.5 && o.battaniye !== false) battaniyeCiz(t);
    if (p[GS] > 0.5) yelekCiz(o.yelekRenk || (o.orgu && o.orgu.renk) || R.orgu);
    if (poz === 'yumak_goster') {   // uzak elde gösterilen yumak (sarım çizgileri döner)
      const yx = E[6] + 1, yy = E[7] - 4;
      daire(yx, yy, 5, BA15_YUM && BA15_YUM[0] || R.yumak1, 'rgba(90,60,80,0.45)');
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 0.8;
      const d0 = t * 3;
      g.beginPath(); g.ellipse(yx, yy, 3.4, 1.6, d0, 0, P2); g.stroke();
      g.beginPath(); g.ellipse(yx, yy, 3.2, 1.4, d0 + 1.3, 0, P2); g.stroke();
    }
    // 6) yakın kol en önde; sepet dirsekte
    kolCiz(p, 0, s1x, s1y, false);
    if (poz === 'opucuk' && BA15_PT > 0.55 && BA15_PT < 2) {   // uçan küçük kalp
      const k = (BA15_PT - 0.55) / 1.45, hx = E[2] + 6 + 44 * k, hy = E[3] - 2 - 12 * k + Math.sin(k * 9) * 2.5, r = 4.2 + 1.8 * k;
      g.globalAlpha = k < 0.75 ? 1 : (1 - k) * 4;
      g.beginPath(); g.moveTo(hx, hy + r * 0.9);
      g.bezierCurveTo(hx - r * 1.6, hy - r * 0.2, hx - r * 0.7, hy - r * 1.4, hx, hy - r * 0.5);
      g.bezierCurveTo(hx + r * 0.7, hy - r * 1.4, hx + r * 1.6, hy - r * 0.2, hx, hy + r * 0.9);
      g.fillStyle = '#ff6f8e'; g.fill(); g.globalAlpha = 1;
    }
    if (sepetVar && (sy <= 0.5 || p[OT] >= 0.5)) sepetCiz(sepX, sepY, sepSal, t);
    c.restore();
    g = null;
  }
  const BA15_BOS = { poz: 'dur', yon: 1 };
  const BABAANNE15_ELLER = { onX: 0, onY: 0, arkaX: 0, arkaY: 0 };   // son çizimde iki elin yeri

  // ══════════════════════ ARKADAN TAKİP ══════════════════════
  const BA15_POZLAR = { dur: 1, yuru: 1, el_salla: 1, isaret: 1, or: 1, otur_or: 1, alkis: 1, saril: 1, ort: 1, sasir: 1, sepette: 1, goster: 1, otur_saril: 1, yuru_in: 1, opucuk: 1, yumak_goster: 1 };
  const BA15_TEPKILER = ['el_salla', 'opucuk', 'yumak_goster', 'alkis'];   // dokununca sırayla
  const BA15_TEPKI_SURE = [1.6, 2.0, 1.8, 1.4];
  const BA15_TEPKI_OPT = { ifade: 'mutlu' };
  const BA15_O = { don: 1, yonEski: 1, pozT: 0, yumaklar: null, poz: 'dur', yon: 1, ifade: '', faz: 0, sepet: true, pozB: '', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0, orgu: null, yelekRenk: null, u: NaN, battaniye: undefined };
  let ba15T = 0;
  const BABAANNE15 = {
    st: {
      hazir: false, x: 0, y: 0, vx: 0, yon: 1, poz: 'dur', pozOnce: 'dur', gecis: 1, faz: 0, ifade: '',
      sahip: null, sonPX: NaN, fV: 0, fYon: 1, durSure: 0, bekleT: 0, zorPoz: '', zorT: 0, yuruK: 0, yuruKOnce: 0, derin: 0, bostaT: 0
    },
    sifirla(x, y) {
      const s = this.st;
      s.x = Number.isFinite(x) ? x : 0; s.y = Number.isFinite(y) ? y : 0; s.vx = 0; s.yon = 1; s.poz = 'dur'; s.pozOnce = 'dur'; s.gecis = 1;
      s.faz = 0; s.sahip = null; s.sonPX = NaN; s.fV = 0; s.durSure = 0; s.zorT = 0; s.zorPoz = ''; s.zorOpt = null; s.inK = 0; s.donT = 1; s.yonEski = 1; s.yonBekle = 0; s.pozT = 0; s.gecisSure = 0.34; s.tepkiI = 0; s.yuruK = 0; s.derin = 0; s.bostaT = 0;
      s.hazir = true;
    },
    // kısa poz: babaanne yavaşlar, pozu yapar (or/el_salla/isaret/sasir yürürken de olur).
    // opt (isteğe bağlı, her karede okunur): { ifade, orgu:{renk, boy}, orguRenk, yelekRenk, u, battaniye:false, sepet:false, oksa, yakin }
    poz(ad, sure, opt) {
      if (!BA15_POZLAR[ad]) return false;
      this.st.zorPoz = ad; this.st.zorT = Number.isFinite(sure) ? sn(sure, 0.3, 60) : 2; this.st.zorOpt = opt || null;
      return true;
    },
    devral(kim) { this.st.sahip = kim || true; this.st.vx = 0; return true; },
    // dokununca kısa tepki (konuşmaz): el sallar → öpücük gönderir → sepetten yumak gösterir → gülerek alkışlar (sırayla)
    tepki() {
      const s = this.st;
      if (!s.hazir || s.sahip) return '';
      if (s.zorT > 0 && BA15_TEPKILER.indexOf(s.zorPoz) >= 0 && s.pozT < 0.6) return s.zorPoz;   // üst üste dokunuşta yarıda kesme
      const i = s.tepkiI % BA15_TEPKILER.length; s.tepkiI++;
      this.poz(BA15_TEPKILER[i], BA15_TEPKI_SURE[i], i === 0 || i === 3 ? BA15_TEPKI_OPT : null);
      return BA15_TEPKILER[i];
    },
    birak(kim) {
      const s = this.st;
      if (s.sahip && kim && s.sahip !== kim && s.sahip !== true) return;
      s.sahip = null; s.vx = 0; s.sonPX = NaN; s.bekleT = 0.4;
    },
    pozAyarla(ad) {
      const s = this.st;
      if (ad !== s.poz) {
        s.pozT = 0; s.gecisSure = ad === 'otur_or' || ad === 'otur_saril' || s.poz === 'otur_or' || s.poz === 'otur_saril' || ad === 'saril' || ad === 'ort' ? 0.55 : 0.34; s.pozOnce = s.poz; s.yuruKOnce = s.yuruK; s.poz = ad; s.gecis = 0; }
    },
    adim(dt, P, zeminY) {
      try {
        const s = this.st;
        if (!P || !Number.isFinite(P.x) || !Number.isFinite(P.y)) return;
        if (!s.hazir) this.sifirla(P.x - (P.f === -1 ? -1 : 1) * 100, P.y);
        if (!(dt > 0)) return;
        dt = Math.min(dt, 0.05);
        ba15T += dt;
        s.gecis = Math.min(1, s.gecis + dt / (s.gecisSure || 0.34));
        s.pozT += dt;
        if (s.donT < 1) s.donT = Math.min(1, s.donT + dt / 0.26);
        if (s.sahip) { s.sonPX = P.x; return; }
        const px = P.x;
        const dpx = Number.isFinite(s.sonPX) ? px - s.sonPX : 0; s.sonPX = px;
        s.fV = Math.abs(dpx) > 300 ? 0 : kr(s.fV, dpx / dt, 1 - Math.exp(-dt * 18));   // Feza'nın ani dönüşünü çabuk fark eder
        if (Math.abs(s.x - px) > 2400) { this.sifirla(px - s.fYon * 100, P.y); return; }   // yalnız sahne atlaması
        const fv = s.fV, hareket = Math.abs(fv) > 35;
        if (hareket) { s.fYon = fv > 0 ? 1 : -1; s.durSure = 0; } else s.durSure += dt;
        const d = s.fYon, ara = Math.abs(s.x - px), arkada = (s.x - px) * d < 0;
        let hedef = s.x, vRef = 0, derinH = 0;
        // SIRA HİÇ DEĞİŞMEZ: babaanne Feza'nın hep aynı yanında kalır (yanB). Feza ondan uzaklaşırsa arkasından izler;
        // Feza ona doğru yürürse aynı yöne, Feza'nın hızıyla yürüyerek (gerçek dönüşle) önünden çekilir, aralığı ≥ 90 tutar.
        const yanB = Math.sign(s.x - px) || -d;
        if (hareket || s.durSure < 0.25) {
          const hk = sn(Math.abs(fv) / 250, 0, 1);
          hedef = px + yanB * (arkada ? kr(102, 128, hk) : kr(104, 124, hk)); vRef = fv;
        } else hedef = px + yanB * 100;    // Feza durdu: 100 birim yanında durur ve ona döner
        // Bilbo'ya en az 80: Bilbo hedefin dibindeyse onun da gerisinde dur
        const bX = window.BILBO15 && BILBO15.st && BILBO15.st.hazir !== false && Number.isFinite(BILBO15.st.x) ? BILBO15.st.x : NaN;
        // Pırıl (D) Feza'nın yanında uçar: babaannenin başının hizasındaysa onun da gerisinde dur (yüzler üst üste binmesin)
        if (typeof D !== 'undefined' && D && Number.isFinite(D.x) && Number.isFinite(D.y) && D.y > s.y - 175 && D.y < s.y - 40) {
          const yp = Math.sign(hedef - px) || -d, pArka = (D.x - px) * yp;   // Pırıl Feza'nın babaanne tarafında ne kadar geride
          // yalnız Pırıl'ın Feza'ya göre yerine bakar (kendi hedefine değil) → ileri-geri gidip gelme olmaz
          s.pirilK = pArka > 15 && pArka < 120 ? Math.min(1, (s.pirilK || 0) + dt * 2) : Math.max(0, (s.pirilK || 0) - dt * 0.6);
          s.pirilA = kr(s.pirilA || pArka, pArka, 1 - Math.exp(-dt * 1.5));   // Pırıl'ın yeri yumuşatılmış
          if (s.pirilK > 0) {
            const gap = Math.abs(hedef - px), istek = Math.min(140, Math.max(gap, s.pirilA + 70));
            hedef = px + yp * kr(gap, istek, ym(s.pirilK));
          }
        }
        if (Number.isFinite(bX) && Math.abs(hedef - bX) < 80) { const yb = Math.sign(hedef - bX) || yanB, h2 = bX + yb * 80; if ((h2 - px) * yanB >= 90) hedef = h2; }
        // zorla verilen poz
        let zor = '';
        if (s.zorT > 0) { s.zorT -= dt; zor = s.zorPoz; if (s.zorT <= 0) s.zorPoz = ''; }
        // Feza ona doğru geliyorsa yerinde poz (alkış vb.) beklemez: önce yol açar
        if (zor && hareket && !arkada && ara < 150 && zor !== 'saril' && zor !== 'otur_saril') { s.zorT = 0; s.zorPoz = ''; zor = ''; }
        const yerindePoz = zor && zor !== 'or' && zor !== 'el_salla' && zor !== 'isaret' && zor !== 'sasir' && zor !== 'opucuk' && zor !== 'yumak_goster';
        // sarılma: önce Feza'nın yanına (28 birim) yürür, varınca sarılır (Feza dururken; o.yakin === false ise yerinde)
        const sarilPoz = (zor === 'saril' || zor === 'otur_saril') && !(s.zorOpt && s.zorOpt.yakin === false) && !hareket;
        let vardi = true;
        if (sarilPoz) {
          const yan = Math.sign(s.x - px) || -d;
          hedef = px + yan * 28; vRef = 0;
          vardi = Math.abs(hedef - s.x) < 5 && Math.abs(s.vx) < 25;
        } else if (yerindePoz) { hedef = s.x; vRef = 0; }
        // kritik sönümlü yay (titreşimsiz)
        let err = hedef - s.x;
        if (!hareket && Math.abs(err) < (sarilPoz ? 1.5 : 14)) err = 0;              // küçük kıpırdanma yok
        if (hareket && arkada && err * d < 0 && Math.abs(err) < 30) err = 0;   // geri geri yürümez
        const om = 3.2;
        const vd = vRef + sn(err * om * 0.5, -170, 170);
        let ac = 2 * om * (vd - s.vx);
        if (s.bekleT > 0) { s.bekleT -= dt; ac *= 0.4; }
        ac = arkada ? sn(ac, -800, 600) : sn(ac, -1500, 1500);   // Feza üstüne gelirken çabuk toparlanır
        s.vx = sn(s.vx + ac * dt, -420, 420);
        let nx = s.x + s.vx * dt;
        // Bilbo'ya 80'den fazla kendisi yaklaşmaz
        if (!sarilPoz && Number.isFinite(bX)) { const eskiB = Math.abs(s.x - bX), yeniB = Math.abs(nx - bX); if (yeniB < 80 && yeniB < eskiB) { nx = s.x; s.vx *= 0.5; } }
        // Feza'ya hiç 90'dan yakın olmaz ve yanı değişmez (bilerek yakın sarılma hariç). Zaten yakınsa o aralıktan açılır (ışınlanmaz);
        // Feza hızlı gelirse babaanne de o hızla, küçük hızlı adımlarla yürür.
        if (!sarilPoz && (nx - px) * yanB < 90) {
          // 90'a geri açılır: kare başına en çok 480 birim/sn hızla (ışınlanmadan), ama asla şimdikinden yakına gelmez
          const istek = px + yanB * 90, adm = 480 * dt;
          let yx = s.x + sn(istek - s.x, -adm, adm);
          if ((yx - px) * yanB < (nx - px) * yanB) yx = nx;
          nx = yx; s.vx = (nx - s.x) / dt;
        }
        if (typeof COLS === 'number' && typeof T === 'number') nx = sn(nx, 24, COLS * T - 24);
        if (!sarilPoz && (nx - px) * yanB < 85) derinH = 1;   // yalnız haritanın ucunda gidecek yer yoksa yolun gerisine çekilir
        // yürüyüş fazı kat edilen yoldan (ayak kaymaz): bir adım çifti ≈ 64 birim; hızlanınca adımlar kısalır (küçük hızlı adımlar)
        s.faz = (s.faz + Math.abs(nx - s.x) / (Math.abs(s.vx) > 200 ? 48 : 64)) % 1;
        s.x = nx;
        // yön: yürürken gittiği yöne, dururken Feza'ya
        const yonO = s.yon;
        if (s.donT < 1 || s.yonBekle > 0) { s.yonBekle -= dt; }
        else if (!hareket && Math.abs(hedef - s.x) < 45 && Math.abs(px - s.x) > 10) s.yon = px > s.x ? 1 : -1;   // küçük ayar adımlarında Feza'ya dönük kalır (geri geri iki adım), boşuna dönmez
        else if (Math.abs(s.vx) > 20) s.yon = s.vx > 0 ? 1 : -1;
        else if (Math.abs(s.vx) < 8 && Math.abs(px - s.x) > 10) s.yon = px > s.x ? 1 : -1;
        if (s.yon !== yonO) { s.yonEski = yonO; s.donT = 0; s.yonBekle = 0.12; }
        // zemin: Feza zıplasa da babaanne yerde yürür
        let z = typeof zeminY === 'function' ? zeminY(s.x) : P.y;
        if (!Number.isFinite(z)) z = s.y;
        s.y = Math.abs(z - s.y) > 200 ? z : kr(s.y, z, 1 - Math.exp(-dt * 12));
        s.derin = kr(s.derin, derinH, 1 - Math.exp(-dt * (derinH > s.derin ? 6 : 2.5)));
        // poz seçimi
        const v = Math.abs(s.vx), yuruyor = v > (s.poz === 'yuru' || s.yuruK > 0.5 ? 9 : 18);
        s.yuruK = kr(s.yuruK, yuruyor ? 1 : 0, 1 - Math.exp(-dt * 10));
        let ad, ifade = '';
        if (zor && sarilPoz && !vardi) ad = 'yuru';
        else if (zor) ad = zor;
        else if (yuruyor) {
          // yokuş aşağı inerken dikkatli yürüyüş
          let in_ = false;
          if (typeof zeminY === 'function') { const z2 = zeminY(s.x + s.yon * 14); in_ = Number.isFinite(z2) && z2 - z > 4.5; }
          s.inK = kr(s.inK || 0, in_ ? 1 : 0, 1 - Math.exp(-dt * 6));
          ad = s.inK > 0.5 ? 'yuru_in' : 'yuru';
        }
        else {
          // boşta: önce Feza'ya gülümser, sonra örgüsüne bakıp örer, ara sıra başını kaldırıp gülümser / el sallar
          s.bostaT += dt;
          const c = s.bostaT % 14;
          if (s.bostaT < 2.2) { ad = 'dur'; ifade = 'gulum'; }
          else if (c < 2.2) { ad = 'dur'; ifade = 'mutlu'; }
          else if (c < 8.5) ad = 'or';
          else if (c < 10.5) { ad = 'dur'; ifade = 'gulum'; }
          else if (c < 11.8 && Math.floor(s.bostaT / 14) % 2 === 1) ad = 'el_salla';
          else ad = 'or';
        }
        if (yuruyor) s.bostaT = 0;
        if (ad !== 'yuru' && yuruyor && (ad === 'or' || ad === 'el_salla' || ad === 'isaret' || ad === 'sasir')) { /* üst gövde pozu + yürüyen bacaklar */ }
        this.pozAyarla(ad);
        s.ifade = ifade;
      } catch (e) {
        if (typeof omHataBildir === 'function') { try { omHataBildir('BABAANNE15.adim', e); } catch (_) { /* yut */ } }
      }
    },
    ciz(c) {
      const s = this.st;
      if (!s.hazir || s.sahip || !c) return;
      const k = 1 - 0.11 * ym(s.derin);   // yolun gerisi: biraz küçük ve 13 birim yukarıda; Feza önünden geçer
      const o = BA15_O;
      o.poz = s.poz; o.yon = s.yon; o.ifade = s.ifade; o.faz = s.faz; o.sepet = true;
      o.pozB = s.pozOnce; o.gecis = s.gecis; o.yuruK = s.poz === 'yuru' ? 0 : s.yuruK; o.yuruKB = s.pozOnce === 'yuru' ? 0 : s.yuruKOnce;
      o.bak = 0;
      const zo = s.zorT > 0 && s.poz === s.zorPoz ? s.zorOpt : null;
      o.orgu = zo ? zo.orgu : null; o.yelekRenk = zo ? zo.yelekRenk : null; o.u = zo ? zo.u : NaN;
      o.battaniye = zo ? zo.battaniye : undefined; o.oksa = zo ? !!zo.oksa : false; o.orguRenk = zo ? zo.orguRenk : null; if (zo && zo.sepet === false) o.sepet = false; if (zo && zo.ifade) o.ifade = zo.ifade;
      o.don = s.donT; o.yonEski = s.yonEski; o.pozT = s.pozT;
      o.yumaklar = window.V15 && V15.renkler && V15.renkler.length ? V15.renkler : null;
      babaanne15Ciz(c, s.x, s.y - 13 * ym(s.derin), k, ba15T, o);
      this.sepetX = BABAANNE15_ELLER.sepetX; this.sepetY = BABAANNE15_ELLER.sepetY;
    }
  };
  window.babaanne15Ciz = babaanne15Ciz;
  if (typeof BOLUM_NO!=='undefined' && BOLUM_NO===16) {
    window.mutfakBabaanne16Eller=BABAANNE15_ELLER;
    return;
  }
  window.BABAANNE15 = BABAANNE15;
  window.BABAANNE15_BOY = 126;
  window.BABAANNE15_ELLER = BABAANNE15_ELLER;
})();
