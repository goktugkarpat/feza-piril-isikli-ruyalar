/* babaanne15.js — Bölüm 15 "Babaannemin Yün Ülkesi": Feza'nın babaannesi (çizim + pozlar + Feza'yı ARKADAN takip).
   Klasik betik. Her şey kendi kapalı işlevinin içinde; dışarıya yalnız babaanne15Ciz ve BABAANNE15 açılır.
   Yalnız BOLUM_NO === 15 iken (ya da deneme sayfasında window.BA15_DENEME varken) tanımlanır.

   Model: ayak tabanı ortası (0,0), sağa bakar, yukarı = -y, birim = dünya birimi (olcek 1). Boy ≈ 126 birim (Feza 80, anne 136).
   Görünüş (ebeveynin fotoğrafı): kulak/çene hizasında dalgalı, hacimli gümüş-beyaz kısa saç; geniş sıcak gülümseme, yumuşak yanaklar;
   bordo hırka, yakası ve ön kapaması siyah şeritli; küçük kırmızı küpe; ince kolye; gözlük yok; koyu pantolon, rahat ayakkabı;
   kolunda örgü sepeti (yumaklar + iki şiş). Babaanne KONUŞMAZ: ağzı konuşur gibi açılıp kapanmaz; duygu yüz ve hareketle.

   babaanne15Ciz(c, x, y, olcek, t, o)  — saf çizim. o = { poz, yon:1|-1, ifade, faz, sepet, pozB, gecis, yuruK, bak }
     poz: dur, yuru, el_salla, isaret, or (ayakta/yürürken örer), otur_or (yün pufa oturup örer), alkis, saril, ort, sasir,
          tat (tadına bakar + parmak öpücüğü), cek (iki eliyle ip çeker; ip ucu = BABAANNE15_ELLER.onX/onY),
          otur (sofrada oturup yer; oturak üstü y − o.oturY, varsayılan 26; puf yalnız o.puf === true ise), kahkaha, kokla
     ifade: gulum, mutlu, sasir, sevgi, kahkaha (gözler ^^, açık ağız, 6 Hz omuz sarsıntısı) (verilmezse poza göre seçilir)
     faz: yürüyüş döngüsü (0..1 bir tam adım çifti, kat edilen yoldan) · sepet: false ise sepet çizilmez
     pozB + gecis (0..1): önceki pozdan yumuşak geçiş · yuruK (0..1): üst gövde pozu yürürken (bacaklar yürür)
     Cila (10 Aralık 2026) — hepsi isteğe bağlı, verilmezse kendiliğinden çalışır (B16 dahil):
       ayak basan yürüyüş: duruştaki ayak dünyada sabit, salınımda yay çizer (o.adimBoy varsayılan 64; o.ikYuru === false → eski bacak)
       ikincil hareket (saç, hırka eteği, sepet, küpe, gövde eğimi): x geçmişinden kendi yaylarıyla; o.ruzgar (−1..1) saçı savurur
       bakış: o.bakX/bakY > BABAANNE15.bak(x,y,sn) > Feza'nın başı (320 birimden yakınsa); göz kırpma 2,4–6 sn, %20 çift
       o.sacCicek: saçta yün çiçek (renk) · o.terlikYok: yakın ayakta terlik yok (çorap)
       örgü 2,6 Hz "tık"; sepet V15.renkler + V15.sepet ile dolar (en çok 9 yumak, 6'dan sonra taşan ponpon)
   BABAANNE15 = { sifirla(x,y), adim(dt, P, zeminY), ciz(c), poz(ad, sn, opt), devral(kim), birak(kim), tepki(), st,
                  bak(x, y, sn), sepetHop(renk), sacCicek(renk) }
     Feza'yı 70–130 birim arkadan izler; önüne geçmez, ışınlanmaz; Feza zıplasa da babaanne yerde yürür.
     Feza durunca durur; ara sıra örgüsüne bakar, Feza'ya gülümser, el sallar. Kare başına yeni nesne/dizi üretilmez.
   SES15: yok (Babaanne konuşmaz; yeni Pırıl cümlesi yok). */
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
    kupe: '#e0303a', kupeA: '#ff8f8f', kolye: '#d9b870', corap: '#f3e4d2', corapG: '#c9b29a',
    kivrim: 'rgba(84,16,32,0.34)', kivrimA: 'rgba(255,176,180,0.2)', cicekOrta: '#ffd76a', cicekK: 'rgba(120,60,80,0.45)',
    sis: '#e2c08c', sisG: '#b48955', sisUc: '#9c6b3e', sepetK: '#8a5a30', sepetAO: 'rgba(70,40,20,0.28)',
    sepet: '#d39a5c', sepetG: '#a8723f', sepetA: '#ecc18a',
    yumak1: '#f39ab0', yumak2: '#8fd3c0', yumak3: '#f5c95c',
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
  const KN = 21, KU = 22;                  // kol hedefi (ters kinematik): 0 yok, 1 ağız, 2 karın, 3 önde tutma (ip), 4 öne açık el; yakın / uzak kol
  const KT = 23, KS = 24;                  // kol hedefinin ağırlığı (0 serbest kol … 1 tam hedefte) ve hedef içi ilerleme (ip: uzanma, öpücük: açılma)
  const N = 25;
  let BA15_U = NaN, BA15_PT = 1;   // o.u (ort pozunda indirme miktarı); BA15_PT: pozun başından beri geçen süre (tepki pozları)
  let BA15_YUM = null;             // sepetteki yumak renkleri (V15.renkler ya da o.yumaklar)
  let BA15_SK = 0, BA15_SKV = 0, BA15_SKT = -1;   // sepetin yere inme durumu (0 kolda … 1 yerde; yaylı), hızı ve son çizim zamanı
  let BA15_KAC = 0, BA15_KDER = 0, BA15_KT = -1;  // devralınmışken kaçınma katmanı: yana kayma, arkaya alınma, son zaman
  let BA15_OTY = NaN;              // 'otur': oturağın yüksekliği (o.oturY)
  let TB_G = 0, TPX = 0, TPY = 0;  // gövde bükümü: bel az, göğüs çok eğilir
  const PA = new Float64Array(N), PB = new Float64Array(N), PW = new Float64Array(N);
  // tekrar edilemeyen ama sıralı "rastgele": n'inci değer hep aynı (göz kırpma aralıkları)
  const hs = n => { const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };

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

  // ── AYAK BASAN YÜRÜYÜŞ ──
  // Faz kat edilen yoldan ilerlediği için ayağın yeri fazdan analitik hesaplanır (durum tutulmaz, her çağıranda aynı):
  // bir adım çifti (faz 0→1) = S birim yol. Her ayak yarım döngü duruşta (dünyada sabit), yarım döngü salınımda.
  // Duruş: topuk teması (burun yukarıda, topuk çevresinde iner) → düz taban → parmakla itiş (topuk kalkar, burun ucu çevresinde döner).
  // Ayakkabı çizimi: pivot F = bilek + (0, 2.5); topuk F + (−4.5, 3.5), burun ucu F + (8, 3.5); düz basışta taban y = 0.
  const AY_TOPUK = -4.5, AY_BURUN = 8, AY_TABAN = 3.5, AY_PIV = 2.5;
  const DUR_A = 0.18, DUR_C = 0.62, AY_VURUS = 0.3, AY_ITIS = 0.35;   // evre sınırları; topuk vuruşu ve itişte taban eğimi (+ burun yukarı)
  const AYK = { x: 0, y: 0, a: 0 };   // ayak hesabının çıktısı: bilek (x, y) ve taban eğimi
  const adimH0 = S => 10 - (64 - S) * 0.1875;   // topuğun yere değdiği yerel x (adım boyuna göre; iki uçta da bacak rahat yetişir)
  function ayakDurus(u, S) {   // u 0..1 duruş ilerlemesi
    const hx = adimH0(S) - S * 0.5 * u;   // topuk dünyada sabit → yerelde geriye kayar
    let fx, fy, a = 0;
    if (u < DUR_A) {
      a = AY_VURUS * (1 - ym(u / DUR_A));
      const c = Math.cos(a), s = Math.sin(a);
      fx = hx - (AY_TOPUK * c + AY_TABAN * s); fy = AY_TOPUK * s - AY_TABAN * c;
    } else if (u <= DUR_C) { fx = hx - AY_TOPUK; fy = -AY_TABAN; }
    else {
      a = -AY_ITIS * ym((u - DUR_C) / (1 - DUR_C));
      const c = Math.cos(a), s = Math.sin(a), bx = hx + AY_BURUN - AY_TOPUK;
      fx = bx - (AY_BURUN * c + AY_TABAN * s); fy = AY_BURUN * s - AY_TABAN * c;
    }
    AYK.x = fx; AYK.y = fy - AY_PIV; AYK.a = a;
  }
  function ayakSalinim(u, S, Sb, lift) {   // önceki duruşun sonundan (Sb) bu yarım döngünün basma noktasına (S), yay çizerek
    ayakDurus(1, Sb); const x0 = AYK.x, y0 = AYK.y, a0 = AYK.a;
    ayakDurus(0, S); const x1 = AYK.x, y1 = AYK.y, a1 = AYK.a;
    // Hermite: uçlarda yerel hız −S/2 → dünyada 0 (ayak yumuşak kalkar, yumuşak konar; kayma yok)
    const u2 = u * u, u3 = u2 * u, m = -S * 0.5;
    AYK.x = (2 * u3 - 3 * u2 + 1) * x0 + (u3 - 2 * u2 + u) * m + (3 * u2 - 2 * u3) * x1 + (u3 - u2) * m;
    AYK.y = kr(y0, y1, ym(u)) - lift * Math.sin(PI * u);
    AYK.a = kr(a0, a1, ym(u));
  }
  // İki bacak: yakın (L1) faz f, uzak (L2) f + .5. k: karışım (0 eski poz … 1 tam yürüyüş). hEk: kalça ek alçalması.
  // Kalça: topuk vuruşunda 1,2 alçalır, duruşun ortasında .6 yükselir (temel 1 birim dizler hafif kırık).
  const YB = new Float64Array(7);
  function ikYuru(p, f, k, S, Sb, lift, hEk) {
    f = ((f % 1) + 1) % 1;
    YB[0] = p[L1]; YB[1] = p[L1K]; YB[2] = p[L2]; YB[3] = p[L2K]; YB[4] = p[AY1]; YB[5] = p[AY2]; YB[6] = p[H];
    p[H] = 1.3 + 0.9 * Math.cos(f * PI * 4) + hEk;
    for (let i = 0; i < 2; i++) {
      const fi = i ? (f + 0.5) % 1 : f;
      if (fi < 0.5) ayakDurus(fi * 2, S); else ayakSalinim(fi * 2 - 1, S, Sb, lift);
      if (i) { ikBacak(p, L2, L2K, AYK.x, AYK.y); p[AY2] = AYK.a; } else { ikBacak(p, L1, L1K, AYK.x, AYK.y); p[AY1] = AYK.a; }
    }
    if (k < 1) {
      p[L1] = kr(YB[0], p[L1], k); p[L1K] = kr(YB[1], p[L1K], k); p[L2] = kr(YB[2], p[L2], k); p[L2K] = kr(YB[3], p[L2K], k);
      p[AY1] = kr(YB[4], p[AY1], k); p[AY2] = kr(YB[5], p[AY2], k); p[H] = kr(YB[6], p[H], k);
    }
    p[G] = kr(p[G], 0.06, k);
  }
  // adım boyu (bu yarım döngü / önceki yarım döngü) ve ters kinematik açık mı: babaanne15Ciz her çağrıda o'dan yazar
  let YS = 64, YSB = 64, YIK = true;
  // dururken ayaklar: çağıran yerel bilek x'lerini verirse (o.ayakX1/X2, kaldırma o.ayakL1/L2) ayakta duran pozların bacakları oraya basar
  let AYX1 = NaN, AYX2 = NaN, AYL1 = 0, AYL2 = 0;
  const DUR_BACAK = { dur: 1, el_salla: 1, isaret: 1, or: 1, alkis: 1, sasir: 1, goster: 1, opucuk: 1, yumak_goster: 1, kahkaha: 1, tat: 1 };
  function durAyak(p) {
    const x1 = sn(AYX1, -11, 11), x2 = sn(AYX2, -11, 11), mx = Math.max(Math.abs(x1), Math.abs(x2));
    p[H] = Math.max(p[H], 40.25 - Math.sqrt(39.9 * 39.9 - mx * mx) - Math.min(AYL1, AYL2) * 0.3);   // bacak yetişsin (ayak havada kalmasın)
    ikBacak(p, L1, L1K, x1, -AB - AYL1); ikBacak(p, L2, L2K, x2, -AB - AYL2);
    p[AY1] = AYL1 * 0.06; p[AY2] = AYL2 * 0.06;
  }
  function bacakYuru(p, f, k, lift, hEk) { if (YIK) ikYuru(p, f, k, YS, YSB, lift, hEk); else yuruBacak(p, f, k); }
  // örgü şişleri: 2,6 Hz'de çaprazlanır, her "tık"ta 60 ms durur (1 = çapraz, tık anı)
  function orguS(t) { const u = ((t * 2.6) % 1 + 1) % 1; return u < 0.156 ? 1 : Math.cos(P2 * (u - 0.156) / 0.844); }
  function pozUret(p, ad, t, f, yuruK) {
    temel(p);
    const nefes = Math.sin(t * 2.1);
    p[H] = nefes * 0.35;
    const lift = YS < 56 ? 4 : 5;   // salınımda ayak yüksekliği (hızlı küçük adımlarda daha alçak)
    switch (ad) {
      case 'yuru': {
        bacakYuru(p, f, 1, lift, 0);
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
        const s = orguS(t);
        p[A1] = 0.45 + 0.07 * s; p[A1E] = 1.75 - 0.08 * s;
        p[A2] = 0.25 - 0.07 * s; p[A2E] = 1.95 + 0.08 * s;
        p[OR] = 1; p[BS] = 0.28 + 0.03 * Math.sin(t * 1.3); p[G] = 0.05;
        break;
      }
      case 'otur_or': {
        const s = orguS(t);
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
        const s = orguS(t);
        p[A1] = 0.45 + 0.07 * s; p[A1E] = 1.75 - 0.08 * s; p[A2] = 0.25 - 0.07 * s; p[A2E] = 1.95 + 0.08 * s;
        p[OR] = 1; p[BS] = 0.22 + 0.05 * Math.sin(t * 0.9); p[G] = 0.03 + 0.02 * Math.sin(t * 0.8);
        break;
      }
      case 'yuru_in': {   // yokuş aşağı dikkatli yürüyüş: alçak adım, dizler kırık, geriye hafif yaslanır, boştaki kolla denge
        if (YIK) bacakYuru(p, f, 1, 3, 2);
        else { yuruBacak(p, f, 1); p[L1] *= 0.65; p[L2] *= 0.65; p[L1K] += 0.18; p[L2K] += 0.18; p[H] += 2; }
        p[G] = -0.08;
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
      case 'tat': {   // kaşığı/lokmayı ağzına götürür, gözleri kapalı "mmm" diye çiğner, sonra parmaklarını öpüp öne açar (döngü 2,2 sn)
        const u = BA15_PT % 2.2, ac = ym((u - 1.2) / 0.3);
        p[KN] = 4; p[KT] = ym(u / 0.45) * (1 - ym((u - 1.9) / 0.3)); p[KS] = ac; p[EA] = ac > 0.3 ? 1 : 0;
        p[A1] = 0.25; p[A1E] = 0.5; p[A2] = -0.04; p[A2E] = 0.22; p[SD] = 1;
        p[BS] = -0.06 + 0.05 * Math.sin(t * 9) * p[KT] * (1 - ac) - 0.08 * ac; p[G] = 0.02 - 0.03 * ac;
        break;
      }
      case 'cek': {   // ipi iki eliyle tutar, geriye yaslanarak ritimle çeker (olta / halat); ip ucu = yakın elin yeri
        const c = 0.5 + 0.5 * Math.sin(t * 8.8);   // ~1,4 Hz çekiş
        p[KN] = 3; p[KU] = 3; p[KT] = 1; p[KS] = 1 - 0.55 * c;
        p[G] = -0.1 - 0.1 * c; p[H] += 2.5 + 0.8 * c; p[BS] = 0.1 + 0.06 * c; p[EA] = 0; p[SD] = 1;
        ikBacak(p, L1, L1K, 13, -AB); ikBacak(p, L2, L2K, -10, -AB); p[AY1] = 0.18; p[AY2] = 0;
        break;
      }
      case 'otur': {   // sofrada oturur (oturak üstü y = −o.oturY), ara sıra lokmayı ağzına götürüp keyifle çiğner
        const oy = Number.isFinite(BA15_OTY) ? sn(BA15_OTY, 8, 40) : 26;
        p[H] = 46 - oy - 4 + nefes * 0.3; p[G] = 0.05;
        ikBacak(p, L1, L1K, 25, -AB); ikBacak(p, L2, L2K, 19, -AB); p[AY1] = 0; p[AY2] = 0;
        const u = BA15_PT % 2.6, ag = ym((u - 0.8) / 0.4) * (1 - ym((u - 1.7) / 0.4));
        p[KN] = 1; p[KT] = ag; p[A1] = 1.2; p[A1E] = 0.75; p[EA] = 0;
        p[A2] = 0.95; p[A2E] = 0.9; p[SY] = 1; p[BS] = 0.12 - 0.12 * ag;
        break;
      }
      case 'kahkaha': {   // eli karnında katıla katıla güler: başı geride, gövde öne-arkaya sarsılır (ifade kendiliğinden 'kahkaha')
        const s = Math.sin(t * 3.4);
        p[KN] = 2; p[KT] = 1; p[EA] = 1; p[SD] = 1;
        p[A2] = 0.55 + 0.12 * s; p[A2E] = 1.25; p[G] = -0.02 + 0.07 * s; p[BS] = -0.2 + 0.05 * s; p[H] += 0.6 * Math.abs(s);
        break;
      }
      case 'kokla':   // öne eğilip çiçeği koklar: gözler kapalı, yakın elde çiçek burnuna doğru
        p[G] = 0.38; p[H] = 3 + nefes * 0.3; ikBacak(p, L1, L1K, 8, -AB); ikBacak(p, L2, L2K, -8, -AB);
        p[A1] = 1.15; p[A1E] = 1.05; p[EA] = 0; p[A2] = -0.1; p[A2E] = 0.3; p[BS] = 0.25 + 0.03 * Math.sin(t * 2.5); p[SD] = 1;
        break;
    }
    if (DUR_BACAK[ad] && Number.isFinite(AYX1) && Number.isFinite(AYX2)) durAyak(p);
    if (yuruK > 0 && ad !== 'yuru' && ad !== 'yuru_in' && ad !== 'otur_or' && ad !== 'otur_saril' && ad !== 'saril' && ad !== 'sepette' && ad !== 'ort' && ad !== 'otur') bacakYuru(p, f, yuruK, lift, 0);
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
    // rahat ayakkabı (terliği Bilbo kaptıysa yakın ayakta krem çorap)
    g.save(); g.translate(ax, ay + 2.5); g.rotate(-p[iAy]);
    g.beginPath(); g.moveTo(-4.5, 3.5); g.quadraticCurveTo(-5.5, -3, 0, -3.5); g.quadraticCurveTo(7, -3, 9, 1.5); g.quadraticCurveTo(9.5, 3.5, 7, 3.5); g.closePath();
    if (!uzak && BA15_CORAP) {
      g.fillStyle = R.corap; g.fill(); g.lineWidth = 0.7; g.strokeStyle = R.corapG; g.stroke();
    } else {
      g.fillStyle = uzak ? R.aykG : R.ayk; g.fill(); g.lineWidth = 0.7; g.strokeStyle = R.konturAyk; g.stroke();
      g.fillStyle = R.taban; g.fillRect(-4.3, 2.6, 13, 1.2);
    }
    g.restore();
  }
  let BA15_CORAP = false;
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
    const dx = (wx - ex) / OK, dy = (wy - ey) / OK;
    if (!uzak) {   // dirsekte yumuşak kıvrım gölgesi (dikiş/doku yok): kolun iç yanında kısa koyu yay
      const ux = (ex - sx) / UK, uy = (ey - sy) / UK, nx = ux + dx, ny = uy + dy, nl = Math.hypot(nx, ny) || 1;
      const ix = -ny / nl, iy = nx / nl, k = (ux * dy - uy * dx) > 0 ? 1 : -1;   // iç yan: kolun büküldüğü taraf
      g.strokeStyle = R.kivrim; g.lineWidth = 1.1; g.lineCap = 'round';
      g.beginPath(); g.moveTo(ex - ux * 3 + ix * k * 1.6, ey - uy * 3 + iy * k * 1.6);
      g.quadraticCurveTo(ex + ix * k * 3.2, ey + iy * k * 3.2, ex + dx * 3 + ix * k * 1.6, ey + dy * 3 + iy * k * 1.6); g.stroke();
    }
    // manşet (siyah şerit)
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
    const ri = h * 0.78, rx = ri * (uzak ? 0.72 : 0.86), ix = cx + w * 0.12 + GBX, iy = cy + 0.25 + GBY;   // GBX/GBY: bakış (≤ 1,1)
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
    // yanaklar (kahkahada yukarı itilip büyür)
    const kah = ifade === 'kahkaha';
    const sev = ifade === 'sevgi' ? 1.25 : kah ? 1.35 : 1;
    oval(10, 5.2, 3 * sev, 2 * sev, 0, R.yanak); oval(10, 5.2, 1.8 * sev, 1.2 * sev, 0, R.yanak);
    oval(-1.2, 5.2, 2.7 * sev, 1.9 * sev, 0, R.yanak); oval(-1.2, 5.2, 1.6 * sev, 1.1 * sev, 0, R.yanak);
    // burun (küçük, sevimli)
    g.beginPath(); g.moveTo(5.6, 0.5); g.quadraticCurveTo(7.6, 3.2, 5.2, 3.6); g.lineWidth = 1.1; g.strokeStyle = R.tenG; g.lineCap = 'round'; g.stroke();
    // gözler
    const gx1 = 0.2, gx2 = 10.2, gy = -1.2;
    const kapali = ifade === 'mutlu' || ifade === 'sevgi' || kah || kirp;
    g.lineCap = 'round';
    if (kapali) {
      g.strokeStyle = R.goz; g.lineWidth = kah ? 2.2 : 1.9;
      const bk = ifade === 'sevgi' || (kirp && ifade !== 'mutlu' && !kah) ? 1 : kah ? -1.35 : -1;   // sevgi: aşağı kavis; mutlu: ^ ^; kahkaha: sıkı ^ ^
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
    } else if (kah) {   // kahkaha: kocaman açık ağız (üstte diş sırası, altta dil), çene sarsıntıyla hafifçe iner
      const ac = 7.4 + 0.9 * Math.abs(Math.sin(t * 37.7));
      g.beginPath(); g.moveTo(mx - 5.4, my - 1.2); g.quadraticCurveTo(mx, my + ac, mx + 5.2, my - 1.4); g.quadraticCurveTo(mx, my - 0.2, mx - 5.4, my - 1.2);
      g.fillStyle = R.agiz; g.fill();
      oval(mx + 0.2, my + ac * 0.27, 2.4, 1.05, 0, R.dil);
      g.beginPath(); g.moveTo(mx - 4.6, my - 0.9); g.quadraticCurveTo(mx, my + 1.3, mx + 4.4, my - 1.1); g.quadraticCurveTo(mx, my - 0.1, mx - 4.6, my - 0.9);
      g.fillStyle = R.dis; g.fill();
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
    // saçta yün çiçek (bahçede kokladığı tomurcuk; rüyanın sonuna kadar): beş tombul yaprak + sarı orta
    if (SAC_CICEK) {
      g.save(); g.translate(-8.2, -15.2); g.rotate(-0.35);
      for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; daire(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 1.9, SAC_CICEK, R.cicekK); }
      for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; daire(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 1.55, SAC_CICEK, false); }
      daire(0, 0, 1.5, R.cicekOrta, R.cicekK); daire(0.4, -0.4, 0.6, R.sacA, false);
      g.restore();
    }
    // küpe: kulak memesinden sarkan küçük kırmızı boncuk, kendi yayıyla sallanır (yürüyüş, dönüş, duruş)
    const ka = sn(YAY.kupe + 0.12 * salin, -0.9, 0.9), kpx = -5 + Math.sin(ka) * 1.9, kpy = 8.5 + Math.cos(ka) * 1.9;
    g.strokeStyle = R.kolye; g.lineWidth = 0.45; g.beginPath(); g.moveTo(-5, 8.3); g.lineTo(kpx, kpy); g.stroke();
    daire(kpx, kpy, 1.2, R.kupe, false); daire(kpx + 0.35, kpy - 0.4, 0.42, R.kupeA, false);
  }
  let SAC_CICEK = null, GBX = 0, GBY = 0;

  // ── ÖRGÜ SEPETİ ──
  // Hasır gövde + yumaklar bir kez önbellek tuvaline pişirilir (yalnız içerik değişince yeniden); karede tek drawImage.
  // En üstteki yumak canlı çizilir: örgü ipi ondan çıkar, şiş her "tık"ta çekince .15 sn titreyip biraz döner.
  // Sepet dolar: yumak sayısı min(9, 3 + V15.renkler + V15.sepet); 6 ve üstünde tepede taşan bir ponpon.
  const SEPET_OL = 1.3;                                       // sepet bu turda 1,3 kat iri
  const SEP_PX = 6, SEP_X0 = -12, SEP_Y0 = -9, SEP_W = 24, SEP_H = 31;   // önbellek: birim başına piksel ve sepet yerel kutusu (sap noktası 0,0)
  // 9 yumak yuvası (sepet yerel x, y, r): ilk üçü eski üçlü düzen; sonrakiler yanlara ve üste yığılır
  const SEP_YUVA = [-3.7, 8.2, 3.5, 2.9, 8.5, 3.3, -0.3, 6.0, 3.0, -6.4, 8.0, 2.7, 6.4, 8.2, 2.7,
    -3.3, 4.6, 2.9, 3.3, 4.8, 2.8, 0.3, 2.4, 2.9, -0.6, 0.2, 2.5];
  const SEP_VARS = ['#f39ab0', '#8fd3c0', '#f5c95c', '#b9a3dc', '#ffb38a', '#9cc8f0'];   // renk bilinmezse sırayla
  const SEP_HOP = [];                                         // sepetHop(renk) ile gelen renkler (en çok 9)
  let SEP_C = null, SEP_IMZ = -1, SEP_PT = -9, SEP_TEKRAR = 0, SEP_N = 3, SEP_IPX = 0, SEP_IPY = 0, AYNA = 1;
  let BA15_SONRENK = null;                                    // V15.renkler'in son rengi (örgü parçası)
  const ORG = { n: -1, titT: -9, don: 0 };                    // şiş tıkları: sepet yumağının titremesi ve dönüşü
  const YO = { don: 0, ez: 0, uc: 0, hale: 1, tohum: 0, lod: 'k' }, PO = { sx: 1, sy: 1, don: 0, hale: 1, lod: 'k' };
  function sepetRenk(i) {
    const L = BA15_YUM, n = L ? L.length : 0;
    if (i < n) return L[i];
    const h = i - n;
    return h < SEP_HOP.length ? SEP_HOP[h] : SEP_VARS[i % SEP_VARS.length];
  }
  // yumak: YD15 varsa iplik sarımlı, lif hâleli gerçek yumak; ışık hep dünyanın sağ üstünden (aynalı çizimde yerinde çevrilir)
  function yumakCiz(x, y, r, renk, don, tohum) {
    if (window.YD15 && YD15.yumak) {
      YO.don = don; YO.tohum = tohum;
      if (AYNA < 0) { g.save(); g.translate(x, y); g.scale(-1, 1); YD15.yumak(g, 0, 0, r, renk, YO); g.restore(); }
      else YD15.yumak(g, x, y, r, renk, YO);
    } else {
      daire(x, y, r, renk, 'rgba(90,60,80,0.4)');
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 0.7;
      g.beginPath(); g.arc(x, y, r * 0.62, -2.4 + don, -0.6 + don); g.stroke();
    }
  }
  function ponponCiz(x, y, r, renk) {
    if (window.YD15 && YD15.ponpon) YD15.ponpon(g, x, y, r, renk, PO);
    else { daire(x, y, r, renk, 'rgba(90,60,80,0.35)'); daire(x + r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,0.3)', false); }
  }
  // sepetteki yumak sayısı; içerik değiştiyse önbelleği yeniden pişirir (YD15 sprite'ları hazır olsun diye 1 ve 3 sn sonra bir kez daha)
  function sepetHazirla(t) {
    const V = window.V15, rl = V && V.renkler ? V.renkler.length : 0, sp = V && Number.isFinite(V.sepet) ? Math.max(0, V.sepet) : 0;
    BA15_SONRENK = rl ? V.renkler[rl - 1] : null;
    const n = Math.min(9, 3 + rl + sp);
    const imz = n * 100000 + (BA15_YUM ? BA15_YUM.length : 0) * 100 + SEP_HOP.length;
    const dt = t - SEP_PT;
    if (imz !== SEP_IMZ || !SEP_C || (SEP_TEKRAR > 0 && (dt > (SEP_TEKRAR === 2 ? 1 : 3) || dt < 0))) {
      if (imz !== SEP_IMZ || !SEP_C) SEP_TEKRAR = 2; else SEP_TEKRAR--;
      SEP_IMZ = imz; SEP_PT = t; SEP_N = n;
      sepetPisir(n);
    }
    return SEP_N;
  }
  function sepetPisir(n) {
    const w = SEP_W * SEP_PX, h = SEP_H * SEP_PX;
    if (!SEP_C) { SEP_C = document.createElement('canvas'); SEP_C.width = w; SEP_C.height = h; }
    const c = SEP_C.getContext('2d'), eskiG = g, eskiA = AYNA;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
    c.setTransform(SEP_PX, 0, 0, SEP_PX, -SEP_X0 * SEP_PX, -SEP_Y0 * SEP_PX);
    g = c; AYNA = 1;
    try {
      if (window.YD15 && YD15.isitIste) for (let i = 0; i < n; i++) YD15.isitIste(['yumak', sepetRenk(i), 'k', i % 3]);
      // ahşap şişler (yumakların arkasında, topuzlu uçlar dışarıda)
      uzuv(-2, 8, -8, -3, 0.75, R.sis, R.sisG); daire(-8.3, -3.6, 1.3, R.sisUc, R.sisG);
      uzuv(1.5, 8, 6, -4, 0.75, R.sis, R.sisG); daire(6.3, -4.6, 1.3, R.sisUc, R.sisG);
      for (let i = 0; i < n - 1; i++) yumakCiz(SEP_YUVA[i * 3], SEP_YUVA[i * 3 + 1], SEP_YUVA[i * 3 + 2], sepetRenk(i), i * 1.7, i);
      // hasır gövde: dikmeler + aralarından geçen örgü sıraları (sepet örgüsü; kumaş değil), altta yumuşak gölge
      g.beginPath(); g.moveTo(-9, 9); g.lineTo(9, 9); g.lineTo(7.2, 19); g.quadraticCurveTo(0, 20.6, -7.2, 19); g.closePath();
      g.fillStyle = R.sepet; g.fill();
      g.save(); g.clip();
      g.strokeStyle = R.sepetG; g.lineWidth = 0.55; g.lineCap = 'round';
      for (let x = -8; x <= 8.1; x += 2.3) { g.beginPath(); g.moveTo(x, 9); g.lineTo(x * 0.82, 20.5); g.stroke(); }
      for (let r = 0; r < 4; r++) {
        const yy = 10.9 + r * 2.3, k = 1 - r * 0.045;
        for (let j = 0; j < 8; j++) {
          const x0 = (-9.2 + j * 2.3) * k, x1 = x0 + 2.3 * k, al = (j + r) % 2 === 0;
          g.strokeStyle = al ? R.sepetA : R.sepetG; g.lineWidth = al ? 1.5 : 1.1;
          g.beginPath(); g.moveTo(x0 + 0.35, yy); g.quadraticCurveTo((x0 + x1) / 2, yy + (al ? -0.55 : 0.45), x1 - 0.35, yy); g.stroke();
        }
      }
      oval(0, 21, 10, 3.6, 0, R.sepetAO);
      g.restore();
      g.lineWidth = 0.8; g.strokeStyle = R.sepetK;
      g.beginPath(); g.moveTo(-9, 9); g.lineTo(-7.2, 19); g.quadraticCurveTo(0, 20.6, 7.2, 19); g.lineTo(9, 9); g.stroke();
    } finally { g = eskiG; AYNA = eskiA; }
  }
  // sepetin içindeki canlı üst yumağın (örgü ipinin çıktığı yer) model koordinatı
  function sepetIpNoktasi(x, y, sal) {
    const j = (SEP_N - 1) * 3, lx = SEP_YUVA[j] * SEPET_OL, ly = (SEP_YUVA[j + 1] - SEP_YUVA[j + 2] * 0.6) * SEPET_OL;
    const c = Math.cos(sal), s = Math.sin(sal);
    SEP_IPX = x + lx * c - ly * s; SEP_IPY = y + lx * s + ly * c;
  }
  // örgü sepeti: (x,y) sapın tutunduğu nokta
  function sepetCiz(x, y, sal, t, orer) {
    const n = SEP_N, j = (n - 1) * 3;
    g.save(); g.translate(x, y); g.rotate(sal); g.scale(SEPET_OL, SEPET_OL);
    const ez = sn(YAY.hop, -1, 1.2) * 0.22;   // sepetHop: ezilip yaylanır (alttan)
    if (ez) { g.translate(0, 19); g.scale(1 + ez * 0.7, 1 - ez); g.translate(0, -19); }
    g.save(); if (AYNA < 0) g.scale(-1, 1);
    if (SEP_C) g.drawImage(SEP_C, SEP_X0, SEP_Y0, SEP_W, SEP_H);
    g.restore();
    // canlı üst yumak: şiş tıkında .15 sn titrer ve biraz döner
    const jt = t - ORG.titT, tit = orer && jt >= 0 && jt < 0.15 ? Math.sin(jt * 70) * 0.55 * (1 - jt / 0.15) : 0;
    const br = SEP_YUVA[j + 2];
    yumakCiz(SEP_YUVA[j] + tit, SEP_YUVA[j + 1] - Math.abs(tit) * 0.4, br, sepetRenk(n - 1), ORG.don, n - 1);
    if (n >= 6) ponponCiz(0.4, SEP_YUVA[j + 1] - br - 1.4, 2.3, sepetRenk(n + 2));
    // ön kenar (taşan yumağın altını örter) + sap
    g.lineCap = 'round';
    g.strokeStyle = R.sepetG; g.lineWidth = 2.1; g.beginPath(); g.moveTo(-9.1, 9.2); g.lineTo(9.1, 9.2); g.stroke();
    g.strokeStyle = R.sepetA; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-8.6, 8.8); g.lineTo(8.6, 8.8); g.stroke();
    g.beginPath(); g.moveTo(-7.4, 9.4); g.quadraticCurveTo(0, -3, 7.4, 9.4); g.lineWidth = 1.7; g.strokeStyle = R.sepetG; g.stroke();
    g.beginPath(); g.moveTo(-6.6, 8.2); g.quadraticCurveTo(0, -2.2, 6.6, 8.2); g.lineWidth = 0.55; g.strokeStyle = R.sepetA; g.stroke();
    g.restore();
  }
  // örgü: iki ahşap şiş (ellerde), şişlerden sarkan örgü parçası (kendi kendine örerken 1,5 sn'de bir sıra uzar), sepetteki yumaktan bükümlü ip
  function orguCiz(p, t, ipVar, orgu, orguRenk, gizle) {
    const x1 = E[2], y1 = E[3], x2 = E[6], y2 = E[7];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const s = orguS(t), sw = Math.sin(t * 2.3) * 0.9;   // şiş tıkırtısı / parçanın yumuşak salınımı
    const boyVar = !!(orgu && Number.isFinite(orgu.boy));
    const boy = boyVar ? sn(orgu.boy, 0, 1) : 0.15;
    const renk = orguRenk || (orgu && orgu.renk) || BA15_SONRENK || R.orgu;
    const sira = boyVar ? 0 : Math.floor(t / 1.5) % 6;   // sınırlı döngü: 6 sırada başa döner
    const L = 8 + boy * 26 + sira * 2.4, w = 6 + boy * 5;
    if (!gizle) {
      g.beginPath();
      g.moveTo(mx - w, my - 1); g.lineTo(mx + w, my - 1.5);
      g.quadraticCurveTo(mx + w + 1 + sw, my + L * 0.6, mx + w - 1 + sw * 1.5, my + L);
      g.lineTo(mx - w + 1 + sw * 1.5, my + L + 0.5); g.quadraticCurveTo(mx - w - 1 + sw, my + L * 0.55, mx - w, my - 1);
      g.fillStyle = renk; g.fill(); g.lineWidth = 0.7; g.strokeStyle = 'rgba(60,40,60,0.45)'; g.stroke();
      // örgü dokusu (yün nesnesi): iri V ilmekleri, her birinde koyu kenar + açık bacak
      const satir = Math.max(2, Math.floor(L / 3.4));
      for (let k = 0; k < 2; k++) {
        g.strokeStyle = k ? 'rgba(255,255,255,0.42)' : 'rgba(60,30,50,0.18)'; g.lineWidth = k ? 0.75 : 1.1;
        g.beginPath();
        for (let i = 0; i < satir; i++) {
          const yy = my + 1.8 + i * 3.4 + (k ? 0 : 0.4), kx = sw * 1.5 * (i / satir);
          for (let j = -w + 2; j < w - 1; j += 3.2) { g.moveTo(mx + j + kx, yy); g.lineTo(mx + j + 1.6 + kx, yy + 1.8); g.lineTo(mx + j + 3.2 + kx, yy); }
        }
        g.stroke();
      }
    }
    // bükümlü ip: örgüden sepetteki yumağa (sarkarak)
    if (ipVar) {
      const ax = mx + 4, ay = my + L - 1, cx = (ax + SEP_IPX) / 2 + 4, cy = Math.max(ay, SEP_IPY) + 8;
      if (window.YD15 && YD15.ip) YD15.ip(g, ax, ay, cx, cy, SEP_IPX, SEP_IPY, 1.05, renk, null);
      else { g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(cx, cy, SEP_IPX, SEP_IPY); g.strokeStyle = renk; g.lineWidth = 0.9; g.stroke(); }
    }
    // şişler: biri yukarı-öne, öteki çapraz; her tıkta çaprazlanıp bir an durur
    const a1 = -0.9 + 0.2 * s, a2 = -2.1 - 0.2 * s;
    uzuv(x1 - Math.cos(a1) * 5, y1 - Math.sin(a1) * 5, x1 + Math.cos(a1) * 13, y1 + Math.sin(a1) * 13, 0.75, R.sis, R.sisG);
    daire(x1 - Math.cos(a1) * 5, y1 - Math.sin(a1) * 5, 1.3, R.sisUc);
    uzuv(x2 - Math.cos(a2) * 5, y2 - Math.sin(a2) * 5, x2 + Math.cos(a2) * 13, y2 + Math.sin(a2) * 13, 0.75, R.sis, R.sisG);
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

  // ── İKİNCİL HAREKET: 1B sönümlü yaylar (v += (−k·x − d·v + F)·dt; x += v·dt) ──
  // Girdi çizim çağrısının x geçmişidir (ivme), dönüş savrulması ve adım vuruşu; her çağıranda (B16 dahil) kendiliğinden çalışır.
  // Aynı karede ikinci bir çizim (aynı t) durumu ilerletmez.
  const YAY = { t: NaN, x: 0, v: 0, a: 0, f: 0, sac: 0, sacV: 0, etek: 0, etekV: 0, sep: 0, sepV: 0, sepY: 0, sepYV: 0,
    kupe: 0, kupeV: 0, egim: 0, egimV: 0, hop: 0, hopV: 0 };
  function yay1(ad, adV, k, d, F, h) { const v = YAY[adV] + (-k * YAY[ad] - d * YAY[adV] + F) * h; YAY[adV] = v; YAY[ad] += v * h; }
  function yayGuncelle(x, t, yon, f, ruz, yuruyor) {
    const dt = t - YAY.t;
    if (dt === 0) return;
    if (!(dt > 0) || dt > 0.25 || Math.abs(x - YAY.x) > 150) { YAY.t = t; YAY.x = x; YAY.v = 0; YAY.a = 0; YAY.f = f; return; }
    const v0 = YAY.v, v = kr(v0, (x - YAY.x) / dt, 1 - Math.exp(-dt * 18));
    YAY.a = kr(YAY.a, sn((v - v0) / dt, -2500, 2500), 1 - Math.exp(-dt * 20));
    YAY.v = v; YAY.x = x; YAY.t = t;
    const ileri = YAY.a * yon;   // modelin ileri yönünde ivme (+ hızlanıyor): gevşek parçalar geride kalır
    const yf = Math.floor((((f % 1) + 1) % 1) * 2);
    if (yuruyor && yf !== YAY.f) {   // topuk yere değdi: küçük dikey itki
      YAY.sacV += 7; YAY.etekV -= 5; YAY.sepYV += 5; YAY.sepV += yf ? 0.22 : -0.22; YAY.kupeV += yf ? 0.6 : -0.6;
    }
    YAY.f = yf;
    const n = Math.min(4, Math.ceil(dt / 0.017)), h = dt / n;
    for (let i = 0; i < n; i++) {
      yay1('sac', 'sacV', 60, 7, -ileri * 0.09 + ruz * 90, h);       // saç bukleleri
      yay1('etek', 'etekV', 40, 6, -ileri * 0.06 + ruz * 40, h);     // hırka eteği
      yay1('sep', 'sepV', 25, 3, -ileri * 0.0047, h);                // sepet yatay sarkaç (rad)
      yay1('sepY', 'sepYV', 25, 3, 0, h);                            // sepet dikey yaylanma
      yay1('kupe', 'kupeV', 90, 4, -ileri * 0.012, h);               // küpe sarkacı (rad)
      yay1('egim', 'egimV', 45, 7, -ileri * 0.00225, h);             // gövde eğimi: başlarken geri, dururken öne aşıp oturur
      yay1('hop', 'hopV', 300, 12, 0, h);                            // sepetHop ezilmesi
    }
    YAY.sac = sn(YAY.sac, -4, 4); YAY.etek = sn(YAY.etek, -4, 4); YAY.sep = sn(YAY.sep, -0.45, 0.45); YAY.sepY = sn(YAY.sepY, -3, 3);
    YAY.kupe = sn(YAY.kupe, -0.8, 0.8); YAY.egim = sn(YAY.egim, -0.07, 0.07); YAY.hop = sn(YAY.hop, -1, 1.3);
  }
  // ── GÖZ: kırpma (2,4–6 sn, %20 çift) ve bakış (gözbebeği ≤ 1,1, baş ≤ .08 rad) ──
  const GOZ = { t: NaN, sonraki: 1.8, kirpT: -9, cift: false, n: 0, gx: 0, gy: 0, ga: 0 };
  const BAK = { x: NaN, y: NaN, bitis: -1 };   // BABAANNE15.bak(x, y, sn)
  function kirpHesap(t) {
    if (!(t >= GOZ.t - 0.5)) { GOZ.sonraki = t + 1.5; GOZ.kirpT = -9; }   // zaman geri gitti (başka çağıran): baştan
    if (t >= GOZ.sonraki) {
      GOZ.n++; GOZ.kirpT = t; GOZ.cift = hs(GOZ.n * 7.31) < 0.2; GOZ.sonraki = t + 2.4 + 3.6 * hs(GOZ.n * 3.17 + 1);
    }
    const d = t - GOZ.kirpT;
    return d >= 0 && (d < 0.12 || (GOZ.cift && d > 0.22 && d < 0.34));
  }
  function bakisHesap(o, x, y, olcek, yonS, hcx, hcy, t) {
    let tx = NaN, ty = NaN;
    if (Number.isFinite(o.bakX) && Number.isFinite(o.bakY)) { tx = o.bakX; ty = o.bakY; }
    else if (ba15T < BAK.bitis) { tx = BAK.x; ty = BAK.y; }
    else if (typeof P !== 'undefined' && P && Number.isFinite(P.x) && Number.isFinite(P.y) && Math.abs(P.x - x) < 320) { tx = P.x + (P.f === -1 ? -2 : 2); ty = P.y - 66; }
    let gx = 0, gy = 0, ga = 0;
    if (Number.isFinite(tx)) {
      const dx = (tx - x) * yonS / olcek - hcx, dy = (ty - y) / olcek - hcy, l = Math.hypot(dx, dy) || 1;
      gx = dx / l * 1.1; gy = dy / l * 0.85;
      if (dx > 0) ga = sn(Math.atan2(dy, dx) * 0.35, -0.08, 0.08);
    }
    const dt = t - GOZ.t, k = dt > 0 && dt < 0.25 ? 1 - Math.exp(-dt * 9) : dt === 0 ? 0 : 1;
    GOZ.gx = kr(GOZ.gx, gx, k); GOZ.gy = kr(GOZ.gy, gy, k); GOZ.ga = kr(GOZ.ga, ga, k); GOZ.t = t;
  }
  // ── KOL HEDEFİ (ters kinematik): eli verilen noktaya götürür, dirsek aşağı/geriye kırılır; FK eliyle w kadar karışır ──
  function kolIK(oi, sx, sy, tx, ty, w) {
    if (!(w > 0.001)) return;
    const dx = tx - sx, dy = ty - sy, d = sn(Math.hypot(dx, dy), 2, UK + OK - 0.05);
    const a = Math.atan2(dx, dy) - Math.acos(sn((UK * UK + d * d - OK * OK) / (2 * UK * d), -1, 1));
    const ex = sx + Math.sin(a) * UK, ey = sy + Math.cos(a) * UK, fa = Math.atan2(tx - ex, ty - ey);
    const wx = ex + Math.sin(fa) * OK, wy = ey + Math.cos(fa) * OK;
    w = sn(w, 0, 1);
    E[oi] = kr(E[oi], ex, w); E[oi + 1] = kr(E[oi + 1], ey, w); E[oi + 2] = kr(E[oi + 2], wx, w); E[oi + 3] = kr(E[oi + 3], wy, w);
  }
  // Ayakların yere değen noktası (dünya; ölçüm ve süs için): topuk ya da burun ucu, hangisi aşağıdaysa (yx/yy yakın, ux/uy uzak ayak);
  // ayrıca topuk (h) ve burun ucu (b) noktaları. window.BABAANNE15_AYAK — duruştaki ayağın kaymasını ölçmek için.
  const BABAANNE15_AYAK = { yx: 0, yy: 0, ux: 0, uy: 0, yhx: 0, yhy: 0, ybx: 0, yby: 0, uhx: 0, uhy: 0, ubx: 0, uby: 0, yax: 0, uax: 0 };
  function ayakYayinla(p, x, y, ox, oy) {
    const A = BABAANNE15_AYAK;
    for (let i = 0; i < 2; i++) {
      const ax = E[i ? 14 : 10], ay = E[i ? 15 : 11], a = p[i ? AY2 : AY1], c = Math.cos(a), s = Math.sin(a), fy = ay + AY_PIV;
      const hx = x + (ax + AY_TOPUK * c + AY_TABAN * s) * ox, hy = y + (fy - AY_TOPUK * s + AY_TABAN * c) * oy;   // topuk
      const bx = x + (ax + AY_BURUN * c + AY_TABAN * s) * ox, by = y + (fy - AY_BURUN * s + AY_TABAN * c) * oy;   // burun ucu
      const bu = by > hy + 0.05;
      if (i) A.uax = x + ax * ox; else A.yax = x + ax * ox;
      if (i) { A.uhx = hx; A.uhy = hy; A.ubx = bx; A.uby = by; A.ux = bu ? bx : hx; A.uy = bu ? by : hy; }
      else { A.yhx = hx; A.yhy = hy; A.ybx = bx; A.yby = by; A.yx = bu ? bx : hx; A.yy = bu ? by : hy; }
    }
  }
  let AGX = 0, AGY = 0;   // ağzın model koordinatı (kol hedefleri için; her çizimde)
  function kolHedef(mod, oi, sx, sy, ks, w) {
    let tx, ty;
    if (mod === 1) { tx = AGX + 2.5; ty = AGY + 1.5; }
    else if (mod === 4) { tx = kr(AGX + 2.5, AGX + 13, ks); ty = kr(AGY + 1.5, AGY - 3.5, ks); }
    else if (mod === 2) { tp(13, -11); tx = J.hx + TPX; ty = J.hy + TPY; }
    else if (mod === 3) { tx = sx + (oi ? 9 : 6) + 12 * ks; ty = sy + (oi ? 12 : 11); }
    else return;
    kolIK(oi, sx, sy, tx, ty, w);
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
    BA15_OTY = Number.isFinite(o.oturY) ? o.oturY : NaN;
    // ayak basan yürüyüş: adım boyu (bu yarım döngü / önceki), ters kinematik açık mı
    YS = Number.isFinite(o.adimBoy) ? sn(o.adimBoy, 32, 80) : 64;
    YSB = Number.isFinite(o.adimBoyB) ? sn(o.adimBoyB, 32, 80) : YS;
    YIK = o.ikYuru !== false;
    SAC_CICEK = o.sacCicek ? (typeof o.sacCicek === 'string' ? o.sacCicek : '#f59ab8') : null;
    BA15_CORAP = !!o.terlikYok;
    AYX1 = Number.isFinite(o.ayakX1) ? o.ayakX1 : NaN; AYX2 = Number.isFinite(o.ayakX2) ? o.ayakX2 : NaN;
    AYL1 = Number.isFinite(o.ayakL1) ? Math.max(0, o.ayakL1) : 0; AYL2 = Number.isFinite(o.ayakL2) ? Math.max(0, o.ayakL2) : 0;
    pozUret(PA, poz, t, f, yk);
    const gc = Number.isFinite(o.gecis) ? (o.gecis >= 1 ? 1 : yay(o.gecis)) : 1;
    const gecisVar = !!(o.pozB && o.gecis < 1);
    if (gecisVar) {
      pozUret(PB, o.pozB, t, f, Number.isFinite(o.yuruKB) ? o.yuruKB : yk);
      for (let i = 0; i < N; i++) PW[i] = kr(PB[i], PA[i], gc);
    } else for (let i = 0; i < N; i++) PW[i] = PA[i];
    const p = PW;
    // kol hedefi kodları karışmaz: yeni pozun hedefi (yoksa eskisinin, sönerek)
    let kn = PA[KN], ku = PA[KU], kw = PA[KT], kz = PA[KS];
    if (gecisVar) {
      if (kn || ku) { kw = (PB[KN] === kn && PB[KU] === ku ? kr(PB[KT], PA[KT], gc) : PA[KT] * gc); }
      else if (PB[KN] || PB[KU]) { kn = PB[KN]; ku = PB[KU]; kw = PB[KT] * (1 - gc); kz = PB[KS]; }
    }
    if (poz === 'otur_saril' && o.opucukYasi>=0 && o.opucukYasi<1.9) {
      const y=o.opucukYasi, kat=ym(y/.3)*(1-ym((y-1.3)/.6)), ileri=ym((y-.39)/.47);
      p[A1]=kr(p[A1],kr(2.5,1.62,ileri),kat); p[A1E]=kr(p[A1E],kr(1.95,.15,ileri),kat);
      p[G]-=.22*kat; p[BS]-=.34*kat; p[EA]=1;
    }
    if (o.oksa && (poz === 'otur_saril' || poz === 'saril')) { const k = Math.sin(t * 2.6); p[A1] += 0.12 * k; p[A1E] -= 0.25 * k; }   // yakın el yavaşça okşar
    let ifade = o.ifade;
    if (!ifade) {
      const ptat = BA15_PT % 2.2, potur = BA15_PT % 2.6;
      ifade = poz === 'sasir' ? 'sasir' : poz === 'saril' || poz === 'ort' || poz === 'otur_saril' || poz === 'kokla' ? 'sevgi'
        : poz === 'alkis' || poz === 'el_salla' || poz === 'goster' || poz === 'yumak_goster' || poz === 'cek' ? 'mutlu'
        : poz === 'opucuk' ? (BA15_PT < 0.55 ? 'sevgi' : 'mutlu') : poz === 'kahkaha' ? 'kahkaha'
        : poz === 'tat' ? (ptat > 0.4 ? 'mutlu' : 'gulum') : poz === 'otur' ? (potur > 1.1 && potur < 2.4 ? 'mutlu' : 'gulum') : 'gulum';
    }
    const kirp = kirpHesap(t) && ifade !== 'sevgi' && ifade !== 'mutlu' && ifade !== 'kahkaha';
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
    AYNA = sB;
    const yuruyor = poz === 'yuru' || poz === 'yuru_in' || yk > 0.5;
    yayGuncelle(x, t, sB, f, Number.isFinite(o.ruzgar) ? sn(o.ruzgar, -1, 1) : 0, yuruyor);
    p[G] += YAY.egim;
    c.save();
    c.translate(x, y); c.scale(olcek * sB * mB, olcek);
    // yer gölgesi
    oval(0, 0, 20, 3.6, 0, 'rgba(60,40,70,0.18)');
    if (p[OT] > 0.02 && o.puf !== false) pufCiz(sn(p[OT] * 1.5 - 0.3, 0, 1));
    else if (poz === 'otur' && o.puf === true) pufCiz(1);
    if (p[OT2] > 0.02) minderCiz(sn(p[OT2] * 1.5 - 0.3, 0, 1));
    // iskelet
    J.hx = 0; J.hy = KAL0 + p[H];
    const gv = p[G];
    J.sx = J.hx + Math.sin(gv) * GOV; J.sy = J.hy - Math.cos(gv) * GOV;
    if (ifade === 'kahkaha') J.sy += Math.sin(t * 37.7) * 0.9;   // kahkaha: 6 Hz omuz sarsıntısı (baş da onunla)
    bacakHesap(p, L1, L1K, 8); bacakHesap(p, L2, L2K, 12);
    // yakın omuz biraz önde, uzak omuz biraz arkada
    // yürürken omuz-kalça karşı salınımı: yakın omuz öne giderken uzak omuz geri
    const tw = (poz === 'yuru' || poz === 'yuru_in' ? 1 : yk) * Math.sin(f * P2);
    const s1x = J.sx + 1.5 + 1.8 * tw, s1y = J.sy + 2.5, s2x = J.sx - 2.5 - 1.8 * tw, s2y = J.sy + 1.5;
    kolHesap(p, A1, A1E, s1x, s1y, 0); kolHesap(p, A2, A2E, s2x, s2y, 4);
    // baş yeri (kol hedefleri ve bakış için önceden): boyun → baş merkezi
    const bx = J.sx + Math.sin(gv) * 4 + 1.2, by = J.sy - 4;
    bakisHesap(o, x, y, olcek, sB, bx + 1, by - 13, t);
    const ba = p[BS] + (o.bak ? o.bak * 0.12 : 0) + GOZ.ga * (1 - onH);
    const hcx = bx + Math.sin(ba) * 10, hcy = by - Math.cos(ba) * 10 - 2.5;
    GBX = GOZ.gx * (1 - onH); GBY = GOZ.gy;
    if (kn || ku) {
      const ca = Math.cos(ba * 0.7), sa = Math.sin(ba * 0.7), mxL = (5.6 - 4.2 * onH) * BAS_OLCEK, myL = 7.2 * BAS_OLCEK;
      AGX = hcx + mxL * ca - myL * sa; AGY = hcy + mxL * sa + myL * ca;
      TB_G = gv;
      if (kn) kolHedef(kn, 0, s1x, s1y, kz, kw);
      if (ku) kolHedef(ku, 4, s2x, s2y, kz, kw);
    }
    // ellerin çağıranın koordinatındaki yeri (battaniye kenarı, yelek, ip ucu vb. için)
    const ox = olcek * sB * mB;
    ayakYayinla(p, x, y, ox, olcek);
    BABAANNE15_ELLER.onX = x + E[2] * ox; BABAANNE15_ELLER.onY = y + E[3] * olcek;
    BABAANNE15_ELLER.arkaX = x + E[6] * ox; BABAANNE15_ELLER.arkaY = y + E[7] * olcek;
    const salin = Math.sin(t * 2.4) * 0.6 + (poz === 'yuru' || poz === 'yuru_in' ? Math.sin(f * P2 * 2) * 1.2 : 0) + 2.4 * savur + YAY.sac;
    // sepet: boşta/yürürken kolda; yalnız uzun örme/sarılma/örtmede yere iner. Çağıran geçiş vermese de yaylı (hafif aşıp oturarak)
    // indirilip alınır (ışınlanmaz): hedefe zamanla yaklaşan kendi durumu var.
    const sdt = t - BA15_SKT; BA15_SKT = t;
    if (!(sdt >= 0) || sdt > 0.5) { BA15_SK = p[SY]; BA15_SKV = 0; }
    else if (sdt > 0) { BA15_SKV += (110 * (p[SY] - BA15_SK) - 17 * BA15_SKV) * sdt; BA15_SK += BA15_SKV * sdt; }
    const sy = ym(sn(BA15_SK, 0, 1)), sepetVar = o.sepet !== false && poz !== 'sepette';
    const dk = Math.max(p[OR], p[SD]), kolX = kr(E[2] + 1, E[0] + 1.5, dk), kolY = kr(E[3] - 1.5, E[1] + 1, dk);   // sepet sapı yakın elde; örerken dirsekte asılı
    const yerX = p[OT] > 0.5 ? 24 : poz === 'otur' ? 30 : -20, yerY = -26.3;   // yerde: 1,3 kat sepetin tabanı zemine değer
    const sepX = kr(kolX, yerX, sy), sepY = kr(kolY, yerY, sy) + 6 * Math.sin(PI * sn(BA15_SK, 0, 1)) + YAY.sepY * (1 - sy);   // hafif yay çizerek iner
    const sepSal = (1 - sy) * (0.12 * Math.sin(f * P2) + 0.05 * Math.sin(t * 1.7) - 0.45 * savur + YAY.sep);
    BABAANNE15_ELLER.sepetX = x + sepX * ox; BABAANNE15_ELLER.sepetY = y + (sepY + 12) * olcek;
    const orer = p[OR] > 0.5;
    if (sepetVar) { sepetHazirla(t); sepetIpNoktasi(sepX, sepY, sepSal); }
    if (orer) {   // şiş tıkları: sepetteki yumak her tıkta biraz döner
      const tn = Math.floor(t * 2.6);
      if (tn !== ORG.n) { if (tn === ORG.n + 1) { ORG.titT = t; ORG.don += 0.55; } ORG.n = tn; }
    }
    // 1) uzak kol + uzak bacak (gövdenin arkasında)
    bacakCiz(p, 12, AY2, true);
    const uzakOnde = p[A2] > 0.9;   // uzak kol öne kalkınca gövdenin önünde görünür
    if (!uzakOnde) kolCiz(p, 4, s2x, s2y, true);
    if (sepetVar && sy > 0.5 && p[OT] < 0.5 && poz !== 'otur') sepetCiz(sepX, sepY, sepSal, t, orer);   // yerde, arkada
    // 2) yakın bacak
    bacakCiz(p, 8, AY1, false);
    // 3) gövde: bordo hırka (göğüs yuvarlak, kalçayı örter), siyah şeritli yaka ve ön kapama
    g.save();
    g.translate(J.hx, J.hy); TB_G = gv;
    const nf = Math.sin(t * 2.1) * 0.5;   // nefes: göğüs hafif kabarır
    const et = (poz === 'yuru' || poz === 'yuru_in' ? Math.sin(f * P2 - 0.6) * 1.6 : 0) + 3 * savur + YAY.etek;   // hırka eteği salınımı (adımdan geride; dönüşte savrulur)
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
    // belde yumuşak kıvrım gölgesi (hırka belde hafifçe toplanır; dikiş ya da örgü dokusu YOK)
    g.strokeStyle = R.kivrim; g.lineWidth = 1.4;
    g.beginPath(); M(-6.5, -13.2); Q(1.5, -10.9 - et * 0.15, 9.5 + nf * 0.3, -13.4); g.stroke();
    g.strokeStyle = R.kivrimA; g.lineWidth = 1;
    g.beginPath(); M(-5.5, -15); Q(2, -12.9, 9, -15.2); g.stroke();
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
    uzuv(J.sx + 0.5, J.sy + 2, bx, by, 3.6, R.tenG);
    g.save(); g.translate(hcx, hcy); g.rotate(ba * 0.7);
    if (sH !== 1 || mH !== 1) g.scale(sH * mH / mB, 1);   // baş gövdeden önce döner
    basCiz(p, t, ifade, kirp, salin, onH);
    g.restore();
    // 5) öndeki uzak kol (el sallama, gösterme, alkış, sarılma, örgü)
    if (uzakOnde) kolCiz(p, 4, s2x, s2y, true);
    if (orer) orguCiz(p, t, sepetVar, o.orgu, o.orguRenk, o.orguGizle === true);
    if (p[BT] > 0.5 && o.battaniye !== false) battaniyeCiz(t);
    if (p[GS] > 0.5) yelekCiz(o.yelekRenk || (o.orgu && o.orgu.renk) || R.orgu);
    if (poz === 'yumak_goster') yumakCiz(E[6] + 1, E[7] - 4, 5, BA15_YUM && BA15_YUM[0] || R.yumak1, t * 1.5, 1);   // uzak elde gösterilen yumak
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
    if (sepetVar && (sy <= 0.5 || p[OT] >= 0.5 || poz === 'otur')) sepetCiz(sepX, sepY, sepSal, t, orer);
    c.restore();
    g = null;
  }
  const BA15_BOS = { poz: 'dur', yon: 1 };
  const BABAANNE15_ELLER = { onX: 0, onY: 0, arkaX: 0, arkaY: 0 };   // son çizimde iki elin yeri

  // ══════════════════════ ARKADAN TAKİP ══════════════════════
  const BA15_POZLAR = { dur: 1, yuru: 1, el_salla: 1, isaret: 1, or: 1, otur_or: 1, alkis: 1, saril: 1, ort: 1, sasir: 1, sepette: 1, goster: 1, otur_saril: 1, yuru_in: 1, opucuk: 1, yumak_goster: 1,
    tat: 1, cek: 1, otur: 1, kahkaha: 1, kokla: 1 };
  // dokununca sırayla (tepki merdiveni, BOLUM15 §C4): şişleri tıkırdatır → yumak gösterir → öpücük → kahkaha
  const BA15_TEPKILER = ['or', 'yumak_goster', 'opucuk', 'kahkaha'];
  const BA15_TEPKI_SURE = [1.4, 1.8, 2.0, 1.9];
  const BA15_O = { don: 1, yonEski: 1, pozT: 0, yumaklar: null, poz: 'dur', yon: 1, ifade: '', faz: 0, sepet: true, pozB: '', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0, orgu: null, yelekRenk: null, u: NaN, battaniye: undefined,
    adimBoy: 64, adimBoyB: 64, bakX: NaN, bakY: NaN, sacCicek: null, terlikYok: false, oturY: NaN, puf: undefined, oksa: false, orguRenk: null,
    ayakX1: NaN, ayakX2: NaN, ayakL1: 0, ayakL2: 0 };
  let ba15T = 0;
  const BABAANNE15 = {
    st: {
      hazir: false, x: 0, y: 0, vx: 0, yon: 1, poz: 'dur', pozOnce: 'dur', gecis: 1, faz: 0, ifade: '',
      sahip: null, sonPX: NaN, fV: 0, fYon: 1, durSure: 0, bekleT: 0, zorPoz: '', zorT: 0, yuruK: 0, yuruKOnce: 0, derin: 0, bostaT: 0,
      adimBoy: 64, adimBoyB: 64, fazX: NaN, hopBitis: -1, sacCicek: null,
      ayakVar: false, a1W: 0, a2W: 0, a1L: 0, a2L: 0, ayakT: 0, ayakAdim: 0, ayakU: 0, ayakBas: 0, ayakHedef: 0, ciT: NaN
    },
    sifirla(x, y) {
      const s = this.st;
      s.x = Number.isFinite(x) ? x : 0; s.y = Number.isFinite(y) ? y : 0; s.vx = 0; s.yon = 1; s.poz = 'dur'; s.pozOnce = 'dur'; s.gecis = 1;
      s.faz = 0; s.sahip = null; s.sonPX = NaN; s.fV = 0; s.durSure = 0; s.zorT = 0; s.zorPoz = ''; s.zorOpt = null; s.inK = 0; s.donT = 1; s.yonEski = 1; s.yonBekle = 0; s.pozT = 0; s.gecisSure = 0.34; s.tepkiI = 0; s.yuruK = 0; s.derin = 0; s.bostaT = 0;
      s.adimBoy = 64; s.adimBoyB = 64; s.fazX = NaN; s.hopBitis = -1; s.ayakVar = false; s.ayakAdim = 0; s.ciT = NaN;   // saçtaki çiçek (sacCicek) rüyanın sonuna kadar kalır
      s.hazir = true;
    },
    // kısa poz: babaanne yavaşlar, pozu yapar (or/el_salla/isaret/sasir yürürken de olur).
    // opt (isteğe bağlı, her karede okunur): { ifade, orgu:{renk, boy}, orguRenk, yelekRenk, u, battaniye:false, sepet:false, oksa, yakin,
    //   terlikYok (yakın ayakta çorap), oturY ('otur' oturak yüksekliği), puf (true: 'otur'da yün puf) }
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
      this.poz(BA15_TEPKILER[i], BA15_TEPKI_SURE[i], null);
      return BA15_TEPKILER[i];
    },
    // bakış hedefi (dünya noktası) sn saniye; x yoksa bırakır. Öncelik: o.bakX/bakY > bak() > Feza'nın başı
    bak(x, y, sure) {
      if (Number.isFinite(x) && Number.isFinite(y)) { BAK.x = x; BAK.y = y; BAK.bitis = ba15T + (Number.isFinite(sure) ? sn(sure, 0.1, 30) : 1.5); }
      else BAK.bitis = -1;
      return true;
    },
    // sepete bir ponpon/yumak girdi: sepet ezilip yaylanır, 3 lif pofu, Babaanne .6 sn sepete bakıp gülümser (renk sepette görünür)
    sepetHop(renk) {
      if (typeof renk === 'string' && renk) { SEP_HOP.push(renk); if (SEP_HOP.length > 9) SEP_HOP.shift(); }
      YAY.hopV += 9; this.st.hopBitis = ba15T + 0.6;
      try { if (window.YD15 && YD15.pof && Number.isFinite(this.sepetX)) YD15.pof(this.sepetX, this.sepetY - 4, renk || '#fff4e8', 3, 1); } catch (e) { /* yut */ }
      return true;
    },
    // saça yün çiçek takar (rüyanın sonuna kadar); false → çıkarır
    sacCicek(renk) { this.st.sacCicek = renk === false ? null : (typeof renk === 'string' && renk ? renk : '#f59ab8'); return true; },
    birak(kim) {
      const s = this.st;
      if (s.sahip && kim && s.sahip !== kim && s.sahip !== true) return;
      s.sahip = null; s.vx = 0; s.sonPX = NaN; s.bekleT = 0.4;
    },
    // yürümeye başlarken fazı, basılı duran yakın ayak yürüyüşün duruş ayağı olacak biçimde seç (geçişte ayak kaymaz)
    fazBasla() {
      const s = this.st, k = 1 - 0.11 * ym(s.derin);
      const x1 = s.ayakVar ? (s.a1W - s.x) * s.yon / k : 1.2;
      s.faz = sn((adimH0(s.adimBoy) + 4.5 - x1) / s.adimBoy, 0.1, 0.3);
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
        if (!s.hazir) this.sifirla(P.x - 100, P.y);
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
        if (Math.abs(s.x - px) > 2400) { this.sifirla(px - 100, P.y); return; }   // sahne atlamasında da Feza'nın solunda
        const fv = s.fV, hareket = Math.abs(fv) > 35;
        if (hareket) { s.fYon = fv > 0 ? 1 : -1; s.durSure = 0; } else s.durSure += dt;
        const d = s.fYon, ara = Math.abs(s.x - px), arkada = (s.x - px) * d < 0;
        let hedef = s.x, vRef = 0, derinH = 0;
        // SIRA HİÇ DEĞİŞMEZ: babaanne Feza'nın hep solunda kalır. Feza ondan uzaklaşırsa arkasından izler;
        // Feza ona doğru yürürse aynı yöne, Feza'nın hızıyla yürüyerek (gerçek dönüşle) önünden çekilir, aralığı ≥ 90 tutar.
        const yanB = -1;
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
          hedef = px + yanB * 28; vRef = 0;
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
        // yürüyüş fazı ciz()'de GERÇEK yer değiştirmeden ilerler (yerleşim düzeltmeleri dahil; ayak kaymaz)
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
        if (yuruyor && s.yuruK < 0.05 && s.poz !== 'yuru' && s.poz !== 'yuru_in') this.fazBasla();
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
    // DURURKEN AYAKLAR: yürüyüşten çıkınca basılı ayak dünyadaki yerinde kalır, havadaki ayak yanına konar; çok açık kaldıysa
    // .6 sn sonra küçük kaldırılmış adımlarla (birer birer) toparlanır. Ayak hep basarak yer değiştirir, kaymaz.
    ayakGuncelle(k, o) {
      const s = this.st, A = BABAANNE15_AYAK;
      const dt = Number.isFinite(s.ciT) && ba15T - s.ciT > 0 && ba15T - s.ciT < 0.25 ? ba15T - s.ciT : 0; s.ciT = ba15T;
      const yuruPoz = s.poz === 'yuru' || s.poz === 'yuru_in';
      // yürümeye geçerken (poz geçişi ya da yuruK yükselirken) basılı ayaklar korunur: eski poz onlarla karışır, duruş ayağı kaymaz
      const gecisteKal = s.ayakVar && ((yuruPoz && s.gecis < 1 && DUR_BACAK[s.pozOnce]) || (DUR_BACAK[s.poz] && s.yuruK < 0.98));
      if (s.donT < 1 || (!gecisteKal && (yuruPoz || s.yuruK > 0.5 || !DUR_BACAK[s.poz]))) {
        s.ayakVar = false; s.ayakAdim = 0; o.ayakX1 = NaN; o.ayakX2 = NaN; o.ayakL1 = 0; o.ayakL2 = 0; return;
      }
      const ol = k * s.yon;
      if (gecisteKal && (yuruPoz || s.yuruK > 0.05)) {   // geçişte: toparlanma adımı yok, yalnız yerler
        s.a1L = 0; s.a2L = 0; s.ayakAdim = 0;
        o.ayakX1 = (s.a1W - s.x) * s.yon / k; o.ayakX2 = (s.a2W - s.x) * s.yon / k; o.ayakL1 = 0; o.ayakL2 = 0; return;
      }
      if (!s.ayakVar) {
        s.ayakVar = true; s.ayakT = 0; s.ayakAdim = 0; s.a1L = 0; s.a2L = 0;
        const yakinYerde = A.yy >= A.uy;   // hangi ayak basılı: alttaki
        if (Math.abs(A.yax - s.x) < 40 && Math.abs(A.uax - s.x) < 40) {
          if (yakinYerde) { s.a1W = A.yax; s.a2W = s.a1W + ol * ((s.a1W - s.x) * s.yon > 0 ? -8 : 8); }
          else { s.a2W = A.uax; s.a1W = s.a2W + ol * ((s.a2W - s.x) * s.yon > 0 ? -8 : 8); }
        } else { s.a1W = s.x + ol * 2.5; s.a2W = s.x - ol * 2.5; }
      }
      s.ayakT += dt;
      const y1 = (s.a1W - s.x) * s.yon / k, y2 = (s.a2W - s.x) * s.yon / k;
      if (!s.ayakAdim && s.ayakT > 0.6 && (Math.abs(y1 - 2.5) > 4 || Math.abs(y2 + 2.5) > 4)) {   // toparlanma adımı: en uzaktaki ayak önce
        s.ayakAdim = Math.abs(y1 - 2.5) >= Math.abs(y2 + 2.5) ? 1 : 2; s.ayakU = 0;
        s.ayakBas = s.ayakAdim === 1 ? s.a1W : s.a2W; s.ayakHedef = s.x + ol * (s.ayakAdim === 1 ? 2.5 : -2.5);
      }
      if (s.ayakAdim) {
        s.ayakU = Math.min(1, s.ayakU + dt / 0.28);
        const u = ym(s.ayakU), w = kr(s.ayakBas, s.ayakHedef, u), l = 3 * Math.sin(PI * s.ayakU);
        if (s.ayakAdim === 1) { s.a1W = w; s.a1L = l; } else { s.a2W = w; s.a2L = l; }
        if (s.ayakU >= 1) { s.a1L = 0; s.a2L = 0; s.ayakAdim = 0; s.ayakT = 0.3; }   // öbür ayak gerekiyorsa .3 sn sonra
      }
      o.ayakX1 = (s.a1W - s.x) * s.yon / k; o.ayakX2 = (s.a2W - s.x) * s.yon / k; o.ayakL1 = s.a1L; o.ayakL2 = s.a2L;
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
      // yürüyüş fazı: gerçek yer değiştirmeden (adim + yerleşim itmesi), yüz yönünün tersine gidince geri sayar.
      // Adım çifti 64 birim; hızlanınca 48 (küçük hızlı adımlar). Adım boyu yalnız yarım döngü sınırında değişir: duruştaki ayak kaymaz.
      const dx = Number.isFinite(s.fazX) ? s.x - s.fazX : 0; s.fazX = s.x;
      if (Math.abs(dx) < 60 && dx !== 0) {
        const once = s.faz, yeni = once + dx * s.yon / s.adimBoy;
        if (Math.floor(yeni * 2) > Math.floor(once * 2)) { s.adimBoyB = s.adimBoy; s.adimBoy = Math.abs(s.vx) > 200 ? 48 : 64; }
        s.faz = ((yeni % 1) + 1) % 1;
      }
      o.faz = s.faz; o.adimBoy = s.adimBoy; o.adimBoyB = s.adimBoyB;
      this.ayakGuncelle(k, o);
      o.sacCicek = s.sacCicek; o.terlikYok = !!(zo && zo.terlikYok); o.oturY = zo && Number.isFinite(zo.oturY) ? zo.oturY : NaN; o.puf = zo ? zo.puf : undefined;
      if (ba15T < s.hopBitis && Number.isFinite(this.sepetX)) { o.bakX = this.sepetX; o.bakY = this.sepetY; if (!(zo && zo.ifade)) o.ifade = 'mutlu'; }
      else { o.bakX = NaN; o.bakY = NaN; }
      babaanne15Ciz(c, s.x, s.y - 13 * ym(s.derin), k, ba15T, o);
      this.sepetX = BABAANNE15_ELLER.sepetX; this.sepetY = BABAANNE15_ELLER.sepetY;
    }
  };
  window.babaanne15Ciz = babaanne15Ciz;
  window.BABAANNE15_AYAK = BABAANNE15_AYAK;
  if (typeof BOLUM_NO!=='undefined' && BOLUM_NO===16) {
    window.mutfakBabaanne16Eller=BABAANNE15_ELLER;
    return;
  }
  window.BABAANNE15 = BABAANNE15;
  window.BABAANNE15_BOY = 126;
  window.BABAANNE15_ELLER = BABAANNE15_ELLER;
})();
