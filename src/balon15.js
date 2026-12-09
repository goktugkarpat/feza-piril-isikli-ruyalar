/* balon15.js — Bölüm 15 "Babaannemin Yün Ülkesi", Durak 9: Bere balonla uçuş (sütun 1480–1900; gün batımı → akşam, ilk yıldızlar).
   Çayırda sönük, kocaman bir örgü bere ve altında iplerle bağlı örgü bir sepet durur. Feza yaklaşınca bere sıcak havayla yavaşça
   şişip balon olur; Feza sepete varınca biner, Babaanne (örgüsü elinde) ve Bilbo (sepetin önünde) da biner, Pırıl yanında süzülür.
   Balon yükselir ve ~50 sn gün batımı göğünde ilerler. Kontrol: oyunun öteki uçuşları gibi — parmağın olduğu yüksekliğe doğru süzülür
   (klavye ↑/↓ yedek); hiç dokunmasa da yolculuk kendi kendine güzelce tamamlanır.
   Gökte: süzülen renkli PONPONLAR (balona değince ya da dokununca "pof", sepete düşer; sayı V15.balon), pamuk bulutlar (içinden
   geçince yumuşakça dağılır, sonra yeniden toplanır), yolun ikinci yarısında ilk yıldızlar (dokununca çıngırak gibi çınlar).
   Sonda balon Battaniye Tepesi'ne (sütun ~1890) yavaşça iner, herkes iner; P kontrolü temizce geri verilir.

   Kamera: oyun.js B15'te P.ucus doluyken uçuş kamerasını kendiliğinden verir (Feza ekranın solunda, dikeyde P.y'yi izler).
   Balon çok uzun olduğu için uçuşta P.y = ayak - BL_OFS (balonun ortasına doğru) tutulur; çizim ayak konumunu P.y + kayma ile bulur.
   İnişte kayma yumuşakça sıfıra iner, P.y = 720 ile bırakılır (ışınlama yok).
   Canlılık (3. tur): sepet berenin ağzından sarkaç gibi asılı (hızlanınca geride kalır, salınır); bere ezilip uzar; parmağı az sönümlü
   yayla izler; ponpona çarpınca küçük hop; bulutun içinden geçince herkes bir an pamuk sakallı; üç yerde rüzgâr balonu sallar, bere
   ponponu fırıl fırıl döner; yıldızlar sırayla nota çalar; iniş 4,2 sn, yaylanarak oturur. Yolcular yan yana: Babaanne · Feza · Bilbo.
   Olaylar: yunBalonBin · yunBalonKalkis · yunBalonPonpon {x,y,renk,n} · yunBalonBulut {x,y} · yunBalonRuzgar · yunBalonYildiz {x,y,i,n} · yunBalonInis · yunBalonBitti.
   Dışa: window.BALON15.x / .y (sepet ortası, sepet tabanı), .ucuyor, .faz — kuzular vb. izleyebilsin.
   Test: ?sessiz&atla&bolum=15&b15x=1490  (window.BALON15.test('bin') balona hemen bindirir; .test('son') inişe atlar) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  // ── sabitler (dünya birimi) ──
  const BL_X0 = 1505 * T + T / 2;          // balonun çayırdaki yeri (sepet ortası)
  const BL_X1 = 1889 * T;                  // Battaniye Tepesi'nde iniş yeri (sepet ortası)
  const BL_ZEMIN = 720;
  const BL_TABAN = 8;                      // sepet tabanı zeminden bu kadar yukarıda (ayaklar sepetin tabanında)
  const BL_OFS = 180;                      // uçuşta P.y = ayak - BL_OFS (kamera balonun tamamını görsün)
  const BL_HIZ = 350;                      // seyir hızı (birim/sn) → ~42 sn uçuş (binişten inişe toplam < 60 sn)
  const BL_YUKARI = 470, BL_ASAGI = 650;   // ayakların uçuş bandı (kamera dünyanın tepesine dayanmasın)
  const BL_SEYIR = 505;                    // dokunulmazken seyir yüksekliği (ayak)
  const BL_IN_SURE = 4.2;                  // iniş süresi (sn): yavaşlayarak süzülür, yaylanarak oturur
  const BL_INIS_BAS = BL_X1 - BL_HIZ * BL_IN_SURE / 2;   // inişe başlama (hız sürekli: dışa doğru yavaşlayan eğri)
  const BL_PIV = 150;                      // sarkaç noktası: berenin ağzı (ayaktan yukarı)
  const BL_RUZGAR = [1598, 1702, 1806];    // arada bir rüzgâr balonu sallayıp güldürür (sütun)
  const nakislar = [[1552,650,'#f4848f'],[1654,504,'#5cc8ba'],[1756,640,'#eaa944'],[1844,507,'#b694e3']]
    .map(([sutun,y,renk])=>({x:sutun*T,y,renk,gecildi:false}));
  // sepet içindeki yerler (sepet ortasına göre x; ayak y'si tabana göre)
  const BL_KENAR_SABIT = 38;
  // Yan yana, üst üste binmeden: Babaanne – Feza ≥ 85, Feza – Bilbo ≥ 75 (TASARIM3); Feza ortada
  const BL_FEZA_DX = 0, BL_FEZA_DY = -36;  // Feza küçük bir yumak taburenin üstünde: başı ve omuzları kenarın üstünde
  const BL_BA_DX = -92, BL_BI_DX = 84, BL_BI_DY = -BL_KENAR_SABIT + 20;   // Bilbo 'sepette' pozu: ön pati uçları y-27 → kenarın üstünde
  const BL_KENAR = 38;                     // sepet kenarının ayaktan yüksekliği
  const BL_SW = 142;                       // sepetin yarı genişliği (üst) — üç yolcu yan yana sığsın

  const PI = Math.PI, P2 = PI * 2;
  const bl01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const blYum = k => { k = bl01(k); return k * k * (3 - 2 * k); };
  const blKar = (a, b, k) => a + (b - a) * k;

  // ── renkler ──
  const RB = {
    bere: '#e0606a', bereG: '#a83e4e', bereA: '#f7a39c', fitil: '#f08a86', fitilG: '#b44a56',
    kenar: '#f2c35e', kenarG: '#c9933a', kenarA: '#ffe29a',
    pon: '#fff3e0', ponG: '#e9cfd8', ponA: '#ffffff',
    sepet: '#d79a5a', sepetG: '#a86c38', sepetA: '#f1c28a', sepetK: '#8a5530',
    ip: '#f6ead2', ipG: '#bda98a',
    bulut: '#fff8f2', bulutG: '#e6d2e4'
  };
  const BL_PON_RENK = ['#f48fb1', '#8fd6c2', '#f7c95e', '#b6a2ea', '#ff9f7a', '#7fc0f0'];

  // ── durum ──
  const st = {
    faz: 'bekle',      // bekle → bin → kalk → uc → in → cik → bitti
    t: 0, sis: 0,      // sis: berenin şişme oranı 0..1
    bx: BL_X0, fy: BL_ZEMIN - BL_TABAN, vx: 0, ofs: 0, hedefY: BL_SEYIR, vy: 0,
    sallan: 0, sallanV: 0,       // sepetin sallanma açısı (yay)
    fezaPoz: 'ayakta', sevT: 0,
    baPoz: 'or', baPozB: 'or', baGecis: 1,
    girX: 0, girY: 0, baX0: 0, baY0: 0, biX0: 0, biY0: 0,
    sepet: [],         // sepete düşmüş ponponların renkleri
    sesP: false, sesY: false, sesI: false, ipucu: 0, isik: 0,
    yerdeT: 0,
    th: 0, thV: 0,               // sepetin sarkaç açısı (ağız noktası çevresinde) ve hızı
    ez: 0, ezV: 0,               // berenin ezilme-uzama yayı (ponpon hopu, iniş)
    sepEz: 0,                    // inişte sepetin ezilmesi
    sakal: 0,                    // bulut sakalı (1 → herkes pamuk sakallı; yavaşça dökülür)
    ruz: 0, ruzI: 0, pomA: 0, pomV: 0,   // rüzgâr; ponponun dönüşü
    nota: 0,                     // yıldız notası sırası
    fzPoz: 'ayakta', fzPozB: 'ayakta', fzGecis: 1,
    sesG: false, sesB: false
  };
  V15.balon = V15.balon || 0;
  V15.balonRenk = V15.balonRenk || [];

  // Pırıl'ın konumu (balonun yanında, yumuşak izler)
  const PR = { x: 0, y: 0, hazir: false };

  // ── gün ilerleyişi: DUNYA'nın dn15Gun'u; durak içinde ortada turuncudan mora geçiş (dn15Gun burada sabitse de) ──
  function blGun(x) {
    const g0 = typeof window.dn15Gun === 'function' ? window.dn15Gun(x) : .66;
    const c = x / T, kendi = .66 + .3 * blYum((c - 1600) / 220);
    return Math.max(g0, Math.min(1, kendi));
  }

  // ══════════════ gökteki nesneler ══════════════
  // Ponponlar: [sütun, y] — çoğu seyir yolunda (dokunmadan da toplanır), birkaçı biraz aşağıda/yukarıda (parmakla gidilir)
  const PONLAR = [[1546, 330], [1566, 250], [1588, 560], [1606, 420], [1628, 300], [1650, 610], [1670, 380],
    [1692, 230], [1712, 520], [1734, 340], [1756, 600], [1776, 280], [1798, 450], [1818, 360]].map(([c, y], i) => ({
    x: c * T, y, y0: y, renk: BL_PON_RENK[i % BL_PON_RENK.length], faz: i * 1.37, durum: 0 /* 0 süzülüyor, 1 sepete uçuyor, 2 sepette */,
    u: 0, sx: 0, sy: 0, pof: 0, px: 0, py: 0
  }));
  // Pamuk bulutlar: [sütun, y, boy]
  const BULUTLAR = [[1530, 210, 1.1], [1575, 470, .9], [1622, 170, 1.2], [1664, 450, 1], [1710, 290, 1.15], [1752, 160, .95],
    [1795, 410, 1.1], [1840, 250, 1]].map(([c, y, b], i) => ({
    x: c * T, y, b, faz: i * 2.1, dag: 0, dagV: 0, toplaT: 0
  }));
  // Bulut parçaları (yerel; boy ile ölçeklenir): dx, dy, r, dağılma yönü
  const BULUT_PAR = [[-58, 6, 30, -1.1, .2], [-22, -12, 40, -.4, -1], [22, -16, 42, .5, -1], [58, 2, 32, 1.1, .1], [0, 14, 36, 0, .8], [-34, 18, 26, -.9, .9], [36, 18, 26, .9, .9]];
  // Yıldızlar (ekran-paralaks: kamera ilerledikçe yavaşça geri kayar → uzun süre görünür). [görünme sütunu, ekran x oranı, y]
  const YILDIZLAR = [[1700, .72, 60, 1], [1740, .9, 120, .9], [1780, .62, 30, 1.1], [1812, .84, 95, .95]].map(([c, ex, y, b], i) => ({
    c, ex, y, b, i, gor: 0, cin: 0, cinT: 0, wx: 0, wy: 0, cinSay: 0
  }));
  const BL_PAR = [];   // "pof" tüyleri ve ışıltılar (sabit havuz; karede yeni nesne yok)
  for (let i = 0; i < 60; i++) BL_PAR.push({ a: 0, x: 0, y: 0, vx: 0, vy: 0, r: 0, renk: '#fff', tip: 0 });
  function blParca(x, y, renk, n, tip) {
    let k = 0;
    for (let i = 0; i < BL_PAR.length && k < n; i++) {
      const p = BL_PAR[i]; if (p.a > 0) continue;
      const an = (k / n) * P2 + Math.random() * .5, h = 60 + Math.random() * 90;
      p.a = 1; p.x = x; p.y = y; p.vx = Math.cos(an) * h; p.vy = Math.sin(an) * h - 20; p.r = tip ? 2.5 + Math.random() * 2 : 4 + Math.random() * 5;
      p.renk = renk; p.tip = tip || 0; k++;
    }
  }

  // ── önbellek tuvalleri (bir kez çizilir) ──
  let blPonSpr = null, blYildizSpr = null, blBereGr = null, blBereGr2 = null, blPonGr = null;
  function blTuval(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function blHazirla() {
    if (blPonSpr) return;
    // ponpon çizimleri: her renk için 64×64 (r≈26) tüylü top
    blPonSpr = BL_PON_RENK.map((renk) => {
      const c = blTuval(64, 64), x = c.getContext('2d');
      x.translate(32, 32);
      const gr = x.createRadialGradient(-8, -9, 3, 0, 0, 28);
      gr.addColorStop(0, mixc(renk, '#ffffff', .55)); gr.addColorStop(.55, renk); gr.addColorStop(1, mixc(renk, '#5a3a6a', .3));
      x.fillStyle = gr;
      // tüylü kenar: çok sayıda küçük yuvarlak
      x.beginPath(); x.arc(0, 0, 22, 0, P2); x.fill();
      for (let i = 0; i < 26; i++) {
        const a = i / 26 * P2 + (i % 2) * .1, rr = 21 + (i % 3) * 1.6;
        x.beginPath(); x.arc(Math.cos(a) * rr, Math.sin(a) * rr, 4.2 + (i % 2), 0, P2); x.fill();
      }
      // birkaç tüy çizgisi (ışık-gölge)
      x.strokeStyle = mixc(renk, '#ffffff', .6); x.lineWidth = 1.6; x.lineCap = 'round';
      for (let i = 0; i < 9; i++) { const a = -2.6 + i * .3; x.beginPath(); x.moveTo(Math.cos(a) * 8, Math.sin(a) * 8); x.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); x.stroke(); }
      x.strokeStyle = mixc(renk, '#4a2c5a', .3);
      for (let i = 0; i < 7; i++) { const a = .5 + i * .3; x.beginPath(); x.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); x.lineTo(Math.cos(a) * 20, Math.sin(a) * 20); x.stroke(); }
      return c;
    });
    // yıldız: 72×72, yumuşak hâle + yuvarlak köşeli beş köşe
    {
      const c = blTuval(96, 96), x = c.getContext('2d');
      x.translate(48, 48);
      const h = x.createRadialGradient(0, 0, 4, 0, 0, 46);
      h.addColorStop(0, 'rgba(255,240,190,.55)'); h.addColorStop(.45, 'rgba(255,225,160,.18)'); h.addColorStop(1, 'rgba(255,220,160,0)');
      x.fillStyle = h; x.beginPath(); x.arc(0, 0, 46, 0, P2); x.fill();
      x.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 7.5 : 17, a = -PI / 2 + i * PI / 5; const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.closePath(); x.lineJoin = 'round'; x.lineWidth = 5; x.strokeStyle = '#ffe58a'; x.stroke();
      x.fillStyle = '#fff3b8'; x.fill();
      x.fillStyle = '#ffffff'; x.beginPath(); x.arc(-3, -4, 3.2, 0, P2); x.fill();
      blYildizSpr = c;
    }
    // bere gradyanları (yerel koordinatta; her karede yeniden kurulmaz)
    blBereGr = g.createRadialGradient(-50, -150, 20, 0, -100, 190);
    blBereGr.addColorStop(0, RB.bereA); blBereGr.addColorStop(.45, RB.bere); blBereGr.addColorStop(1, RB.bereG);
    blBereGr2 = g.createLinearGradient(0, -40, 0, 0);
    blBereGr2.addColorStop(0, RB.kenarA); blBereGr2.addColorStop(1, RB.kenarG);
    blPonGr = g.createRadialGradient(-8, -10, 3, 0, 0, 32);
    blPonGr.addColorStop(0, RB.ponA); blPonGr.addColorStop(.6, RB.pon); blPonGr.addColorStop(1, RB.ponG);
  }

  // ══════════════ çizim parçaları ══════════════
  // Bere balon: yerel (0,0) = ağız (kenar bandının alt ortası), yukarı -y. s = şişme (0..1)
  // Gövde: ağızda 150 genişlik, en geniş ~290, tepe -215; hafif "bere eğikliği" (tepe sağa yatık)
  function blBereYol(c, s) {
    const w = blKar(70, 145, s), h = blKar(70, 212, s), e = blKar(10, 22, s);   // e: eğiklik
    c.beginPath();
    c.moveTo(-74, -30);
    c.bezierCurveTo(-w - 20, -40 - h * .2, -w + 4, -h * .9, -10 + e, -h);
    c.bezierCurveTo(w * .55 + e, -h * 1.06, w + 22 + e * .5, -h * .45, 74, -30);
    c.closePath();
  }
  function blBereCiz(c, s, tm, gun) {
    const w = blKar(70, 145, s), h = blKar(70, 212, s), e = blKar(10, 22, s);
    // gövde
    c.fillStyle = blBereGr; blBereYol(c, s); c.fill();
    // iri fitiller: ağızdan tepeye kıvrılan kalın örgü çizgileri (ışıklı yanı + gölgeli yanı)
    c.save(); blBereYol(c, s); c.clip();
    c.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      const k = i / 3.4, x0 = k * 70, xm = k * (w + 6) + e * .3, xt = -10 + e + k * 18;
      const nefes = Math.sin(tm * 1.2 + i) * 1.2 * s;
      c.strokeStyle = RB.fitilG; c.globalAlpha = .55; c.lineWidth = 9;
      c.beginPath(); c.moveTo(x0 + 4, -30); c.quadraticCurveTo(xm + 5 + nefes, -h * .55, xt + 3, -h + 4); c.stroke();
      c.strokeStyle = RB.fitil; c.globalAlpha = .9; c.lineWidth = 7;
      c.beginPath(); c.moveTo(x0, -30); c.quadraticCurveTo(xm + nefes, -h * .55, xt, -h + 4); c.stroke();
      // fitil üstünde iri "V" ilmekleri (birkaç tane, düz desen değil)
      c.strokeStyle = RB.bereA; c.globalAlpha = .55; c.lineWidth = 2.6;
      for (let j = 1; j <= 3; j++) {
        const u = j / 4.2, yy = -30 + (-h + 34) * u, xx = blKar(x0, xm, Math.sin(u * PI * .9)) + nefes * u;
        c.beginPath(); c.moveTo(xx - 5, yy - 5); c.lineTo(xx, yy + 2); c.lineTo(xx + 5, yy - 5); c.stroke();
      }
    }
    c.globalAlpha = 1;
    // gölge (alt-sağ) ve parlak yan (üst-sol)
    c.fillStyle = 'rgba(90,30,60,.18)'; c.beginPath(); c.ellipse(w * .45, -h * .35, w * .55, h * .6, -.3, 0, P2); c.fill();
    c.fillStyle = 'rgba(255,235,220,.22)'; c.beginPath(); c.ellipse(-w * .45, -h * .66, w * .3, h * .22, -.6, 0, P2); c.fill();
    // gün batımı / akşam tonu
    const ak = bl01((gun - .66) / .3);
    c.fillStyle = ak > 0 ? 'rgba(92,64,150,' + (.08 + .22 * ak).toFixed(3) + ')' : 'rgba(255,150,90,.1)';
    c.fillRect(-w - 40, -h - 20, 2 * w + 80, h + 30);
    c.restore();
    // kenar bandı (lastik örgü: kalın dikey fitiller)
    c.fillStyle = blBereGr2;
    c.beginPath(); c.moveTo(-78, -34); c.quadraticCurveTo(0, -44, 78, -34); c.lineTo(76, 0); c.quadraticCurveTo(0, 8, -76, 0); c.closePath(); c.fill();
    c.lineWidth = 5; c.lineCap = 'round';
    for (let i = -6; i <= 6; i++) {
      const x = i * 11.5;
      c.strokeStyle = RB.kenarG; c.globalAlpha = .65; c.beginPath(); c.moveTo(x + 3, -36 + Math.abs(i) * .4); c.lineTo(x + 3, 0 + Math.abs(i) * .2); c.stroke();
      c.strokeStyle = RB.kenarA; c.globalAlpha = .9; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 1, -35 + Math.abs(i) * .4); c.lineTo(x - 1, -2 + Math.abs(i) * .2); c.stroke();
      c.lineWidth = 5;
    }
    c.globalAlpha = 1;
    // ponpon (tepede)
    const px = -10 + e, py = -h - 8 * s - 8;
    c.save(); c.translate(px, py); c.rotate(Math.sin(tm * 1.6) * .08 * s + st.pomA);
    c.fillStyle = blPonGr;
    for (let i = 0; i < 12; i++) { const a = i / 12 * P2; c.beginPath(); c.arc(Math.cos(a) * 19, Math.sin(a) * 17, 13, 0, P2); c.fill(); }
    c.beginPath(); c.arc(0, 0, 22, 0, P2); c.fill();
    c.strokeStyle = RB.ponG; c.lineWidth = 2; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = .3 + i * .32; c.beginPath(); c.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); c.lineTo(Math.cos(a) * 26, Math.sin(a) * 24); c.stroke(); }
    c.restore();
  }
  // Sepet: yerel (0,0) = taban ortası (ayakların bastığı yer); arka duvar ya da ön yüz
  function blSepetYol(c) {
    c.beginPath();
    c.moveTo(-BL_SW, -BL_KENAR); c.lineTo(BL_SW, -BL_KENAR);
    c.quadraticCurveTo(BL_SW - 4, -10, BL_SW - 14, 8); c.quadraticCurveTo(0, 14, -BL_SW + 14, 8);
    c.quadraticCurveTo(-BL_SW + 4, -10, -BL_SW, -BL_KENAR); c.closePath();
  }
  function blSepetArka(c) {
    c.fillStyle = RB.sepetK;
    c.beginPath(); c.ellipse(0, -BL_KENAR, BL_SW, 11, 0, PI, P2); c.lineTo(BL_SW, -BL_KENAR + 6); c.lineTo(-BL_SW, -BL_KENAR + 6); c.closePath(); c.fill();
  }
  function blSepetOn(c, gun) {
    c.fillStyle = RB.sepet; blSepetYol(c); c.fill();
    c.save(); blSepetYol(c); c.clip();
    // iri örgü sıraları: her sırada yan yana tombul "V" ilmekleri
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (let r = 0; r < 3; r++) {
      const y = -BL_KENAR + 12 + r * 15;
      for (let i = -6; i <= 6; i++) {
        const x = i * 15 + (r % 2) * 7;
        c.strokeStyle = RB.sepetG; c.lineWidth = 6;
        c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x, y + 4); c.lineTo(x + 6, y - 6); c.stroke();
        c.strokeStyle = RB.sepetA; c.lineWidth = 3;
        c.beginPath(); c.moveTo(x - 6, y - 7); c.lineTo(x, y + 2); c.lineTo(x + 6, y - 7); c.stroke();
      }
    }
    c.fillStyle = 'rgba(80,40,20,.2)'; c.fillRect(30, -BL_KENAR, BL_SW, 60);
    const ak = bl01((gun - .66) / .3);
    if (ak > 0) { c.fillStyle = 'rgba(70,50,130,' + (.22 * ak).toFixed(3) + ')'; c.fillRect(-BL_SW, -BL_KENAR, BL_SW * 2, 60); }
    c.restore();
    // tombul kenar (yuvarlak örgü rulo)
    c.strokeStyle = RB.sepetG; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-BL_SW, -BL_KENAR + 1); c.lineTo(BL_SW, -BL_KENAR + 1); c.stroke();
    c.strokeStyle = RB.sepetA; c.lineWidth = 8;
    c.beginPath(); c.moveTo(-BL_SW + 2, -BL_KENAR - 1); c.lineTo(BL_SW - 2, -BL_KENAR - 1); c.stroke();
    c.strokeStyle = RB.sepetG; c.lineWidth = 2;
    for (let i = -BL_SW + 10; i < BL_SW; i += 13) { c.beginPath(); c.moveTo(i, -BL_KENAR - 5); c.lineTo(i + 6, -BL_KENAR + 5); c.stroke(); }
  }
  // İp: iki nokta arası, hafif sarkık, burgulu (kısa çapraz çizgiler)
  function blIp(c, x0, y0, x1, y1) {
    const mx = (x0 + x1) / 2 + 3, my = (y0 + y1) / 2 + 4;
    c.strokeStyle = RB.ipG; c.lineWidth = 4.2; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke();
    c.strokeStyle = RB.ip; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke();
  }

  // ══════════════ uçuş ══════════════
  const U = { tip: 'k15Balon', adim: (dt, girdi) => blUcusAdim(dt, girdi), faz: null };
  let blGirdiY = null, blGirdiE = 0;

  function blBin() {
    if (st.faz !== 'bekle' || P.ucus) return;
    st.faz = 'bin'; st.t = 0;
    st.girX = P.x; st.girY = P.y;
    P.ucus = U; P.vx = P.vy = 0; P.ground = true; P.kilit = 0; P.buf = 0; P.f = 1;
    // Babaanne ve Bilbo sepete gelir (Babaanne'yi sahiplen; Bilbo devral yoksa her karede yerini biz yazarız)
    if (window.BABAANNE15) {
      const b = BABAANNE15.st; st.baX0 = b && Number.isFinite(b.x) ? b.x : P.x - 100; st.baY0 = BL_ZEMIN;
      try { BABAANNE15.devral('balon'); } catch (e) { /* yut */ }
    }
    if (window.BILBO15) {
      const b = BILBO15.st; st.biX0 = b && Number.isFinite(b.x) ? b.x : P.x + 140; st.biY0 = BL_ZEMIN;
      if (typeof BILBO15.devral === 'function') { try { BILBO15.devral('balon', true); } catch (e) { /* yut */ } }
    }
    PR.hazir = false;
    OLAY.emit('yunBalonBin', { x: st.bx, y: st.fy });
    blSoyle('p_yn_balon');
  }
  function blSoyle(k) { try { if (typeof SES !== 'undefined' && SES && typeof SES.soyle === 'function' && (!SES.LINES || SES.LINES[k])) SES.soyle(k); } catch (e) { /* ses yoksa sessiz geç */ } }

  // P.ucus.adim: Feza'nın konumunu yazar (sabit adımlı fizik içinde çağrılır)
  function blUcusAdim(dt, girdi) {
    if (!(dt > 0) || !Number.isFinite(dt)) return;
    dt = Math.min(dt, .05);
    st.t += dt;
    blGirdiY = girdi && girdi.basili && Number.isFinite(girdi.hedefY) ? girdi.hedefY : null;
    blGirdiE = girdi && Number.isFinite(girdi.eksenY) ? girdi.eksenY : 0;
    const yerFy = BL_ZEMIN - BL_TABAN, vx0 = st.vx;
    if (st.faz === 'bin') {
      // Feza küçük bir sıçrayışla sepete; Babaanne ve Bilbo da gelir (çizimde); bere bu sırada tam şişer
      st.sis = Math.min(1, st.sis + dt / 2.2);
      st.fy = yerFy; st.bx = BL_X0;
      st.ofs = BL_OFS * blYum(st.t / 1.6);   // kamera binerken balona yönelir (zemin kadrajdan çıkar)
      if (st.t > 3.35 && st.sis >= 1) { st.faz = 'kalk'; st.t = 0; st.ezV += 1.6; OLAY.emit('yunBalonKalkis', { x: st.bx, y: st.fy }); blSoyle('p_yn_balon_ucus'); }
    } else if (st.faz === 'kalk') {
      // hazırlık: sepet bir an yere çöker (bere şişkinleşir) → sonra yaylanarak havalanır
      const hz = Math.sin(bl01(st.t / .45) * PI) * 7;
      const u = blYum((st.t - .3) / 2.7);
      st.fy = blKar(yerFy, BL_SEYIR + 20, u) + hz;
      st.vx = blKar(0, BL_HIZ * .5, blYum(st.t / 3));
      st.bx += st.vx * dt;
      st.ofs = BL_OFS;
      if (st.t >= 3) { st.faz = 'uc'; st.t = 0; st.hedefY = st.fy; st.vy = -40; }
    } else if (st.faz === 'uc') {
      st.vx = blKar(st.vx, BL_HIZ, 1 - Math.exp(-dt * .9));
      st.bx += st.vx * dt;
      // yükseklik hedefi: parmak (sepet parmağa doğru, canlı), klavye, yoksa yumuşak dalgalı seyir
      if (st.nakisHedef && (st.bx>st.nakisHedef.x+65 || blGirdiY!==null || blGirdiE))st.nakisHedef=null;
      if(st.nakisHedef)st.hedefY=st.nakisHedef.y-27;
      else if (blGirdiY !== null) st.hedefY = Math.max(BL_YUKARI, Math.min(BL_ASAGI, blGirdiY + 30));
      else if (blGirdiE) st.hedefY = Math.max(BL_YUKARI, Math.min(BL_ASAGI, st.hedefY + blGirdiE * 260 * dt));
      else st.hedefY = blKar(st.hedefY, BL_SEYIR + Math.sin(st.bx / 700) * 40, 1 - Math.exp(-dt * .7));
      // az sönümlü yay: parmağı hemen izler, hafifçe geçip yaylanarak oturur (balon tüy gibi)
      const yonetti = blGirdiY !== null || blGirdiE || st.nakisHedef;
      const yay = st.nakisHedef ? 15 : yonetti ? 9 : 3.2, son = st.nakisHedef ? 5.3 : yonetti ? 3.4 : 2.4;
      st.vy += ((st.hedefY - st.fy) * yay - st.vy * son) * dt; st.vy = Math.max(-380, Math.min(380, st.vy));
      st.fy += st.vy * dt;
      if (st.fy < BL_YUKARI - 18) { st.fy = BL_YUKARI - 18; st.vy = Math.abs(st.vy) * .3; }
      if (st.fy > BL_ASAGI + 18) { st.fy = BL_ASAGI + 18; st.vy = -Math.abs(st.vy) * .3; }
      st.dumenAni = yonetti ? 1.6 : Math.max(0,(st.dumenAni || 0)-dt);
      for(const n of nakislar){
        if(!n.gecildi && st.dumenAni>0 && Math.abs(st.bx-n.x)<45 && Math.abs(st.fy+27-n.y)<48){
          n.gecildi=true;st.nakisHedef=null;st.sevT=1.3;st.ezV+=.65;
          blParca(n.x,n.y,n.renk,10,1);
          const sayi=nakislar.filter(q=>q.gecildi).length;
          if(window.MZ15)MZ15.cal('nota',{n:sayi+2,x:n.x});
          OLAY.emit('yunBalonNakis',{n:sayi,x:n.x,y:n.y});
        }
      }
      st.ofs = BL_OFS;
      // rüzgâr: arada bir balonu sallar, ponpon fırıl fırıl döner, herkes güler
      if (st.ruzI < BL_RUZGAR.length && st.bx >= BL_RUZGAR[st.ruzI] * T) {
        st.ruzI++; st.ruz = 1; st.thV += 2.6; st.vy -= 150; st.pomV += 14; st.ezV += 1; st.sevT = 1.6;
        OLAY.emit('yunBalonRuzgar', { x: st.bx, y: st.fy });
      }
      if (st.bx >= BL_INIS_BAS) { st.faz = 'in'; st.t = 0; st.inFy = st.fy; st.inX = st.bx; OLAY.emit('yunBalonInis', {}); blSoyle('p_yn_balon_inis'); }
    } else if (st.faz === 'in') {
      // hız sürekli: x dışa doğru yavaşlar (x' başta BL_HIZ, sonda 0); yükseklik yumuşakça iner
      const u = bl01(st.t / BL_IN_SURE), D = BL_X1 - st.inX;
      st.bx = st.inX + D * (1 - (1 - u) * (1 - u));
      st.vx = 2 * D * (1 - u) / BL_IN_SURE;
      st.fy = blKar(st.inFy, yerFy, blYum(u));
      st.ofs = BL_OFS * (1 - blYum((u - .3) / .7));
      if (u >= 1) { st.bx = BL_X1; st.fy = yerFy; st.ofs = 0; st.faz = 'cik'; st.t = 0; st.vx = 0; st.sepEz = 1; st.ezV -= 2.2; st.thV *= .4; }
    } else if (st.faz === 'cik') {
      // yere değdi: sepet yaylanır, bere yavaşça söner, herkes sepetten iner (Bilbo önce, Feza, Babaanne)
      st.sis = Math.max(.12, 1 - Math.max(0, st.t - .6) / 2.0);
      st.fy = yerFy - Math.max(0, Math.sin(st.t * 10) * Math.exp(-st.t * 6)) * 14; st.ofs = 0;
      if (st.t >= 2.1) { blBirak(true); return; }
    }
    // sarkaç: sepet berenin ağzından asılı; hız değişimi ve dikey hareket onu sallar (karton gibi kaymasın)
    const ax = (st.vx - vx0) / dt;
    st.thV += (-st.th * 7.5 - st.thV * 1.5 + ax * .0016) * dt;   // ileri hızlanınca sepet geride kalır, sonra salınarak yerine gelir
    if (st.faz === 'cik') st.thV += (-st.th * 30 - st.thV * 6) * dt;   // yere değince sepet hızla düzelir (yaylanarak)
    st.th += st.thV * dt; st.th = Math.max(-.18, Math.min(.18, st.th));
    // dikey hareket balonu ezip uzatır; yay
    st.ezV += (-(st.ez + st.vy * .00018) * 70 - st.ezV * 7) * dt;
    st.ez = Math.max(-.12, Math.min(.12, st.ez + st.ezV * dt));
    st.ruz = Math.max(0, st.ruz - dt / 2.2);
    st.pomV *= Math.exp(-dt * 1.5); st.pomA += st.pomV * dt;
    st.sepEz = Math.max(0, st.sepEz - dt * 2.5);
    // Feza'nın konumu
    const fx = st.bx + BL_FEZA_DX, ffy = st.fy + BL_FEZA_DY;
    if (st.faz === 'bin') {
      const v = (st.t - 1.0) / .9, u = blYum(v), hop = Math.sin(bl01(v) * PI) * 70;   // Bilbo yerleştikten sonra Feza ortaya
      P.x = blKar(st.girX, fx, u); P.y = blKar(st.girY, ffy, u) - hop - st.ofs;
    } else if (st.faz === 'cik') {
      const u = blYum((st.t - .7) / .9), hop = Math.sin(bl01((st.t - .7) / .9) * PI) * 64;
      P.x = blKar(fx, st.bx + 270, u); P.y = blKar(ffy, BL_ZEMIN, u) - hop;
    } else { P.x = fx; P.y = ffy - st.ofs; }
    P.vx = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk' ? st.vx : 0; P.vy = 0; P.f = 1; P.ground = st.faz === 'bin' || st.faz === 'cik';
    if (st.sevT > 0) st.sevT -= dt;
    if (st.sakal > 0) { const once = st.sakal; st.sakal = Math.max(0, st.sakal - dt / 1.7);   // ~1 sn kalır, sonra 'pof' diye uçar
      if (once > .45 && st.sakal <= .45) blParca(st.bx, st.fy - 70, '#ffffff', 12, 0); }
    if (st.sakalBekle > 0) st.sakalBekle -= dt;   // art arda bulutlarda sakal hemen yeniden çıkmasın
  }

  // Kontrolü temizce geri ver
  function blBirak(tamam) {
    const exX = BL_X1 + 270;
    if (P.ucus === U) {
      P.ucus = null; P.x = P.rx = exX; P.y = P.ry = BL_ZEMIN; P.vx = P.vy = 0; P.ground = true; P.safeX = exX; P.safeY = BL_ZEMIN;
      P.kilit = 0; P.buf = 0; P.dj = true; P.f = 1; P.fade = 0;
    }
    if (window.BABAANNE15) {
      try { const b = BABAANNE15.st; b.x = BL_X1 + 180; b.y = BL_ZEMIN; b.yon = 1; BABAANNE15.birak('balon'); } catch (e) { /* yut */ }
    }
    if (window.BILBO15) {
      try {
        const b = BILBO15.st; b.x = BL_X1 + 360; b.y = BL_ZEMIN; b.vx = 0; b.sonPX = NaN; b.yon = 1; b.poz = 'dur';
        if (typeof BILBO15.birak === 'function') BILBO15.birak('balon');
      } catch (e) { /* yut */ }
    }
    if (tamam) {
      st.faz = 'bitti'; st.sis = .12; st.bx = BL_X1; st.fy = BL_ZEMIN - BL_TABAN;
      V15.balon = st.sepet.length; V15.balonRenk = st.sepet.slice(); V15.balonBitti = true;
      OLAY.emit('yunBalonBitti', { n: st.sepet.length });
    }
  }

  // Sepetteki eşlikçilerin konumları (çizimde kullanılır)
  function blBaKonum(out) {
    const sx = st.bx + BL_BA_DX, sy = st.fy;
    if (st.faz === 'bin') {
      const v = (st.t - 2.2) / .9, u = blYum(v), hop = Math.sin(bl01(v) * PI) * 46;   // en son Babaanne sola (yürüyüp küçük bir adımla)
      out.x = blKar(st.baX0, sx, u); out.y = blKar(st.baY0, sy, u) - hop; out.ic = u;
    } else if (st.faz === 'cik') {
      const u = blYum((st.t - 1.0) / 1.0), hop = Math.sin(bl01((st.t - 1.0) / 1.0) * PI) * 40;
      out.x = blKar(sx, BL_X1 + 180, u); out.y = blKar(sy, BL_ZEMIN, u) - hop; out.ic = 1 - u;
    } else { out.x = sx; out.y = sy; out.ic = 1; }
    return out;
  }
  function blBiKonum(out) {
    const sx = st.bx + BL_BI_DX, sy = st.fy + BL_BI_DY;
    if (st.faz === 'bin') {
      const v = st.t / .7, u = blYum(v), hop = Math.sin(bl01(v) * PI) * (st.biX0 < st.bx + 40 ? 135 : 70);   // önce Bilbo sağ uca; arkadaysa yüksek yayla Feza'nın başının çok üstünden
      out.x = blKar(st.biX0, sx, u); out.y = blKar(st.biY0, sy, u) - hop; out.ic = u; out.zip = u > 0 && u < 1;
    } else if (st.faz === 'cik') {
      const u = blYum((st.t - .25) / .8), hop = Math.sin(bl01((st.t - .25) / .8) * PI) * 60;
      out.x = blKar(sx, BL_X1 + 360, u); out.y = blKar(sy, BL_ZEMIN, u) - hop; out.ic = 1 - u; out.zip = u > 0 && u < 1;
    } else { out.x = sx; out.y = sy; out.ic = 1; out.zip = false; }
    return out;
  }
  const BA_K = { x: 0, y: 0, ic: 0 }, BI_K = { x: 0, y: 0, ic: 0, zip: false };

  // ══════════════ ponpon / bulut / yıldız ══════════════
  function blPonTopla(p, dokunus) {
    if (p.durum) return;
    p.durum = 1; p.u = 0; p.sx = p.px; p.sy = p.py; p.pof = 1;
    blParca(p.px, p.py, p.renk, 9, 0);
    st.sevT = 1.1;
    st.vy -= 90; st.ezV += 1.3; st.thV += (Math.random() - .5) * .5;   // balon küçük bir hop yapar
    OLAY.emit('yunBalonPonpon', { x: p.px, y: p.py, renk: p.renk, n: st.sepet.length + 1, dokunus: !!dokunus });
  }
  // balonun ve sepetin çarpışma alanı (dünya)
  function blCarpar(x, y, r) {
    const bx = st.bx, fy = st.fy;
    if (x > bx - BL_SW - r && x < bx + BL_SW + r && y > fy - BL_KENAR - 30 - r && y < fy + 14 + r) return true;   // sepet + içindekiler
    const cx = bx + 6, cy = fy - 150 - 112, rx = 150 + r, ry = 118 + r;                                           // bere gövdesi
    const dx = (x - cx) / rx, dy = (y - cy) / ry;
    return dx * dx + dy * dy < 1;
  }

  // ══════════════ durak kaydı ══════════════
  YUN15.durak({
    ad: 'balon', x0: 1480, x1: 1900,
    kur() { st.faz = 'bekle'; st.sis = 0; st.bx = BL_X0; st.fy = BL_ZEMIN - BL_TABAN;
      // test bayrağıyla balonun ötesinde başlandıysa: balon iniş yerinde sönük dursun
      if (YUN15.bas > 1520) { st.faz = 'bitti'; st.sis = .12; st.bx = BL_X1; }
    },
    adim(dt) {
      if (DURUM !== 'oyun' || !(dt > 0)) return;
      dt = Math.min(dt, .05);
      const tm = typeof now === 'number' ? now : 0;
      // bekle: Feza yaklaşınca bere yavaşça şişer; sepete varınca biner
      if (st.faz === 'bekle') {
        const d = BL_X0 - P.x;
        if (d < 760) st.sis = Math.min(.82, st.sis + dt / 4.5);
        st.isik = blKar(st.isik, d < 500 ? 1 : 0, 1 - Math.exp(-dt * 2));
        if (!st.sesB && d < 520) { st.sesB = true; blSoyle('p_yn_balon_bin'); }
        if (!P.ucus && P.ground && P.x > BL_X0 - BL_SW - 30 && P.x < BL_X0 + 420) blBin();   // sepetin kenarına değince zıplayıp biner (önünde kalıp örtülmez)
      }
      if (st.faz !== 'bekle' && st.faz !== 'bitti' && P.ucus !== U) {
        // biri uçuşu kesti (ör. sahne değişti): kontrolü temiz bırak, balon inişte dursun
        blBirak(true);
      }
      // ponponlar
      const ucuyor = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk';
      for (const p of PONLAR) {
        if (p.durum === 0) {
          p.px = p.x + Math.sin(tm * .6 + p.faz) * 14; p.py = p.y0 + Math.sin(tm * .9 + p.faz * 1.7) * 16;
          if (ucuyor && Math.abs(p.px - st.bx) < 400 && blCarpar(p.px, p.py, 18)) blPonTopla(p, false);
        } else if (p.durum === 1) {
          // sepete süzülerek düşer
          p.u = Math.min(1, p.u + dt / .7);
          const hx = st.bx - 130 + (st.sepet.length % 4) * 14, hy = st.fy - BL_KENAR - 4 - (st.faz === 'uc' || st.faz === 'in' ? st.ofs * 0 : 0);
          const u = blYum(p.u);
          p.px = blKar(p.sx, hx, u); p.py = blKar(p.sy, hy, u) - Math.sin(p.u * PI) * 60;
          if (p.u >= 1) { p.durum = 2; st.sepet.push(p.renk); V15.balon = st.sepet.length; }
        }
        if (p.pof > 0) p.pof = Math.max(0, p.pof - dt * 2.2);
      }
      // bulutlar: balon içinden geçince dağılır, sonra yavaşça toplanır
      for (const b of BULUTLAR) {
        if (ucuyor && b.dag < .2 && Math.abs(b.x - st.bx) < 300 && blCarpar(b.x, b.y, 50 * b.b)) {
          b.dagV = 1.4; b.toplaT = 7; OLAY.emit('yunBalonBulut', { x: b.x, y: b.y });
          if ((st.sakalBekle || 0) <= 0 && (blCarpar(b.x, b.y, 10 * b.b) || Math.abs(b.y - (st.fy - 40)) < 90 * b.b)) { st.sakal = 1; st.sakalBekle = 9; st.sevT = 1.6; }   // sepet bulutun içinden geçti: herkes pamuk sakallı!
        }
        if (b.dagV > 0) { b.dag = Math.min(1, b.dag + b.dagV * dt); if (b.dag >= 1) b.dagV = 0; }
        else if (b.toplaT > 0) b.toplaT -= dt;
        else if (b.dag > 0) b.dag = Math.max(0, b.dag - dt * .25);
      }
      // yıldızlar: akşam gelince belirir
      const gc = cam.x + VW * .5;
      for (const y of YILDIZLAR) {
        const ac = blGun(gc) > .78 && gc / T > y.c - 6 && st.faz !== 'bekle';
        y.gor = blKar(y.gor, ac ? 1 : 0, 1 - Math.exp(-dt * (ac ? .8 : 1.5)));
        if (y.cin > 0) y.cin = Math.max(0, y.cin - dt * 1.1);
      }
      if (!st.sesG && st.faz === 'uc' && st.bx > 1615 * T) { st.sesG = true; blSoyle('p_yn_balon_gunbatimi'); }
      if (!st.sesY && YILDIZLAR[0].gor > .5) { st.sesY = true; blSoyle('p_yn_yildiz'); }
      // parçacıklar
      for (const p of BL_PAR) if (p.a > 0) { p.a -= dt * (p.tip ? 1.4 : 1.8); p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * 2; p.vy = p.vy * (1 - dt * 2) + 30 * dt; }
      // Pırıl balonun önünde-yanında süzülür
      if (st.faz !== 'bekle' && st.faz !== 'bitti') {
        const hx = st.bx + 290, hy = st.fy - 205 + Math.sin(tm * 1.7) * 12;   // balonun sağında, kimsenin önünde değil
        if (!PR.hazir) { PR.x = typeof D !== 'undefined' && Number.isFinite(D.x) ? D.x : hx; PR.y = typeof D !== 'undefined' && Number.isFinite(D.y) ? D.y : hy; PR.hazir = true; }
        PR.x = blKar(PR.x, hx, 1 - Math.exp(-dt * 3)); PR.y = blKar(PR.y, hy, 1 - Math.exp(-dt * 3));
        if (typeof D !== 'undefined') { D.x = PR.x; D.y = PR.y; }   // inişte Pırıl buradan devam etsin (ışınlanmasın)
      }
    },
    ciz(tm) {
      blHazirla();
      const gun = blGun(st.bx);
      const ekranX0 = cam.x - 200, ekranX1 = cam.x + VW + 200;
      // pamuk bulutlar (arkada)
      for (const b of BULUTLAR) {
        if (b.x < ekranX0 - 100 || b.x > ekranX1 + 100) continue;
        const k = blYum(b.dag), ak = bl01((blGun(b.x) - .66) / .3);
        const ust = mixc(RB.bulut, '#ffd2b4', .35 * (1 - ak)), alt = mixc(RB.bulutG, '#9a86c8', ak * .6);
        const sal = Math.sin(tm * .4 + b.faz) * 4;
        for (let i = 0; i < BULUT_PAR.length; i++) {
          const q = BULUT_PAR[i];
          const x = b.x + (q[0] + q[3] * 90 * k) * b.b + sal, y = b.y + (q[1] + q[4] * 70 * k) * b.b - k * 20, r = q[2] * b.b * (1 - .45 * k);
          g.globalAlpha = (1 - k * .85) * .95;
          g.fillStyle = alt; g.beginPath(); g.arc(x + 2, y + 5, r, 0, P2); g.fill();
          g.fillStyle = ust; g.beginPath(); g.arc(x, y, r * .94, 0, P2); g.fill();
        }
      }
      g.globalAlpha = 1;
      // yıldızlar (ekran-paralaks)
      if(st.faz==='uc')for(const n of nakislar){
        if(n.gecildi || n.x<ekranX0 || n.x>ekranX1)continue;
        g.save();g.translate(n.x,n.y);g.lineJoin='round';g.lineCap='round';
        g.beginPath();g.ellipse(0,0,34,49,0,0,P2);
        g.strokeStyle='#674b66';g.lineWidth=8;g.stroke();g.strokeStyle=n.renk;g.lineWidth=5;g.stroke();
        g.setLineDash([3,12]);g.strokeStyle='#ffeacf';g.lineWidth=2;g.stroke();g.setLineDash([]);
        for(const dir of [-1,1]){g.fillStyle=n.renk;g.beginPath();g.moveTo(dir*6,43);g.quadraticCurveTo(dir*20,55,dir*16,69);g.lineTo(dir*7,64);g.lineTo(dir*5,69);g.closePath();g.fill();}
        const u=(tm*.85)%1;g.globalAlpha=Math.sin(u*PI)*.85;g.fillStyle='#fff4c4';
        g.beginPath();g.arc(-65+57*u,0,4,0,P2);g.fill();g.restore();
      }
      for (const y of YILDIZLAR) {
        if (y.gor < .02) continue;
        const wx = cam.x + VW * y.ex - ((cam.x / T) - y.c) * T * .08, wy = cam.y + 40 + y.y * .6;
        y.wx = wx; y.wy = wy;
        const parla = .75 + .25 * Math.sin(tm * 2.3 + y.i * 1.9), s = y.b * (1 + .45 * Math.sin(y.cin * PI)) * (.85 + .15 * parla);
        g.globalAlpha = y.gor * parla;
        g.save(); g.translate(wx, wy); g.rotate(Math.sin(tm * .8 + y.i) * .08 + Math.sin(y.cin * 12) * y.cin * .3);
        g.drawImage(blYildizSpr, -48 * s, -48 * s, 96 * s, 96 * s); g.restore();
        if (y.cin > 0) {   // çınlama halkası
          g.globalAlpha = y.cin * .8; g.strokeStyle = '#fff1b0'; g.lineWidth = 3;
          g.beginPath(); g.arc(wx, wy, 20 + (1 - y.cin) * 46, 0, P2); g.stroke();
        }
      }
      g.globalAlpha = 1;
      // ponponlar (süzülen ve sepete uçan)
      for (const p of PONLAR) {
        if (p.durum === 2 || p.px < ekranX0 || p.px > ekranX1) continue;
        const s = p.durum === 1 ? blKar(1, .5, p.u) : 1 + .05 * Math.sin(tm * 2 + p.faz);
        const spr = blPonSpr[BL_PON_RENK.indexOf(p.renk)];
        if (p.durum === 0) { g.globalAlpha = .28; g.strokeStyle = '#fff6e8'; g.lineWidth = 2; g.beginPath(); g.arc(p.px, p.py, 30 + Math.sin(tm * 2.4 + p.faz) * 3, 0, P2); g.stroke(); g.globalAlpha = 1; }
        g.drawImage(spr, p.px - 32 * s, p.py - 32 * s, 64 * s, 64 * s);
        if (p.pof > 0) { g.globalAlpha = p.pof; g.strokeStyle = p.renk; g.lineWidth = 4; g.beginPath(); g.arc(p.sx, p.sy, 26 + (1 - p.pof) * 40, 0, P2); g.stroke(); g.globalAlpha = 1; }
      }
      if (st.faz === 'bitti' && (BL_X1 < ekranX0 || BL_X1 > ekranX1)) return;
      if (st.bx < ekranX0 - 300 || st.bx > ekranX1 + 300) return;
      // ── balon ──
      const bx = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk' ? P.x - BL_FEZA_DX : st.bx;
      const fy = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk' ? P.y + st.ofs - BL_FEZA_DY : st.fy;
      st.cizBx = bx; st.cizFy = fy;
      // yerde gölge (dönmez)
      if (fy > BL_ZEMIN - 200) { g.globalAlpha = .18 * bl01(1 - (BL_ZEMIN - fy) / 200); g.fillStyle = '#5a3a5a'; g.beginPath(); g.ellipse(bx, BL_ZEMIN + 2, 150, 11, 0, 0, P2); g.fill(); g.globalAlpha = 1; }
      g.save(); blSarkac(bx, fy); g.translate(bx, fy);
      if (st.sepEz > 0) { const k = Math.sin(st.sepEz * PI) * .08; g.scale(1 + k, 1 - k); }
      const s = st.sis;
      // bere: şişince sepetin üstünde dik durur; sönükken sepetin solunda yere yatar
      const yat = 1 - blYum((s - .15) / .7);
      const ax = blKar(0, -150, yat), ay = blKar(-150, -6, yat), aci = blKar(0, -1.35, yat);
      const agizX = ax, agizY = ay;
      // ipler: sepet köşelerinden berenin ağzına
      g.lineCap = 'round';
      const ca = Math.cos(aci), sa = Math.sin(aci);
      const ag = (lx) => [agizX + lx * ca, agizY + lx * sa];
      // uçarken bere sepetten biraz geç döner (ağırlık): bere açısı = sepet açısının ~%40'ı → ipler hafifçe gerilir
      const geri = -st.th * .6 * (1 - yat);
      const ca2 = Math.cos(aci + geri), sa2 = Math.sin(aci + geri);
      const ag2 = (lx) => [agizX + lx * ca2, agizY + lx * sa2];
      const [a1x, a1y] = ag2(-70), [a2x, a2y] = ag2(-24), [a3x, a3y] = ag2(24), [a4x, a4y] = ag2(70);
      blIp(g, -BL_SW + 6, -BL_KENAR, a1x, a1y); blIp(g, BL_SW - 6, -BL_KENAR, a4x, a4y);
      g.save(); g.translate(agizX, agizY); g.rotate(aci + geri);
      if (st.ez) g.scale(1 + st.ez, 1 - st.ez);   // ezilme-uzama (ağızdan)
      // sıcak hava: ağzın altında hafif titreşen sıcak ışıltı (ateş yok)
      if (s > .05 && s < 1 && st.faz !== 'bitti' || st.faz === 'bin') {
        for (let i = 0; i < 3; i++) { const u = ((tm * .7 + i / 3) % 1); g.globalAlpha = .25 * Math.sin(u * PI); g.fillStyle = '#ffe2b0'; g.beginPath(); g.ellipse(Math.sin(tm * 3 + i) * 10, 40 - u * 60, 12 + u * 10, 8, 0, 0, P2); g.fill(); }
        g.globalAlpha = 1;
      }
      blBereCiz(g, Math.max(.05, s), tm, gun);
      // rüzgâr çizgileri (kısa, yumuşak)
      if (st.ruz > 0) {
        g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          const u = bl01((1 - st.ruz) * 1.6 - i * .18), x = 260 - u * 560, y = -230 + i * 70;
          g.globalAlpha = Math.sin(u * PI) * .6;
          g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 50, y - 18, x - 90, y + 14, x - 140, y - 4); g.stroke();
        }
        g.globalAlpha = 1;
      }
      g.restore();
      blIp(g, -BL_SW * .35, -BL_KENAR, a2x, a2y); blIp(g, BL_SW * .35, -BL_KENAR, a3x, a3y);
      // sepet arka duvarı (içi)
      blSepetArka(g);
      // bekleme ışığı: Feza yaklaşınca sepet yumuşakça parlar (gel, bin)
      if (st.faz === 'bekle' && st.isik > .02) {
        g.globalAlpha = st.isik * (.25 + .15 * Math.sin(tm * 3)); g.fillStyle = '#fff2c8';
        g.beginPath(); g.ellipse(0, -BL_KENAR, BL_SW + 16, 22, 0, 0, P2); g.fill(); g.globalAlpha = 1;
      }
      // bekleme ve iniş sonrası: sepetin önü de burada (Feza'nın ARKASINDA) çizilir → yanından geçen Feza hiç örtülmez
      if (st.faz === 'bekle' || st.faz === 'bitti') blSepetOn(g, gun);
      g.restore();
      // Bilbo: devral yoksa çizilmeden hemen önce yerini sepete yaz (k15Esler onu bu karede burada çizer)
      if (window.BILBO15 && st.faz !== 'bekle' && st.faz !== 'bitti') {
        blBiKonum(BI_K);
        const bs = BILBO15.st;
        if (typeof BILBO15.devral === 'function' && typeof window.bilbo15Ciz === 'function') {
          // başka bir durak Bilbo'yu bıraktıysa/aldıysa yeniden sahiplen (yoksa yerde ikinci bir Bilbo çizilirdi)
          if (bs && (bs.sahip !== 'balon' || !bs.cizme)) { try { BILBO15.devral('balon', true); } catch (e) { /* yut */ } }
          g.save(); blSarkac(bx, fy);
          BI_O.poz = BI_K.zip ? 'zipla' : 'sepette';
          window.bilbo15Ciz(g, BI_K.x + (bx - st.bx), BI_K.y + (fy - st.fy), 1, tm, BI_O);
          if (st.sakal > 0 && BI_K.ic > .9) blSakal(g, BI_K.x + (bx - st.bx) + 16, BI_K.y + (fy - st.fy) - 36, .8, tm, 1);
          g.restore();
        } else if (bs) {
          bs.x = BI_K.x + (bx - st.bx); bs.y = BI_K.y + (fy - st.fy); bs.yon = 1; bs.poz = BI_K.zip ? 'zipla' : (BI_K.ic > .5 ? 'otur' : 'kos'); bs.kuyruk = 1; bs.vx = 0; bs.sonPX = NaN; bs.zorPoz = null;
        }
      }
    },
    cizOn(tm) {
      if (st.faz === 'bekle' || (st.faz === 'bitti')) {
        blParcaCiz(); return;   // sepet önü ciz katmanında (Feza'nın arkasında)
      }
      const bx = st.cizBx != null ? st.cizBx : st.bx, fy = st.cizFy != null ? st.cizFy : st.fy, gun = blGun(bx);
      const dX = bx - st.bx, dY = fy - st.fy;
      // Babaanne (sepette ayakta örer; kalkışta el sallar, inişte ileriyi gösterir)
      if (typeof window.babaanne15Ciz === 'function') {
        if (window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.sahip !== 'balon') { try { BABAANNE15.devral('balon'); } catch (e) { /* yut */ } }
        blBaKonum(BA_K);
        let poz = 'or';
        if (st.faz === 'bin') poz = BA_K.ic < 1 ? 'yuru' : 'el_salla';
        else if (st.faz === 'kalk') poz = 'el_salla';
        else if (st.faz === 'in') poz = 'isaret';
        else if (st.faz === 'cik') poz = BA_K.ic > .99 ? 'isaret' : 'yuru';
        else if (st.ruz > .5) poz = 'sasir';
        else if (st.sevT > 0) poz = 'alkis';
        if (poz !== st.baPoz) { st.baPozB = st.baPoz; st.baPoz = poz; st.baGecis = 0; }
        st.baGecis = Math.min(1, st.baGecis + 1 / 20);
        BA_O.poz = poz; BA_O.pozB = st.baPozB; BA_O.gecis = st.baGecis; BA_O.yon = 1; BA_O.faz = (tm * 1.4) % 1; BA_O.ifade = st.sevT > 0 ? 'mutlu' : '';
        BA_O.sepet = false;
        g.save(); blSarkac(bx, fy);
        window.babaanne15Ciz(g, BA_K.x + dX, BA_K.y + dY, 1, tm, BA_O);
        if (st.sakal > 0 && BA_K.ic > .9) blSakal(g, BA_K.x + dX + 6, BA_K.y + dY - 86, 1.05, tm, 2);
        g.restore();
      }
      // Feza (sepette, taburede; ponpon toplanınca sevinir)
      if (typeof fezaCizPoz === 'function') {
        const poz = (st.sevT > 0 || st.faz === 'kalk' || (st.faz === 'bin' && st.t > 1.95)) ? 'sevinc' : 'ayakta';
        if (poz !== st.fzPoz) { st.fzPozB = st.fzPoz; st.fzPoz = poz; st.fzGecis = 0; }
        st.fzGecis = Math.min(1, st.fzGecis + 1 / 11);   // ~0,18 sn yumuşak geçiş (anlık atlamasın)
        const fyy = P.y + st.ofs;
        g.save(); blSarkac(bx, fy);
        if (st.fzGecis < 1) { fezaCizPoz(g, P.x, fyy, 1, st.fzPozB, tm); g.globalAlpha = st.fzGecis; }   // eski poz tam, yenisi üstünde belirir (içi görünmez)
        fezaCizPoz(g, P.x, fyy, 1, st.fzPoz, tm); g.globalAlpha = 1;
        if (st.sakal > 0 && st.faz !== 'cik') blSakal(g, P.x + 2, fyy - 44, .85, tm, 0);
        g.restore();
      }
      // sepete düşmüş ponponlar (kenarın üstünden görünür) + sepetin önü
      g.save(); blSarkac(bx, fy); g.translate(bx, fy);
      if (st.sepEz > 0) { const k = Math.sin(st.sepEz * PI) * .08; g.scale(1 + k, 1 - k); }
      const n = Math.min(st.sepet.length, 14);
      for (let i = 0; i < n; i++) {   // sepetin sol köşesinde ponpon yığını (kimsenin yüzünü kapatmaz)
        const spr = blPonSpr[BL_PON_RENK.indexOf(st.sepet[i])], x = -132 + (i % 4) * 13 + (i >= 8 ? 7 : i >= 4 ? 4 : 0), y = -BL_KENAR - 2 - (i >= 8 ? 14 : i >= 4 ? 7 : 0);
        g.drawImage(spr, x - 11, y - 11, 22, 22);
      }
      blSepetOn(g, gun);
      if(st.faz==='uc'||st.faz==='in'){
        g.save();g.strokeStyle='#654960';g.lineWidth=4;g.beginPath();g.moveTo(0,-4);g.lineTo(0,25);g.stroke();
        g.fillStyle='#ffeeab';g.beginPath();g.ellipse(0,27,5,7,0,0,P2);g.fill();
        nakislar.forEach((n,i)=>{
          if(!n.gecildi)return;
          const x=-67+i*38;
          g.fillStyle=n.renk;g.strokeStyle='#704c57';g.lineWidth=1.7;g.beginPath();g.moveTo(x-7,-25);g.lineTo(x+7,-25);g.lineTo(x+8,3);g.lineTo(x,-3);g.lineTo(x-8,3);g.closePath();g.fill();g.stroke();
        });g.restore();
      }
      g.restore();
      // Pırıl balonun yanında süzülür
      if (typeof pirilCizPoz === 'function' && PR.hazir && st.faz !== 'cik') {
        g.save(); g.translate(PR.x + dX * 0, PR.y); g.rotate(Math.sin(tm * 1.5) * .05);
        pirilCizPoz(g, 0, 0, .86, 'ucus', tm); g.restore();
      }
      blParcaCiz();
      if(st.faz==='uc')for(const n of nakislar){
        const isaret=blNakisIsareti(n);
        if(isaret)blNakisIsaretiCiz(n,isaret,tm);
      }
    },
    dokun(x, y) {
      if (DURUM !== 'oyun') return false;
      if(st.faz==='uc'){
        const n=nakislar.find(q=>{
          if(q.gecildi || q.x<st.bx-20 || q.x-st.bx>=770)return false;
          if(Math.abs(x-q.x)<50 && Math.abs(y-q.y)<65)return true;
          const p=blNakisIsareti(q);
          return p && Math.abs(x-p.x)<=32*p.k && Math.abs(y-p.y)<=32*p.k;
        });
        if(n){st.nakisHedef=n;return true;}
      }
      // ponpona dokununca: pof, sepete düşer (yalnız uçarken; yerdeyken dokunuş Feza'yı yürütsün)
      if (st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk') {
        for (const p of PONLAR) if (p.durum === 0 && Math.hypot(x - p.px, y - p.py) < 54) { blPonTopla(p, true); return true; }
      }
      for (const s of YILDIZLAR) if (s.gor > .5 && Math.hypot(x - s.wx, y - s.wy) < 60 * s.b) {
        s.cin = 1; s.cinSay++; blParca(s.wx, s.wy, '#fff1b0', 8, 1); st.sevT = Math.max(st.sevT, .9);
        OLAY.emit('yunBalonYildiz', { x: s.wx, y: s.wy, i: s.i, n: st.nota });   // muzik15 sıradaki notayı çalar (do-re-mi gibi yükselir)
        st.nota = (st.nota + 1) % 8;
        return true;
      }
      return false;
    }
  });
  const BI_O = { poz: 'sepette', yon: 1, kuyruk: 1, agiz: null, faz: 0 };
  // Kameranın dışında kalan halkadan içeri bir püskül sarkar. Dokunmak sepeti
  // yönlendirir; kurdele yalnızca gerçek halkadan geçerken bağlanır.
  function blNakisIsareti(n){
    const mesafe=n.x-st.bx;
    if(st.faz!=='uc'||n.gecildi||mesafe< -20||mesafe>=770)return null;
    const k=(typeof DPR==='number'?DPR:1)/(typeof S==='number'?S:1);
    const h=VH/(cam.zoom||1);
    const ust=cam.y+Math.min(86*k,h*.22),alt=cam.y+h-Math.min(66*k,h*.22);
    if(n.y>=ust && n.y<=alt)return null;
    const dugme=typeof GIRDI!=='undefined' && GIRDI.dugme;
    const sag=cam.x+VW-Math.min(54*k,VW*.15);
    const sol=cam.x+Math.min(sag-cam.x,Math.max(VW*.35,dugme?(dugme.x+2*dugme.r+12)*k:0));
    return {x:Math.max(sol,Math.min(sag,n.x)),y:n.y<ust?ust:alt,k,yon:n.y<ust?-1:1};
  }
  function blNakisIsaretiCiz(n,p,tm){
    g.save();g.translate(p.x,p.y);g.scale(p.k,p.k);g.lineCap='round';g.lineJoin='round';
    const d=p.yon,secili=st.nakisHedef===n;
    g.strokeStyle='#5a3c53';g.lineWidth=4;g.beginPath();g.moveTo(0,d*12);
    g.quadraticCurveTo(6,d*26,0,d*44);g.stroke();g.strokeStyle=n.renk;g.lineWidth=2;g.stroke();
    g.fillStyle='#4d3749';g.strokeStyle='#ffe7c5';g.lineWidth=2;g.beginPath();g.ellipse(0,0,23,25,0,0,P2);g.fill();g.stroke();
    g.strokeStyle=n.renk;g.lineWidth=5;g.beginPath();g.ellipse(0,-d*2,12,17,0,0,P2);g.stroke();
    g.setLineDash([2,6]);g.strokeStyle='#ffecc4';g.lineWidth=1.5;g.stroke();g.setLineDash([]);
    const dy=secili?0:Math.sin(tm*4)*2;g.translate(0,d*dy);
    g.strokeStyle=secili?'#fff3b4':'#fff8e9';g.lineWidth=2.8;
    g.beginPath();g.moveTo(-4,-d*2);g.lineTo(0,d*3);g.lineTo(4,-d*2);g.stroke();g.restore();
  }
  // Sepet çerçevesi: berenin ağzı çevresinde sarkaç gibi döner (dünya dönüşümüne eklenir)
  function blSarkac(bx, fy) { if (st.th) { g.translate(bx, fy - BL_PIV); g.rotate(st.th); g.translate(-bx, -(fy - BL_PIV)); } }
  // Bulut sakalı: çenede pamuk sakal + başta küçük pamuk; sona doğru tek tek düşer
  function blSakal(c, x, y, k, tm, tohum) {
    const a = st.sakal, dus = bl01((1 - a) * 2.2 - 1.0);
    const P5 = [[-10, 6, 5.5], [-5, 10, 7], [0, 13, 8.5], [5, 10, 7], [10, 6, 5.5], [-3, 20, 6], [3, 21, 6], [0, -36, 8], [-9, -32, 6], [9, -33, 6]];   // çene altı + başta pamuk (göz/ağız açık)
    for (let i = 0; i < P5.length; i++) {
      const q = P5[i], d = bl01(dus * 1.6 - (i % 3) * .2 - tohum * .05);
      c.globalAlpha = Math.min(1, a * 2.5) * (1 - d);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(x + q[0] * k + Math.sin(tm * 3 + i) * .8, y + (q[1] + d * 60) * k, q[2] * k * (1 + .08 * Math.sin(tm * 4 + i)), 0, P2); c.fill();
    }
    c.globalAlpha = 1;
  }
  const BA_O = { poz: 'or', yon: 1, ifade: '', faz: 0, sepet: false, pozB: 'or', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0 };
  function blParcaCiz() {
    for (const p of BL_PAR) {
      if (p.a <= 0) continue;
      g.globalAlpha = Math.max(0, p.a); g.fillStyle = p.renk;
      g.beginPath(); g.arc(p.x, p.y, p.r * (p.tip ? 1 : (.6 + .4 * p.a)), 0, P2); g.fill();
    }
    g.globalAlpha = 1;
  }

  // Test kancası (yalnız ?atla ile)
  window.BALON15 = {
    st, PONLAR, YILDIZLAR,
    get x() { return st.bx; },                 // sepet ortası (dünya)
    get y() { return st.fy; },                 // sepet tabanı (dünya)
    get ucuyor() { return st.faz === 'kalk' || st.faz === 'uc' || st.faz === 'in'; },
    get faz() { return st.faz; },
    test(ad) {
      if (typeof location === 'undefined' || !/[?&]atla/.test(location.search)) return false;
      if(ad==='nakisIsareti')return nakislar.map(blNakisIsareti).find(Boolean)||null;
      if (ad === 'bin') { P.x = BL_X0 - 20; P.y = BL_ZEMIN; P.ground = true; st.sis = .8; blBin(); return true; }
      if (ad === 'son' && st.faz === 'uc') { st.bx = BL_INIS_BAS - 10; return true; }
      return false;
    }
  };
})();
