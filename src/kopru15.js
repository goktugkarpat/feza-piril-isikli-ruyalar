/* kopru15.js — Bölüm 15 (Babaannemin Yün Ülkesi), Durak 3 "Örgü Köprü" (sütun 260–470). Sahibi: b15-kopru.
   Üç yumuşak vadi var; içleri düzensiz pamuk bulut kümeleriyle dolu (arkada daha soluk bir sıra). Her vadinin kıyısında bir
   yumak bekler. Feza yumağa yürüyerek dayanırsa, parmakla ileri sürüklerse ya da dokunursa yumak yuvarlanır; ipi açıldıkça
   arkasında ribana kenarlı, üç renk şeritli, püsküllü bir ÖRGÜ ATKI köprü ilmek ilmek belirir ("pıt" diye yerine oturur).
   Köprünün iki ucunda toprağa saplı dev örgü şişleri durur; köprü bitince aralarına sarkık bükümlü ip korkuluk "boing" diye gerilir.
   - Dokun, hızlandır: yumağa ya da köprüye dokununca 3 ilmek birden örülür (en çok .25 sn'de bir); yumak hoplar, Babaanne'nin
     şişleri tıkırdar. Arka arkaya (4 sn içinde) dokundukça hop büyür; 5. dokunuşta yumak fırıldak gibi döner, lif saçar.
   - İtiş ezgi olur: her ilmek Babaanne temasının bir notasını çalar (yunIlmek {nota}); köprü bitince örülen ezgi hızlıca
     baştan çalar (muzik15). Örülmüş HER parçada yürürken ilmekler temayı ksilofon gibi çalar, zıplayıp inince dalga yayılır.
   - Üç vadi, üç sürpriz: 1) gökkuşağı atkı; 2) kaçak yumak: Feza değince titreyip yokuş aşağı kaçar, 1,6 sn'de hoplaya hoplaya
     zikzak örer, karşı kıyıda hoplayarak bekler (Feza'yı bulutlar zaten taşır); 3) ortada örgü file trambolini: üstüne zıplayınca
     file sarkıp yaylanır, nota çalar, Feza'yı fırlatır; yürüyerek geçince yalnız hafifçe çöker, zorla zıplatmaz.
   - Vadiler arasındaki uzun yürüyüşte yolun gerisindeki pamuk bulutlardan kuzu başları çıkıp Feza'ya bakar; dokununca "mee"
     deyip pof diye batar, 4 sn sonra başka yerden çıkar (arka katman; karakter sırasını etkilemez).
   - Bilbo şakası HER köprü sonunda, sırayla: hapşırık (yumak burnunu gıdıklar, hapşırınca yumak sepete uçar) → fok (yumak
     burnunda 1 sn dengelenir, kafayla sepete yollar) → şapka (yumak kafasına konar, silkelenince düşer, sonra sepete hoplar).
     Bilbo hep Feza'nın sağındaki yerinde; yumak karakterlerin ÜSTÜNDEN yay çizerek uçar.
   - Yumak sepete varınca BABAANNE15.sepetHop(renk) ve V15.sepet bir artar.
   - Yol ASLA kapanmaz: zemin katıdır (BOLUM15.md › zemin kuralı); köprüsüz yerde Feza pamuk bulutların üstünde yürür ve bulutlar
     onu yavaşça karşı kıyıya taşır. Feza vadiyi başka yoldan geçerse yumak arkada kendi kendine köprüyü tamamlar.
     20 sn gerçek ilerleme olmazsa (her vadide en çok bir kez) Bilbo yumağın üstünden atlayıp burnuyla iter.
   Görsel: YD15 (yundoku15.js) yumak, pamuk bulut, bükümlü ip, örgü ve ribana karoları; YD15 yoksa eski çizim kesin çalışır.
   Bütün dokular bir kez önbellek tuvaline çizilir; karede gradyan, yeni tuval, nesne ya da dize birleştirme yok.
   Kalıp kaynakları (DEĞİŞTİRİLMEDİ): kardan.js (top yuvarlama), ipek13.js (büyüyen platform). Önek: KP15_ / kp15.
   Olaylar: 'yunIlmek' {x, y, renk, no (köprü), ilmek, nota}, 'yunKopruTamam' {no}, 'yunKopruIt' {no} (ilk itiş),
            'yunKopruFile' {n} (filede zıplayış), 'yunBilboSaka' {tur: 'hapsu'|'fok'|'sapka'}.
   SES15 — bu dosyanın yeni Pırıl cümleleri (ses.js'e b15-koord ekler; kayıt gelmeden çağrılırsa sessizce geçer):
     p_yn_kopru_hizli  "Yumağa dokun, daha hızlı örülsün!"
     p_yn_kopru_kacti  "Hoppala, yumak kaçıyor! Peşinden!"
     p_yn_kopru_file   "Ortadaki fileye zıpla, hop hop!"
     p_yn_kopru_zipla  "Köprüde zıpla, bak ne oluyor!"
   Eski cümleler (aynen): p_yn_kopru_it, p_yn_kopru2, p_yn_kopru_yardim, p_yn_kopru_bilbo, p_yn_kopru_sevinc. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const TAU = Math.PI * 2, ZEMIN = 720;
  const KP15_ITV0 = 160, KP15_ITV = 250;   // Feza yumağı iterken: başlangıç ve en çok hız (Feza'nın koşusu 250)
  const KP15_SURV = 260;       // parmakla sürüklerken yumağın en çok hızı
  const KP15_IW = 28;          // bir ilmek sütununun genişliği
  const KP15_BULUTV = 95;      // köprüsüz yerde bulutların Feza'yı taşıma hızı
  const KP15_HIZLI = 620;      // dokunuşla örülen 3 ilmeğin yuvarlanma hızı
  const KP15_UST = ZEMIN - 4;  // atkının üst yüzü (ribana kenar; Feza'nın ayakları yumuşak kenara hafifçe gömülür)
  const KP15_AH = 58;          // atkı karosunun boyu: ribana 10 + gövde 28 (3 şerit) + kıvrık kenar 7 + püskül 13
  const KP15_OLC = 2;          // atkı karosu: birim başına piksel

  // Yedek çizim renkleri (YD15 yokken): [açık, ana, koyu, sarım çizgisi]
  const KP15_RENK = [
    ['#fff0bf', '#ffcf5a', '#d39a32', '#c78a2a'],
    ['#e3fbef', '#8fdcb8', '#55a886', '#4b9878'],
    ['#ffe6ee', '#f49ab4', '#c8607f', '#b75573']
  ];
  const KP15_YRENK = ['#f2c25a', '#8fd6b6', '#f29ab3'];                                  // YD15 yumak renkleri (altın, nane, pembe)
  const KP15_GOK = ['#f4a6b8', '#f7b98a', '#ecc865', '#a3d9c0', '#9ccbea', '#c4b0e2'];   // pastel gökkuşağı
  const KP15_KREM = '#fff1dc';
  // Vadiler: sütun aralığı, yumak yarıçapı, renk, atkı şeritleri (null = gökkuşağı), temanın başladığı nota, korkuluk sarkması
  const KP15_VADI = [
    { c0: 284, c1: 318, r: 62, renk: 0, buyuk: true, serit: null, tema: 0, sarkma: 58 },
    { c0: 354, c1: 368, r: 44, renk: 1, kacak: true, serit: ['#a3d9c0', KP15_KREM, '#9ccbea'], tema: 0, sarkma: 30 },
    { c0: 408, c1: 422, r: 44, renk: 2, file: true, serit: ['#f4a6b8', KP15_KREM, '#c4b0e2'], tema: 21, sarkma: 30 }
  ];
  // Vadi 3'ün ortasındaki örgü file trambolin (4 sütun)
  const KP15_FILE = { x0: 413 * T, x1: 417 * T, x: 415 * T, renk: '#c9a6e0' };
  const KP15_FILE_GUC = [820, 800, 720, 600];   // ardışık zıplayışlarda fırlatma (sonra yalnız iniş hızıyla)
  // Bilbo şakaları, sırayla (ilk köprüde en komiği)
  const KP15_SAKA = ['hapsu', 'fok', 'sapka'];
  let KP15_SAKA_NO = 0;

  // ───────── yardımcılar ─────────
  const sn = (v, a, b) => v < a ? a : v > b ? b : v;
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function elips(c, x, y, rx, ry, col, rot) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot || 0, 0, TAU); c.fill(); }
  const ON = {};
  const al = (ad, f) => ON[ad] || (ON[ad] = f());
  let saat = 0;
  const vw = () => typeof VW === 'number' ? VW : W / S;
  const YD = () => window.YD15 || null;   // varlığı çağrı anında denetlenir (yükleme sırasına güvenilmez)
  const tema = i => window.MZ15 && typeof MZ15.tema === 'function' ? MZ15.tema(i) : undefined;
  const kp15Mz = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} };
  const kp15Pof = (x, y, renk, n, guc) => { try { const Y = YD(); if (Y) Y.pof(x, y, renk, n, guc); } catch (e) {} };
  const baSt = () => window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;

  // ───────── önbellek çizimleri (bir kez) ─────────
  // Vadinin içi: sıcak, yumuşak, derin bir pembe-şeftali (gökyüzünün devamı gibi)
  function kp15VadiArka() {
    const im = tuval(8, 256), c = im.getContext('2d');
    const q = c.createLinearGradient(0, 0, 0, 256);
    q.addColorStop(0, '#ffd8c6'); q.addColorStop(.4, '#f8c3c3'); q.addColorStop(1, '#e8a9c0');
    c.fillStyle = q; c.fillRect(0, 0, 8, 256);
    return im;
  }
  // Vadinin üst kenarı: yumuşakça belirir (zeminle gök arasında sert çizgi olmasın)
  function kp15VadiUst() {
    const im = tuval(8, 64), c = im.getContext('2d');
    const q = c.createLinearGradient(0, 0, 0, 64);
    q.addColorStop(0, 'rgba(255,216,198,0)'); q.addColorStop(1, 'rgba(255,216,198,1)');
    c.fillStyle = q; c.fillRect(0, 0, 8, 64);
    return im;
  }
  // Yedek pamuk bulut kümesi (YD15 yokken)
  function kp15Bulut(k) {
    const im = tuval(260, 130), c = im.getContext('2d');
    const top = [[60, 78, 44], [112, 62, 54], [170, 70, 48], [212, 84, 36], [36, 92, 30], [140, 92, 50]];
    for (const [x, y, r] of top) elips(c, x + 4, y + 10, r, r * .86, k ? '#f6d3d2' : '#ffd9c6');
    for (const [x, y, r] of top) {
      const q = c.createRadialGradient(x - r * .35, y - r * .45, 2, x, y, r * 1.05);
      q.addColorStop(0, '#ffffff'); q.addColorStop(.7, k ? '#fff4f2' : '#fff8f0'); q.addColorStop(1, k ? '#fbe2e0' : '#ffe9dc');
      c.fillStyle = q; c.beginPath(); c.ellipse(x, y, r, r * .86, 0, 0, TAU); c.fill();
    }
    im.yedek = true;
    return im;
  }
  // Yedek ayak altı bulutu
  function kp15Puf() {
    const im = tuval(120, 60), c = im.getContext('2d');
    for (const [x, y, r] of [[30, 36, 20], [60, 30, 25], [92, 37, 19]]) elips(c, x + 2, y + 5, r, r * .8, '#ffe3d4');
    for (const [x, y, r] of [[30, 36, 20], [60, 30, 25], [92, 37, 19]]) {
      const q = c.createRadialGradient(x - r * .3, y - r * .4, 1, x, y, r);
      q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#fff1e6');
      c.fillStyle = q; c.beginPath(); c.ellipse(x, y, r, r * .8, 0, 0, TAU); c.fill();
    }
    return im;
  }
  // Yedek yumak gövdesi (YD15 yokken; parlama benekleri yok, mat)
  function kp15Top(k) {
    const im = tuval(140, 140), c = im.getContext('2d'), p = KP15_RENK[k], m = 70, R = 64;
    const q = c.createRadialGradient(m + R * .38, m - R * .42, 4, m, m, R * 1.02);
    q.addColorStop(0, p[0]); q.addColorStop(.55, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(m, m, R, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2; c.lineCap = 'round';
    for (let j = 0; j < 26; j++) { const a = j / 26 * TAU; c.beginPath(); c.arc(m + Math.cos(a) * (R - 3), m + Math.sin(a) * (R - 3), 5, a + 1.2, a + 2.4); c.stroke(); }
    return im;
  }
  // Bekleyen yumağın yumuşak ışıltısı (itilmeyi bekliyor)
  function kp15Hale() {
    const im = tuval(128, 128), c = im.getContext('2d');
    const q = c.createRadialGradient(64, 64, 6, 64, 64, 64);
    q.addColorStop(0, 'rgba(255,244,200,.6)'); q.addColorStop(.5, 'rgba(255,226,150,.22)'); q.addColorStop(1, 'rgba(255,220,140,0)');
    c.fillStyle = q; c.fillRect(0, 0, 128, 128);
    return im;
  }
  // Yedek ilmek sütunu (YD15 yokken): iki sıra iri V
  const KP15_SH = 60;
  function kp15Ilmek(k) {
    const Z = 2, im = tuval(KP15_IW * Z + 16, KP15_SH * Z), c = im.getContext('2d'), p = KP15_RENK[k], m = (KP15_IW * Z + 16) / 2;
    c.scale(Z, Z); const cx = m / Z;
    const bacak = (x, y, rot) => {
      c.fillStyle = p[1]; c.beginPath(); c.ellipse(x, y, 6.6, 12, rot, 0, TAU); c.fill();
      c.strokeStyle = p[3]; c.globalAlpha = .9; c.lineWidth = 1.6; c.stroke(); c.globalAlpha = 1;
    };
    elips(c, cx, 47, 13, 7, p[2]);
    for (const y of [38, 20]) { bacak(cx - 5.6, y, -.48); bacak(cx + 5.6, y, .48); }
    elips(c, cx, 5, 14.5, 7.5, p[0]);
    return im;
  }

  // Örgü atkı karosu: m sütun genişliğinde (dikişsiz tekrar), üstte krem ribana kenar, ortada üç renk şerit stockinette V,
  // altta kıvrık kenar ve her iki sütunda bir küçük püskül. Gökkuşağı atkıda şerit renkleri her blokta bir kayar (çapraz gökkuşağı).
  const KP15_RIB = 10, KP15_GOV = 28, KP15_KIV = 7;
  // Şerit renkleri: [üst, orta, alt]. Gökkuşağı atkıda her 4 sütunluk blok bir renk; ortadaki krem şerit bütün köprülerde aynı.
  function kp15SeritRenk(b, j) { return b.serit || [KP15_GOK[j % 6], KP15_KREM, KP15_GOK[j % 6]]; }
  function kp15AtkiResmi(b) {
    const Y = YD(); if (!Y) return null;
    const O = KP15_OLC, blokS = b.serit ? 2 : 4, blok = blokS * KP15_IW, nb = b.m / blokS, W0 = b.m * KP15_IW, H0 = KP15_AH, SH = KP15_GOV / 3, IK = 2 * KP15_IW;
    const im = tuval(W0 * O, H0 * O), c = im.getContext('2d');
    c.scale(O, O);
    const yKiv = KP15_RIB + KP15_GOV;
    c.lineCap = 'round';
    for (let j = 0; j < nb; j++) {
      const x = j * blok, rk = kp15SeritRenk(b, j);
      for (let k = 0; k < 3; k++) {
        const karo = Y.ilmekKaro(rk[k], { iw: 14, ih: SH, sutun: 4, sira: 1, olc: O, tohum: (j * 3 + k) % 7 });
        for (let s = 0; s < blok; s += IK) c.drawImage(karo, x + s, KP15_RIB + k * SH, IK, SH);
      }
      // kıvrık alt kenar: alt şeridin renginde tombul bir rulo, üstünde çapraz büküm izleri
      const P = Y.palet(rk[2]);
      c.fillStyle = P.k; c.fillRect(x, yKiv, blok, KP15_KIV);
      c.strokeStyle = P.g; c.globalAlpha = .45; c.lineWidth = 1.1;
      c.beginPath(); for (let s = 0; s < blok; s += 4.6) { c.moveTo(x + s, yKiv + KP15_KIV - 1); c.lineTo(x + s + 3, yKiv + 1); } c.stroke();
      c.strokeStyle = P.l; c.globalAlpha = .5; c.lineWidth = .7;
      c.beginPath(); for (let s = 0; s < blok; s += 4.6) { c.moveTo(x + s + .8, yKiv + KP15_KIV - 2.2); c.lineTo(x + s + 2.6, yKiv + 1.6); } c.stroke();
      c.globalAlpha = 1;
      // püskül (her iki sütunda bir): düğüm + aşağı sarkan beş iplik (alt şerit renginde)
      for (let s = KP15_IW; s < blok; s += IK) {
        const px = x + s, py = yKiv + KP15_KIV;
        c.lineWidth = 2.2; c.strokeStyle = P.g; c.globalAlpha = .55;
        c.beginPath(); for (let q = -2; q <= 2; q++) { c.moveTo(px + q * 1.1, py); c.quadraticCurveTo(px + q * 1.5, py + 6, px + q * 2.1 + .6, py + 11.5); } c.stroke();
        c.globalAlpha = 1; c.lineWidth = 1.4;
        for (let q = -2; q <= 2; q++) { c.strokeStyle = (q & 1) ? P.a : P.o; c.beginPath(); c.moveTo(px + q * 1.1, py); c.quadraticCurveTo(px + q * 1.5, py + 6, px + q * 2.1, py + 11); c.stroke(); }
        elips(c, px, py + .6, 3.6, 2.6, P.o); elips(c, px + .9, py, 1.8, 1.1, P.l);
      }
    }
    // ribana üst kenar (yürünen yüz): krem, tombul yuvarlak tüp; üstü küçük kabartmalı, her kabartma bir ribana sütunu
    const RP = Y.palet('#fff2de');
    c.fillStyle = RP.o; c.fillRect(0, 1.7, W0, KP15_RIB - 1.7);
    c.beginPath(); for (let x = 0; x < W0 + 1; x += 3.5) { c.moveTo(x + 3.5, 1.9); c.arc(x + 1.75, 1.9, 1.75, 0, TAU); } c.fill();
    c.fillStyle = RP.rgba.g[6]; for (let x = 0; x < W0; x += 3.5) c.fillRect(x - .3, 2.4, .6, KP15_RIB - 3.4);       // sütun araları
    c.fillStyle = RP.rgba.a[16]; for (let x = 0; x < W0; x += 3.5) { c.beginPath(); c.ellipse(x + 2.1, KP15_RIB * .42, .75, KP15_RIB * .3, 0, 0, TAU); c.fill(); }   // sütunların ışığı
    // ribana kenarın yuvarlaklığı (tüp): üstte yumuşak ışık, altta gölge; gövdenin altı hafif koyu (AO)
    let q = c.createLinearGradient(0, 0, 0, KP15_RIB);
    q.addColorStop(0, 'rgba(255,255,255,.26)'); q.addColorStop(.45, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(96,52,72,.22)');
    c.fillStyle = q; c.fillRect(0, 0, W0, KP15_RIB);
    c.fillStyle = 'rgba(96,52,72,.16)'; c.fillRect(0, KP15_RIB, W0, 1.4);
    q = c.createLinearGradient(0, KP15_RIB, 0, yKiv);
    q.addColorStop(0, 'rgba(255,255,255,.05)'); q.addColorStop(1, 'rgba(80,44,70,.14)');
    c.fillStyle = q; c.fillRect(0, KP15_RIB, W0, KP15_GOV);
    q = c.createLinearGradient(0, yKiv, 0, yKiv + KP15_KIV);
    q.addColorStop(0, 'rgba(255,255,255,.22)'); q.addColorStop(.5, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(70,40,60,.25)');
    c.fillStyle = q; c.fillRect(0, yKiv, W0, KP15_KIV);
    // lif hâlesi: üst ve alt kenardan taşan kısa, açık lifler
    c.lineCap = 'round'; c.lineWidth = .55;
    for (let j = 0; j < W0 / 2.2; j++) {
      const x = j * 2.2 + hash(j * 3.1 + b.no) * 1.6, L = 1.2 + hash(j * 5.7) * 1.8, a = -1.57 + (hash(j * 7.3) - .5) * 1.1;
      c.strokeStyle = j % 3 ? 'rgba(255,250,240,.55)' : 'rgba(255,255,255,.35)';
      c.beginPath(); c.moveTo(x, .8); c.lineTo(x + Math.cos(a) * L, .8 + Math.sin(a) * L); c.stroke();
      if (j % 2) { c.strokeStyle = 'rgba(255,248,236,.3)'; c.beginPath(); c.moveTo(x, yKiv + KP15_KIV - .6); c.lineTo(x + Math.cos(-a) * L * .8, yKiv + KP15_KIV - .6 - Math.sin(a) * L * .8); c.stroke(); }
    }
    return im;
  }
  // Kıyı: zemin örgüsünün vadiye kıvrılan tombul ribana kenarı (dikine yuvarlak sütun, yatay kabartmalar, tepesi yuvarlak)
  function kp15KiyiResmi() {
    const O = 1.5, w = 44, h = 400, im = tuval(w * O, h * O), c = im.getContext('2d');
    c.scale(O, O);
    const cx = w / 2, R = 17, ty = R + 4;
    c.beginPath(); c.moveTo(cx - R, h); c.lineTo(cx - R, ty); c.arc(cx, ty, R, Math.PI, 0); c.lineTo(cx + R, h); c.closePath();
    let q = c.createLinearGradient(cx - R, 0, cx + R, 0);
    q.addColorStop(0, '#4f8f72'); q.addColorStop(.32, '#6caa84'); q.addColorStop(.7, '#92cfa3'); q.addColorStop(1, '#7cbd92');
    c.fillStyle = q; c.fill();
    c.save(); c.clip();
    // yatay ribana kabartıları (önden bakınca alt yarısı görünen tombul halkalar)
    for (let y = ty + 4; y < h; y += 7.5) {
      c.strokeStyle = 'rgba(38,86,66,.3)'; c.lineWidth = 2.6;
      c.beginPath(); c.ellipse(cx, y + 1.3, R, 3.1, 0, .12, Math.PI - .12); c.stroke();
      c.strokeStyle = 'rgba(226,250,226,.3)'; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(cx + 2.5, y - 1.2, R * .78, 2.5, 0, .25, Math.PI - .6); c.stroke();
    }
    // tepe: zeminin üst tüpünün yuvarlanıp aşağı döndüğü yer (ışık sağ üstte)
    q = c.createRadialGradient(cx + 6, ty - 8, 1, cx, ty, R * 1.2);
    q.addColorStop(0, 'rgba(236,255,236,.55)'); q.addColorStop(.6, 'rgba(236,255,236,0)'); q.addColorStop(1, 'rgba(40,90,70,.2)');
    c.fillStyle = q; c.fillRect(0, 0, w, ty + R);
    c.restore();
    // lif hâlesi: siluetten taşan kısa lifler (sağda ışıklı)
    c.lineCap = 'round'; c.lineWidth = .6;
    for (let j = 0; j < 70; j++) {
      const sag = j % 2, y = ty + hash(j * 2.3) * (h - ty - 60), L = 1.5 + hash(j * 4.1) * 2.2;
      const x = sag ? cx + R : cx - R, d = sag ? 1 : -1;
      c.strokeStyle = sag ? 'rgba(230,255,230,.5)' : 'rgba(200,236,210,.3)';
      c.beginPath(); c.moveTo(x - d * .5, y); c.quadraticCurveTo(x + d * L * .6, y - 1, x + d * L, y - 1.8 - hash(j) * 1.5); c.stroke();
    }
    for (let j = 0; j < 18; j++) {
      const a = Math.PI + j / 17 * Math.PI, L = 1.6 + hash(j * 9.1) * 2;
      c.strokeStyle = a > Math.PI * 1.5 ? 'rgba(236,255,236,.55)' : 'rgba(210,240,215,.35)';
      c.beginPath(); c.moveTo(cx + Math.cos(a) * (R - .5), ty + Math.sin(a) * (R - .5)); c.lineTo(cx + Math.cos(a + .15) * (R + L), ty + Math.sin(a + .15) * (R + L)); c.stroke();
    }
    // en altta derinliğe karışarak kaybolur
    c.globalCompositeOperation = 'destination-in';
    q = c.createLinearGradient(0, h - 70, 0, h);
    q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = q; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
    im.w = w; im.h = h; im.ty = ty;
    return im;
  }
  // Dev örgü şişi: açık ahşap gövde (damarlı), topuzu yumak renginde; korkuluk ipinin bağlandığı yerde üç tur ip sarılı
  function kp15SisResmi(renk) {
    const O = 2, w = 22, h = 132, im = tuval(w * O, h * O), c = im.getContext('2d'), Y = YD();
    c.scale(O, O);
    const cx = w / 2, P = Y ? Y.palet(renk) : null;
    c.beginPath(); c.moveTo(cx - 4.2, 17); c.lineTo(cx + 4.2, 17); c.lineTo(cx + 3.4, h); c.lineTo(cx - 3.4, h); c.closePath();
    let q = c.createLinearGradient(cx - 4.2, 0, cx + 4.2, 0);
    q.addColorStop(0, '#b4804f'); q.addColorStop(.35, '#dcb07a'); q.addColorStop(.72, '#f4d9ad'); q.addColorStop(1, '#c69660');
    c.fillStyle = q; c.fill();
    c.strokeStyle = 'rgba(130,84,46,.28)'; c.lineWidth = .5;
    for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(cx - 2.6 + j * 1.6, 22 + j * 9); c.quadraticCurveTo(cx - 1.6 + j * 1.5, 72, cx - 2.3 + j * 1.45, h - 4); c.stroke(); }
    c.fillStyle = '#a06c3a'; c.fillRect(cx - 4.9, 15, 9.8, 3.2);
    c.fillStyle = 'rgba(255,236,200,.5)'; c.fillRect(cx + 1, 15.4, 2.6, 1.2);
    // topuz (mat, ışık sağ üstte)
    q = c.createRadialGradient(cx + 2.6, 5.5, 1, cx, 9, 9);
    q.addColorStop(0, P ? P.a : '#fff3d0'); q.addColorStop(.62, P ? P.o : renk); q.addColorStop(1, P ? P.g : '#a07040');
    c.fillStyle = q; c.beginPath(); c.arc(cx, 9, 8.6, 0, TAU); c.fill();
    // ip sarımı (korkuluk buraya bağlanır)
    c.lineCap = 'round';
    for (let j = 0; j < 3; j++) {
      const y = 32 + j * 3.2;
      c.strokeStyle = P ? P.g : '#806040'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(cx - 5, y + 1.4); c.lineTo(cx + 5, y - 1.4); c.stroke();
      c.strokeStyle = P ? P.o : renk; c.lineWidth = 1.8; c.beginPath(); c.moveTo(cx - 4.8, y + 1.2); c.lineTo(cx + 4.8, y - 1.2); c.stroke();
      c.strokeStyle = P ? P.l : '#fff'; c.lineWidth = .5; c.beginPath(); c.moveTo(cx - 3.6, y + .4); c.lineTo(cx + 4, y - 1.8); c.stroke();
    }
    im.w = w; im.h = h; im.bag = 33;   // ipin bağlandığı yer (karo tepesinden)
    return im;
  }
  // Kuzu başı (pamuk perçemli; gözler canlı çizilir, Feza'ya bakar)
  function kp15KuzuBasResmi() {
    const O = 2, w = 60, h = 60, im = tuval(w * O, h * O), c = im.getContext('2d'), Y = YD();
    c.scale(O, O);
    const cx = 30, cy = 34;
    for (let s = -1; s <= 1; s += 2) {   // kulaklar: yana açık, içi pembe
      elips(c, cx + s * 17, cy - 3, 8.6, 4.2, '#e8cdb8', s * .38);
      elips(c, cx + s * 17.4, cy - 2.6, 5.2, 2.1, '#f5b2ae', s * .38);
    }
    elips(c, cx, cy + 1.2, 13.4, 12.4, '#e8cdb8');
    elips(c, cx, cy, 12.6, 11.6, '#fff1e2');
    elips(c, cx - 7.2, cy + 5, 2.8, 1.8, 'rgba(245,150,150,.35)'); elips(c, cx + 7.2, cy + 5, 2.8, 1.8, 'rgba(245,150,150,.35)');
    elips(c, cx, cy + 5.6, 2.3, 1.6, '#f19aa2');
    c.strokeStyle = '#b07a72'; c.lineWidth = .9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx, cy + 7); c.lineTo(cx, cy + 8.4); c.quadraticCurveTo(cx - 2.2, cy + 10, cx - 3.6, cy + 8.6); c.moveTo(cx, cy + 8.4); c.quadraticCurveTo(cx + 2.2, cy + 10, cx + 3.6, cy + 8.6); c.stroke();
    // pamuk perçem: üst üste binen farklı boyda pamuk öbekleri
    if (Y) {
      Y.pamuk(c, cx - 8, cy - 9, 8.5, { tohum: 1, lod: 'o' });
      Y.pamuk(c, cx + 8.5, cy - 9.5, 8, { tohum: 2, lod: 'o' });
      Y.pamuk(c, cx, cy - 12.5, 11.5, { tohum: 0, lod: 'o' });
    } else for (const [x, y, r] of [[-8, -9, 8], [8.5, -9.5, 7.5], [0, -12.5, 10.5]]) { elips(c, cx + x, cy + y + 1, r, r, '#f3dcd0'); elips(c, cx + x, cy + y, r * .94, r * .94, '#fffaf2'); }
    im.cx = cx; im.cy = cy; im.w = w; im.h = h;
    return im;
  }

  // ───────── durum ─────────
  const KP15 = KP15_VADI.map((v, no) => {
    const x0 = v.c0 * T, x1 = v.c1 * T, a = x0 - 14, n = Math.ceil((x1 + 14 - a) / KP15_IW);
    return {
      no, renk: v.renk, buyuk: !!v.buyuk, kacak: !!v.kacak, file: !!v.file, serit: v.serit, temaOff: v.tema, sarkma: v.sarkma,
      x0, x1, a, n, m: v.serit ? 2 : 24, tile: undefined, sis: null,
      dog: new Float32Array(n).fill(-1),     // her ilmeğin doğduğu an (saat); -1 = henüz yok
      on: 0,                                 // doğmuş ilmek sayısı (köprünün ucu: a + on*IW)
      r0: v.r, r: v.r, yx: x0 - v.r - 6, ang: 0, hiz: 0, tamam: false, tamT: -1,
      tut: null, tutX: 0, parmakX: NaN, surdu: false, itme: 0, oto: false,
      bos: 0, yardim: 0, yardimOldu: false, ilkIt: false, ilkT: 0,
      yayA: 0, yayV: 0, alkis: false,
      popS: new Float32Array(n).fill(.28), itV: KP15_ITV0, ez: 0, ezV: 0, zipY: 0, zipV: 0, dalga: [], notaSon: -99, yardimItti: false, kac: 0,
      hizli: 0, dokT: -9, seri: 0, seriT: -9, firil: 0, dokundu: false,               // dokun-hızlandır, tepki merdiveni
      kacEvre: null, kacT: 0, kacX0: 0, kacX1: 0, kacHop: 0, kacLift: 0, kacSek: -1, bekleyecek: false,   // kaçak yumak
      ray: 1, rayV: 0,                                                                 // korkuluk ipinin sarkma yayı
      uc: null, ucX: 0, ucY: 0, ucR: 0, gitti: false,                                  // uçuş + Bilbo şakası
      burstR: ['#ffffff', KP15_RENK[v.renk][0], KP15_RENK[v.renk][1]]
    };
  });
  V15.kopru = V15.kopru || 0;
  V15.sepet = V15.sepet || 0;
  const kp15Uc = b => b.tamam ? Infinity : b.a + b.on * KP15_IW;               // köprünün örülmüş ucu
  const kp15BitX = b => b.x1 + b.r0 * .95;                                      // yumağın karşı kıyıda duracağı yer
  const kp15FileIci = x => x > KP15_FILE.x0 && x < KP15_FILE.x1;
  const KP15_SOYLENDI = {};   // her cümle oyun başına en çok bir kez çağrılır
  const kp15Ses = (k, o) => { if (KP15_SOYLENDI[k]) return; KP15_SOYLENDI[k] = true; try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, { o }); } catch (e) {} };
  // Ses nesneleri (SES_ANAHTAR.md: o.gec = Feza bu x'i geçtiyse söylenmez; o.bitti = durak bitti)
  const KP15_DUR = { gec: 470 * T, bitti: false };
  const KP15_SO = { it: { gec: KP15[0].x1 }, iki: { gec: KP15[1].x1 }, yardim: { gec: KP15[0].x1 }, bilbo: { gec: KP15[2].x1 }, sevinc: {},
    hizli: { gec: KP15[0].x1 - 200 }, kacti: { gec: KP15[1].x1 + 400 }, zipla: { gec: KP15[1].x1 }, file: { gec: KP15_FILE.x1 } };
  let kp15Zipladi = false;   // çocuk köprüde bir kez zıpladı mı (zıpla cümlesi gereksizse söylenmez)

  // Pamuk bulut denizi: her vadi için önceden yerleştirilmiş düzensiz kümeler (üç sıra: derin, arka soluk, ön)
  function kp15BulutDizi(x0, x1, ad, adim0, adimE, y0, yE, w0, wE, tohum) {
    const L = [];
    for (let x = x0 - 70, j = 0; x < x1 + 10; j++) {
      const h1 = hash(tohum + j * 3.7), h2 = hash(tohum * 2 + j * 5.3), w = w0 + h1 * wE;
      L.push({ x, y: y0 + h2 * yE, w, h: w * (.4 + h2 * .07), tur: (j + tohum) % 3, faz: h1 * 6 });
      x += adim0 + hash(tohum * 3 + j) * adimE;
    }
    L.ad = ad;
    return L;
  }
  for (const b of KP15) {
    b.bulut = [
      kp15BulutDizi(b.x0, b.x1, 'derin', 150, 50, ZEMIN + 64, 30, 250, 60, b.no * 11 + 1),
      kp15BulutDizi(b.x0, b.x1, 'arka', 100, 44, ZEMIN - 68, 16, 160, 60, b.no * 11 + 5),
      kp15BulutDizi(b.x0, b.x1, 'on', 88, 48, ZEMIN - 46, 24, 150, 80, b.no * 11 + 8)
    ];
  }
  // Vadiler arası: yolun gerisinde alçak pamuk bulut sırası; kuzu başları buradan çıkar
  const KP15_ARA = [[318, 354, [326, 337, 347]], [368, 408, [377, 389, 400]]].map(([c0, c1, yer], i) => {
    const x0 = c0 * T + 44, x1 = c1 * T - 44;
    return { x0, x1, yer: yer.map(c => c * T + T / 2),
      arka: kp15BulutDizi(x0 + 40, x1 - 40, 'arka', 78, 40, ZEMIN - 88, 12, 140, 50, 40 + i * 7),
      on: kp15BulutDizi(x0 + 40, x1 - 40, 'on', 70, 36, ZEMIN - 70, 10, 125, 45, 60 + i * 7) };
  });
  const KZ = { evre: 'bekle', u: 0, t: 1.2, x: 0, ara: null, sira: 0, cik: 0, ez: 0, ezV: 0, dok: false };
  // Örgü file trambolin durumu
  const FL = { o: null, dip: 0, dipV: 0, dipX: KP15_FILE.x, seri: 0, sonBas: -9, n: 0 };
  const FT = new Float32Array(13), FM = new Float32Array(13), FB = new Float32Array(13);   // file üst, orta, alt kenar y'leri (her kare yeniden)

  // Köprünün x noktasındaki esneme (aşağı +): hafif sarkma + Feza'nın ağırlığı + yaylanma
  function kp15Esne(b, x, fz) {
    const u = sn((x - b.x0) / (b.x1 - b.x0), 0, 1);
    let d = Math.sin(u * Math.PI) * (b.buyuk ? 4 : 2.5);
    if (fz) { const e = (x - P.x) / 110; d += (3 + b.yayA * .6) * Math.exp(-e * e); }
    else d += b.yayA * .35 * Math.sin(u * Math.PI);
    return sn(d, -5, 12);
  }
  // Zıplayınca ilmeklerden yayılan dalga (x'te yukarı +)
  function kp15Dalga(b, x) {
    let dal = 0;
    for (let k = 0; k < b.dalga.length; k++) {
      const w = b.dalga[k], wt = saat - w.t, uz = Math.abs(x - w.x), on = wt * 430;
      if (uz < on) dal += w.a * Math.exp(-wt * 2.4) * Math.exp(-uz / 520) * Math.sin((on - uz) / 46);
    }
    return dal;
  }
  function kp15DalgaEkle(b, x, a) { if (b.dalga.length >= 5) b.dalga.shift(); b.dalga.push({ x, t: saat, a }); }
  // Filenin üst ipinin x'teki y'si (yumak ve çizim aynı yüzeyi kullanır)
  function kp15FileY(x) {
    const u = sn((x - KP15_FILE.x0) / (KP15_FILE.x1 - KP15_FILE.x0), 0, 1), s = Math.sin(u * Math.PI), e = (x - FL.dipX) / 52;
    return ZEMIN - 6 + 2 * s + FL.dip * Math.exp(-e * e) * s;
  }
  // Yumağın altındaki yüzey (köprü, file ya da zemin)
  function kp15YumakZemin(b, x) {
    if (b.file && kp15FileIci(x)) return kp15FileY(x) + 2;
    const fz = P.ground && P.x > b.a && P.x < kp15Uc(b);
    return b.yx > b.x0 ? ZEMIN + kp15Esne(b, x, fz) - 4 : ZEMIN;
  }

  // Yumağı d kadar ileri yuvarla; geçtiği yerde ilmekler doğar (hızlı itince ilmekler daha çabuk "pıt" eder)
  function kp15Ilerlet(b, d) {
    if (!(d > 0) || b.tamam) return;
    const yeni = Math.min(b.yx + d, kp15BitX(b));
    d = yeni - b.yx; if (d <= 0) return;
    b.yx = yeni; b.ang += d / b.r; b.hiz = Math.max(b.hiz, d);
    if (!b.ilkIt) { b.ilkIt = true; b.ilkT = saat; OLAY.emit('yunKopruIt', { no: b.no }); }
    b.bos = 0;
    const pr = sn((b.yx - b.x0) / (b.x1 - b.x0), 0, 1);
    b.r = b.r0 * (1 - .28 * pr);
    const cep = b.yx + b.r * .25;
    while (b.on < b.n && b.a + (b.on + .5) * KP15_IW <= cep) {
      const cx = b.a + (b.on + .5) * KP15_IW;
      if (cx > b.x0 - 14) {
        b.dog[b.on] = saat; b.popS[b.on] = b.itV > 190 ? .17 : .28;   // hızlı itişte ilmek daha çabuk oturur
        // her ilmek temanın bir notası: itiş ezgi olur (muzik15 yunIlmek → e.nota)
        OLAY.emit('yunIlmek', { x: cx, y: ZEMIN, renk: b.renk, no: b.no, ilmek: b.on, nota: tema(b.temaOff + b.on) });
        if (b.itV > 200 && b.on % 4 === 0) kp15Pof(cx, ZEMIN - 2, KP15_YRENK[b.renk], 2, .6);
      }
      b.on++;
    }
    if (b.yx >= b.x1 + b.r * .2) kp15Bitir(b);
  }
  function kp15Bitir(b) {
    if (b.tamam) return;
    for (let i = b.on; i < b.n; i++) { b.dog[i] = saat + (i - b.on) * .06; b.popS[i] = .22; }   // kalan ilmekler sırayla
    b.on = b.n; b.tamam = true; b.tamT = saat; b.tut = null; b.itme = 0; b.hizli = 0; b.firil = 0;
    b.yayV += 30; b.ezV += 3; b.kac = 0;
    b.ray = 3.4; b.rayV = 0;   // korkuluk ipi gevşek gelir, "boing" diye gerilip yaylanır
    kp15Mz('boing', { g: .5 });
    V15.kopru = (V15.kopru || 0) + 1;
    OLAY.emit('yunKopruTamam', { no: b.no });
    if (b.buyuk) kp15Ses('p_yn_kopru_sevinc', KP15_SO.sevinc);
    else { try { if (typeof window.YN15ovgu === 'function') window.YN15ovgu(); } catch (e) {} }
    kp15Pof(b.yx, ZEMIN - b.r, KP15_YRENK[b.renk], 8, 1.1);
    if (typeof burst === 'function') burst(b.yx, ZEMIN - b.r, 8, b.burstR, 130, .9, 6);
    KP15_DUR.bitti = KP15.every(v => v.tamam);
    if (b.kacak && b.kacEvre && b.kacEvre !== 'bitti') b.bekleyecek = true;   // kaçak yumak önce karşıda hoplayarak bekler
    else kp15Yolla(b);
  }
  // Köprüsüz (bulutlu) vadide mi? → o vadiyi döndürür
  function kp15Bulutta(x) {
    for (const b of KP15) if (x > b.x0 + 4 && x < b.x1 - 4 && x > kp15Uc(b) + 6) return b;
    return null;
  }

  // ───────── dokun, hızlandır (tepki merdiveni: 1. küçük hop, 3. büyük hop + lif, 5. fırıldak) ─────────
  const KP15_HOP = [0, 240, 290, 430, 320, 380];
  function kp15Dokunus(b) {
    if (b.tamam || b.gitti) return;
    if (saat - b.dokT < .25) return;
    b.dokT = saat; b.dokundu = true;
    b.seri = saat - b.seriT < 4 ? b.seri + 1 : 1; b.seriT = saat;
    if (b.kacak && !b.kacEvre) { kp15Kac(b); return; }
    if (b.kacEvre) return;
    b.hizli += 3 * KP15_IW;
    const s = b.seri, x = b.yx, y = ZEMIN - b.r * 2;
    b.zipV = -KP15_HOP[Math.min(s, 5)]; b.zipY = Math.min(b.zipY, -1); b.ezV -= 2.5;
    if (s === 3) kp15Pof(x, y, KP15_YRENK[b.renk], 5, .9);
    if (s >= 5) { b.firil = 1.1; b.seri = 0; kp15Pof(x, y + b.r, KP15_YRENK[b.renk], 10, 1.4); kp15Mz('kikir', { n: 2 }); kp15Mz('vizz', { h: .8 }); }
    kp15Mz('tikir', { n: s % 5 });
    try { if (baSt()) BABAANNE15.poz('or', .8); } catch (e) {}   // Babaanne'nin şişleri tıkırdar
  }
  // Kaçak yumak: önce titrer, sonra yokuş aşağı kaçar
  function kp15Kac(b) {
    if (b.kacEvre || b.tamam) return;
    b.kacEvre = 'titre'; b.kacT = 0; b.tut = null; b.hizli = 0; b.itme = 0;
    kp15Ses('p_yn_kopru_kacti', KP15_SO.kacti); kp15Mz('tirr');
    if (KB.b === b) kbBirak();
  }
  // Kaçarken karakterlerin üstünden aşsın: yakınındaki karakterin boyu kadar kalk
  function kp15AsmaK(x, r, cx, boy) { const k = sn((r + 46 - Math.abs(x - cx)) / 50, 0, 1); return (boy + 6) * k * k * (3 - 2 * k); }
  function kp15Asma(x, r) {
    const bi = kbSt();
    return Math.max(kp15AsmaK(x, r, P.x, ZEMIN - P.y + 86), bi ? kp15AsmaK(x, r, bi.x, 64) : 0);
  }
  function kp15KacAdim(b, dt) {
    b.kacT += dt;
    if (b.kacEvre === 'titre') {
      if (P.x < b.yx && P.x > b.yx - b.r - 9) { P.x = b.yx - b.r - 9; if (P.vx > 0) P.vx = 0; }   // titrerken de Feza'nın içinden geçmez
      b.ez = Math.sin(b.kacT * 48) * .07;
      if (b.kacT > .42) { b.kacEvre = 'kac'; b.kacT = 0; b.kacX0 = b.yx; b.kacX1 = kp15BitX(b); b.kacSek = -1; kp15Mz('kikir', { n: 2 }); b.ezV -= 3; }
    } else if (b.kacEvre === 'kac') {
      const u = sn(b.kacT / 1.6, 0, 1), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
      const hedef = b.kacX0 + (b.kacX1 - b.kacX0) * e;
      b.itV = 260;
      if (!b.tamam) kp15Ilerlet(b, hedef - b.yx);
      if (b.tamam && hedef > b.yx) { b.ang += (hedef - b.yx) / b.r; b.yx = hedef; }
      const sek = Math.min(3, Math.floor(u * 4));
      b.kacHop = Math.abs(Math.sin(u * Math.PI * 4)) * 34 * (1 - u * .35);   // dört hop: ip arkasında zikzak çizer
      if (sek !== b.kacSek) { b.kacSek = sek; kp15Mz('boing', { g: .35 }); b.ezV += 1.6; }
      b.kacLift = kp15Asma(b.yx, b.r);
      if (u >= 1) {
        b.kacEvre = 'bekle'; b.kacT = 0; b.kacHop = 0; b.kacLift = 0; b.zipV = -260; b.zipY = -1;
        if (!b.tamam) kp15Bitir(b);
        if (P.x < b.x1 - 120) kp15Ses('p_yn_kopru_zipla', KP15_SO.zipla);   // şimdi köprünün tamamı önünde: zıplama zamanı
      }
    } else if (b.kacEvre === 'bekle') {
      if (b.zipY >= 0 && b.zipV === 0 && (b.kacT % .85) < dt * 1.5) { b.zipV = -230; b.zipY = -1; b.ezV -= 2; }   // karşıda hoplayarak bekler
      if (b.bekleyecek && (P.x > b.yx - b.r - 210 || b.kacT > 7)) { b.bekleyecek = false; b.kacEvre = 'bitti'; kp15Yolla(b); }
    }
  }

  // ───────── uçuş: yumak karakterlerin üstünden yay çizerek Bilbo'ya ya da Babaanne'nin sepetine gider ─────────
  const YER = { x: 0, y: 0, r: 0 }, HED = { x: 0, y: 0 }, NK = { nx: 0, ny: 0, bx: 0, by: 0 };
  // Bilbo'nun burun ucu (nx, ny) ve baş tepesi (bx, by): karakter yayınlıyorsa BILBO15_NOKTA, yoksa tahmin
  function kp15BilboNokta(s) {
    const N = window.BILBO15_NOKTA, yon = s.yon || 1, y = Math.min(ZEMIN, s.y || ZEMIN);
    if (N && Number.isFinite(N.agizX) && Number.isFinite(N.basX) && Math.abs(N.agizX - s.x) < 90 && Math.abs(N.agizY - (y - 34)) < 60) {
      NK.nx = N.agizX; NK.ny = N.agizY - 7; NK.bx = N.basX; NK.by = N.basY;
    } else { NK.nx = s.x + yon * 33; NK.ny = y - 47; NK.bx = s.x + yon * 19; NK.by = y - 58; }
  }
  function kp15Kesisir(x, y, r, haricBa, haricBi) {
    if (Math.abs(x - P.x) < 20 + r && y + r > P.y - 90) return true;
    const ba = baSt(); if (ba && !haricBa && Math.abs(x - ba.x) < 24 + r && y + r > ZEMIN - 134) return true;
    const bi = kbSt(); if (bi && !haricBi && Math.abs(x - bi.x) < 40 + r && y + r > Math.min(ZEMIN, bi.y) - 66) return true;
    return false;
  }
  function kp15UcBasla(b, evre, tepe) {
    const U = b.uc || (b.uc = { evre: null, tur: null, u: 0, t: 0, ek: 0, x0: 0, y0: 0, r0: 0, r1: 0, sure: 1, tepe: 0, a: 0, b: 0, dus: false, vx: 0, vy: 0 });
    U.evre = evre; U.u = 0; U.t = 0; U.ek = 0; U.x0 = b.ucX; U.y0 = b.ucY; U.r0 = b.ucR;
    U.r1 = evre === 'sepet' ? 11 : 18; U.sure = evre === 'sepet' ? 1.3 : .85; U.tepe = tepe || (evre === 'sepet' ? 130 : 60);
    U.a = 0; U.b = 0; U.dus = false;
  }
  function kp15Hedef(b, evre) {
    if (evre === 'sepet') {
      const ba = baSt(), E = window.BABAANNE15_ELLER;
      if (ba && E && Number.isFinite(E.sepetX) && Number.isFinite(E.sepetY) && Math.abs(E.sepetX - ba.x) < 80 && Math.abs(E.sepetY - (ZEMIN - 60)) < 80) { HED.x = E.sepetX; HED.y = E.sepetY - 8; }
      else if (ba) { HED.x = ba.x + 16 * (ba.yon || 1); HED.y = ZEMIN - 70; }
      else { HED.x = b.uc.x0 - 300; HED.y = ZEMIN - 420; }
    } else {
      const s = kbSt();
      if (s) { kp15BilboNokta(s); if (b.uc.tur === 'sapka') { HED.x = NK.bx; HED.y = NK.by - b.uc.r1 * .72; } else { HED.x = NK.nx; HED.y = NK.ny - b.uc.r1 * .9; } }
      else { HED.x = b.uc.x0 + 100; HED.y = ZEMIN - 100; }
    }
    return HED;
  }
  function kp15UcYer(U, H, u) {
    const e = u * u * (3 - 2 * u), apex = Math.min(U.y0, H.y) - U.tepe - U.ek, a = 1 - e;
    const cx = (U.x0 + H.x) / 2, cy = 2 * apex - (U.y0 + H.y) / 2;
    YER.x = a * a * U.x0 + 2 * a * e * cx + e * e * H.x;
    YER.y = a * a * U.y0 + 2 * a * e * cy + e * e * H.y;
    YER.r = U.r0 + (U.r1 - U.r0) * e;
  }
  function kp15UcAdim(b, dt) {
    const U = b.uc;
    if (U.evre === 'saka') { kp15SakaAdim(b, dt); return; }
    if (U.evre === 'bilbo' && !kbSt()) { kp15UcBasla(b, 'sepet'); }
    const H = kp15Hedef(b, U.evre), yeniU = Math.min(1, U.u + dt / U.sure);
    kp15UcYer(U, H, yeniU);
    // bir karaktere değecekse ilerlemez, yalnız yükselir (yay hep karakterlerin ÜSTÜNDEN)
    if (yeniU < .9 && kp15Kesisir(YER.x, YER.y, YER.r, U.evre === 'sepet' && yeniU > .7, U.evre === 'bilbo' || yeniU < .35)) { U.ek += 520 * dt; kp15UcYer(U, H, U.u); }
    else U.u = yeniU;
    b.ucX = YER.x; b.ucY = YER.y; b.ucR = YER.r; b.ang -= dt * 6;
    if (U.u >= 1) {
      if (U.evre === 'bilbo') { U.evre = 'saka'; U.t = 0; U.a = 0; U.b = 0; }
      else kp15Sepete(b);
    }
  }
  function kp15Yolla(b) {   // köprü bitti: Bilbo şakası (varsa) sonra sepet
    b.ucX = b.yx; b.ucY = kp15YumakZemin(b, b.yx) - b.r + 4 + b.zipY; b.ucR = b.r;
    const s = kbSt();
    if (s && kbSakaBasla(b)) {
      kp15UcBasla(b, 'bilbo');
      b.uc.tur = KP15_SAKA[KP15_SAKA_NO++ % 3];
      b.uc.tepe = P.x > Math.min(b.ucX, s.x) - 30 && P.x < Math.max(b.ucX, s.x) + 30 ? 120 : 60;   // arada Feza varsa daha yüksek yay
    } else kp15UcBasla(b, 'sepet');
  }
  function kp15Sepete(b) {
    b.gitti = true;
    const renk = KP15_YRENK[b.renk];
    kp15Mz('pof', { n: 4 }); kp15Pof(b.ucX, b.ucY, renk, 6, .7);
    V15.sepet = (V15.sepet || 0) + 1;
    try {
      const ba = baSt();
      if (ba && typeof BABAANNE15.sepetHop === 'function') BABAANNE15.sepetHop(renk);
      else if (ba && !b.buyuk) BABAANNE15.poz('el_salla', 1.2);
    } catch (e) {}
  }
  // Bilbo şakası (yumak Bilbo'ya vardı)
  function kp15SakaAdim(b, dt) {
    const U = b.uc, s = kbSt();
    U.t += dt;
    if (!s || s.sahip !== 'kopru') { kp15UcBasla(b, 'sepet'); return; }
    kp15BilboNokta(s);
    const r = b.ucR, t = U.t;
    if (U.tur === 'hapsu') {
      // yumağın tüyü burnunu gıdıklar → "ha… ha… hapşu!" → hapşırık yumağı havaya savurur
      if (!U.a) { U.a = 1; kbPoz('hapsir', 1.8); kp15Mz('hapsu', { al: true, n: .35 }); }
      b.ucX = NK.nx + (t < .62 ? Math.sin(t * 40) * 1.4 * t : 0); b.ucY = NK.ny - r * .9; b.ang += dt * 2;
      if (t > .66) { OLAY.emit('yunBilboSaka', { tur: 'hapsu' }); kp15Pof(NK.nx, NK.ny, '#fffaf2', 6, 1.1); kp15UcBasla(b, 'sepet', 170); }
    } else if (U.tur === 'fok') {
      // fok gibi burnunun ucunda dengeler, sonra kafayla sepete yollar
      if (!U.a) { U.a = 1; kbPoz(kbFokPoz(), 2.2); OLAY.emit('yunBilboSaka', { tur: 'fok' }); kp15Mz('pit', { n: 5 }); }
      const sal = Math.sin(t * 7.5) * (1 - Math.min(.6, t * .3));
      b.ucX = NK.nx + sal * 3.2; b.ucY = NK.ny - r * .92 - Math.abs(Math.sin(t * 3.7)) * 2; b.ang = sal * .6;
      if (t > 1.1 && !U.b) { U.b = 1; kp15Mz('boing', { g: .6 }); }
      if (t > 1.22) kp15UcBasla(b, 'sepet', 150);
    } else {
      // şapka: yumak kafasına konar; Bilbo gururla durur, sonra silkelenir, yumak düşer, seker ve sepete hoplar
      if (!U.a) { U.a = 1; kp15Mz('pof', { n: 5 }); OLAY.emit('yunBilboSaka', { tur: 'sapka' }); kbPoz('dur', 1.4); }
      if (!U.dus) {
        const silk = t > 1.4;
        if (silk && !U.b) { U.b = 1; kbPoz('silkelen', 1); }
        const sal = silk ? Math.sin(t * 28) * 4 * Math.min(1, (t - 1.4) * 3) : 0;
        b.ucX = NK.bx + sal; b.ucY = NK.by - r * .72 - (silk ? Math.abs(Math.sin(t * 28)) * 3 : 0); b.ang = sal * .08;
        if (t > 1.9) { U.dus = true; U.vx = 85; U.vy = -170; }   // Feza'dan uzağa, Bilbo'nun arkasına düşer
      } else {
        U.vy += 1400 * dt; b.ucX += U.vx * dt; b.ucY += U.vy * dt; b.ang += U.vx * dt / Math.max(4, r);
        const yer = ZEMIN - r;
        if (b.ucY > yer) { b.ucY = yer; if (U.vy > 140) { U.vy = -U.vy * .42; U.vx *= .7; kp15Mz('pit', { n: 3 }); } else { U.vy = 0; U.vx *= .9; } }
        if (t > 3.0) kp15UcBasla(b, 'sepet', 150);
      }
    }
  }

  // ───────── Bilbo'nun köprü koreografisi (devral ile; üst üste binmesin) ─────────
  //  yol: yumak itilirken Bilbo yumağın ÖNÜNDE (karşı tarafta) bekler, yumağın içinden geçmez
  //  atla: yardım için yumağın üstünden kavisle atlar (hazırlık çömelmesi → uçuş → iniş), arkasına geçer
  //  it: yüzü itiş yönüne dönük, burnuyla birkaç adım iter · saka: köprü sonunda yumakla şaka (Feza'nın sağındaki yerinde)
  const KB = { mod: null, b: null, t: 0, xs: 0, xe: 0, h: 0, sonra: null, son: 0 };
  function kbSt() { return window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null; }
  const kbAlanda = () => P.x > 260 * T - 300 && P.x < 470 * T;
  const kbPoz = (ad, sure) => { try { BILBO15.poz(ad, sure); } catch (e) {} };
  const kbFokPoz = () => window.BILBO15_NOKTA ? 'fok' : 'otur';   // yeni karakter sürümünde 'fok' pozu var (BILBO15_NOKTA yayınlar)
  function kbAl() {
    const s = kbSt(); if (!s || !kbAlanda()) return false;
    if (s.sahip && s.sahip !== 'kopru') return false;   // başka durak almış: dokunma
    if (s.sahip !== 'kopru') { try { BILBO15.devral('kopru'); } catch (e) { return false; } }
    return true;
  }
  function kbBirak() { const s = kbSt(); if (s && s.sahip === 'kopru') { try { BILBO15.poz(null); BILBO15.birak('kopru'); } catch (e) {} } KB.mod = null; KB.b = null; }
  function kbAtla(b, xe, sonra) {
    const s = kbSt(); if (!s || !kbAl()) return;
    s.gitX = NaN; s.vx = 0;
    KB.mod = 'atla'; KB.b = b; KB.t = 0; KB.xs = s.x; KB.xe = xe; KB.h = b.r * 2 + 40; KB.sonra = sonra;
  }
  function kbSakaBasla(b) {
    const s = kbSt(); if (!s || !kbAl()) return false;
    KB.mod = 'saka'; KB.b = b; KB.t = 0; KB.son = 0; s.gitX = NaN;
    return true;
  }
  // Bilbo'yu doğrudan yürüt/koştur (devralınmışken): yumuşak hızlanma, hıza göre poz; durunca verilen yöne (Feza'ya) bakar
  function kbYuru(s, hedef, dt, bakYon) {
    s.gitX = NaN; s.y = ZEMIN;
    const fark = hedef - s.x, isV = sn(fark * 4, -330, 330);
    s.vx = (s.vx || 0) + (isV - (s.vx || 0)) * Math.min(1, dt * 6);
    if (Math.abs(fark) < 3 && Math.abs(s.vx) < 20) s.vx = 0;
    s.x += s.vx * dt;
    const v = Math.abs(s.vx);
    if (v > 5) s.yon = s.vx > 0 ? 1 : -1; else if (bakYon) s.yon = bakYon;
    kbPoz(v > 150 ? 'kos' : v > 12 ? 'yuru' : 'dur');
  }
  function kbAdim(dt) {
    const s = kbSt(); if (!s) return;
    if (KB.mod && s.sahip !== 'kopru') { KB.mod = null; KB.b = null; return; }   // başkası aldıysa bırak
    if (!kbAlanda()) { if (s.sahip === 'kopru') kbBirak(); KB.mod = null; return; }
    // etkin vadi: Feza yumağın arkasında ve yakınında, köprü bitmemiş, yumak kaçmıyor
    let akt = null; for (const b of KP15) if (!b.tamam && !b.kacEvre && P.x > b.x0 - 520 && P.x < b.yx) { akt = b; break; }
    if (!KB.mod && akt) { if (kbAl()) { KB.mod = 'yol'; KB.b = akt; } }
    if (!KB.mod) return;
    const b = KB.b; KB.t += dt;
    if (KB.mod === 'yol') {
      if (b.tamam || b.kacEvre || P.x > b.yx + 20 || P.x < b.x0 - 700) { kbBirak(); return; }   // kaçak yumakta eşlik kendi yerine döner
      const hedef = b.yx + b.r + 105 + b.hizli;                                // yumağın önünde, Feza'dan uzak (dokunuşla öne atılacağı yolu da sayar)
      if (s.x < b.yx - b.r * .2 && s.x > b.yx - b.r - 20 && Math.abs(s.x - hedef) > 60) { kbAtla(b, hedef, 'yol'); return; }   // yumağın gerisinde kaldıysa üstünden atlasın
      kbYuru(s, hedef, dt, -1);
      if (b.yardim > 0 && !b.yardimItti) kbAtla(b, b.yx - b.r - 30, 'it');
    } else if (KB.mod === 'atla') {
      const yon = KB.xe > KB.xs ? 1 : -1; s.yon = yon;
      if (KB.t < .18) { kbPoz('kokla'); s.y = ZEMIN; return; }
      const u = sn((KB.t - .18) / .75, 0, 1), e = u * u * (3 - 2 * u);
      kbPoz('zipla');
      s.x = KB.xs + (KB.xe - KB.xs) * e; s.y = ZEMIN - Math.sin(u * Math.PI) * KB.h;
      if (u >= 1) { s.y = ZEMIN; KB.t = 0; KB.mod = KB.sonra || 'yol'; if (KB.mod === 'it') s.yon = 1; else kbPoz(null); }
    } else if (KB.mod === 'it') {
      s.yon = 1; s.y = ZEMIN;
      if (KB.t < .25) { kbPoz('kokla'); return; }   // kısa hazırlık
      if (!b.yardimItti) { b.yardimItti = true; b.itme = 130; kp15Mz('hav', { kez: 1 }); kp15Ses('p_yn_kopru_bilbo', KP15_SO.bilbo); }
      kbPoz(b.itme > 0 ? 'kokla' : 'dur');
      s.x += ((b.yx - b.r - 26) - s.x) * Math.min(1, dt * 10);
      if (P.x > s.x - 85 && !b.tamam) { b.itme = Math.min(b.itme, 0); }   // Feza geldi: Bilbo yer açar
      if (b.itme <= 0 || b.tamam) { b.yardim = 0; if (b.tamam) { kbBirak(); return; } kbAtla(b, b.yx + b.r + 85, 'yol'); }
    } else if (KB.mod === 'saka') {
      // şaka boyunca Bilbo Feza'nın sağındaki yerinde durur, Babaanne'nin tarafına (sola) bakar; Feza yaklaşırsa önünde kalır
      const U = b.uc, surer = U && !b.gitti && (U.evre === 'bilbo' || U.evre === 'saka');
      if (!surer) { KB.son += dt; if (KB.son > .8) { kbBirak(); return; } } else KB.son = 0;
      s.gitX = NaN; s.y = ZEMIN;
      if (s.x < P.x + 86) kbYuru(s, P.x + 94, dt, -1);
      else { s.vx = 0; s.yon = -1; if (surer && U.evre === 'bilbo') kbPoz('dur'); }
    }
  }

  // ───────── vadiler arası kuzu başları ─────────
  function kp15KuzuAdim(dt) {
    let A = null;
    for (const a of KP15_ARA) if (P.x > a.x0 - 450 && P.x < a.x1 + 260) { A = a; break; }
    KZ.ezV += (-260 * KZ.ez - 13 * KZ.ezV) * dt; KZ.ez = sn(KZ.ez + KZ.ezV * dt, -.3, .3);
    KZ.u += dt;
    if (KZ.evre === 'bekle') {
      KZ.t -= dt;
      if (!A || KZ.t > 0) return;
      const L = cam.x + 90, R = cam.x + vw() - 90;   // sıradaki yer: Feza'nın önünde ve ekranda
      let sec = -1;
      for (let k = 0; k < A.yer.length; k++) { const j = (KZ.sira + k) % A.yer.length, x = A.yer[j]; if (x > P.x + 140 && x > L && x < R) { sec = j; break; } }
      if (sec < 0) { KZ.t = .4; return; }
      KZ.ara = A; KZ.sira = sec + 1; KZ.x = A.yer[sec]; KZ.evre = 'cik'; KZ.u = 0; KZ.dok = false;
      kp15Mz('pit', { n: 6 });
    } else if (KZ.evre === 'cik') {
      const u = Math.min(1, KZ.u / .45), c1 = 1.7;
      KZ.cik = 1 + (c1 + 1) * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);   // hafif taşarak çıkar
      if (u >= 1) { KZ.evre = 'bak'; KZ.u = 0; KZ.cik = 1; }
    } else if (KZ.evre === 'bak') {
      if (!A || A !== KZ.ara || P.x > KZ.x + 380 || KZ.u > 9) { KZ.evre = 'bat'; KZ.u = 0; }
    } else if (KZ.evre === 'bat') {
      KZ.cik = Math.max(0, 1 - KZ.u / .3);
      if (KZ.u >= .3) { KZ.evre = 'bekle'; KZ.t = KZ.dok ? 4 : 1.6; KZ.cik = 0; }
    }
  }
  function kp15KuzuBasY() { return KZ.ara ? ZEMIN - 80 + 50 * (1 - KZ.cik) : ZEMIN; }   // başın ortası (saklıyken ön bulutların arkasında)
  function kp15KuzuDokun(x, y) {
    if (KZ.evre !== 'cik' && KZ.evre !== 'bak') return false;
    const by = kp15KuzuBasY();
    if (Math.abs(x - KZ.x) > 30 || y < by - 34 || y > by + 22) return false;
    kp15Mz('mee'); kp15Pof(KZ.x, by - 10, '#fffaf2', 6, .9);
    KZ.ezV += 5; KZ.evre = 'bat'; KZ.u = 0; KZ.dok = true;
    return true;
  }

  // ───────── örgü file trambolin (motorun 'ustten' cismi: yandan geçilir, yolu kapatmaz) ─────────
  function kp15FileBas(vy) {
    FL.dipX = sn(P.x, KP15_FILE.x0 + 22, KP15_FILE.x1 - 22);
    if (vy > 260) {
      if (saat - FL.sonBas > 1.5) FL.seri = 0;
      const guc = FL.seri < KP15_FILE_GUC.length ? KP15_FILE_GUC[FL.seri] : (vy > 640 ? 560 : 0);
      FL.sonBas = saat; FL.n++;
      FL.dipV += 150 + Math.min(220, vy * .25);
      if (guc) { P.vy = -guc; P.ground = false; P.dj = true; P.buf = 0; FL.seri++; }
      kp15Zipladi = true;
      kp15Mz('boing', { g: sn(vy / 900, .3, 1) });
      kp15Mz('nota', { n: (FL.n - 1) % 8 });   // her zıplayışta bir basamak yukarı
      kp15Pof(P.x, ZEMIN - 4, KP15_FILE.renk, 4, .8);
      OLAY.emit('yunKopruFile', { n: FL.n });
    } else FL.dipV += 34;   // yürüyerek: yalnız hafifçe çöker, zorla zıplatmaz
  }
  if (typeof TUR !== 'undefined' && typeof nesne === 'function') {
    TUR.kaydet('k15KopruFile', {
      kur(o) { o.cisim = { w: KP15_FILE.x1 - KP15_FILE.x0, h: 6, tip: 'ustten', aktif: true, dx: 0, dy: 0 }; FL.o = o; },
      ustune(o, vy) { kp15FileBas(+vy || 0); }
    });
    nesne('k15KopruFile', 415, ZEMIN, { x: KP15_FILE.x });
  }

  // ───────── önbellekleri yaklaşırken birer birer hazırla (karede en çok bir iş) ─────────
  let kp15IsitI = 0;
  function kp15Atki(b) { if (b.tile === undefined) { if (!YD()) return null; try { b.tile = kp15AtkiResmi(b); } catch (e) { b.tile = null; } } return b.tile; }
  function kp15Sis(b) { return b.sis || (b.sis = kp15SisResmi(KP15_YRENK[b.renk])); }
  function kp15Isit() {
    const Y = YD(); if (!Y || kp15IsitI > 11) return;
    const i = kp15IsitI++;
    if (i < 3) Y.bulutResmi(i, 0);
    else if (i < 6) kp15Atki(KP15[i - 3]);
    else if (i === 6) al('kiyi', kp15KiyiResmi);
    else if (i < 10) kp15Sis(KP15[i - 7]);
    else if (i === 10) al('kuzuBas', kp15KuzuBasResmi);
    else Y.isitIste([['yumak', KP15_YRENK[0], 'o', 0], ['yumak', KP15_YRENK[1], 'o', 1], ['yumak', KP15_YRENK[2], 'o', 2], ['yumak', KP15_YRENK[0], 'b', 0]]);
  }

  // ───────── her kare ─────────
  function kp15Adim(dt) {
    saat += dt;
    if (typeof DURUM === 'undefined' || DURUM !== 'oyun') return;
    if (P.x > 260 * T - 1700 && P.x < 470 * T) kp15Isit();
    // uçan yumaklar Feza nerede olursa olsun yerine varsın
    for (const b of KP15) if (b.uc && !b.gitti) kp15UcAdim(b, dt);
    // durak alanı dışında hiçbir ses/poz/çağrı yok (Bilbo bizdeyse yalnız geri bırakılır)
    if (P.x < 260 * T - 700 || P.x > 470 * T + 200) { const s = kbSt(); if (s && s.sahip === 'kopru' && KB.mod !== 'saka') kbBirak(); if (KB.mod !== 'saka') KB.mod = null; else kbAdim(dt); return; }
    const ba = baSt();
    // talimatlar: her biri bir kez (o.gec: Feza o noktayı geçtiyse söylenmez)
    if (P.x > KP15[0].x0 - 620) kp15Ses('p_yn_kopru_it', KP15_SO.it);
    if (KP15[0].ilkIt && !KP15[0].dokundu && !KP15[0].tamam && saat - KP15[0].ilkT > 1.8) kp15Ses('p_yn_kopru_hizli', KP15_SO.hizli);
    if (KP15[0].tamam && P.x > KP15[1].x0 - 520 && !KP15[1].ilkIt && !KP15[1].kacEvre) kp15Ses('p_yn_kopru2', KP15_SO.iki);
    if (P.x > KP15_FILE.x0 - 560 && !kp15Zipladi) kp15Ses('p_yn_kopru_file', KP15_SO.file);

    // file yayı (sarkar, yaylanır)
    FL.dipV += (-210 * FL.dip - 13 * FL.dipV) * dt; FL.dip = sn(FL.dip + FL.dipV * dt, -12, 30);

    for (const b of KP15) {
      const once = b.hiz; b.hiz = 0;
      b.yayV += (-140 * b.yayA - 5 * b.yayV) * dt; b.yayA += b.yayV * dt;                 // köprü esnemesi
      b.ezV += (-220 * b.ez - 11 * b.ezV) * dt; b.ez = sn(b.ez + b.ezV * dt, -.18, .18);   // yumağın ezilip uzaması
      b.rayV += (-80 * (b.ray - 1) - 6 * b.rayV) * dt; b.ray += b.rayV * dt;              // korkuluk ipi
      if (b.zipY < 0 || b.zipV) { b.zipV += 1500 * dt; b.zipY += b.zipV * dt; if (b.zipY >= 0) { b.zipY = 0; b.zipV = b.zipV > 220 ? -b.zipV * .35 : 0; b.ezV += 2.5; } }
      for (let i = b.dalga.length - 1; i >= 0; i--) if (saat - b.dalga[i].t > 2.6) b.dalga.splice(i, 1);
      if (b.firil > 0) { b.firil -= dt; b.ang += dt * 26 * Math.min(1, b.firil * 2); b.ez = Math.sin(saat * 31) * .06; }   // fırıldak
      if (b.kacEvre) kp15KacAdim(b, dt);
      // örülmüş HER parçada yürürken ilmekler temayı çalar (itilen ucun 3 ilmek gerisinde; filede değil)
      const son = b.tamam ? b.a + b.n * KP15_IW : kp15Uc(b) - 3 * KP15_IW;
      if (P.ground && P.y >= ZEMIN - 3 && P.x > b.a && P.x < son && !(b.file && kp15FileIci(P.x))) {
        const i = Math.floor((P.x - b.a) / KP15_IW);
        if ((i >> 1) !== (b.notaSon >> 1)) { kp15Mz('nota', { m: tema(b.temaOff + i) }); kp15DalgaEkle(b, P.x, 3); }
        b.notaSon = i;
      } else b.notaSon = -99;
      if (b.tamam) {
        if (b.buyuk && !b.alkis && ba && ba.x > b.x1 + 30) { b.alkis = true; try { BABAANNE15.poz('alkis', 2.6); } catch (e) {} }
        continue;
      }
      if (b.kacEvre) continue;
      // kaçak yumak: Feza değer değmez (zıplayıp üstünden geçse de) kaçar
      if (b.kacak && P.x > b.yx - b.r - 14 && P.x < b.yx + b.r + 60) { kp15Kac(b); continue; }
      // 1) Feza yürüyerek yumağa dayanıyor: dayanınca yavaş başlar, ittikçe hızlanır (köprü de hızlanır)
      const temas = b.yx - b.r - 9;                                   // Feza'nın elleri yumağın kenarında; gövdesi yumağa girmez
      let itiyor = false;
      if (P.x < b.yx && P.x > temas - 140 && P.y > ZEMIN - b.r * .7 && P.x > temas) {
        itiyor = true;
        kp15Ilerlet(b, Math.min(P.x - temas, b.itV * dt));
        if (!b.tamam) { P.x = Math.min(P.x, b.yx - b.r - 9); if (P.vx > b.itV) P.vx = b.itV; }
      }
      b.itV = itiyor ? Math.min(KP15_ITV, b.itV + 120 * dt) : Math.max(KP15_ITV0, b.itV - 260 * dt);
      // 2) dokunuşla örülen 3 ilmek (hızlı yuvarlanma) ve parmakla sürükleme (yalnız ileri)
      if (b.hizli > 0 && !b.tamam) { const s = Math.min(b.hizli, KP15_HIZLI * dt); b.hizli -= s; const v = b.itV; b.itV = 240; kp15Ilerlet(b, s); b.itV = v; }
      if (b.tut !== null && Number.isFinite(b.parmakX) && b.parmakX > b.yx + 4) kp15Ilerlet(b, Math.min(b.parmakX - b.yx, KP15_SURV * dt));
      if (b.itme > 0 && !b.tamam) { const s = Math.min(b.itme, (b.yardim > 0 ? 80 : 175) * dt); b.itme -= s; kp15Ilerlet(b, s); }
      // 3) Feza vadiyi başka yoldan geçtiyse yumak arkada kendi kendine tamamlar
      if (P.x > b.x1 + 40) b.oto = true;
      if (b.oto && !b.tamam) kp15Ilerlet(b, 300 * dt);
      if (b.tamam) continue;
      // yuvarlanma: kalkışta uzar, durunca yaylanıp oturur; hışırtı sesi
      if (b.hiz > 0 && !(once > 0)) b.ezV -= 1.6;
      if (!(b.hiz > 0) && once > 0) b.ezV += 2.2;
      if (b.hiz > 0) kp15Mz('yuvarla', { h: sn(b.hiz / dt / 240, 0, 1) });
      // 4) yardım: 20 sn gerçek ilerleme yok → Pırıl bir kez söyler; Bilbo yumağın üstünden atlayıp burnuyla iter (vadi başına bir kez)
      if (!b.yardimOldu && b.hiz === 0 && P.x > b.yx - 900 && P.x < b.yx + 40) {
        b.bos += dt;
        if (b.bos > 20) {
          b.yardimOldu = true; b.yardim = 9;
          kp15Ses('p_yn_kopru_yardim', KP15_SO.yardim);
          if (!kbSt()) { b.yardimItti = true; b.itme = 170; }       // Bilbo yoksa yumak kendisi birkaç tur yuvarlanır
        }
      } else if (b.hiz > 0 && !b.yardim) b.bos = 0;
      if (b.yardim > 0) { b.yardim -= dt; if (b.yardim <= 0 && !b.yardimItti) { b.yardimItti = true; b.itme = 170; } }
      if (b.buyuk && b.hiz > 0 && ba) { try { BABAANNE15.poz('or', .8); } catch (e) {} }
    }
    kbAdim(dt);
    { const s = kbSt(); if (KB.mod === 'saka' && s && s.x < P.x + 80) s.x = P.x + 80; }   // şakada Bilbo Feza'nın en az 80 önünde
    kp15KuzuAdim(dt);
    // 5) köprüsüz yerde: Feza pamuk bulutların üstünde; bulutlar onu yavaşça karşı kıyıya taşır (asla takılmaz)
    if (P.ground && P.y >= ZEMIN - 2 && (typeof ustundeki === 'undefined' || !ustundeki) && kp15Bulutta(P.x)) P.x += KP15_BULUTV * dt;
  }

  // Köprüye inişte yaylanma; örülmüş her parçada dalga ve o ilmeğin notası (zıpla-in: her yerde başka nota)
  OLAY.on('inis', e => {
    if (!e || !Number.isFinite(e.x)) return;
    for (const b of KP15) if (e.x > b.a && e.x < Math.min(kp15Uc(b), b.a + b.n * KP15_IW) && !(b.file && kp15FileIci(e.x))) {
      b.yayV += 26 + Math.min(30, (+e.siddet || 0) * 20);
      kp15DalgaEkle(b, e.x, 14);
      const i = Math.floor((e.x - b.a) / KP15_IW);
      kp15Mz('nota', { m: tema(b.temaOff + i) });
      kp15Pof(e.x, ZEMIN - 2, KP15_YRENK[b.renk], 4, .8);
      kp15Zipladi = true;
    }
  });

  // ───────── çizim ─────────
  const KP15_BK = ['bulut0', 'bulut1'];
  const kp15BulutIm = tur => { const Y = YD(); return Y ? Y.bulutResmi(tur, 0) : al(KP15_BK[tur & 1], () => kp15Bulut(tur & 1)); };
  function kp15BulutSira(L, x0, x1, alfa, bobA) {
    const sol = cam.x - 320, sag = cam.x + vw() + 40;
    g.globalAlpha = alfa;
    for (let k = 0; k < L.length; k++) {
      const c = L[k]; if (c.x + c.w < sol || c.x > sag || c.x + c.w < x0 || c.x > x1) continue;
      g.drawImage(kp15BulutIm(c.tur), c.x, c.y + Math.sin(saat * .8 + c.faz) * bobA, c.w, c.h);
    }
    g.globalAlpha = 1;
  }
  // Arka katman: vadi (pamuk bulut denizi), kıyıların tombul ribana kenarı
  function kp15VadiCiz(b) {
    const yb = cam.y + H / S + 20;
    g.save(); g.beginPath(); g.rect(b.x0, ZEMIN - 90, b.x1 - b.x0, yb - ZEMIN + 90); g.clip();   // bulutlar kıyıya taşmasın
    g.drawImage(al('vadiUst', kp15VadiUst), b.x0, ZEMIN - 56, b.x1 - b.x0, 42);
    g.drawImage(al('vadi', kp15VadiArka), b.x0, ZEMIN - 14.5, b.x1 - b.x0, Math.max(10, yb - (ZEMIN - 14.5)));
    kp15BulutSira(b.bulut[0], b.x0 - 300, b.x1, .5, 4);     // derinde soluk
    kp15BulutSira(b.bulut[1], b.x0 - 300, b.x1, .78, 3);    // arkada daha soluk pamuk sırası
    kp15BulutSira(b.bulut[2], b.x0 - 300, b.x1, 1, 3);      // yürünen çizgiye kadar ön kümeler (ayaklar hafifçe gömülür)
    g.restore();
    const K = al('kiyi', kp15KiyiResmi);
    g.drawImage(K, b.x0 - K.w / 2 + 2, ZEMIN - K.ty - 2, K.w, K.h);
    g.drawImage(K, b.x1 - K.w / 2 - 2, ZEMIN - K.ty - 2, K.w, K.h);
    // kıyı ağzına taşan küçük pamuklar (keskin kenar görünmesin)
    const Y = YD();
    if (Y) { Y.pamuk(g, b.x0 + 22, ZEMIN + 22, 16, PO[0]); Y.pamuk(g, b.x1 - 22, ZEMIN + 24, 15, PO[1]); }
  }
  // Dev şişler ve korkuluk ipi (köprü bitince gerilir; bitmeden soldaki şişten gevşek uç sarkar)
  function kp15SisCiz(b) {
    const im = kp15Sis(b), SC = 1.2, L = SC * (im.h - im.bag) - 10;
    const xs = b.a - 14, xe = b.x1 + 28, as = -.14, ae = .14;
    for (let k = 0; k < 2; k++) {
      const x = k ? xe : xs, a = k ? ae : as;
      g.save(); g.translate(x, ZEMIN + 4); g.rotate(a); g.drawImage(im, -im.w * SC / 2, -im.h * SC + 10, im.w * SC, im.h * SC); g.restore();
      elips(g, x, ZEMIN + 3, 10, 4.6, '#6caa84'); elips(g, x + 2, ZEMIN + 1.6, 6, 2.2, 'rgba(226,250,226,.45)');   // saplandığı yerde küçük yün tümsek
    }
    const Y = YD(); if (!Y) return;
    const lx = xs + L * Math.sin(as), ly = ZEMIN + 4 - L * Math.cos(as), rx = xe + L * Math.sin(ae), ry = ZEMIN + 4 - L * Math.cos(ae);
    const renk = KP15_YRENK[b.renk], rz = Y.ruzgar(saat + b.no);
    if (b.tamam) {
      const sag = b.sarkma * sn(b.ray, .2, 4) + rz * 3;
      Y.ip(g, lx, ly, (lx + rx) / 2, (ly + ry) / 2 + 2 * sag, rx, ry, 4.4, renk);
    } else Y.ip(g, lx, ly, lx + 9 + rz * 4, ly + 22, lx + 5 + rz * 9, ly + 40, 4, renk);
  }
  // Köprü (atkı sütunları) — bütün karakterlerin arkasında (zemin gibi)
  function kp15KopruCiz(b) {
    if (b.on <= 0) return;
    const im = kp15Atki(b), son = Math.min(b.n, b.on), fz = P.ground && P.y >= ZEMIN - 3 && P.x > b.a && P.x < b.a + son * KP15_IW;
    const L = cam.x - 60, R = cam.x + vw() + 60, IW = KP15_IW, O = KP15_OLC, AH = KP15_AH, yar = IW / 2;
    const yedek = im ? null : al(KP15_IK[b.renk], () => kp15Ilmek(b.renk));
    for (let i = 0; i < son; i++) {
      const cx = b.a + (i + .5) * IW; if (cx < L || cx > R) continue;
      if (b.file && kp15FileIci(cx)) continue;                       // ortada file var
      const yas = saat - b.dog[i]; if (b.dog[i] < 0 || yas < 0) continue;
      const k = sn(yas / b.popS[i], 0, 1);
      if (yedek) {
        const e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2), sc = .4 + .6 * e, w = IW + 8;
        g.drawImage(yedek, cx - w * sc / 2, ZEMIN - 6 + (1 - k) * -16 + kp15Esne(b, cx, fz) - kp15Dalga(b, cx), w * sc, KP15_SH * sc);
        continue;
      }
      const sx = (i % b.m) * IW * O;
      if (k < 1) {   // "pıt": yukarıdan (kaçak yumakta bir aşağıdan bir yukarıdan: zikzak) düşüp hafif taşarak yerine oturur
        const e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2), sc = .4 + .6 * e, yon = b.kacak && (i & 1) ? -1 : 1;
        const w = (IW + .8) * sc;
        g.drawImage(im, sx, 0, IW * O, AH * O, cx - w / 2, KP15_UST + (1 - k) * -16 * yon + kp15Esne(b, cx, fz), w, AH * sc);
      } else {       // yerine oturmuş: iki yarım sütun (sarkma ve dalga yumuşak görünsün)
        for (let h = 0; h < 2; h++) {
          const hx = cx - yar / 2 + h * yar, dal = kp15Dalga(b, hx);
          g.drawImage(im, sx + h * yar * O, 0, yar * O, AH * O, hx - yar / 2 - .35, KP15_UST + kp15Esne(b, hx, fz) - dal, yar + .7, AH * (1 + Math.max(0, dal) * .012));
        }
      }
    }
  }
  const KP15_IK = ['ilmek0', 'ilmek1', 'ilmek2'];
  // Bükümlü ip, çoklu nokta (file kenarları): koyu alt vuruş + desenli orta + ince açık çizgi
  function kp15PoliIp(D, X0, w, N, k, renk) {
    const Y = YD(), P2 = Y ? Y.palet(renk) : null, des = Y ? Y.ipDesen(g, renk) : null;
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (let pas = 0; pas < 3; pas++) {
      g.beginPath();
      const oy = pas === 2 ? -k * .14 : 0;
      for (let i = 0; i <= N; i++) { const x = X0 + i * w; if (i) g.lineTo(x, D[i] + oy); else g.moveTo(x, D[i] + oy); }
      if (pas === 0) { g.globalAlpha = .6; g.strokeStyle = P2 ? P2.g : '#8f73b5'; g.lineWidth = k; }
      else if (pas === 1) { g.globalAlpha = 1; g.strokeStyle = des || (P2 ? P2.o : renk); g.lineWidth = k * .72; }
      else { g.globalAlpha = .6; g.strokeStyle = P2 ? P2.l : '#f3e6ff'; g.lineWidth = Math.max(.5, k * .2); }
      g.stroke();
    }
    g.globalAlpha = 1;
  }
  // Örgü file trambolin: iki küçük şiş arasında gerili, iki sıra baklava ilmekli yün file
  function kp15FileCiz() {
    const X0 = KP15_FILE.x0, X1 = KP15_FILE.x1, N = 12, w = (X1 - X0) / N, renk = KP15_FILE.renk, Y = YD();
    const dp = Math.max(0, FL.dip);
    for (let i = 0; i <= N; i++) {
      const x = X0 + i * w, s = Math.sin(i / N * Math.PI);
      FT[i] = kp15FileY(x); FB[i] = FT[i] + 20 + 14 * s + dp * .45 * s; FM[i] = (FT[i] + FB[i]) / 2;
    }
    // küçük şiş direkler (bulutun içine saplı)
    const im = kp15Sis(KP15[2]);
    for (let k = 0; k < 2; k++) {
      const x = k ? X1 + 3 : X0 - 3;
      g.save(); g.translate(x, ZEMIN + 36); g.rotate(k ? .1 : -.1); g.drawImage(im, -im.w * .3, -im.h * .55, im.w * .6, im.h * .6); g.restore();
    }
    // baklava ilmekler: üst → orta → alt çapraz
    g.lineCap = 'round';
    for (let pas = 0; pas < 2; pas++) {
      g.strokeStyle = pas ? '#efdcfa' : '#8f73b5'; g.lineWidth = pas ? 1.5 : 3; g.globalAlpha = pas ? .95 : .5;
      g.beginPath();
      for (let i = 0; i < N; i++) {
        const xa = X0 + i * w, xb = xa + w;
        g.moveTo(xa, FT[i]); g.lineTo(xb, FM[i + 1]); g.moveTo(xb, FT[i + 1]); g.lineTo(xa, FM[i]);
        g.moveTo(xa, FM[i]); g.lineTo(xb, FB[i + 1]); g.moveTo(xb, FM[i + 1]); g.lineTo(xa, FB[i]);
      }
      g.stroke();
    }
    g.globalAlpha = 1;
    kp15PoliIp(FB, X0, w, N, 3.4, renk);
    kp15PoliIp(FT, X0, w, N, 5.2, renk);
    // köşelerde minik ponponlar
    if (Y) { Y.ponpon(g, X0 - 1, FT[0] - 2, 8, '#f4a6b8', PON_O); Y.ponpon(g, X1 + 1, FT[N] - 2, 8, '#f4a6b8', PON_O); }
  }
  const PON_O = { hale: 1 };
  const PO = [{ tohum: 0 }, { tohum: 1 }, { tohum: 2 }];   // pamuk seçenekleri (yeniden kullanılır)
  // Vadiler arası: yolun gerisindeki alçak pamuk sırası ve aralarından çıkan kuzu başı
  function kp15AraCiz(a) {
    kp15BulutSira(a.arka, -1e9, 1e9, .72, 2);
    if (KZ.ara === a && KZ.evre !== 'bekle') kp15KuzuBasCiz();
    kp15BulutSira(a.on, -1e9, 1e9, 1, 2);
  }
  function kp15KuzuBasCiz() {
    const im = al('kuzuBas', kp15KuzuBasResmi), x = KZ.x, y = kp15KuzuBasY();
    const yon = sn((P.x - x) / 260, -1, 1), egim = yon * .12 + Math.sin(saat * 2.1) * .03;
    const sx = 1.12 * (1 + KZ.ez * .5), sy = 1.12 * (1 - KZ.ez);
    g.save(); g.translate(x, y + 10); g.rotate(egim); g.scale(sx, sy); g.translate(0, -10);
    g.drawImage(im, -im.cx, -im.cy, im.w, im.h);
    // gözler: Feza'ya bakar, arada kırpar
    const kirp = (saat + x * .01) % 3.4 < .13 ? .15 : 1, gx = yon * 1.5, gy = sn(((P.y - 60) - y) / 220, -1, 1) * .9;
    elips(g, -5 + gx, -1 + gy, 1.9, 2.3 * kirp, '#3a2a2c'); elips(g, 5 + gx, -1 + gy, 1.9, 2.3 * kirp, '#3a2a2c');
    if (kirp > .5) { elips(g, -4.4 + gx, -1.8 + gy, .7, .7, '#ffffff'); elips(g, 5.6 + gx, -1.8 + gy, .7, .7, '#ffffff'); }
    g.restore();
  }
  const KP15_YO = { don: 0, ez: 0, uc: 1, ucFaz: 0, hale: 1, tohum: 0, golgeY: null };   // YD15.yumak seçenekleri (yeniden kullanılır)
  // Yumak: YD15 yumağı (iplik sarımı + lif hâlesi + gevşek uç); yuvarlanırken yalnız sarım döner, ışık yerinde kalır
  function kp15YumakCiz(b) {
    if (b.gitti) return;
    const uc = !!b.uc;
    let r, x, y, zemin = 0;
    if (uc) { r = b.ucR; x = b.ucX; y = b.ucY; }
    else {
      r = b.r; x = b.yx + (b.kacEvre === 'titre' ? Math.sin(saat * 70) * 2.2 : 0);
      zemin = kp15YumakZemin(b, x);
      y = zemin - r + 4 + b.zipY - b.kacHop - b.kacLift;
    }
    if (x + r < cam.x - 60 || x - r > cam.x + vw() + 60) return;
    // ışıltı (itilmeyi bekleyen yumak hafifçe nefes alır gibi parlar)
    if (!b.tamam && !b.ilkIt) { g.globalAlpha = .45 + .2 * Math.sin(saat * 2.4 + b.no); const hr = r * 2.2; g.drawImage(al('hale', kp15Hale), x - hr, y - hr, hr * 2, hr * 2); g.globalAlpha = 1; }
    const Y = YD(), renk = KP15_YRENK[b.renk];
    // yumaktan köprünün örülen ucuna inen bükümlü ip (hoplayınca gerilir, kaçarken zikzak çizer)
    if (b.on > 0 && !b.tamam && !uc && Y) {
      const ux = b.a + (b.on - .5) * KP15_IW, uy = KP15_UST + 6;
      Y.ip(g, x - r * .45, y + r * .86, (x - r * .45 + ux) / 2 - 6, Math.max(y + r, uy) + 8, ux, uy, 4.4, renk);
    }
    if (Y) {
      KP15_YO.don = b.ang; KP15_YO.ez = b.ez; KP15_YO.uc = b.on > 0 && !b.tamam && !uc ? 0 : uc ? .7 : 1; KP15_YO.ucFaz = b.no * 1.7;
      KP15_YO.tohum = b.no; KP15_YO.golgeY = uc ? null : zemin + 2;
      Y.yumak(g, x, y, r, renk, KP15_YO);
      return;
    }
    // yedek çizim (YD15 yok)
    const p = KP15_RENK[b.renk];
    if (!uc) elips(g, x, zemin + 2, r * .85, 8, 'rgba(70,90,70,.22)');
    g.save(); g.translate(x, y + r); g.scale(1 + b.ez, 1 - b.ez); g.translate(-x, -(y + r));
    g.drawImage(al(KP15_TK[b.renk], () => kp15Top(b.renk)), x - r * 70 / 64, y - r * 70 / 64, r * 140 / 64, r * 140 / 64);
    g.save(); g.beginPath(); g.arc(x, y, r - 1.5, 0, TAU); g.clip(); g.lineCap = 'round';
    for (let aile = 0; aile < 2; aile++) {
      const egim = aile ? -.95 : .4;
      for (let j = 0; j < 5; j++) {
        const ph = b.ang * (aile ? .8 : 1) + j * Math.PI / 5, cz = Math.cos(ph), rx = Math.abs(Math.sin(ph)) * r * .95; if (rx < 2) continue;
        g.strokeStyle = cz > 0 ? 'rgba(255,255,255,.42)' : p[3]; g.globalAlpha = cz > 0 ? .9 : .55; g.lineWidth = Math.max(2, r * .06);
        g.beginPath(); g.ellipse(x, y, rx, r * .97, egim, cz > 0 ? -Math.PI / 2 : Math.PI / 2, cz > 0 ? Math.PI / 2 : Math.PI * 1.5); g.stroke();
      }
    }
    g.globalAlpha = 1; g.restore(); g.restore();
  }
  const KP15_TK = ['top0', 'top1', 'top2'];
  // Ön: bulut üstünde yürüyenlerin ayaklarında küçük pamuk bulut (Feza, Babaanne, Bilbo)
  function kp15PufCiz(x, k) {
    const bob = Math.sin(saat * 3 + k) * 2, Y = YD();
    if (Y) { Y.pamuk(g, x - 20, ZEMIN - 7 + bob, 14, PO[0]); Y.pamuk(g, x + 21, ZEMIN - 6 + bob, 13, PO[2]); Y.pamuk(g, x + 1, ZEMIN - 10 + bob, 18, PO[1]); return; }
    g.drawImage(al('puf', kp15Puf), x - 40, ZEMIN - 22 + bob, 80, 40);
  }

  YUN15.durak({
    ad: 'kopru', x0: 260, x1: 470,
    adim(dt) { if (dt > 0 && dt < .5) kp15Adim(dt); },
    cizArka() {
      const L = cam.x - 80, R = cam.x + vw() + 80;
      for (const a of KP15_ARA) if (a.x1 + 160 > L && a.x0 - 160 < R) kp15AraCiz(a);
      for (const b of KP15) if (b.x1 + 160 > L && b.x0 - 160 < R) {
        kp15VadiCiz(b); kp15KopruCiz(b);
        if (b.file && KP15_FILE.x1 + 40 > L && KP15_FILE.x0 - 40 < R) kp15FileCiz();
        kp15SisCiz(b);
      }
    },
    ciz() {
      for (const b of KP15) if (b.uc || (b.yx + 100 > cam.x - 80 && b.yx - 100 < cam.x + vw() + 80)) kp15YumakCiz(b);
    },
    cizOn() {
      if (kp15Bulutta(P.x) && P.y >= ZEMIN - 6) kp15PufCiz(P.x, 0);
      const ba = baSt(), bi = kbSt();
      if (ba && kp15Bulutta(ba.x)) kp15PufCiz(ba.x, 1);
      if (bi && kp15Bulutta(bi.x) && Math.min(ZEMIN, bi.y) > ZEMIN - 6) kp15PufCiz(bi.x, 2);
    },
    dokun(x, y, id) {
      if (kp15KuzuDokun(x, y)) return false;   // kuzu başı: yalnız tepki, Feza yine yürür
      for (const b of KP15) {
        if (b.gitti || b.uc) continue;   // bitmiş yumak şakada / sepete uçuyor
        const rr = b.r, cy = ZEMIN - rr + b.zipY - b.kacHop - b.kacLift;
        if (Math.hypot(x - b.yx, y - cy) > rr + 46) continue;
        if (b.tamam) {   // karşıda bekleyen yumağa dokununca hoplar (tepki; yutmaz)
          if (b.zipY > -2) { b.zipV = -420; b.zipY = -1; b.ezV -= 3; kp15Mz('pof', { n: b.no + 2 }); }
          return false;
        }
        if (b.kacak) { kp15Dokunus(b); return false; }   // kaçak yumak dokununca kaçar: Feza peşinden yürüsün
        kp15Dokunus(b);                                    // 3 ilmek birden + hop
        if (b.kacEvre) return false;
        b.tut = id; b.tutX = x; b.parmakX = x; b.surdu = false;
        return true;                                       // yumak tutulup sürüklenebilir
      }
      // örülmüş köprüye dokunuş: bitmemişse 3 ilmek birden, bitmişse o ilmeğin notası + dalga (yutmaz: Feza yine yürür)
      for (const b of KP15) {
        if (x < b.a || x > Math.min(kp15Uc(b), b.a + b.n * KP15_IW) || y < KP15_UST - 26 || y > KP15_UST + 52) continue;
        if (!b.tamam) kp15Dokunus(b);
        else { const i = Math.floor((x - b.a) / KP15_IW); kp15Mz('nota', { m: tema(b.temaOff + i) }); kp15DalgaEkle(b, x, 8); }
        return false;
      }
      return false;
    },
    surukle(x, y, id) {
      for (const b of KP15) if (b.tut === id) { b.parmakX = x; if (Math.abs(x - b.tutX) > 14) b.surdu = true; return true; }
      return false;
    },
    birak(x, y, id) {
      for (const b of KP15) if (b.tut === id) { b.tut = null; b.parmakX = NaN; return true; }
      return false;
    }
  });
  // Test kancası (yalnız okuma/deneme için)
  window.KP15T = { vadi: KP15, uc: kp15Uc, bulutta: kp15Bulutta, KB, KZ, FL, dokunus: i => kp15Dokunus(KP15[i]), get sakaNo() { return KP15_SAKA_NO; } };
})();
