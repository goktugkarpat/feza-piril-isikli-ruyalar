/* final15.js — Bölüm 15 "Babaannemin Yün Ülkesi": Durak 10, Battaniye Tepesi finali (sütun 1900–2040; yıldızlı gece).
   Rüyanın duygusal doruğu (~60 sn):
     1. Tepede yumuşak bir yumak-minder ve Babaanne'nin neredeyse bitmiş battaniyesi havada süzülür: 4×3 iri örgü kare, 5'i BOŞ.
        Boş karelerin çevresinde, yolda toplanan renklerden (V15.renkler, V15.balon; azsa sıcak varsayılanlar) örgü kareler süzülür.
     2. Feza bir kareye dokunur ya da sürükleyip bırakır → kare en yakın boş yere "pıt" diye oturur (yanlış yok). Boş yere dokunursa
        en yakın kare oraya uçar. Her oturuşta battaniye ışıldar. 20 sn ilerleme olmazsa Babaanne bir kareyi kendisi yerleştirir;
        75 sn sonra kalanları sırayla yerleştirir (asla takılma yok).
     3. Hepsi dolunca Babaanne son ilmeği atar (örer), battaniye parlar. Sonra kesintisiz sinematik an (dokunma gerekmez):
        Feza mindere yürür, oturur, uzanır; Pırıl koluna sokulur; Babaanne battaniyeyi alıp Feza'nın üstüne ÖRTER ('ort'),
        yanında eğilip sarılır ('saril'); Bilbo ayak ucuna kıvrılıp uyur; peşteki kuzular çevrede kıvrılır.
        Gökte yıldızlar birer birer yanar, ipten çizgilerle birleşip kısa bir an BÜYÜK BİR KALP olur. Feza'nın gözleri kapanır.
     4. Bitiş: V15.final = true (sinematik başlarken) ve OLAY.emit('yunFinalBitti') (bolum15.js → omFinalPlanla(2) → sabah; RAF'ın işi).
   Olaylar (müzik/ses/kuzu sahipleri dinleyebilir): 'yunBattaniyeBasla', 'yunKareOturdu' {x,y,kalan,renk}, 'yunBattaniyeTamam',
   'yunFinalBasla' {x,y}, 'yunFinalAn' {an}, 'yunFinalBitti'.
   Babaanne BABAANNE15.devral('final') ile devralınır ve burada babaanne15Ciz ile çizilir. Sinematikte P.ucus = bu durak: Feza'yı ve
   Pırıl'ı (feza.js/piril.js çizmez) fezaCizPoz / pirilCizPoz ile burada çizeriz.
   Performans: kareler, battaniye kenarı, minder, fener, ışık lekeleri, yıldız bir kez önbellek tuvaline çizilir; parçacıklar sabit havuz. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const PI2 = Math.PI * 2;
  const ke = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const yum = v => { v = ke(v); return v * v * (3 - 2 * v); };
  const arasi = (t, a, b) => yum((t - a) / (b - a));
  const kar = (a, b, k) => a + (b - a) * k;
  const geriEsne = v => { if (!(v < 1)) return 1; if (!(v > 0)) return 0; const w = v - 1; return 1 + 2.70158 * w * w * w + 1.70158 * w * w; };   // "pıt"

  // ── yerleşim (dünya birimi; zemin y = 720) ──
  const C0 = 1990;
  const FX = C0 * T + T / 2;          // minderin ortası = Feza'nın uzanacağı yer
  const ZY = 720;
  const MINDER_H = 24;                // minderin üst yüzeyi ZY - 24
  const FY = ZY - MINDER_H + 2;       // Feza'nın yattığı nokta (poposunun altı)
  const BX = FX - 6, BY = ZY - 212;   // havadaki battaniyenin ortası
  const K = 44;                       // bir örgü karenin kenarı
  const SUT = 4, SAT = 3;             // battaniye 4×3 kare
  const BOS_SIRA = [1, 4, 6, 9, 11];  // boş kareler (Feza'nın dolduracağı)
  const BAX = FX - 104;               // Babaanne'nin örterken / sarılırken durduğu yer (Feza'nın başı tarafı, arkada)
  const BILBO_X = FX + 100;           // Bilbo'nun kıvrılacağı yer (ayak ucu)
  const FENER_X = FX + 222;           // küçük sıcak fener (yastık yığınının üstünde)
  const YIGIN_X = FX + 205;           // minderin sağında yumuşak ponpon-yastık yığını: Feza buraya varınca minderin yanına döner
  const DUR_X = FX + 64;              // Feza'nın sağa gidebileceği en uç nokta (yığının önü)
  const HX = FX + 10, HY = ZY - 318;  // yıldız kalbinin ortası
  const BASLA_X = 1893 * T;        // Feza buraya gelince etkinlik başlar

  // Babaanne'nin battaniyedeki kendi kareleri (sıcak, yumuşak tonlar) ve Feza'nın kareleri için varsayılanlar
  const BA_RENK = ['#f3e2c6', '#a8d3b4', '#f2a9b8', '#bcaae6', '#f3cf7c', '#f6b994', '#9fcbe9'];
  const VARSAYILAN = ['#ff8fa8', '#6fcfba', '#ffc457', '#a98ff0', '#ff9a66', '#7cc0f2'];

  // ════════════════ renk yardımcıları ════════════════
  function hexOk(r) { return typeof r === 'string' && /^#[0-9a-f]{6}$/i.test(r); }
  function hexRgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function karisim(a, b, k) {
    const A = hexRgb(a), B = hexRgb(b);
    const f = i => Math.round(A[i] + (B[i] - A[i]) * k).toString(16).padStart(2, '0');
    return '#' + f(0) + f(1) + f(2);
  }

  // ════════════════ önbellek tuvalleri ════════════════
  const OB_K = 3;
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w * OB_K)); c.height = Math.max(2, Math.ceil(h * OB_K)); return c; }
  const KARE_OB = {};   // renk → tuval
  const NAKIS = ['pati', 'cicek', 'kuzu', 'ay', 'kalp'];
  const nakisResimleri = {};

  // Aynı işleme yama, yorgan ve gökyüzü için yeniden örneklenir.
  function nakisResmi(ad) {
    if (nakisResimleri[ad]) return nakisResimleri[ad];
    const c = tuval(48, 48), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(24, 24); x.lineJoin = 'round'; x.lineCap = 'round';
    const kontur = '#734459', krem = '#fff2ce';
    function ip(renk) { x.fillStyle = renk; x.fill(); x.strokeStyle = kontur; x.lineWidth = 1.5; x.stroke(); }
    function ilmek(cx, cy, rx, ry, aci, renk) { x.beginPath(); x.ellipse(cx, cy, rx, ry, aci, 0, PI2); ip(renk); }
    if (ad === 'pati') {
      x.beginPath(); x.moveTo(0, -2); x.bezierCurveTo(4, -2, 12, 5, 11, 10); x.bezierCurveTo(9, 16, 3, 11, 0, 12);
      x.bezierCurveTo(-4, 11, -11, 16, -12, 10); x.bezierCurveTo(-12, 5, -5, -2, 0, -2); ip(krem);
      ilmek(-12,-5,3.3,5,-.5,krem); ilmek(-5,-12,3.5,5.5,-.15,krem); ilmek(4,-13,3.6,5.5,.17,krem); ilmek(12,-6,3.2,5,.48,krem);
    } else if (ad === 'cicek') {
      for (let i = 0; i < 6; i++) { const a = i * PI2 / 6; ilmek(Math.cos(a)*9, Math.sin(a)*9, 7.3, 4.5, a, '#fff0f3'); }
      ilmek(0,0,5,5,0,'#ffc461');
    } else if (ad === 'kuzu') {
      ilmek(-3,9,2.5,7,0,'#977486'); ilmek(8,9,2.5,7,0,'#977486'); ilmek(-2,1,12.5,9,0,krem);
      for(let i=0;i<4;i++) ilmek(-10+i*5,-5-Math.sin(i)*2,4.5,4,0,krem);
      ilmek(10,-2,6,7,-.23,'#b49098'); ilmek(15,-7,4,2.1,-.45,krem);
      x.fillStyle=kontur; x.beginPath(); x.arc(12,-3,1.25,0,PI2); x.fill();
    } else if (ad === 'ay') {
      x.beginPath(); x.moveTo(6,-16); x.bezierCurveTo(-20,-14,-17,16,5,15); x.bezierCurveTo(11,15,14,12,16,9);
      x.bezierCurveTo(-1,13,-7,-7,6,-16); ip('#ffe3a0'); ilmek(12,-9,2,3.6,.45,krem);
    } else {
      x.beginPath(); x.moveTo(0,15); x.bezierCurveTo(-24,-1,-14,-21,0,-10); x.bezierCurveTo(15,-22,24,-1,0,15); ip('#ff9cb2');
      x.strokeStyle=krem; x.lineWidth=1.5; x.beginPath(); x.moveTo(-10,-6); x.quadraticCurveTo(-9,-10,-6,-10); x.stroke();
    }
    return (nakisResimleri[ad] = c);
  }

  function nakisCiz(ad, x, y, cap) {
    if (ad) g.drawImage(nakisResmi(ad), x-cap/2, y-cap/2, cap, cap);
  }

  function yuvarlakKutu(x, x0, y0, w, h, r) {
    x.beginPath(); x.moveTo(x0 + r, y0); x.lineTo(x0 + w - r, y0); x.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    x.lineTo(x0 + w, y0 + h - r); x.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); x.lineTo(x0 + r, y0 + h);
    x.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); x.lineTo(x0, y0 + r); x.quadraticCurveTo(x0, y0, x0 + r, y0); x.closePath();
  }

  // Tek renk, tombul örgü kare: iri "V" ilmekler (3 sütun × 4 sıra), ışık üstten-soldan, kenarı kabarık. Desen/nakış yok.
  function kareCiz(renk) {
    if (KARE_OB[renk]) return KARE_OB[renk];
    const P = 6, w = K + P * 2, c = tuval(w, w), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(P, P);
    const koyu = karisim(renk, '#3a2448', 0.3), acik = karisim(renk, '#ffffff', 0.32), cokAcik = karisim(renk, '#ffffff', 0.55);
    // yumuşak alt gölge
    x.fillStyle = 'rgba(30,20,50,0.28)'; yuvarlakKutu(x, 0.5, 2.5, K, K, 10); x.fill();
    // gövde
    x.fillStyle = koyu; yuvarlakKutu(x, 0, 0, K, K, 10); x.fill();
    x.fillStyle = renk; yuvarlakKutu(x, 1.6, 1.2, K - 3.2, K - 3.4, 9); x.fill();
    // ilmekler: her ilmek iki eğik tombul yaprak (V); altında koyu çizgi gölgesi, üstünde açık parlaklık
    const ns = 3, nr = 4, cw = (K - 8) / ns, ch = (K - 8) / nr;
    for (let r = 0; r < nr; r++) for (let s = 0; s < ns; s++) {
      const cx = 4 + cw * (s + 0.5), cy = 4 + ch * (r + 0.5);
      for (let y = -1; y <= 1; y += 2) {
        x.save(); x.translate(cx + y * cw * 0.21, cy); x.rotate(-y * 0.55);
        x.fillStyle = koyu; x.beginPath(); x.ellipse(0, 0.9, cw * 0.27, ch * 0.58, 0, 0, PI2); x.fill();
        x.fillStyle = renk; x.beginPath(); x.ellipse(0, 0, cw * 0.25, ch * 0.53, 0, 0, PI2); x.fill();
        x.fillStyle = acik; x.beginPath(); x.ellipse(-cw * 0.05, -ch * 0.14, cw * 0.12, ch * 0.3, 0, 0, PI2); x.fill();
        x.restore();
      }
    }
    // üstten-soldan ışık, alttan gölge (yumuşak hacim)
    const gr = x.createLinearGradient(0, 0, K * 0.6, K);
    gr.addColorStop(0, 'rgba(255,255,255,0.28)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(40,20,60,0.18)');
    x.fillStyle = gr; yuvarlakKutu(x, 1.6, 1.2, K - 3.2, K - 3.4, 9); x.fill();
    // kabarık kenar
    x.strokeStyle = cokAcik; x.globalAlpha = 0.55; x.lineWidth = 1.4; x.beginPath(); x.moveTo(8, 2.4); x.lineTo(K - 9, 2.4); x.stroke(); x.globalAlpha = 1;
    KARE_OB[renk] = c;
    return c;
  }
  function kareYap(x, renk, cx, cy, olc, aci) {   // kareyi (cx,cy) ortasına çiz
    const c = kareCiz(renk), w = (K + 12) * olc;
    if (aci) { x.save(); x.translate(cx, cy); x.rotate(aci); x.drawImage(c, -w / 2, -w / 2, w, w); x.restore(); }
    else x.drawImage(c, cx - w / 2, cy - w / 2, w, w);
  }

  const OB = { kenar: null, isik: null, sicak: null, minder: null, fener: null, yildiz: null, bos: null, kuzu: null };
  // Battaniyenin kalın krem kenar ilmeği + köşe ponponları (kareler bunun üstüne)
  function kenarCiz() {
    const W = SUT * K + 18, H = SAT * K + 18, P = 10, c = tuval(W + P * 2, H + P * 2), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(P, P);
    x.fillStyle = 'rgba(25,15,45,0.3)'; yuvarlakKutu(x, 1, 4, W, H, 16); x.fill();
    x.fillStyle = '#d8c3a6'; yuvarlakKutu(x, 0, 0, W, H, 16); x.fill();
    x.fillStyle = '#f7ead6'; yuvarlakKutu(x, 1.5, 1.2, W - 3, H - 3.6, 15); x.fill();
    // kenar boyunca iri boncuk ilmekler (yumuşak, sade)
    x.fillStyle = '#fff6e8';
    const n = 18;
    for (let i = 0; i <= n; i++) { const px = 10 + (W - 20) * i / n; x.beginPath(); x.ellipse(px, 4.5, 3.2, 2.2, 0, 0, PI2); x.fill(); }
    x.fillStyle = 'rgba(170,140,110,0.4)';
    for (let i = 0; i <= n; i++) { const px = 10 + (W - 20) * i / n; x.beginPath(); x.ellipse(px, H - 4.5, 3.2, 2, 0, 0, PI2); x.fill(); }
    // köşe ponponları
    const pon = (px, py) => {
      x.fillStyle = '#e9cfa9'; x.beginPath(); x.arc(px, py + 1, 8, 0, PI2); x.fill();
      x.fillStyle = '#fbefdc'; x.beginPath(); x.arc(px - 0.6, py - 0.4, 7, 0, PI2); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.arc(px - 2.4, py - 2.6, 2.6, 0, PI2); x.fill();
    };
    pon(2, 2); pon(W - 2, 2); pon(2, H - 2); pon(W - 2, H - 2);
    return { c, w: W + P * 2, h: H + P * 2 };
  }
  function isikCiz(r, g2, b) {   // yumuşak ışık lekesi (radyal)
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, `rgba(${r},${g2},${b},0.9)`); gr.addColorStop(0.35, `rgba(${r},${g2},${b},0.4)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return c;
  }
  // Yumak-minder: tombul, yuvarlak, birkaç yumuşak sarım çizgisi
  function minderCiz() {
    const W = 200, H = 48, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 4);
    x.fillStyle = 'rgba(20,10,40,0.3)'; x.beginPath(); x.ellipse(0, 1, 92, 6, 0, 0, PI2); x.fill();
    x.fillStyle = '#b86f96'; x.beginPath(); x.ellipse(0, -15, 88, 17, 0, 0, PI2); x.fill();
    x.fillStyle = '#e58fb6'; x.beginPath(); x.ellipse(0, -17, 86, 15.5, 0, 0, PI2); x.fill();
    x.fillStyle = '#f5b2cf'; x.beginPath(); x.ellipse(-8, -22, 70, 8, 0, 0, PI2); x.fill();
    x.strokeStyle = 'rgba(160,70,120,0.5)'; x.lineWidth = 1.6; x.lineCap = 'round';
    for (let i = -3; i <= 3; i++) { x.beginPath(); x.ellipse(i * 22, -16, 7, 14, 0, -1.2, 1.2); x.stroke(); }
    x.fillStyle = 'rgba(255,255,255,0.55)'; x.beginPath(); x.ellipse(-36, -26, 22, 3, -0.05, 0, PI2); x.fill();
    // iki küçük yumak ponpon (minderin uçlarında)
    x.fillStyle = '#f7c1d8'; x.beginPath(); x.arc(-86, -13, 7, 0, PI2); x.arc(86, -13, 7, 0, PI2); x.fill();
    return { c, w: W, h: H };
  }
  // Küçük sıcak fener (yere konmuş): koyu çerçeve, sıcak cam, tutamak
  function fenerCiz() {
    const W = 34, H = 52, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 2);
    x.fillStyle = 'rgba(20,10,40,0.35)'; x.beginPath(); x.ellipse(0, 0, 13, 3, 0, 0, PI2); x.fill();
    x.fillStyle = '#6b4a3a'; yuvarlakKutu(x, -11, -6, 22, 6, 2); x.fill();
    x.fillStyle = '#ffd98a'; yuvarlakKutu(x, -9, -30, 18, 25, 5); x.fill();
    x.fillStyle = '#fff3c8'; x.beginPath(); x.ellipse(0, -17, 5, 8, 0, 0, PI2); x.fill();
    x.strokeStyle = '#6b4a3a'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -30); x.lineTo(0, -5); x.stroke();
    x.fillStyle = '#6b4a3a'; yuvarlakKutu(x, -10, -35, 20, 6, 3); x.fill();
    x.lineWidth = 2; x.beginPath(); x.arc(0, -38, 6, Math.PI, 0); x.stroke();
    return { c, w: W, h: H };
  }
  function yildizCiz() {   // sıcak beyaz yıldız: parıltılı nokta + dört ince ışın
    const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
    const gr = x.createRadialGradient(48, 48, 0, 48, 48, 48);
    gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(0.12, 'rgba(255,240,200,0.9)'); gr.addColorStop(0.35, 'rgba(255,215,170,0.22)'); gr.addColorStop(1, 'rgba(255,200,160,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 96, 96);
    x.fillStyle = 'rgba(255,248,225,0.85)';
    x.beginPath(); x.moveTo(48, 14); x.quadraticCurveTo(51, 45, 82, 48); x.quadraticCurveTo(51, 51, 48, 82); x.quadraticCurveTo(45, 51, 14, 48); x.quadraticCurveTo(45, 45, 48, 14); x.fill();
    return c;
  }
  // Kıvrılmış uyuyan kuzu (kuzu durağı kendi kuzularını çizmiyorsa yedek)
  function kuzuCiz() {
    const W = 60, H = 40, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 3);
    x.fillStyle = 'rgba(20,10,40,0.28)'; x.beginPath(); x.ellipse(0, 1, 24, 4, 0, 0, PI2); x.fill();
    x.fillStyle = '#e6e0f0';
    for (const [px, py, r] of [[-12, -10, 10], [0, -14, 12], [12, -10, 10], [-4, -6, 10], [8, -6, 9]]) { x.beginPath(); x.arc(px, py, r, 0, PI2); x.fill(); }
    x.fillStyle = '#fbf8ff';
    for (const [px, py, r] of [[-12, -12, 8], [0, -16, 10], [12, -12, 8]]) { x.beginPath(); x.arc(px, py, r, 0, PI2); x.fill(); }
    // baş (ön tarafa kıvrık), kapalı göz, kulak
    x.fillStyle = '#f3d9cc'; x.beginPath(); x.ellipse(17, -7, 8, 6.5, 0.3, 0, PI2); x.fill();
    x.fillStyle = '#e8c3b4'; x.beginPath(); x.ellipse(11, -11, 4, 2.4, -0.6, 0, PI2); x.fill();
    x.strokeStyle = '#6a4a50'; x.lineWidth = 1.2; x.lineCap = 'round'; x.beginPath(); x.arc(18, -8, 2.2, 0.2, 2.9); x.stroke();
    x.fillStyle = 'rgba(240,140,150,0.45)'; x.beginPath(); x.arc(21, -5.5, 1.8, 0, PI2); x.fill();
    return { c, w: W, h: H };
  }
  // Ponpon-yastık yığını: iri, tombul, pastel ponponlar (minderin sağında; yolun sonu yumuşak)
  function yiginCiz() {
    const W = 170, H = 96, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 3);
    x.fillStyle = 'rgba(20,10,40,0.3)'; x.beginPath(); x.ellipse(0, 1, 78, 6, 0, 0, PI2); x.fill();
    const pon = (px, py, r, a, b) => {
      x.fillStyle = b; x.beginPath(); x.arc(px, py + 1.5, r, 0, PI2); x.fill();
      x.fillStyle = a; x.beginPath(); x.arc(px - 1, py - 0.5, r - 1.5, 0, PI2); x.fill();
      x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 1.3; x.lineCap = 'round';
      for (let k = -1; k <= 1; k++) { x.beginPath(); x.arc(px + k * r * 0.35, py, r * 0.75, -1.2 + k * 0.2, -0.2 + k * 0.2); x.stroke(); }
      x.fillStyle = 'rgba(255,255,255,0.45)'; x.beginPath(); x.ellipse(px - r * 0.35, py - r * 0.45, r * 0.32, r * 0.18, -0.5, 0, PI2); x.fill();
    };
    pon(-48, -24, 26, '#b9a8e6', '#8f7cc4'); pon(48, -24, 26, '#9fd8c4', '#6fb39d');
    pon(0, -28, 30, '#f6b3c8', '#d685a2'); pon(-22, -62, 22, '#f8d987', '#d7b35b'); pon(26, -60, 22, '#f6bd98', '#d99470');
    return { c, w: W, h: H };
  }
  function obHazirla() {
    if (OB.kenar) return;
    OB.yigin = yiginCiz();
    OB.kenar = kenarCiz(); OB.isik = isikCiz(255, 214, 150); OB.sicak = isikCiz(255, 180, 120); OB.minder = minderCiz();
    OB.fener = fenerCiz(); OB.yildiz = yildizCiz(); OB.kuzu = kuzuCiz(); OB.pembe = isikCiz(255, 160, 200);
    for (const r of BA_RENK) kareCiz(r);
  }
  function resim(ob, x, yAlt, olc) { const w = ob.w * olc, h = ob.h * olc; g.drawImage(ob.c, x - w / 2, yAlt - h + 4 * olc, w, h); }

  // ════════════════ durum ════════════════
  const S15 = {
    asama: 'bekle',     // bekle → etkinlik → tamam → yuru → sinema → bitti
    t: 0, et: 0, sonIlerleme: 0, yardimSay: 0, tamamT: 0, ft: 0, yuruT: 0,
    slotlar: [], kareler: [], parla: 0, bob: 0,
    bsx: 0, bsy: 0, bsOlc: 1,         // battaniyenin o anki yeri/ölçeği
    ba: { x: 0, y: ZY, yon: 1, poz: 'dur', pozOnce: 'dur', gecis: 1, faz: 0, ifade: '' },
    piril: { x: 0, y: 0 }, bb: { x: 0 }, bilboSahip: false, kabarX: 0, sesler: {}, yildizlar: [], anlar: {}
  };
  window.FINAL15 = S15;   // test ve diğer modüller için salt okunur

  function renkleriTopla() {
    const r = [];
    const ekle = v => { if (hexOk(v) && r.indexOf(v.toLowerCase()) < 0) r.push(v.toLowerCase()); };
    if (typeof V15 !== 'undefined' && V15) {
      if (Array.isArray(V15.renkler)) V15.renkler.forEach(ekle);
      if (Array.isArray(V15.balonRenk)) V15.balonRenk.forEach(ekle);
      if (typeof V15.balon === 'string') ekle(V15.balon);
      else if (Array.isArray(V15.balon)) V15.balon.forEach(ekle);
      if (hexOk(V15.yelekRenk)) ekle(V15.yelekRenk);
    }
    for (let i = 0; r.length < BOS_SIRA.length; i++) ekle(VARSAYILAN[i % VARSAYILAN.length]) || (i > 20 && r.push(VARSAYILAN[i % 6]));
    return r.slice(0, BOS_SIRA.length);
  }
  // Kareler havada: boşlukların yanında, battaniyenin iki yanında ve üstünde süzülür (Feza'nın erişebileceği yükseklikte)
  const BEKLE_YER = [[-168, -46], [-150, 62], [166, -52], [152, 58], [12, -128]];
  function kur() {
    S15.hatira = null; S15.hatiraRenk = null; S15.opucukT = -10; S15.opucukSay = 0;
    S15.slotlar.length = 0; S15.kareler.length = 0;
    for (let i = 0; i < SUT * SAT; i++) {
      const bos = BOS_SIRA.indexOf(i) >= 0;
      S15.slotlar.push({ i, sx: ((i % SUT) - (SUT - 1) / 2) * K, sy: (Math.floor(i / SUT) - (SAT - 1) / 2) * K,
        renk: bos ? null : BA_RENK[(i * 3) % BA_RENK.length], bos, hedef: null, pop: 1 });
    }
    S15.bsx = BX; S15.bsy = BY; S15.bsOlc = 1;
    // yıldız kalbi: kalp eğrisinin 14 noktası (üst ortadaki çukurdan başlayıp saat yönünde)
    S15.yildizlar.length = 0;
    // eğriyi sık örnekle, yıldızları eşit aralıkla seç (çukurda yığılma olmasın)
    let son = null;
    for (let k = 0; k < 120; k++) {
      const a = Math.PI + k / 120 * PI2, s = Math.sin(a);   // alt uçtan (kalbin sivri ucu) başlar
      const x = HX + 16 * s * s * s * 7.2, y = HY + 10 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 7.4;
      if (son && Math.hypot(x - son.x, y - son.y) < 56) continue;
      son = { x, y, faz: k * 0.37 }; S15.yildizlar.push(son);
    }
    const y0 = S15.yildizlar[0], yS = S15.yildizlar[S15.yildizlar.length - 1];
    if (S15.yildizlar.length > 3 && Math.hypot(y0.x - yS.x, y0.y - yS.y) < 40) S15.yildizlar.pop();
    // yıldızlar kalbin dibinden sırayla yansın (iki yana doğru): görüntü düzeni
    S15.ysira = S15.yildizlar.map((y, i) => i).sort((a, b) => S15.yildizlar[b].y - S15.yildizlar[a].y);
  }
  function kareleriHazirla() {
    if (S15.kareler.length) return;
    const r = renkleriTopla();
    for (let i = 0; i < BOS_SIRA.length; i++) {
      S15.kareler.push({ renk: r[i], nakis: NAKIS[i], hx: BEKLE_YER[i][0], hy: BEKLE_YER[i][1], x: BX + BEKLE_YER[i][0], y: BY + BEKLE_YER[i][1],
        durum: 'bekle', tut: null, u: 0, ax: 0, ay: 0, slot: null, faz: i * 1.3, gir: 0,
        vx: 0, vy: 0, tx: 0, ty: 0, sq: 0, hop: 1, iz: [], izT: 0, izA: 0, onX: 0, onY: 0 });
    }
  }
  function slotXY(s) { return [S15.bsx + s.sx * S15.bsOlc, S15.bsy + s.sy * S15.bsOlc]; }
  function bosKalan() { let n = 0; for (const s of S15.slotlar) if (s.bos && !s.renk) n++; return n; }
  function enYakinBos(x, y) {
    let en = null, ed = 1e9;
    for (const s of S15.slotlar) {
      if (!s.bos || s.renk || s.hedef) continue;
      const [sx, sy] = slotXY(s), d = Math.hypot(sx - x, sy - y);
      if (d < ed) { ed = d; en = s; }
    }
    return en;
  }
  function ucur(k) {   // kare en yakın boş yere uçsun
    const s = enYakinBos(k.x, k.y);
    if (!s) { k.durum = 'bekle'; return; }
    s.hedef = k; k.slot = s; k.durum = 'uc'; k.u = 0; k.ax = k.x; k.ay = k.y; k.tut = null;
    if (k.elle) hatiraSec(k);
    S15.sonIlerleme = S15.et;
  }
  function hatiraSec(k) {
    if (!S15.hatira) { S15.hatira = k.nakis; S15.hatiraRenk = k.renk; }
  }
  // Pırıl'ın cümleleri (anahtarlar: scratchpad SES_ANAHTAR.md, önek p_yn_). Kayıt yoksa sessiz geçer; her cümle bir kez.
  function soyle(k) {
    if (S15.sesler[k]) return; S15.sesler[k] = 1;
    try { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k] && typeof SES.soyle === 'function') SES.soyle(k, { oncelik: 3 }); } catch (e) { /* ses yoksa sessiz geç */ }
  }
  function mz(ad, o) { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) { /* ses yoksa sessiz geç */ } }
  function an(ad) { if (S15.anlar[ad]) return; S15.anlar[ad] = 1; try { OLAY.emit('yunFinalAn', { an: ad }); } catch (e) { /* önemsiz */ } }

  // ── parıltı havuzu (sabit) ──
  const PARCA = []; for (let i = 0; i < 60; i++) PARCA.push({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, o: 1, r: 3 });
  function parilti(x, y, n, hiz) {
    for (let i = 0, k = 0; i < PARCA.length && k < n; i++) {
      const p = PARCA[i]; if (p.on) continue;
      const a = Math.random() * PI2, s = (hiz || 70) * (0.4 + Math.random());
      p.on = true; p.x = x; p.y = y; p.vx = Math.cos(a) * s; p.vy = Math.sin(a) * s - 25; p.t = 0; p.o = 0.7 + Math.random() * 0.6; p.r = 2 + Math.random() * 2.5; k++;
    }
  }

  // ════════════════ adım ════════════════
  function adim(dt) {
    if (!(dt > 0)) return;
    dt = Math.min(dt, 0.05);
    S15.t += dt; S15.bob += dt;
    S15.parla = Math.max(0, S15.parla - dt * 0.9);
    for (const s of S15.slotlar) s.pop = Math.min(1, s.pop + dt / 0.45);
    for (const p of PARCA) if (p.on) { p.t += dt / p.o; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 30 * dt; p.vx *= 0.97; if (p.t >= 1) p.on = false; }
    if (typeof DURUM !== 'undefined' && DURUM !== 'oyun' && S15.asama !== 'sinema' && S15.asama !== 'bitti') return;

    // havadaki battaniyenin yeri (sinemada Babaanne'ye iner)
    if (S15.asama !== 'sinema' && S15.asama !== 'bitti') {
      // battaniye rüyada Feza'nın peşinden süzülür: hep görünen alanın üst-ortasında kalır (hangi sütundan girilirse girilsin)
      const gw = typeof cv !== 'undefined' && cv.width && S ? cv.width / S : 1100;
      let hx = BX, hy = BY;
      S15.bsOlc = Math.min(1, gw / 416);
      if (S15.asama !== 'bekle' || P.x > BASLA_X - 300) {
        // Ortadaki örtüyle iki yanındaki hareketli yamalar aynı kadraja sığar.
        const kenar = 200 * S15.bsOlc;
        hx = Math.max(cam.x + gw * 0.5, Math.min(cam.x + gw * 0.72, BX, cam.x + gw - kenar));
        if (Number.isFinite(S15.ax)) S15.ax = Math.max(cam.x + kenar, Math.min(cam.x + gw - kenar, S15.ax));
        hy = Math.max(cam.y + 150, BY);   // Feza'nın göz hizasının biraz üstü (minderin üstünde)
      }
      S15.ax = Number.isFinite(S15.ax) ? kar(S15.ax, hx, 1 - Math.exp(-dt * 2.2)) : hx;
      S15.ay = Number.isFinite(S15.ay) ? kar(S15.ay, hy, 1 - Math.exp(-dt * 2.2)) : hy;
      S15.bsx = S15.ax + Math.sin(S15.bob * 0.7) * 3; S15.bsy = S15.ay + Math.sin(S15.bob * 1.1) * 5;
    }

    if (DURUM === 'oyun' && !P.ucus && (S15.asama === 'bekle' || S15.asama === 'etkinlik' || S15.asama === 'tamam') && P.x > DUR_X) {
      if (P.x > DUR_X + 40) { P.kilit = Math.max(P.kilit || 0, 0.25); P.x = Math.max(DUR_X, P.x - 140 * dt); P.vx = -140; P.f = -1; }   // ötedeyse geri yürür
      else { if (P.vx > 0 || P.f > 0) { P.f = -1; } P.x = DUR_X; if (P.vx > 0) P.vx = 0; if (!S15.yiginT || S15.t - S15.yiginT > 1.5) { S15.yiginT = S15.t; S15.yiginZip = 1; mz('puf'); } }
    }
    S15.yiginZip = Math.max(0, (S15.yiginZip || 0) - dt * 2.5);
    if (S15.asama === 'bekle') {
      kareleriHazirla();
      if (DURUM === 'oyun' && P.x > BASLA_X && !P.ucus && !balonda()) {
        S15.asama = 'etkinlik'; S15.et = 0; S15.sonIlerleme = 0;
        soyle('p_yn_final_kare');
        try { OLAY.emit('yunBattaniyeBasla', { x: BX, y: BY }); } catch (e) { /* önemsiz */ }
      }
    }
    if (S15.asama === 'etkinlik' || S15.asama === 'tamam') S15.et += dt;

    // kareler
    // sırayla biri hoplar ("beni al!"): boşluk kalmasın, göz kareye gitsin
    if (S15.asama === 'etkinlik') {
      S15.hopT = (S15.hopT || 0) + dt;
      if (S15.hopT > 2.6) {
        S15.hopT = 0;
        const bekl = S15.kareler.filter(k => k.durum === 'bekle');
        if (bekl.length) { S15.hopI = ((S15.hopI || 0) + 1) % bekl.length; bekl[S15.hopI].hop = 0; }
      }
    }
    for (const k of S15.kareler) {
      k.gir = Math.min(1, k.gir + dt / 0.8);
      k.hop = Math.min(1, k.hop + dt / 0.7); k.sq = Math.max(0, k.sq - dt * 3);
      // ip izi (sürüklerken ve uçarken peşinden renkli ip)
      const izde = k.durum === 'tut' || k.durum === 'uc';
      k.izA = izde ? Math.min(1, k.izA + dt * 6) : Math.max(0, k.izA - dt * 1.8);
      k.izT += dt;
      if (izde && k.izT > 0.03) { k.izT = 0; k.iz.push(k.x, k.y); if (k.iz.length > 28) k.iz.splice(0, 2); }
      if (!izde && k.izA <= 0 && k.iz.length) k.iz.length = 0;
      const ox = k.x, oy = k.y;
      if (k.durum === 'bekle') {
        const tx = S15.bsx + (k.hx + Math.sin(S15.bob * 0.9 + k.faz) * 6) * S15.bsOlc;
        const ty = S15.bsy + (k.hy + Math.sin(S15.bob * 1.4 + k.faz) * 7) * S15.bsOlc;
        k.x = kar(k.x, tx, 1 - Math.exp(-dt * 5)); k.y = kar(k.y, ty, 1 - Math.exp(-dt * 5));
      } else if (k.durum === 'tut') {   // parmağın peşinden yaylı gelir (gecikip sallanarak)
        const ax = (k.tx - k.x) * 260 - k.vx * 22, ay = (k.ty - k.y) * 260 - k.vy * 22;
        k.vx += ax * dt; k.vy += ay * dt; k.x += k.vx * dt; k.y += k.vy * dt;
      } else if (k.durum === 'uc') {
        k.u = Math.min(1, k.u + dt / 0.55);
        const [sx, sy] = slotXY(k.slot), u = yum(k.u);
        const mx = (k.ax + sx) / 2, my = Math.min(k.ay, sy) - 55;
        k.x = (1 - u) * (1 - u) * k.ax + 2 * (1 - u) * u * mx + u * u * sx;
        k.y = (1 - u) * (1 - u) * k.ay + 2 * (1 - u) * u * my + u * u * sy;
        k.vx = (k.x - ox) / dt; k.vy = (k.y - oy) / dt;
        if (k.u >= 1) {   // pıt!
          const s = k.slot; s.renk = k.renk; s.nakis = k.nakis; s.hedef = null; s.pop = 0; k.durum = 'yerde';
          // komşu kareler dalgalanır (yakından uzağa)
          for (const o of S15.slotlar) if (o !== s && o.renk) { const d = Math.abs((o.i % SUT) - (s.i % SUT)) + Math.abs(Math.floor(o.i / SUT) - Math.floor(s.i / SUT)); o.w0 = S15.t + d * 0.09; o.wA = 1 / (0.6 + d * 0.5); }
          S15.parla = 1; parilti(sx, sy, 10, 80);
          const kalan = bosKalan();
          try { OLAY.emit('yunKareOturdu', { x: sx, y: sy, kalan, renk: k.renk }); } catch (e) { /* önemsiz */ }
          if (kalan === 0 && S15.asama === 'etkinlik') {
            if (!S15.hatira) hatiraSec(S15.kareler[S15.kareler.length - 1]);
            S15.asama = 'tamam'; S15.tamamT = 0;
            if (window.BABAANNE15 && !BABAANNE15.st.sahip) BABAANNE15.poz('or', 2.2);   // son ilmeği atar
            try { OLAY.emit('yunBattaniyeTamam', { x: BX, y: BY }); } catch (e) { /* önemsiz */ }
            soyle('p_yn_final_tamam');
          }
        }
      }
    }

    if (S15.asama === 'etkinlik') {
      // yardım: 20 sn ilerleme yoksa Babaanne bir kareyi kendisi yerleştirir; 75 sn sonra kalanları sırayla
      const bekleyen = S15.kareler.find(k => k.durum === 'bekle');
      const gec = S15.et > 40;
      if (bekleyen && (S15.et - S15.sonIlerleme > (gec ? 0.9 : S15.yardimSay ? 5 : 8))) {
        if (window.BABAANNE15 && !BABAANNE15.st.sahip) BABAANNE15.poz('isaret', 1.4);
        S15.yardimSay++;
        if (S15.yardimSay === 1) soyle('p_yn_final_yardim');
        ucur(bekleyen);
      }
    } else if (S15.asama === 'tamam') {
      S15.tamamT += dt;
      if (S15.tamamT < 2.2) S15.parla = Math.max(S15.parla, 0.6 + 0.4 * Math.sin(S15.tamamT * 3));
      // Feza yakındaysa (ya da yaklaşınca) sinematik başlar
      if (S15.tamamT > 2.4 && DURUM === 'oyun' && P.x > BASLA_X - 300 && P.ground !== false && !P.ucus && !balonda()) finalBasla();
    } else if (S15.asama === 'yuru') yuruAdim(dt);
    else if (S15.asama === 'sinema' || S15.asama === 'bitti') sinemaAdim(dt);
  }

  // ════════════════ sinematik ════════════════
  const UCUS = { tip: 'k15Final', adim() { P.vx = 0; P.vy = 0; P.ground = true; } };
  function finalBasla() {
    S15.asama = 'yuru'; S15.yuruT = 0;
    if (typeof V15 !== 'undefined' && V15) V15.final = true;
    try { OLAY.emit('yunFinalBasla', { x: FX, y: ZY }); } catch (e) { /* önemsiz */ }
    // Babaanne Feza mindere varana dek kendi takibiyle arkasından gelir; sinema başında devralınır (ışınlanma yok)
    if (!window.BABAANNE15) { S15.ba.x = P.x - 100; }
    if (window.BILBO15 && !balonda()) BILBO15.git(BILBO_X);
  }
  // Babaanne'nin poz geçişi: önceki pozdan eklem eklem yumuşak karışım (babaanne15Ciz pozB + gecis)
  function baPoz(ad, ifade, sure) { const B = S15.ba; if (ad !== B.poz) { B.pozOnce = B.poz; B.poz = ad; B.gecis = 0; B.gecisSure = sure || 0.45; } B.ifade = ifade || ''; }
  function baYuru(dt, hedef, hiz, yonSabit) {   // yumuşak hızlanıp yavaşlayarak yürür (doğrusal değil)
    const B = S15.ba, d = hedef - B.x;
    if (Math.abs(d) < 2 && Math.abs(B.v || 0) < 12) { B.x = hedef; B.v = 0; return true; }
    const vH = Math.sign(d) * Math.min(hiz, Math.abs(d) * 2.2);
    B.v = kar(B.v || 0, vH, 1 - Math.exp(-dt * 5));
    B.x += B.v * dt; B.faz = (B.faz + Math.abs(B.v) * dt / 64) % 1; if (!yonSabit && Math.abs(B.v) > 15) B.yon = B.v > 0 ? 1 : -1;
    return Math.abs(d) < 2;
  }
  // Bilbo: ayak ucuna koşar; oyun anında devralınır ve burada çizilir (battaniyenin altına dalar)
  function balonda() { return !!(window.BALON15 && (BALON15.ucuyor || BALON15.faz === 'cik')); }
  function bilboYaklas() {
    if (!window.BILBO15 || S15.bilboSahip || balonda()) return;
    const st = BILBO15.st;
    if (st && st.mod !== 'git' && Math.abs(st.x - BILBO_X) > 10) BILBO15.git(BILBO_X);
  }
  // Bilbo ayak ucuna koşar; Feza/Babaanne'nin yanından geçerken bir adım arkaya (derinliğe) çekilir, üstlerine binmez
  function bilboKos(dt) {
    const bb = S15.bb, d = BILBO_X - bb.x;
    bb.v = kar(bb.v || 0, Math.abs(d) < 3 ? 0 : Math.sign(d) * Math.min(220, Math.abs(d) * 3), 1 - Math.exp(-dt * 6));
    bb.x += bb.v * dt;
    const yakin = Math.abs(bb.x - P.x) < 95 || Math.abs(bb.x - S15.ba.x) < 85 ? 1 : 0;
    bb.derin = kar(bb.derin || 0, Math.abs(bb.v) > 20 ? yakin : 0, 1 - Math.exp(-dt * 8));
    bb.yon = bb.v > 15 ? 1 : bb.v < -15 ? -1 : -1;
    if (window.BILBO15) { const st = BILBO15.st; st.x = bb.x; st.y = ZY; st.yon = bb.yon; }
  }
  function bilboDevral() {
    if (S15.bilboSahip) return;
    S15.bilboSahip = true;
    const bb = S15.bb;
    if (window.BILBO15) { const st = BILBO15.st; bb.x = Number.isFinite(st.x) ? st.x : BILBO_X; BILBO15.devral('final', true); }
    else bb.x = BILBO_X;
  }
  // Kamera: oyunun kendi takibi (oyun.js uçuş kamerasında 'k15Final' istisnası var); gökteki kalp kameraya göre yerleşir.
  // 1) Feza mindere yürür (kontrol kapalı; feza.js kendi yürüyüşüyle ve yeleğiyle çizer). Babaanne arkasında yürür.
  function yuruAdim(dt) {
    S15.yuruT += dt;
    const B = S15.ba;
    B.gecis = Math.min(1, B.gecis + dt / (B.gecisSure || 0.45));
    const d = FX - P.x;
    P.kilit = Math.max(P.kilit || 0, 0.3); P.buf = 0;
    // son adımda mindere küçük bir hopla çıkar (oturuş inişte olur: poz değişimi zıplamanın içinde kalır)
    if (!S15.hop && Math.abs(d) < 46 && P.ground) { S15.hop = 1; P.vy = -430; P.ground = false; }
    if (Math.abs(d) > 4 || !P.ground) {
      const v = Math.abs(d) > 2 ? Math.sign(d) * Math.min(Math.abs(d) > 300 ? 170 : 105, Math.abs(d) * 3 + 25) : 0;
      P.x += v * dt; P.vx = v; if (v) P.f = v > 0 ? 1 : -1;
    } else {
      P.x = FX; P.vx = 0; P.vy = 0; P.f = 1;
      P.ucus = UCUS; P.ground = true; S15.asama = 'sinema'; S15.ft = 0;
      const B = S15.ba;
      if (window.BABAANNE15) { const st = BABAANNE15.st; B.x = Number.isFinite(st.x) && st.hazir ? st.x : P.x - 100; B.yon = st.yon || 1; B.poz = st.poz || 'dur'; BABAANNE15.devral('final'); }
      B.y = ZY; B.pozOnce = B.poz; B.gecis = 1; B.v = 0;
    }
    if (!S15.bilboSahip && window.BILBO15 && !balonda() && Number.isFinite(BILBO15.st.x) && BILBO15.st.x < FX + 40) bilboDevral();
    if (S15.bilboSahip) bilboKos(dt); else bilboYaklas();
  }
  // 2) Kesintisiz sinematik (S15.ft sn). Sarılma acele etmez.
  const Z = { otur: 0, oturB: 0.22, indir: 0.3, indirB: 2.6, yat: 2.0, yatB: 3.3, ort: 3.2, ortU: 3.5, ortB: 6.2, dik: 6.4,
    bilbo: 6.9, kabar: 7.4, kabarB: 10.8, cik: 10.8, silk: 11.3, yat2: 12.4,
    saril: 11.6, sarilU: 13.6, yildiz: 14.2, uyku: 17.0, ip: 21.0, ipB: 25.0, kalp: 25.0, kalpB: 29.0, bitti: 34.0 };
  function hatiraYerles(t) {
    const u=arasi(t, Z.yildiz+.2, Z.yildiz+4.3);
    S15.aniX=kar(FX+21,HX,u)+Math.sin(u*Math.PI*2)*42;
    S15.aniY=kar(FY-30,HY+(S15.hdy||0)+12,u)-Math.sin(u*Math.PI)*18;
  }

  function iyiGeceler() {
    if (S15.asama!=='sinema' || DURUM!=='oyun' || S15.ft<Z.yildiz+.6 || S15.ft>Z.kalpB || S15.ft-S15.opucukT<2.3) return false;
    S15.opucukT=S15.ft; S15.opucukSay++;
    mz('yildiz',{n:3+(S15.opucukSay%3)});
    parilti(S15.aniX,S15.aniY,9,55);
    OLAY.emit('yunHatiraOpucugu',{nakis:S15.hatira,renk:S15.hatiraRenk});
    return true;
  }

  function hatiraCiz() {
    const t=S15.ft, gor=arasi(t,Z.yildiz+.2,Z.yildiz+1.1)*(1-arasi(t,Z.kalpB,Z.kalpB+2));
    if (!gor || !S15.hatira) return;
    const x=S15.aniX, y=S15.aniY, yas=t-S15.opucukT;
    const cevap=arasi(yas,0,.28)*(1-arasi(yas,1,1.9));
    g.save(); g.globalAlpha=gor;
    const r=19+arasi(t,Z.yildiz+.3,Z.yildiz+4)*13+Math.sin(t*2)*1.5+cevap*6;
    g.drawImage(OB.pembe,x-r*2,y-r*2,r*4,r*4);
    g.fillStyle=S15.hatiraRenk; g.strokeStyle='#ffdcb1'; g.lineWidth=2.4;
    g.beginPath(); g.arc(x,y,r,0,PI2);g.fill();g.stroke();
    g.save();g.setLineDash([2.7,4.2]);g.strokeStyle='#fff2de';g.lineWidth=1.65;
    g.beginPath();g.arc(x,y,r-4,0,PI2);g.stroke();g.restore();
    nakisCiz(S15.hatira,x,y,r*1.85);
    if (yas>=.42 && yas<1.95) {
      const u=arasi(yas,.42,1.95), ex=kar(S15.ba.x+36,x,u), ey=kar(ZY-62,y,u)-Math.sin(u*Math.PI)*34;
      nakisCiz('kalp',ex,ey,15+Math.sin(u*Math.PI)*21);
    }
    g.restore();
  }
  function sinemaAdim(dt) {
    S15.ft += dt;
    // Babaanne yerine varmadan örtme başlamaz (uzaktan geliyorsa sahne onu bekler)
    if (S15.asama === 'sinema' && S15.ft > Z.ort - 0.2 && Math.abs(S15.ba.x - BAX) > 6 && S15.ft < Z.dik) S15.ft -= dt;
    const t = S15.ft, B = S15.ba;
    hatiraYerles(t);
    P.kilit = Math.max(P.kilit || 0, 0.3); P.buf = 0;
    if (S15.asama === 'sinema') { P.ucus = UCUS; P.x = FX; P.y = ZY; P.vx = P.vy = 0; P.ground = true; }
    B.gecis = Math.min(1, B.gecis + dt / (B.gecisSure || 0.45));
    // Babaanne: yerine varır, battaniyeyi tutar, örter (ort, u), doğrulur, yanına oturup sarılır (otur_saril, u, okşar)
    if (!baYuru(dt, t < Z.ort ? BAX : t < Z.dik ? BAX + 6 : BAX - 4, Math.abs(B.x - BAX) > 250 ? 180 : t < Z.ort ? 110 : 40, t >= Z.ort)) baPoz('yuru');   // örterken yarım adım yaklaşır, sarılmadan önce geri (yüzü kapanmasın)
    else {
      B.yon = 1;
      if (t < Z.ort) baPoz('dur', 'gulum');
      else if (t < Z.dik) baPoz('ort', 'sevgi', 0.6);
      else if (t < Z.saril) baPoz('dur', 'mutlu', 0.6);
      else baPoz('otur_saril', 'sevgi', 0.9);
    }
    B.u = B.poz === 'ort' ? arasi(t, Z.ortU, Z.ortB) : B.poz === 'otur_saril' ? arasi(t, Z.saril + 0.3, Z.sarilU) : 0;
    // battaniye: havadan süzülüp Babaanne'nin ellerine iner (ellerin gerçek yeri BABAANNE15_ELLER)
    const E = window.BABAANNE15_ELLER, ex = E && Number.isFinite(E.onX) && E.onX ? (E.onX + E.arkaX) / 2 : BAX + 48, ey = E && Number.isFinite(E.onY) && E.onY ? (E.onY + E.arkaY) / 2 : ZY - 66;
    const iu = arasi(t, Z.indir, Z.indirB);
    S15.bsx = kar(BX, ex, iu); S15.bsy = kar(BY, ey + 26, iu) - Math.sin(iu * Math.PI) * 30; S15.bsOlc = kar(1, 0.42, iu);
    S15.elX = ex; S15.elY = ey;
    // Pırıl: oyundaki yerinden süzülüp Feza'nın koluna sokulur (Babaanne'nin başının üstüne gelmez)
    const pr = S15.piril;
    if (!S15.prBas && Number.isFinite(D.x)) { S15.prBas = 1; pr.x = D.x; pr.y = D.y; }
    if (!Number.isFinite(pr.x) || pr.x === 0) { pr.x = FX + 40; pr.y = ZY - 120; }
    const ptx = t < Z.yat ? FX + 40 + Math.sin(t * 1.4) * 10 : FX + 26 + Math.sin(t * 0.7) * 6, pty = t < Z.yat ? ZY - 122 + Math.sin(t * 2.2) * 6 : ZY - 104 + Math.sin(t * 1.1) * 5;
    pr.x = kar(pr.x, ptx, 1 - Math.exp(-dt * 3)); pr.y = kar(pr.y, pty, 1 - Math.exp(-dt * 3));
    if (Number.isFinite(pr.x)) { D.x = pr.x; D.y = pr.y; }
    // Bilbo: ayak ucuna gelir → battaniyenin altına dalar, kabartı olarak dolaşır (kahkaha anı) → çıkar, silkelenir, kıvrılıp uyur
    if (t < Z.bilbo && !S15.bilboSahip) bilboYaklas(); else bilboDevral();
    if (S15.bilboSahip && t < Z.bilbo) bilboKos(dt);
    if (S15.bilboSahip) {
      const bb = S15.bb;
      if (t < Z.bilbo) { /* bilboKos yürütür */ }
      else if (t < Z.kabar) { bb.x = kar(bb.x, FX + 58, 1 - Math.exp(-dt * 6)); bb.derin = kar(bb.derin || 0, 0, 0.2); }
      else if (t < Z.cik) {   // battaniye altında: ileri-geri, tümsek
        const k = (t - Z.kabar) / (Z.kabarB - Z.kabar);
        S15.kabarX = FX + 50 - 40 * Math.sin(k * Math.PI * 1.5) * (1 - 0.3 * k) + 6 * Math.sin(t * 9);
        if (!S15.hav1 && t > Z.kabar + 0.8) { S15.hav1 = 1; mz('hav', { kez: 1 }); }
        if (!S15.hav2 && t > Z.kabar + 2.4) { S15.hav2 = 1; mz('hav', { kez: 2 }); }
      } else bb.x = kar(bb.x, BILBO_X, 1 - Math.exp(-dt * 5));
      if (window.BILBO15) { const st = BILBO15.st; st.x = bb.x; st.y = ZY; st.yon = -1; }
    }
    if (t > Z.ort) { an('ort'); soyle('p_yn_final_ort'); }
    if (t > Z.kabar) an('bilboOyun');
    if (t > Z.yat2 + 0.4) { an('bilboUyu'); soyle('p_yn_final_bilbo'); }
    if (t > Z.saril) an('saril');
    if (t > Z.sarilU) soyle('p_yn_final_saril');
    if (t > Z.yildiz) an('yildiz');
    if (t > Z.kalp) { an('kalp'); soyle('p_yn_final_sevgi'); }
    if (t > Z.uyku + 3.2) an('uyudu');
    if (S15.asama === 'sinema' && t > Z.bitti) {
      S15.asama = 'bitti';
      if (typeof V15 !== 'undefined' && V15) V15.final = true;
      try { OLAY.emit('yunFinalBitti'); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.bitti', e); }
    }
  }

  // ════════════════ çizim ════════════════
  function ekranda() { return FX + 420 > cam.x && FX - 420 < cam.x + (typeof VW === 'number' ? VW : 1400); }

  function battaniyeCiz(x0, y0, olc, aci, parla) {
    // arkadan sıcak ışık
    const ia = 0.18 + 0.5 * parla;
    if (ia > 0.01) { g.globalAlpha = ia; const r = 190 * olc; g.drawImage(OB.isik, x0 - r, y0 - r, r * 2, r * 2); g.globalAlpha = 1; }
    g.save(); g.translate(x0, y0); if (aci) g.rotate(aci); g.scale(olc, olc);
    const kn = OB.kenar; g.drawImage(kn.c, -kn.w / 2, -kn.h / 2, kn.w, kn.h);
    const nab = 0.5 + 0.5 * Math.sin(S15.t * 3.2);
    for (const s of S15.slotlar) {
      if (s.renk) {
        const p = geriEsne(s.pop);
        let sc = s.bos ? kar(1.35, 1, p) : 1, dy = 0;
        if (s.w0 && S15.t > s.w0 && S15.t < s.w0 + 1.2) { const d = S15.t - s.w0, w = Math.sin(d * 16) * Math.exp(-d * 4.5) * s.wA; sc *= 1 + 0.12 * w; dy = -5 * w; }
        kareYap(g, s.renk, s.sx, s.sy + dy, sc, 0);
        nakisCiz(s.nakis, s.sx, s.sy + dy, 37*sc);
      } else {
        // boş yer: koyu yumuşak çukur + nabız gibi atan sıcak ışık (ipucu)
        g.fillStyle = 'rgba(52,36,84,0.55)'; yuvarlakKutu(g, s.sx - K / 2 + 2, s.sy - K / 2 + 2, K - 4, K - 4, 9); g.fill();
        g.strokeStyle = `rgba(255,226,170,${0.35 + 0.45 * nab})`; g.lineWidth = 2.2; yuvarlakKutu(g, s.sx - K / 2 + 4, s.sy - K / 2 + 4, K - 8, K - 8, 8); g.stroke();
      }
    }
    g.restore();
  }

  // ── Örtme: battaniye kumaş gibi bir ağ (5×4 köşe). Elde asılı → dalgalanarak Feza'nın üstüne iner, biçimini alır. ──
  // Her kare kendi dört köşesinden eğilip bükülür (tek parça kart gibi inmez). Bilbo altına girince köşeler kabarır.
  const MX = new Float64Array(20), MY = new Float64Array(20);
  function govdeUst(x) {   // uzanan Feza'nın üstündeki tümseğin yüksekliği (omuz ve kalça tombul, bacaklar incelir)
    const omuz = Math.exp(-Math.pow((x - (FX - 12)) / 22, 2)), kalca = Math.exp(-Math.pow((x - (FX + 12)) / 20, 2)), bacak = Math.exp(-Math.pow((x - (FX + 40)) / 18, 2));
    return FY - 5 - 21 * Math.max(omuz, kalca * 0.95, bacak * 0.6);
  }
  function agKur(u, tm) {
    const hx = S15.elX || BAX + 48, hy = S15.elY || ZY - 66;
    const kab = S15.ft > Z.kabar && S15.ft < Z.cik + 0.4 ? 1 - arasi(S15.ft, Z.cik, Z.cik + 0.4) : 0;
    const nefes = Math.sin(tm * 1.5) * 1.1;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const i = r * 5 + c;
      // elde asılı: üst kenar ellerde, aşağı sarkar ve hafifçe sallanır (asılı kumaş)
      // elde: ellerden ileri (ayak ucuna doğru) açılmış tutulur, Feza'nın başının ÜSTÜNDE kalır (yüzü kapanmaz); uçları dalgalanır
      const sal = Math.sin(tm * 3.1 - c * 0.9) * c * 1.6;
      const ax = hx - 6 + c * 19 + r * 4, ay = hy - 10 - r * 7 + c * c * 0.9 + sal;
      // serili: Feza'nın üstünde tümsek; arka sıra tepede, ön sıra minderin kenarına sarkar
      // omuzdan ayak ucuna (baş açıkta); uç sütunlar yumuşakça aşağı kıvrılır, ön sıralar yuvarlak sarkar
      const dx = FX - 19 + c * 19.5, top = govdeUst(dx) + (c === 0 || c === 4 ? 5 : 0);
      const dy = top + (FY + 9 - top) * Math.pow(r / 3, 1.7);
      const ux = (c - 2) * Math.pow(r / 3, 2) * 2.5;
      // her sütun sırayla iner (Babaanne'nin tarafından ayak ucuna): havalanıp kabarır, sonra yerleşir
      const uc = yum((u * 1.55) - (c / 4) * 0.55), kalk = Math.sin(uc * Math.PI) * (14 + c * 4);
      const dal = Math.sin(tm * 7 - c * 1.2 - r * 0.8) * 3.5 * (1 - u) * (u > 0 ? 1 : 0);
      let x = kar(ax, dx + ux, uc), y = kar(ay, dy, uc) - kalk + dal;
      if (u >= 1) y -= nefes * (c < 4 ? 1 - r / 4 : 0.3);
      if (kab > 0) { const dd = (x - S15.kabarX) / 30, gk = Math.abs(dd) < 1 ? 0.5 + 0.5 * Math.cos(dd * Math.PI) : 0; y -= gk * 5 * kab * (1 - r / 6) + Math.sin(tm * 6 - c) * 1.2 * kab; x += gk * Math.sin(tm * 9) * 1 * kab; }
      MX[i] = x; MY[i] = y;
    }
  }
  function ortuCiz(u, tm) {
    agKur(u, tm);
    const ek = 1.1;   // dikiş aralığı kalmasın diye kareler hafif taşar
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const i0 = r * 5 + c, s = S15.slotlar[r * SUT + c], rn = (s && s.renk) || BA_RENK[0];
      const x0 = MX[i0], y0 = MY[i0], x1 = MX[i0 + 1], y1 = MY[i0 + 1], x2 = MX[i0 + 5], y2 = MY[i0 + 5], x3 = MX[i0 + 6], y3 = MY[i0 + 6];
      // iki üçgen yerine: ortalama paralelkenar (dört köşenin ortası çevresinde)
      const cx = (x0 + x1 + x2 + x3) / 4, cy = (y0 + y1 + y2 + y3) / 4;
      const ux = ((x1 - x0) + (x3 - x2)) / 2, uy = ((y1 - y0) + (y3 - y2)) / 2, vx = ((x2 - x0) + (x3 - x1)) / 2, vy = ((y2 - y0) + (y3 - y1)) / 2;
      g.save(); g.transform(ux * ek, uy * ek, vx * ek, vy * ek, cx, cy);
      const ob = kareCiz(rn), p = 6 / K;
      g.drawImage(ob, -0.5 - p, -0.5 - p, 1 + 2 * p, 1 + 2 * p);
      nakisCiz(s && s.nakis, 0, 0, .8);
      g.restore();
    }
    // krem kenar ilmeği (dış çevre)
    g.strokeStyle = '#f7ead6'; g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath();
    for (let c = 0; c < 5; c++) (c ? g.lineTo : g.moveTo).call(g, MX[c], MY[c]);
    for (let r = 1; r < 4; r++) g.lineTo(MX[r * 5 + 4], MY[r * 5 + 4]);
    for (let c = 3; c >= 0; c--) g.lineTo(MX[15 + c], MY[15 + c]);
    for (let r = 2; r >= 0; r--) g.lineTo(MX[r * 5], MY[r * 5]);
    g.stroke();
    // Bilbo'nun kabartısı: battaniyeyle aynı örgüden yuvarlak, alçak bir tümsek (köpek sırtı gibi); kenarları battaniyeye karışır
    const kab = S15.ft > Z.kabar && S15.ft < Z.cik + 0.4 ? yum((S15.ft - Z.kabar) / 0.35) * (1 - arasi(S15.ft, Z.cik, Z.cik + 0.4)) : 0;
    if (kab > 0.01) {
      const bx = S15.kabarX, by = govdeUst(bx) + 4, rx = 25, ry = 14 * kab + 2, ny = Math.sin(tm * 8) * 1.5 * kab;
      const sut = Math.max(0, Math.min(3, Math.floor((bx - (FX - 19)) / 19.5))), sl = S15.slotlar[sut];
      g.save(); g.beginPath(); g.ellipse(bx, by + ny, rx, ry, 0, Math.PI, 0); g.lineTo(bx + rx, by + 6); g.lineTo(bx - rx, by + 6); g.closePath(); g.clip();
      const ob = kareCiz((sl && sl.renk) || BA_RENK[0]); g.drawImage(ob, bx - rx - 6, by - ry - 6 + ny, rx * 2 + 12, ry + 18);
      g.fillStyle = 'rgba(255,245,225,0.22)'; g.beginPath(); g.ellipse(bx - 6, by - ry * 0.6 + ny, rx * 0.6, ry * 0.35, 0, 0, PI2); g.fill();
      g.restore();
      g.strokeStyle = 'rgba(60,35,70,0.25)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(bx, by + ny, rx, ry, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    }
    // Bilbo battaniye altındayken kuyruğu dışarıda sallanır
    if (S15.ft > Z.kabar && S15.ft < Z.cik) {
      const kx = S15.kabarX + 22, ky = govdeUst(S15.kabarX) + 6, a = Math.sin(tm * 16) * 0.6;
      g.save(); g.translate(kx, ky); g.rotate(-0.5 + a);
      g.fillStyle = '#5a3424'; g.beginPath(); g.ellipse(9, 0, 10, 3.6, 0, 0, PI2); g.fill();
      g.fillStyle = '#7a4a34'; g.beginPath(); g.ellipse(8, -1, 7, 1.6, 0, 0, PI2); g.fill();
      g.restore();
    }
  }
  function bilboCiz(tm) {
    if (!S15.bilboSahip || typeof bilbo15Ciz !== 'function') return;
    const t = S15.ft, bb = S15.bb, o = BB_O;
    if (t > Z.kabar - 0.15 && t < Z.cik) return;   // battaniyenin altında (tümsek + kuyruk)
    o.yon = t < Z.cik ? -1 : -1;
    const once = S15.asama === 'yuru' || t < Z.bilbo;
    o.poz = once ? (Math.abs(bb.v || 0) > 25 ? 'kos' : 'otur') : t < Z.kabar ? 'kos' : t < Z.silk ? 'yuru' : t < Z.yat2 ? 'silkelen' : 'uyu';
    o.yon = once ? (bb.yon || -1) : -1;
    o.kuyruk = o.poz === 'uyu' ? 0.15 : 1; o.agiz = null; o.faz = tm * 2;
    const yas=t-S15.opucukT; o.ruya=arasi(yas,.3,.65)*(1-arasi(yas,1.4,2.05));
    g.globalAlpha = t < Z.kabar ? 1 - arasi(t, Z.kabar - 0.35, Z.kabar - 0.15) : arasi(t, Z.cik, Z.cik + 0.2);
    const dr = bb.derin || 0;
    try { bilbo15Ciz(g, bb.x, ZY - 12 * dr, 1 - 0.1 * dr, tm, o); } catch (e) { /* Bilbo hatası finali durdurmasın */ }
    g.globalAlpha = 1;
  }
  const BB_O = { poz: 'dur', yon: -1, kuyruk: 1, agiz: null, yumakRenk: '#ff7aa8', faz: 0 };

  function fezaCiz(tm) {
    if (typeof fezaCizPoz !== 'function') return;
    const t = S15.ft;
    const pirilKucak = (c, kx, ky, o) => { if (typeof pirilCizPoz === 'function') { try { pirilCizPoz(c, kx + 4 * o, ky - 7 * o, o * 0.82, 'pelus_sik', tm, 0.45 + 0.2 * Math.sin(tm * 1.5)); } catch (e) { /* yedek yok */ } } };
    try {
      if (t < Z.otur + 0.5) {   // ayakta → oturuş (yumuşak çapraz geçiş)
        const k = arasi(t, Z.otur, Z.oturB);
        if (k < 1) { g.globalAlpha = 1 - k; fezaCizPoz(g, FX, ZY, 1, 'ayakta', tm); }
        if (k > 0) { g.globalAlpha = k; fezaCizPoz(g, FX, FY, 1, 'uyanis', 1.15); }
        g.globalAlpha = 1;
      } else if (t < Z.yat) fezaCizPoz(g, FX, FY, 1, 'uyanis', 1.15);
      else if (t < Z.yatB) fezaCizPoz(g, FX, FY, 1, 'uyanis', kar(1.1, 0.0, arasi(t, Z.yat, Z.yatB)));   // oturuştan uzanmaya
      else if (t < Z.uyku) fezaCizPoz(g, FX, FY, 1, 'bakis', tm);       // gözler açık, Babaanne'ye/göğe bakar
      else fezaCizPoz(g, FX, FY, 1, 'uykuya_dalis', Math.min(t - Z.uyku, 4) + (t - Z.uyku > 4 ? (t - Z.uyku - 4) * 0.2 : 0));
    } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.feza', e); }
  }
  function pirilUcarCiz(tm) {   // uzanana kadar Pırıl Feza'nın üstünde süzülür
    if (typeof pirilCizPoz !== 'function') return;
    const pr = S15.piril;
    try { g.save(); g.translate(pr.x, pr.y); g.rotate(Math.sin(tm * 1.5) * 0.05); pirilCizPoz(g, 0, 0, 1, 'ucus', tm); g.restore(); }
    catch (e) { g.restore(); }
  }
  function babaanneCiz(tm) {
    if (typeof babaanne15Ciz !== 'function') return;
    const B = S15.ba;
    const o = BA_O;
    o.poz = B.poz; o.yon = B.yon; o.ifade = B.ifade; o.faz = B.faz; o.sepet = B.poz !== 'ort' && B.poz !== 'saril' && B.poz !== 'otur_saril' && B.pozOnce !== 'otur_saril';
    o.pozB = B.pozOnce; o.gecis = yum(B.gecis); o.yuruK = 0; o.yuruKB = 0; o.bak = 0;
    o.u = B.u || 0; o.oksa = B.poz === 'otur_saril' && S15.ft > Z.sarilU; o.battaniye = false; o.puf = false;
    o.opucukYasi=S15.ft-S15.opucukT;
    const yakin = Math.abs(B.x - P.x) < 80 && S15.asama !== 'sinema' && S15.asama !== 'bitti' ? 1 : (S15.asama === 'sinema' && Math.abs(B.x - FX) < 80 ? 1 : 0);
    S15.baDerin = kar(S15.baDerin || 0, yakin, 0.08);
    const dr = S15.baDerin;
    try { babaanne15Ciz(g, B.x, B.y - 10 * dr, 1 - 0.08 * dr, tm, o); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.babaanne', e); }
  }
  const BA_O = { poz: 'dur', yon: 1, ifade: '', faz: 0, sepet: true, pozB: '', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0, u: 0, oksa: false, battaniye: false, puf: false };

  function kuzularCiz() {
    if (window.KUZU15 || typeof V15 === 'undefined' || !V15) return;   // kuzu durağı kendi kuzularını kıvırıyorsa onu çizmeyiz
    const n = Math.min(3, Math.max(0, +V15.kuzu || 0));
    const yer = [FX - 182, FX + 228, FX - 234];   // kenarlarda: Babaanne'den ≥ 85, Bilbo ve fenerden uzak
    for (let i = 0; i < n; i++) resim(OB.kuzu, yer[i], ZY, 1 + 0.02 * Math.sin(S15.t * 1.3 + i));
  }

  function yildizKalpCiz() {
    const t = S15.ft, Y = S15.yildizlar, n = Y.length;
    if (t < Z.yildiz) return;
    if (S15.hdy === undefined) {   // kalbi bir kez yerleştir: görünen göğün üst kısmında (kamera ne olursa olsun)
      const gorH = typeof cv !== 'undefined' && cv.height && S ? cv.height / S : 560;
      const hy = Math.min(ZY - 230, Math.max(HY, cam.y + gorH * 0.26));
      S15.hdy = hy - HY;
      for (const s of Y) s.y += S15.hdy;
    }
    const HYs = HY + S15.hdy;
    // ip çizgileri (sıcak pembe yün): yıldızdan yıldıza ilerler, kalp kısa bir an parlar, sonra ip söner
    const ipU = arasi(t, Z.ip, Z.ipB), ipA = 1 - arasi(t, Z.kalpB, Z.kalpB + 2.5);
    if (ipU > 0 && ipA > 0) {
      const top = ipU * n;
      g.lineCap = 'round'; g.lineJoin = 'round';
      for (let kat = 0; kat < 2; kat++) {
        g.strokeStyle = kat ? 'rgba(255,214,230,' + (0.95 * ipA) + ')' : 'rgba(255,140,190,' + (0.28 * ipA) + ')';
        g.lineWidth = kat ? 2.4 : 8;
        g.beginPath(); g.moveTo(Y[0].x, Y[0].y);
        for (let i = 1; i <= n; i++) {
          const a = Y[i - 1], b = Y[i % n], k = ke(top - (i - 1));
          if (k <= 0) break;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + 6;   // ip hafif sarkık
          if (k >= 1) g.quadraticCurveTo(mx, my, b.x, b.y);
          else { const qx = kar(a.x, mx, k), qy = kar(a.y, my, k), ex = kar(kar(a.x, mx, k), kar(mx, b.x, k), k), ey = kar(kar(a.y, my, k), kar(my, b.y, k), k); g.quadraticCurveTo(qx, qy, ex, ey); }
        }
        g.stroke();
      }
      // kalp parlaması (kısa an)
      const kp = arasi(t, Z.kalp, Z.kalp + 1.2) * (1 - arasi(t, Z.kalpB - 1, Z.kalpB + 1.5));
      if (kp > 0.01) { g.globalAlpha = 0.45 * kp; const r = 170; g.drawImage(OB.pembe, HX - r, HYs - r + 20, r * 2, r * 2); g.globalAlpha = 1; }
    }
    // yıldızlar birer birer yanar
    for (let j = 0; j < n; j++) {
      const i = S15.ysira[j], s = Y[i];
      const yu = arasi(t, Z.yildiz + j * 0.48, Z.yildiz + j * 0.48 + 0.5);
      if (yu <= 0) continue;
      const tw = 0.82 + 0.18 * Math.sin(S15.t * 2.3 + s.faz), r = (13 + 10 * geriEsne(yu) * (1 - 0.3 * yu)) * tw;
      g.globalAlpha = yu; g.drawImage(OB.yildiz, s.x - r, s.y - r, r * 2, r * 2);
    }
    g.globalAlpha = 1;
  }

  // Zeminin hemen üstü: minder, fener ve ışığı (hep), sinemada Babaanne arkada
  function cizArka(tm) {
    if (!ekranda()) return;
    obHazirla();
    const fa = 0.55 + 0.06 * Math.sin(S15.t * 2.1) + 0.03 * Math.sin(S15.t * 7.3);
    g.globalAlpha = fa; g.drawImage(OB.sicak, FENER_X - 150, ZY - 270, 300, 300); g.globalAlpha = 1;
    // yığın (Feza değince hafifçe ezilip yaylanır) + üstünde fener
    const z = S15.yiginZip || 0, ez = Math.sin(z * Math.PI * 2) * 0.06 * z;
    g.save(); g.translate(YIGIN_X, ZY); g.scale(1 + ez, 1 - ez); resim(OB.yigin, 0, 0, 1); g.restore();
    resim(OB.fener, FENER_X, ZY - 82 * (1 - ez), 1);
    resim(OB.minder, FX + 4, ZY, 1);
  }
  function ciz(tm) {
    const havada = S15.asama === 'etkinlik' || S15.asama === 'tamam' || S15.asama === 'yuru';   // battaniye Feza'nın peşinden süzülür: minder ekranda olmasa da çizilir
    if (!ekranda() && !havada) return;
    obHazirla();
    const sinema = S15.asama === 'sinema' || S15.asama === 'bitti';
    yildizKalpCiz();
    if (sinema) hatiraCiz();
    if (sinema || S15.asama === 'yuru') kuzularCiz();
    if (sinema) babaanneCiz(tm);
    // battaniye: havada (ya da Babaanne'nin ellerinde, örtme başlayana dek)
    const t = S15.ft;
    if (!sinema || t < Z.ortU) {
      const aci = sinema ? 0 : Math.sin(S15.bob * 0.8) * 0.025;
      battaniyeCiz(S15.bsx, S15.bsy, S15.bsOlc, aci, S15.parla);
    }
    // bekleyen/uçan kareler: peşlerinde renkli ip, yaylı ezilme-uzama, sırayla hoplama
    if (!sinema) for (const k of S15.kareler) {
      if (k.izA > 0 && k.iz.length >= 4) {   // ip izi
        const z = k.iz, n = z.length;
        g.lineCap = 'round'; g.lineJoin = 'round';
        for (let kat = 0; kat < 2; kat++) {
          g.globalAlpha = k.izA * (kat ? 0.95 : 0.35); g.strokeStyle = kat ? k.renk : '#3a2448'; g.lineWidth = kat ? 3 : 5;
          g.beginPath(); g.moveTo(z[0], z[1]);
          for (let i = 2; i < n - 2; i += 2) g.quadraticCurveTo(z[i], z[i + 1], (z[i] + z[i + 2]) / 2, (z[i + 1] + z[i + 3]) / 2);
          g.lineTo(k.durum === 'yerde' ? z[n - 2] : k.x, k.durum === 'yerde' ? z[n - 1] : k.y); g.stroke();
        }
        g.globalAlpha = 1;
      }
      if (k.durum === 'yerde') continue;
      const gir = yum(k.gir);
      let sc = (k.durum === 'tut' ? 1.1 : 1) * (0.6 + 0.4 * gir) * (k.durum === 'uc' ? kar(1, 0.95, k.u) : 1) * (1 + 0.18 * Math.sin(k.sq * Math.PI));
      let hy = 0, sx = 1, sy = 1, ang = 0;
      if (k.durum === 'bekle' && k.hop < 1) {   // hop: çömel → zıpla (uzar) → in (ezilir)
        const h = k.hop;
        hy = -18 * Math.sin(ke((h - 0.15) / 0.7) * Math.PI);
        const ez = h < 0.15 ? Math.sin(h / 0.15 * Math.PI) * 0.16 : h > 0.85 ? Math.sin((h - 0.85) / 0.15 * Math.PI) * 0.14 : -0.1 * Math.sin((h - 0.15) / 0.7 * Math.PI);
        sx = 1 + ez; sy = 1 - ez;
      }
      if (k.durum === 'tut' || k.durum === 'uc') {   // hıza göre hareket yönünde uzar
        const v = Math.hypot(k.vx, k.vy), e = Math.min(0.22, v / 1600);
        if (e > 0.01) { ang = Math.atan2(k.vy, k.vx); sx = 1 + e; sy = 1 - e * 0.8; }
      }
      if (k.durum === 'bekle') { g.globalAlpha = (0.22 + 0.12 * Math.sin(S15.t * 2.4 + k.faz)) * gir; g.drawImage(OB.isik, k.x - 40, k.y - 40 + hy, 80, 80); }
      g.globalAlpha = gir;
      g.save(); g.translate(k.x, k.y + hy + (sy < 1 && k.durum === 'bekle' ? (1 - sy) * K * 0.5 : 0));
      if (ang) g.rotate(ang);
      g.scale(sx * sc * S15.bsOlc, sy * sc * S15.bsOlc);
      if (ang) g.rotate(-ang);
      kareYap(g, k.renk, 0, 0, 1, k.durum === 'bekle' ? Math.sin(S15.bob * 1.2 + k.faz) * 0.08 : 0);
      nakisCiz(k.nakis, 0, 0, 37);
      g.restore();
      g.globalAlpha = 1;
    }
    if (S15.asama === 'yuru') bilboCiz(tm);   // yürürken (Feza'nın arkasındaki katmanda)
    if (sinema) {
      const bilboOnce = t < Z.bilbo;   // ayak ucuna koşarken Feza'nın arkasında kalır
      if (bilboOnce) bilboCiz(tm);
      fezaCiz(tm);
      pirilUcarCiz(tm);
      if (t >= Z.ortU) {   // örtme: ellerden dalgalanarak Feza'nın üstüne serilir
        ortuCiz(arasi(t, Z.ortU, Z.ortB), tm);
        const p = 0.12 + 0.2 * arasi(t, Z.ortB, Z.ortB + 1) + 0.06 * Math.sin(S15.t * 1.6);   // battaniye yumuşakça parlar
        g.globalAlpha = p; g.drawImage(OB.isik, FX - 110, FY - 120, 220, 220); g.globalAlpha = 1;
      }
      if (!bilboOnce) bilboCiz(tm);
    }
    // parıltılar
    g.fillStyle = '#fff4d0';
    for (const p of PARCA) if (p.on) { g.globalAlpha = 1 - p.t; g.beginPath(); g.arc(p.x, p.y, p.r * (1 - p.t * 0.5), 0, PI2); g.fill(); }
    g.globalAlpha = 1;
  }

  // ════════════════ dokunma ════════════════
  function dokun(x, y, id) {
    if (S15.asama === 'sinema') {
      if (Math.hypot(x-S15.aniX,y-S15.aniY)<72 || (x>FX-90 && x<FX+150 && y>FY-115 && y<ZY+25)) return iyiGeceler();
      return false;
    }
    if (S15.asama !== 'etkinlik' && S15.asama !== 'bekle') return false;
    if (S15.asama === 'bekle') { if (P.x < BASLA_X - 300) return false; S15.asama = 'etkinlik'; S15.et = 0; S15.sonIlerleme = 0; soyle('p_yn_final_kare'); }
    // bekleyen kareye isabet → tut (sürüklenebilir; bırakınca en yakın boşa uçar)
    let en = null, ed = 46;
    for (const k of S15.kareler) { if (k.durum !== 'bekle') continue; const d = Math.hypot(k.x - x, k.y - y); if (d < ed) { ed = d; en = k; } }
    if (en) en.elle = true;
    if (en) { en.durum = 'tut'; en.tut = id; en.ox = en.x - x; en.oy = en.y - y; en.tx = en.x; en.ty = en.y - 8; en.vx = 0; en.vy = -120; en.sq = 1; S15.sonIlerleme = S15.et; mz('pof', { n: 3 }); return true; }
    // boş yere isabet → en yakın bekleyen kare oraya uçar
    for (const s of S15.slotlar) {
      if (!s.bos || s.renk || s.hedef) continue;
      const [sx, sy] = slotXY(s);
      if (Math.abs(x - sx) < K * 0.6 * S15.bsOlc && Math.abs(y - sy) < K * 0.6 * S15.bsOlc) {
        let k2 = null, d2 = 1e9;
        for (const k of S15.kareler) { if (k.durum !== 'bekle') continue; const d = Math.hypot(k.x - sx, k.y - sy); if (d < d2) { d2 = d; k2 = k; } }
        if (!k2) return false;
        hatiraSec(k2);
        s.hedef = k2; k2.slot = s; k2.durum = 'uc'; k2.u = 0; k2.ax = k2.x; k2.ay = k2.y; S15.sonIlerleme = S15.et;
        return true;
      }
    }
    return false;
  }
  function surukle(x, y, id) {
    for (const k of S15.kareler) if (k.durum === 'tut' && k.tut === id) { k.tx = x + k.ox; k.ty = y + k.oy; S15.sonIlerleme = S15.et; return true; }
    return false;
  }
  function birak(x, y, id) {
    for (const k of S15.kareler) if (k.durum === 'tut' && k.tut === id) { ucur(k); return true; }
    return false;
  }

  addEventListener('keydown',e=>{ if(e.code==='KeyE' && !e.repeat && iyiGeceler()) e.preventDefault(); });
  YUN15.durak({ ad: 'final', x0: BASLA_X / T, x1: 2040, kur, adim, cizArka, ciz, dokun, surukle, birak });
})();
