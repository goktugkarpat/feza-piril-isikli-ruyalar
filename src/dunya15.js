/* dunya15.js — Babaannemin Yün Ülkesi: gök, pamuk bulutlar, dev yumak tepeleri, örgü zemin, ip dere, bükümlü ip yolu ve dünya nesneleri.
   Her şey kodla çizilir. Gradyanlar ve pahalı şekiller yalnız bir kez önbellek tuvallerine çizilir; karede gradyan kurulmaz,
   shadowBlur/filter/getImageData yok, ekran dışı çizilmez. Yalnız BOLUM_NO === 15 iken iş yapar.
   NOT: oyun.js 2–14 dışındaki bölümler için Bölüm 1'in çizim adlarını (drawBackground, drawWorld …) çağırır. oyun.js'e dokunmamak için
   bu dosya YALNIZ Bölüm 15 açıkken o adlara kendi çizimlerini bağlar (Bölüm 1'in dosyası değişmez; öteki rüyalarda hiçbir şey olmaz).

   Cila turu (10 Aralık 2026, BOLUM15.md §C2.2 + D1–D2 + ebeveynin 11:43 isteği "arka plandaki yumaklar gerçek yumak gibi"):
   - Dev yumak tepeleri ortak yün kütüphanesinin (YD15) yumak parçalarıyla bir kez bileşilir: iplik kuşakları, büküm izi, lif hâlesi,
     gevşek uç, tepe ışığı, alt gölge, sıcak sırt ışığı; tepeler arası oyuk gölgesi; aralarda sarkık bükümlü ipler; iki şişli imza yumak
     (ahşap topuzlu şişler, giriş noktasında sarım sürer) + iki yumakta daha şiş; orta katmanda makara; en yakın katman iri örgü battaniye
     tepeleri (ilmek dokulu kubbe, ribana kenar). Gün aşamaları gündüz kaynağından çarpma tonu + alfa maskesiyle türetilir.
   - Zemin: stockinette V ilmekleri, ribanalı yuvarlanmış tüp üst kenar, gerisinde kısa yün çim ilmekleri, lif hâlesi; tek desen
     dolgusu (dikiş yok). Dere: bükümlü ip demeti, üç dilim farklı hızda kayar; pamuk köpük; zemin tüpü suya kıvrılır.
   - Bulutlar YD15 pamuk bulut (dokununca çekik geçiş + lif pofu); ağaç gövdesi bükümlü iple sarılı; çalıda pamuk kozası;
     ana yumak YD15 (dönen sarım), gevşek ucu bükümlü ip yoluna bağlı; uzak maketler yumak kubbe ev, iplik çarkı, ipe asılı yün çileleri.
   - Karakter tonu: window.dn15Ton(x), window.dn15KarakterCiz(ciz, x, y), window.FZ_ORTAM(bx, by) (feza.js okur).
   - Isıtma kuyruğu: gün aşaması önbellekleri + YD15.isit() + durak istekleri (YUN15.isitIste(sutun, is), sütun önceliğiyle).
   - YD15 parçacık havuzunu (pof) Bölüm 15'te bu dosya işletir: adım k15Esler'de, çizim drawMotes2'de.
   SES15 — bu dosyanın Pırıl cümleleri (cila turunda YENİ cümle yok): p_yn_ip, p_yn_tepe_zipla, p_yn_tepe_yardim, p_yn_tepe_sevinc,
     p_yn_dugme_atla, p_yn_dugme_yardim, p_yn_dugme_sevinc. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15) return;

  const TAU = Math.PI * 2, ZEMIN = 720;
  // Sıcak pastel palet: lavanta, nane, somon, hardal (açık / orta / gölge)
  const RENK = [
    ['#e6dcf5', '#c4b0e2', '#9a84c4'],
    ['#d4f0e2', '#a3d9c0', '#74b39a'],
    ['#ffd9cc', '#f4a995', '#d27f6c'],
    ['#fbebb8', '#e9c56a', '#c39a3f']
  ];
  const TEPE_R = RENK.map(p => p[1]);   // YD15 yumak/ponpon renkleri (orta tonlar; 4 temel tepe rengi)
  const DUGME = ['#f47c7c', '#6fb6e8', '#f2c14e', '#8fd18a', '#c896e6', '#ff9f6b'];
  const ISIK = [.62, -.78];   // ışık hep sağ üstten (YD15.ISIK, Feza'nın kenar ışığıyla aynı yön)
  const ON = Object.create(null);   // önbellek tuvalleri
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  const simdi = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const YD = () => (window.YD15 && window.YD15.yumak ? window.YD15 : null);   // ortak yün kütüphanesi: varlığı çağrı anında denetlenir
  const ruzgar = t => (window.YD15 && YD15.ruzgar ? YD15.ruzgar(t) : .5 * Math.sin(t * .37) + .5 * Math.sin(t * .13 + 1));
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function elips(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), 0, 0, TAU); c.fill(); }
  function rgba(h, a) { return 'rgba(' + parseInt(h.slice(1, 3), 16) + ',' + parseInt(h.slice(3, 5), 16) + ',' + parseInt(h.slice(5, 7), 16) + ',' + a + ')'; }
  function karis(a, b, u) { let h = '#'; for (let j = 1; j < 7; j += 2) { const x = parseInt(a.slice(j, j + 2), 16), y = parseInt(b.slice(j, j + 2), 16); h += Math.round(x + (y - x) * u).toString(16).padStart(2, '0'); } return h; }
  const hexRgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const rgbHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  function al(ad, f) { return ON[ad] || (ON[ad] = f()); }
  function cizgi(c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }

  // ── Gök ──
  // Gök: krem → şeftali (dikey şerit; ekrana gerilir)
  const GOK = [
    ['#fff6e4', '#ffe7cf', '#ffd3b5', '#ffc9a8'],   // 0 öğleden sonra: krem → şeftali
    ['#ffe9c2', '#ffd59a', '#ffbf86', '#ffad7e'],   // 1 altın saat
    ['#b9a3d9', '#f2a7b8', '#ffb38a', '#ffcf8f'],   // 2 gün batımı
    ['#1d2152', '#2c3270', '#4a4787', '#6b5a96']    // 3 yıldızlı gece
  ];
  function gokCiz(k) {
    const im = tuval(4, 512), c = im.getContext('2d'), q = c.createLinearGradient(0, 0, 0, 512), p = GOK[k];
    q.addColorStop(0, p[0]); q.addColorStop(.45, p[1]); q.addColorStop(.8, p[2]); q.addColorStop(1, p[3]);
    c.fillStyle = q; c.fillRect(0, 0, 4, 512); return im;
  }
  function yildizCiz() {   // gece yıldızları (tek önbellek)
    const im = tuval(1024, 512), c = im.getContext('2d');
    for (let j = 0; j < 120; j++) { const r = .8 + hash(j * 5) * 1.8; elips(c, hash(j * 3) * 1024, hash(j * 7) * hash(j * 11) * 512, r, r, 'rgba(255,248,220,' + (.4 + hash(j) * .6) + ')'); }
    for (let j = 0; j < 8; j++) { const x = hash(j * 23) * 1024, y = hash(j * 29) * 260; elips(c, x, y, 3, 3, '#fffbe8'); c.fillStyle = 'rgba(255,245,200,.25)'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); }
    return im;
  }
  // Güneşin yumuşak ışığı
  function isikCiz() {
    const im = tuval(512, 512), c = im.getContext('2d'), q = c.createRadialGradient(256, 256, 0, 256, 256, 256);
    q.addColorStop(0, 'rgba(255,250,225,.95)'); q.addColorStop(.12, 'rgba(255,244,210,.8)'); q.addColorStop(.4, 'rgba(255,226,190,.25)'); q.addColorStop(1, 'rgba(255,220,190,0)');
    c.fillStyle = q; c.fillRect(0, 0, 512, 512); return im;
  }
  // Yedek pamuk bulut (YD15 yokken): üst üste yumuşak toplar, altı şeftali gölgeli
  function bulutCiz(k) {
    const im = tuval(420, 180), c = im.getContext('2d'), n = 6 + k;
    const top = [];
    for (let j = 0; j < n; j++) { const u = j / (n - 1); top.push([60 + u * 300, 112 - Math.sin(u * Math.PI) * (40 + hash(k * 9 + j) * 22), 34 + Math.sin(u * Math.PI) * 30 + hash(k + j * 3) * 12]); }
    for (const [x, y, r] of top) elips(c, x, y + 10, r, r * .9, 'rgba(244,190,170,.5)');
    for (const [x, y, r] of top) {
      const q = c.createRadialGradient(x - r * .3, y - r * .45, r * .1, x, y, r);
      q.addColorStop(0, '#ffffff'); q.addColorStop(.7, '#fff6ee'); q.addColorStop(1, '#fde3d6');
      c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
    return im;
  }
  // YD15 pamuk bulutları ısıtma kuyruğundan hazırlanır; hazır olana kadar yedek bulut
  const BULUT_HAZIR = [false, false, false, false, false, false];   // tür·2 + çekik
  function bulutResim(j, ck) {
    const Y = YD(), i = (j % 3) * 2 + ck;
    if (Y && Y.bulutResmi && BULUT_HAZIR[i]) return Y.bulutResmi(j % 3, ck);
    return ck ? null : al('bulut' + (j % 3), () => bulutCiz(j % 3));
  }

  // ── Gün aşaması tonu: gündüz kaynağından bir kez türetilir (çarpma + alfa maskesi + α .06 ince sıcak/soğuk ton) ──
  const ASAMA_TON = [null,
    {mul: '#ffdcb0', ince: '#ffb070'},   // 1 altın saat
    {mul: '#eda9c4', ince: '#ffb38a'},   // 2 gün batımı
    {mul: '#5a60a3', ince: '#a0a6ff'}    // 3 yıldızlı gece (karanlık değil: karakterler ve tepeler okunur)
  ];
  function tonlu(kaynak, a, guc, pusA) {   // guc: çarpma renginin gücü (uzak/yakın); pusA: gök tabanı rengiyle hava (uzak katman)
    const T = ASAMA_TON[a];
    const w = kaynak.width, h = kaynak.height, im = tuval(w, h), c = im.getContext('2d');
    c.drawImage(kaynak, 0, 0);
    c.globalCompositeOperation = 'multiply'; c.fillStyle = karis('#ffffff', T.mul, guc); c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'destination-in'; c.drawImage(kaynak, 0, 0);   // alfa maskesi: saydam yerler saydam kalır
    c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .06; c.fillStyle = T.ince; c.fillRect(0, 0, w, h);
    if (pusA) { c.globalAlpha = pusA; c.fillStyle = GOK[a][3]; c.fillRect(0, 0, w, h); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    im.yTop = kaynak.yTop; im.olc = kaynak.olc;
    return im;
  }
  function tonRenk(h, a, guc) {   // düz rengin aynı türetmedeki karşılığı (karede kullanılan hazır dizeler için)
    const T = ASAMA_TON[a]; if (!T) return h;
    const m = hexRgb(karis('#ffffff', T.mul, guc == null ? 1 : guc)), c = hexRgb(h), n = hexRgb(T.ince);
    return rgbHex(c.map((v, j) => (v * m[j] / 255) * .94 + n[j] * .06));
  }
  // Tonlu önbellek deposu: ad → [aşama 0 (kaynak, kalıcı), 1, 2, 3]; 1–3 yalnız mevcut / önceki / sonraki aşama için tutulur
  const TONLU = Object.create(null), URET = Object.create(null), TONLU_AD = [];
  function kayit(ad, kaynak, guc, pusA) { URET[ad] = {kaynak, guc, pusA}; TONLU[ad] = []; TONLU_AD.push(ad); }
  function hazir(ad, a) { return !!TONLU[ad][a]; }
  function resim(ad, a) {
    const d = TONLU[ad]; if (d[a]) return d[a];
    const u = URET[ad];
    if (!d[0]) d[0] = u.kaynak();
    if (a) d[a] = tonlu(d[0], a, u.guc, u.pusA);
    return d[a];
  }
  let sonGk = -1;
  function bosalt(gk) {   // LRU: kaynak + (önceki, mevcut, sonraki) aşama
    if (gk === sonGk) return; sonGk = gk;
    for (const ad of TONLU_AD) { const d = TONLU[ad]; for (let a = 1; a < 4; a++) if (d[a] && (a < gk - 1 || a > gk + 1)) d[a] = null; }
  }

  // ── Dev yumak tepeleri ──
  // Yedek yumak (YD15 yokken): hacimli top + birkaç yumuşak sarım çizgisi
  function yumakTop(c, x, y, r, p, sarim, tohum) {
    const q = c.createRadialGradient(x + r * .38, y - r * .42, r * .08, x, y, r);
    q.addColorStop(0, p[0]); q.addColorStop(.55, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.save(); c.beginPath(); c.arc(x, y, r * .985, 0, TAU); c.clip(); c.lineCap = 'round';
    for (let j = 0; j < sarim; j++) {
      const a = -1.1 + hash(tohum + j) * 2.2, ry = r * (.35 + hash(tohum * 3 + j) * .55);
      c.strokeStyle = rgba(p[2], .5); c.lineWidth = Math.max(3, r * .05);
      c.beginPath(); c.ellipse(x, y, r * 1.02, ry, a, Math.PI * .05, Math.PI * .95); c.stroke();
      c.strokeStyle = rgba(karis(p[0], '#ffffff', .4), .6); c.lineWidth = Math.max(2, r * .03);
      c.beginPath(); c.ellipse(x, y - r * .03, r * 1.0, ry, a, Math.PI * .1, Math.PI * .8); c.stroke();
    }
    c.restore();
  }
  // Paralaks katmanları (k=0 en uzak). olc: önbellek çözünürlüğü; sis: hava perspektifi (krem sis); yTop: boş üst kırpılır.
  const KAT = [
    {f: .12, w: 2600, h: 520, olc: .5, sis: .5, kalk: 230, dolgu: 90, guc: 1, pus: .2},
    {f: .25, w: 2400, h: 520, olc: .55, sis: .36, kalk: 175, dolgu: 80, guc: .95, pus: .14},
    {f: .42, w: 2200, h: 320, olc: .8, sis: .2, kalk: 115, dolgu: 70, guc: .9, pus: .07},
    {f: .62, w: 2000, h: 230, olc: 1, sis: .06, kalk: 55, dolgu: 58, guc: .85, pus: .02}
  ];
  const SIS = '#ffe8d6';
  function aoResmi() {   // tepeler arası oyuk gölgesi lekesi
    return al('aoLeke', () => { const im = tuval(128, 128), c = im.getContext('2d'), q = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      q.addColorStop(0, 'rgba(74,50,98,.6)'); q.addColorStop(.6, 'rgba(74,50,98,.28)'); q.addColorStop(1, 'rgba(74,50,98,0)'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); return im; });
  }
  function ao(c, x, y, rx, ry, a) {   // yalnız önceden çizilmiş (arkadaki) piksellerin üstüne: önündeki yumağın çevresinde oyuk gölgesi
    c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = a; c.drawImage(aoResmi(), x - rx, y - ry, rx * 2, ry * 2); c.restore();
  }
  // Tek yumak: YD15 parçalarıyla (gövde → dönen sarım → hale; gevşek uç). Katman bir kez çizildiği için sprite gerekirse şimdi üretilir.
  function tepeTop(c, b, olc) {
    const Y = YD(), renk = TEPE_R[b.ri];
    if (Y) {
      const lod = b.lod || (b.r * olc > 70 ? 'b' : 'o');
      Y.yumakResmi(renk, lod, 0);
      Y.yumak(c, b.x, b.y, b.r, renk, {don: b.don, ez: b.ez || 0, uc: b.uc || 0, ucFaz: b.x * .013, hale: 1, tohum: 0, lod});
    } else yumakTop(c, b.x, b.y, b.r, RENK[b.ri], 5, b.ri * 50 + Math.round(b.x));
  }
  // Ahşap örgü şişi: (ex, ey) yumaktan çıktığı yer, aci dışa doğru yön, boy görünen uzunluk, kal kalınlık, topuz rengi
  function sisCiz(c, ex, ey, aci, boy, kal, topuz) {
    const dx = Math.cos(aci), dy = Math.sin(aci), x1 = ex + dx * boy, y1 = ey + dy * boy;
    let nx = -dy, ny = dx; if (nx * ISIK[0] + ny * ISIK[1] < 0) { nx = -nx; ny = -ny; }   // ışığa bakan yan
    c.lineCap = 'round';
    c.strokeStyle = '#94643a'; c.lineWidth = kal; cizgi(c, ex, ey, x1, y1);                                        // koyu kenar
    c.strokeStyle = '#d6a165'; c.lineWidth = kal * .7; cizgi(c, ex + nx * kal * .06, ey + ny * kal * .06, x1 + nx * kal * .06, y1 + ny * kal * .06);
    c.strokeStyle = 'rgba(255,230,186,.8)'; c.lineWidth = kal * .18; cizgi(c, ex + nx * kal * .24, ey + ny * kal * .24, x1 + nx * kal * .24, y1 + ny * kal * .24);
    c.strokeStyle = 'rgba(118,76,40,.32)'; c.lineWidth = Math.max(.6, kal * .07);   // ahşap damarı (kısa çizgiler)
    for (let j = 0; j < 7; j++) { const u0 = .08 + j * .13 + hash(j * 3.3 + kal) * .04, u1 = u0 + .06; cizgi(c, ex + dx * boy * u0 - nx * kal * .14, ey + dy * boy * u0 - ny * kal * .14, ex + dx * boy * u1 - nx * kal * .1, ey + dy * boy * u1 - ny * kal * .1); }
    c.strokeStyle = '#7d5230'; c.lineWidth = kal * 1.12; cizgi(c, x1, y1, x1 + dx * kal * .35, y1 + dy * kal * .35);   // boyun halkası
    const kx = x1 + dx * kal * 1.15, ky = y1 + dy * kal * 1.15, kr = kal * 1.3;
    const q = c.createRadialGradient(kx + ISIK[0] * kr * .4, ky + ISIK[1] * kr * .4, kr * .1, kx, ky, kr);
    q.addColorStop(0, karis(topuz, '#ffffff', .35)); q.addColorStop(.6, topuz); q.addColorStop(1, karis(topuz, '#3a2440', .35));
    c.fillStyle = q; c.beginPath(); c.arc(kx, ky, kr, 0, TAU); c.fill();
  }
  // Şişin yumağa girdiği yerde sarım sürer: şişin üstünden geçen 3 kısa iplik (koyu kenar + orta + ince açık çizgi)
  function sarimSur(c, ex, ey, aci, kal, renk) {
    const Y = YD(), P = Y ? Y.palet(renk) : null, dx = Math.cos(aci), dy = Math.sin(aci), nx = -dy, ny = dx;
    const kenar = P ? P.rgba.g[12] : 'rgba(80,60,90,.6)', orta = P ? P.o : renk, acik = P ? P.rgba.l[11] : 'rgba(255,255,255,.5)';
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(60,36,40,.28)'; c.lineWidth = kal * .5;   // ipliklerin şişe düşen gölgesi
    cizgi(c, ex + dx * kal * 2.1 - nx * kal * .7, ey + dy * kal * 2.1 - ny * kal * .7, ex + dx * kal * 2.1 + nx * kal * .7, ey + dy * kal * 2.1 + ny * kal * .7);
    for (let i = 0; i < 3; i++) {
      const s = kal * (.15 + i * .62), L = kal * (1.55 + i * .15), b = kal * .35, mx = ex + dx * s, my = ey + dy * s;
      const ax = mx - nx * L, ay = my - ny * L, bx = mx + nx * L, by = my + ny * L, cx = mx - dx * b, cy = my - dy * b;
      for (let k = 0; k < 3; k++) {
        c.strokeStyle = k === 0 ? kenar : k === 1 ? orta : acik; c.lineWidth = kal * (k === 0 ? .58 : k === 1 ? .42 : .13);
        c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(cx, cy, bx, by); c.stroke();
      }
    }
  }
  // Ahşap makara: alt ve üst pul, arasında sarılı iplik, sarkan gevşek uç
  function makaraCiz(c, x, yb, h, R, renk) {
    const yt = yb - h, fr = R * 1.25, fe = fr * .3, p = hexRgb(renk), koyu = rgbHex(p.map(v => v * .72)), acik = rgbHex(p.map(v => v + (255 - v) * .4));
    const tahta = (y, ust) => {
      c.fillStyle = '#7f5534'; c.fillRect(x - fr, y, fr * 2, R * .16); elips(c, x, y + R * .16, fr, fe, '#7f5534');
      const q = c.createLinearGradient(x - fr, 0, x + fr, 0); q.addColorStop(0, '#a87a4c'); q.addColorStop(.7, '#e0b47e'); q.addColorStop(1, '#b8875a');
      c.fillStyle = q; c.beginPath(); c.ellipse(x, y, fr, fe, 0, 0, TAU); c.fill();
      if (ust) { elips(c, x, y, R * .22, fe * .24, '#5e3c24'); }
    };
    tahta(yb, false);
    c.save(); c.beginPath(); c.rect(x - R, yt, R * 2, h); c.clip();
    const q = c.createLinearGradient(x - R, 0, x + R, 0); q.addColorStop(0, koyu); q.addColorStop(.62, acik); q.addColorStop(1, rgbHex(p.map(v => v * .82)));
    c.fillStyle = q; c.fillRect(x - R, yt, R * 2, h);
    c.lineCap = 'round';
    for (let y = yt + 4; y < yb; y += R * .14) {   // sarımlar: silindirin önünde aşağı kıvrık iplikler
      c.strokeStyle = 'rgba(60,40,70,.3)'; c.lineWidth = R * .09; c.beginPath(); c.ellipse(x, y, R, R * .2, 0, .05, Math.PI - .05); c.stroke();
      c.strokeStyle = 'rgba(255,250,240,.35)'; c.lineWidth = R * .03; c.beginPath(); c.ellipse(x + R * .1, y - R * .02, R * .8, R * .16, 0, .3, 1.6); c.stroke();
    }
    c.restore();
    tahta(yt, true);
    const Y = YD();   // gevşek uç: gövdeden yere sarkar, ucu kıvrılır
    if (Y) { Y.ip(c, x + R * .95, yt + h * .45, x + R * 1.6, yt + h * .6, x + R * 1.4, yb + R * .1, R * .16, renk); Y.ip(c, x + R * 1.4, yb + R * .1, x + R * 1.3, yb + R * .4, x + R * 2, yb + R * .3, R * .15, renk); }
  }
  // İri örgü battaniye tepesi: ilmek dokulu kubbe (V sütunları kubbenin eğimine yatar, aşağı doğru gölgelenir) + ribana kenar + lif hâlesi
  function ilmekV(c, x, y, iw, ih, aci, ana, br) {   // tek stockinette V (YD15.ilmekKaro ile aynı dil): iki tombul eğik bacak
    const col = [ana[0] * br, ana[1] * br, ana[2] * br];
    const koyu = rgbHex([col[0] * .8, col[1] * .78, col[2] * .86]), alt = rgbHex([col[0] * .9, col[1] * .89, col[2] * .93]), orta = rgbHex(col);
    c.save(); c.translate(x, y); if (aci) c.rotate(aci);
    for (let yan = -1; yan <= 1; yan += 2) {
      c.save(); c.translate(yan * iw * .235, ih * .5); c.rotate(yan * .64);
      c.fillStyle = koyu; c.beginPath(); c.ellipse(-.4, .8, iw * .205, ih * .6, 0, 0, TAU); c.fill();
      c.fillStyle = alt; c.beginPath(); c.ellipse(0, ih * .04, iw * .19, ih * .55, 0, 0, TAU); c.fill();
      c.fillStyle = orta; c.beginPath(); c.ellipse(iw * .012, -ih * .05, iw * .158, ih * .46, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,252,244,.32)'; c.lineWidth = iw * .05; c.beginPath(); c.ellipse(0, -ih * .03, iw * .11, ih * .4, 0, -1.95, -.35); c.stroke();
      c.restore();
    }
    c.restore();
  }
  function kubbeCiz(c, cx, W, H, GL, ri, toh) {
    const p = RENK[ri], ana = hexRgb(p[1]), kanal = rgbHex(hexRgb(p[2]).map(v => v * .74));
    const yt = x => { const u = (x - cx) / (W / 2); return u <= -1 || u >= 1 ? GL + 40 : GL - H * Math.pow(1 - u * u, .75); };
    const eg = x => (yt(x + 2) - yt(x - 2)) / 4;
    const x0 = cx - W / 2, x1 = cx + W / 2, iw = 26, ih = 21;
    c.save();
    c.beginPath(); c.moveTo(x0, GL + 60); for (let x = x0; x <= x1; x += 6) c.lineTo(x, Math.min(GL + 40, yt(x))); c.lineTo(x1, GL + 60); c.closePath();
    c.clip();
    c.fillStyle = kanal; c.fillRect(x0, GL - H - 10, W, H + 80);
    for (let i = Math.ceil((x0 - cx) / iw); cx + i * iw <= x1 + iw; i++) {
      const x = cx + i * iw, y0 = Math.min(yt(x), yt(x - iw * .5), yt(x + iw * .5)); if (y0 > GL + 20) continue;
      const s = eg(x), hy = Math.hypot(s, 1), lam = (s * ISIK[0] - ISIK[1]) / hy, a = Math.atan(s);
      for (let j = 0; ; j++) {
        const y = y0 + 5 + j * ih; if (y > GL + 34) break;
        const d = Math.min(1, (y - y0) / (H * .9 + 20));
        const br = .94 + .16 * lam * (1 - d * .6) - .24 * Math.max(0, (y - GL + 46) / 80) - d * .06 + (hash(toh * 31 + i * 7.3 + j * 3.1) - .5) * .1;
        ilmekV(c, x, y, iw, ih, a * (1 - d * .75), ana, br);
      }
    }
    const q = c.createRadialGradient(cx + W * .2, GL - H * .9, 10, cx, GL - H * .3, W * .62);   // kubbe ışığı (sağ üst) ve gölgesi
    q.addColorStop(0, 'rgba(255,250,240,.16)'); q.addColorStop(.5, 'rgba(255,250,240,0)'); q.addColorStop(1, rgba(p[2], .32));
    c.fillStyle = q; c.fillRect(x0, GL - H - 10, W, H + 80);
    c.restore();
    // ribananın altındaki oyuk gölgesi
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(60,40,80,.2)'; c.lineWidth = 6; c.beginPath();
    let ilk = true;
    for (let x = x0 + 8; x < x1 - 8; x += 8) { const y = yt(x); if (y > GL + 6) { ilk = true; continue; } const s = eg(x), hy = Math.hypot(s, 1), px = x - s / hy * 18, py = y + 18 / hy; if (ilk) { c.moveTo(px, py); ilk = false; } else c.lineTo(px, py); }
    c.stroke();
    // ribana kenar: kubbenin sırtı boyunca tombul sütunlar (sırta dik)
    for (let x = x0 + 5; x < x1 - 5; x += 8.5) {
      const y = yt(x); if (y > GL + 6) continue;
      const s = eg(x), hy = Math.hypot(s, 1), nx = s / hy, ny = -1 / hy, lam = nx * ISIK[0] + ny * ISIK[1];
      const br = .96 + .14 * lam + (hash(x * .37 + toh) - .5) * .08, col = ana.map(v => v * br);
      c.save(); c.translate(x - nx * 7.5, y - ny * 7.5); c.rotate(Math.atan(s));
      c.fillStyle = rgbHex(col.map(v => v * .74)); c.beginPath(); c.ellipse(0, 0, 4.5, 10.6, 0, 0, TAU); c.fill();
      c.fillStyle = rgbHex(col); c.beginPath(); c.ellipse(.5, -.5, 3.4, 9.6, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,252,244,' + (.2 + .26 * Math.max(0, lam)).toFixed(2) + ')'; c.beginPath(); c.ellipse(1.7, -1.6, 1, 6.4, 0, 0, TAU); c.fill();
      c.restore();
    }
    // lif hâlesi: sırttan taşan kısa kıvrık lifler (ışık alan yanda parlak)
    c.lineWidth = .9;
    for (let j = 0; j < Math.round(W / 6); j++) {
      const x = x0 + 10 + hash(toh * 13 + j * 1.7) * (W - 20), y = yt(x); if (y > GL) continue;
      const s = eg(x), hy = Math.hypot(s, 1), nx = s / hy, ny = -1 / hy, lam = nx * ISIK[0] + ny * ISIK[1], L = 3 + hash(j * 5.3 + toh) * 6, b = (hash(j * 2.9 + toh) - .5) * 1.6;
      const ex = nx * Math.cos(b) - ny * Math.sin(b), ey = nx * Math.sin(b) + ny * Math.cos(b), sx = x + nx * 1.5, sy = y + ny * 1.5;
      c.strokeStyle = lam > .2 ? 'rgba(255,252,240,.5)' : rgba(p[0], .42);
      c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + nx * L * .6, sy + ny * L * .6, sx + ex * L, sy + ey * L); c.stroke();
    }
  }
  function tepeIp(c, A, aA, B, aB, sark, kal, renk) {   // iki yumak arasında sarkık bükümlü ip
    const x0 = A.x + Math.cos(aA) * A.r * .9, y0 = A.y + Math.sin(aA) * A.r * .9, x1 = B.x + Math.cos(aB) * B.r * .9, y1 = B.y + Math.sin(aB) * B.r * .9;
    const cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + sark, Y = YD();
    if (Y) Y.ip(c, x0, y0, cx, cy, x1, y1, kal, renk);
    else { c.strokeStyle = renk; c.lineWidth = kal; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); }
  }
  // Katman planı (bir kez): yumaklar, şişler, ipler, makara, kubbeler ve boş üst sınırı (yTop)
  function katmanPlan(k) {
    const L = KAT[k], GL = L.h - 40, top = [], dolgu = [], ipler = [], kubbe = [];
    let makara = null, imza = null;
    if (k < 3) {
      const n = [5, 5, 6][k];
      for (let j = 0; j < n; j++) {
        const r = [150, 125, 100][k] * (.8 + hash(k * 31 + j) * .4);
        const x = (j + .5) / n * L.w + (hash(k * 7 + j) - .5) * 120, y = L.h - L.kalk + r * (.15 + hash(j * 5 + k) * .25);
        top.push({x, y, r, ri: (j + k * 2) % 4, don: hash(k * 13 + j) * TAU, uc: j % 3 === 1 && k > 0 ? .85 : 0, ez: .03, j, lod: k === 0 ? 'o' : null});
      }
      const nd = Math.ceil(L.w / (L.dolgu * 1.35));
      for (let j = 0; j < nd; j++) {
        const r = L.dolgu * (.85 + hash(k * 91 + j) * .3), x = (j + .5) * L.w / nd, y = L.h - r * .45;
        dolgu.push({x, y, r, ri: (j * 3 + k + 1) % 4, don: hash(k * 17 + j * 3) * TAU, ez: .07, lod: 'o'});
      }
      const bul = jj => top.find(b => b.j === jj);
      if (k === 0) { const b = bul(1); b.sis = [[-1.45, -2.05, 150, 12, '#c98fae'], [-1.75, -1.15, 140, 12, '#9fc4a8']]; }   // uzakta şişli yumak
      if (k === 1) { imza = {x: L.w * .62, r: 160, ri: 2, don: .7, uc: 1.15, ez: .02, lod: 'b'}; imza.y = L.h - L.kalk + imza.r * .2;
        imza.sis = [[-1.3, -2.2, 200, 15, '#c9a0d8'], [-1.86, -.95, 190, 15, '#e88f7c']];
        ipler.push([bul(0), -.35, bul(1), -2.75, 60, 9]); }
      if (k === 2) { ipler.push([bul(3), -.4, bul(4), -2.7, 46, 8]); makara = {x: L.w * .335, yb: GL + 6, h: 128, R: 40, renk: '#f2a0a8'}; }
      top.sort((a, b) => a.y - b.y);
    } else {
      for (let j = 0; j < 4; j++) kubbe.push({cx: (j + .5) / 4 * L.w + (hash(j * 11 + 3) - .5) * 80, W: 650 + hash(j * 7 + 1) * 110, H: 118 + hash(j * 5 + 2) * 46, ri: [1, 0, 2, 3][j], on: j % 2 === 0, toh: j});
      for (let j = 0; j < 3; j++) { const r = 48 + hash(j * 9 + 4) * 14; top.push({x: (j + 1) / 4 * L.w + (hash(j * 3 + 8) - .5) * 60, y: GL - r * .66, r, ri: [3, 2, 0][j], don: hash(j * 21) * TAU, uc: j === 2 ? .9 : 0, ez: .05, j, lod: 'o'}); }
      top[1].sis = [[-1.5, -1.95, 120, 10, '#e9a06a']];
      ipler.push([top[0], -.3, top[1], -2.8, 30, 7]);
    }
    let ust = L.h;
    for (const b of top.concat(dolgu)) ust = Math.min(ust, b.y - b.r * 1.2);
    if (imza) ust = Math.min(ust, imza.y - imza.r - 250);
    for (const b of top) if (b.sis) ust = Math.min(ust, b.y - b.r - 170);
    for (const d of kubbe) ust = Math.min(ust, GL - d.H - 14);
    if (makara) ust = Math.min(ust, makara.yb - makara.h - 30);
    return {L, GL, top, dolgu, ipler, kubbe, makara, imza, yTop: Math.max(0, Math.floor(ust - 4))};
  }
  function sisliTop(c, b, olc) {   // yumak + şişleri + şişin girdiği yerde sarım
    tepeTop(c, b, olc);
    if (!b.sis) return;
    for (const [th, aci, boy, kal, topuz] of b.sis) sisCiz(c, b.x + Math.cos(th) * b.r * .93, b.y + Math.sin(th) * b.r * .93, aci, boy * b.r / 160, kal * Math.max(.7, b.r / 160), topuz);
    for (const [th, aci, , kal] of b.sis) sarimSur(c, b.x + Math.cos(th) * b.r * .93, b.y + Math.sin(th) * b.r * .93, aci, kal * Math.max(.7, b.r / 160), TEPE_R[b.ri]);
  }
  function katmanTaban(k) {   // gündüz kaynağı (aşama 0): bir kez
    const pl = katmanPlan(k), L = pl.L, olc = L.olc, w = L.w;
    const im = tuval(w * olc, (L.h - pl.yTop) * olc), c = im.getContext('2d');
    c.scale(olc, olc); c.translate(0, -pl.yTop);
    const sar = (x, r, f) => { f(x); if (x - r < 0) f(x + w); if (x + r > w) f(x - w); };   // dikişsiz tekrar
    if (k < 3) {
      pl.top.forEach((b, i) => sar(b.x, b.r * 1.3, x => { const bb = Object.assign({}, b, {x}); if (i) ao(c, x - b.r * .08, b.y + b.r * .12, b.r * 1.22, b.r * 1.12, .3); sisliTop(c, bb, olc); }));
      for (const [A, aA, B, aB, sark, kal] of pl.ipler) tepeIp(c, A, aA, B, aB, sark, kal, TEPE_R[A.ri]);
      if (pl.makara) { const m = pl.makara; ao(c, m.x, m.yb - m.h * .4, m.R * 2, m.h * .7, .22); makaraCiz(c, m.x, m.yb, m.h, m.R, m.renk); }
      for (const b of pl.dolgu) sar(b.x, b.r * 1.3, x => { ao(c, x - b.r * .08, b.y + b.r * .1, b.r * 1.25, b.r * 1.1, .3); tepeTop(c, Object.assign({}, b, {x}), olc); });
      if (pl.imza) { const b = pl.imza; ao(c, b.x - b.r * .06, b.y + b.r * .1, b.r * 1.25, b.r * 1.15, .32); sisliTop(c, b, olc); }
    } else {
      const sirali = pl.kubbe.filter(d => !d.on).concat(pl.kubbe.filter(d => d.on));
      sirali.forEach((d, i) => sar(d.cx, d.W / 2, x => { if (i) ao(c, x, pl.GL - d.H * .45, d.W * .56, d.H * 1.05, .26); kubbeCiz(c, x, d.W, d.H, pl.GL, d.ri, d.toh); }));
      for (const b of pl.top) sar(b.x, b.r * 1.3, x => { ao(c, x - b.r * .1, b.y + b.r * .12, b.r * 1.3, b.r * 1.15, .3); sisliTop(c, Object.assign({}, b, {x}), olc); });
      for (const [A, aA, B, aB, sark, kal] of pl.ipler) tepeIp(c, A, aA, B, aB, sark, kal, TEPE_R[A.ri]);
    }
    c.setTransform(1, 0, 0, 1, 0, 0);   // hava perspektifi: uzak katman krem sise yaklaşır
    c.globalCompositeOperation = 'source-atop'; c.globalAlpha = L.sis; c.fillStyle = SIS; c.fillRect(0, 0, im.width, im.height);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    im.yTop = pl.yTop; im.olc = olc;
    return im;
  }
  for (let k = 0; k < 4; k++) kayit('kat' + k, () => katmanTaban(k), KAT[k].guc, KAT[k].pus);

  // ── Örgü zemin: stockinette V + ribanalı yuvarlanmış tüp + gerisinde yün çim ilmekleri + lif hâlesi ──
  const KARO = 400, ZO = 1.5, Z_ALT = '#244e3e';   // karo eni 20 ilmek (dikişsiz), üretim ölçeği, karonun en alt rengi
  function cimIlmek(c, x, yb, w, h, col) {   // tek yün çim ilmeği (dik halka)
    c.beginPath(); c.moveTo(x - w * .5, yb); c.bezierCurveTo(x - w * .75, yb - h * 1.2, x + w * .75, yb - h * 1.2, x + w * .5, yb);
    c.strokeStyle = 'rgba(52,104,78,.85)'; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = col; c.lineWidth = 1.7; c.stroke();
    c.strokeStyle = 'rgba(236,255,236,.55)'; c.lineWidth = .55; c.stroke();
  }
  function zeminTaban() {
    const im = tuval(KARO * ZO, 360 * ZO), c = im.getContext('2d'), U = 40, y0 = U + 6, Y = YD();
    c.scale(ZO, ZO);
    // 1) örgü alanı (iw 20, ih 16)
    c.fillStyle = '#3f7a62'; c.fillRect(0, y0, KARO, 360 - y0);
    const ik = Y && Y.ilmekKaro ? Y.ilmekKaro('#86c79a', {iw: 20, ih: 16, sutun: 20, sira: 8, olc: 2, tohum: 5}) : null;
    if (ik) for (let y = y0; y < 360; y += 128) c.drawImage(ik, 0, y, KARO, 128);
    else { const ana = hexRgb('#86c79a'); for (let j = 0; y0 + j * 16 < 360; j++) for (let i = -1; i <= 20; i++) ilmekV(c, i * 20 + 10, y0 + j * 16, 20, 16, 0, ana, 1 + (hash(((i + 20) % 20) * 31 + j * 17) - .5) * .1); }
    let q = c.createLinearGradient(0, y0, 0, 360);   // aşağıda koyulaşıp kaybolur
    q.addColorStop(0, 'rgba(36,78,62,0)'); q.addColorStop(.18, 'rgba(36,78,62,.1)'); q.addColorStop(.6, 'rgba(36,78,62,.6)'); q.addColorStop(1, 'rgba(36,78,62,1)');
    c.fillStyle = q; c.fillRect(0, y0, KARO, 360 - y0);
    q = c.createLinearGradient(0, U + 10, 0, U + 38); q.addColorStop(0, 'rgba(28,62,48,.5)'); q.addColorStop(1, 'rgba(28,62,48,0)');   // tüpün yumuşak gölgesi
    c.fillStyle = q; c.fillRect(0, U + 10, KARO, 28);
    // 2) tüpün gerisinde kısa yün çim ilmekleri (≤ 10 birim)
    c.lineCap = 'round';
    const CIM = ['#8fcf9f', '#7fc293', '#9fdcae', '#86c79a', '#a8dcb2'];
    for (let j = 0; j < 52; j++) {
      const x = (j + hash(j * 3.1) * .7) / 52 * KARO, h = 5.5 + hash(j * 5.7) * 4.5, w = 2.4 + hash(j * 2.3) * 1.8, col = CIM[j % 5];
      for (const xx of [x - KARO, x, x + KARO]) if (xx > -8 && xx < KARO + 8) cimIlmek(c, xx, U - 6, w, h, col);
    }
    // 3) ribanalı yuvarlanmış tüp (ayrı tuvalde gölgelenir: silindir ışığı yalnız tüpe)
    const t = tuval(KARO * ZO, 34 * ZO), x = t.getContext('2d'); x.scale(ZO, ZO);
    x.fillStyle = '#4c8a6a'; x.fillRect(0, 5, KARO, 24);
    x.lineCap = 'round';
    for (let i = 0; i < 50; i++) {
      const cx = i * 8 + 4, v = 1 + (hash(i * 13.7) - .5) * .1;
      elips(x, cx, 17, 4.1, 13.6, rgbHex([90 * v, 154 * v, 120 * v]));
      elips(x, cx + .4, 16.6, 3.2, 12.8, rgbHex([150 * v, 212 * v, 166 * v]));
      x.strokeStyle = 'rgba(52,110,80,.28)'; x.lineWidth = .9;   // sütundaki küçük ilmek izleri
      for (let k = 0; k < 4; k++) { const yy = 8 + k * 5.6; x.beginPath(); x.moveTo(cx - 2.2, yy); x.quadraticCurveTo(cx, yy + 2.2, cx + 2.2, yy); x.stroke(); }
      elips(x, cx + 1.5, 12.5, .9, 7, 'rgba(240,255,240,.45)');
    }
    x.globalCompositeOperation = 'source-atop';
    q = x.createLinearGradient(0, 3, 0, 31); q.addColorStop(0, 'rgba(255,255,236,.3)'); q.addColorStop(.3, 'rgba(255,255,236,.06)'); q.addColorStop(.58, 'rgba(20,60,40,0)'); q.addColorStop(1, 'rgba(20,60,40,.45)');
    x.fillStyle = q; x.fillRect(0, 0, KARO, 34);
    c.drawImage(t, 0, U - 13, KARO, 34);
    // 4) lif hâlesi: tüpün sırtından taşan kısa kıvrık lifler
    c.lineWidth = .7;
    for (let j = 0; j < 170; j++) {
      const xx = hash(j * 7.7 + 1) * KARO, yb = U - 8 + Math.abs(Math.sin(xx / 8 * Math.PI)) * 2.5, L = 2 + hash(j * 3.9) * 5, b = (hash(j * 5.1) - .5) * 1.8;
      c.strokeStyle = hash(j * 2.2) > .4 ? 'rgba(230,252,232,.42)' : 'rgba(120,190,140,.4)';
      for (const ox of [-KARO, 0, KARO]) { const sx = xx + ox; if (sx < -8 || sx > KARO + 8) continue;
        c.beginPath(); c.moveTo(sx, yb); c.quadraticCurveTo(sx + b * L * .3, yb - L * .6, sx + b * L * .8, yb - L); c.stroke(); }
    }
    im.olc = ZO;
    return im;
  }
  kayit('zemin', zeminTaban, .8, 0);
  const Z_ALT_T = [0, 1, 2, 3].map(a => tonRenk(Z_ALT, a, .8));   // karonun altı (geniş görünümde boşluk kalmasın)
  function desen(im, tekrar, y) {   // karoyu dünyaya sabitlenmiş desen olarak bir kez hazırla (dikişsiz; karede yalnız fillRect)
    if (im._desen !== undefined) return im._desen;
    let p = null;
    try { p = g.createPattern(im, tekrar); if (p && p.setTransform && typeof DOMMatrix === 'function') p.setTransform(new DOMMatrix([1 / im.olc, 0, 0, 1 / im.olc, 0, y])); else p = null; } catch (e) { p = null; }
    im._desen = p; return p;
  }
  function zeminCiz(x0, x1, D0, D1, gun) {
    const zg = Math.min(2, Math.floor(gun * 3)), zu = gun * 3 - zg;
    for (let e = 0; e < 2; e++) {
      const a = zg + e, za = e ? zu : 1; if (za < .002) continue;   // karışımda alttaki aşama α 1
      const zi = resim('zemin', a), p = desen(zi, 'repeat-x', ZEMIN - 40);
      g.globalAlpha = za;
      if (p) {
        g.fillStyle = p;
        if (x1 <= D0 || x0 >= D1) g.fillRect(x0, ZEMIN - 40, x1 - x0, 360);
        else { if (x0 < D0) g.fillRect(x0, ZEMIN - 40, D0 - x0, 360); if (x1 > D1) g.fillRect(D1, ZEMIN - 40, x1 - D1, 360); }
      } else {   // yedek: cihaz pikseline yuvarlanmış, 1 birim bindirilmiş karolar
        for (let x = Math.floor(x0 / KARO) * KARO; x < x1; x += KARO) {
          const sx = Math.max(x, x0), ex = Math.min(x + KARO + 1, x1);
          for (const [s, e2] of [[sx, Math.min(ex, D0)], [Math.max(sx, D1), ex]]) if (e2 > s) {
            const px = Math.round((s - cam.x) * S) / S + cam.x;
            g.drawImage(zi, (px - x) * ZO, 0, (e2 - px) * ZO, 360 * ZO, px, ZEMIN - 40, e2 - px, 360);
          }
        }
      }
      g.fillStyle = Z_ALT_T[a]; g.fillRect(x0, ZEMIN + 319, x1 - x0, 1400);
    }
    g.globalAlpha = 1;
  }

  // ── Pamuk tüyleri ve ayak altı lif pofu ──
  // Havada süzülen pamuk/lif tüyleri (ekran düzlemi, paralakslı); Feza'ya yakın olanlar onun hızıyla itilir, zıplayınca dağılır
  const TUY = Array.from({length: 10}, (_, j) => ({x: hash(j * 13) * 2000, y: 200 + hash(j * 17) * 420, f: .5 + hash(j * 19) * .5, r: 6 + hash(j) * 6, ox: 0, oy: 0, vx: 0, vy: 0, sx: 0, sy: 0}));
  const AYAK = Array.from({length: 10}, () => ({on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, r: 5}));   // ayak altı lif tutamları (sabit havuz)
  let fzYerde = true, fzVy = 0, ayakYol = 0;
  function tuyAdim(dt) {
    const vw = W / S, fx = P.x - cam.x, fy = P.y - 52 - cam.y, ziplad = fzYerde && !P.ground && P.vy < -250;
    const sn = Math.exp(-dt * 1.6), dn = Math.exp(-dt * .25);
    for (const p of TUY) {
      const per = vw + 200;
      p.sx = (((p.x - cam.x * p.f + saat * 18 * p.f) % per) + per) % per - 100 + p.ox;
      p.sy = p.y + Math.sin(saat * .6 + p.x) * 22 - cam.y + p.oy;
      if (DURUM !== 'oyun' || P.ucus) continue;
      const dx = p.sx - fx, dy = p.sy - fy, d = Math.hypot(dx, dy) || 1;
      if (d < 120) { const k = 1 - d / 120; p.vx += ((P.vx || 0) * .85 - p.vx) * Math.min(1, dt * 5 * k) + dx / d * 60 * k * dt; p.vy += ((P.vy || 0) * .3 - p.vy) * Math.min(1, dt * 3 * k) + dy / d * 40 * k * dt; }
      if (ziplad && d < 220) { const k = 1 - d / 220; p.vx += dx / d * 240 * k; p.vy += (dy / d * 150 - 90) * k; }
      p.ox += p.vx * dt; p.oy += p.vy * dt; p.vx *= sn; p.vy *= sn; p.ox *= dn; p.oy *= dn;
    }
  }
  function ayakAdim(dt) {
    const Y = YD(), yerde = P.ground && !P.ucus && Math.abs(P.y - ZEMIN) < 3 && !(P.x > B15_DERE.x0 && P.x < B15_DERE.x1);
    if (DURUM === 'oyun' && yerde) {
      if (!fzYerde && fzVy > 320 && Y) Y.pof(P.x, ZEMIN - 4, '#e6f8e8', 5, .65);   // iniş: ayak altında lif pofu
      if (Math.abs(P.vx || 0) > 140) {
        ayakYol += Math.abs(P.vx) * dt;
        if (ayakYol > 28) { ayakYol = 0; const s = Math.sign(P.vx), p = AYAK.find(q => !q.on) || AYAK[0];
          p.on = true; p.t = 0; p.x = P.x - s * 8; p.y = ZEMIN - 3; p.vx = -s * (25 + Math.random() * 30); p.vy = -35 - Math.random() * 35; p.r = 4 + Math.random() * 3; }
      }
    }
    for (const p of AYAK) { if (!p.on) continue; p.t += dt; if (p.t > .7) { p.on = false; continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 70 * dt; p.vx *= Math.exp(-dt * 3); }
    fzYerde = !!P.ground; fzVy = P.vy || 0;
  }
  function ayakCiz() {
    const Y = YD();
    for (const p of AYAK) { if (!p.on) continue; const a = (1 - p.t / .7) * .75; if (Y) Y.lifTutam(g, p.x, p.y, p.r * (1 + p.t), '#e9faea', a); else { g.globalAlpha = a; elips(g, p.x, p.y, p.r, p.r * .7, '#f4fff4'); g.globalAlpha = 1; } }
  }

  const GUN_SINIR = [[720, 0, .33], [1280, .33, .66], [1580, .66, .8], [1740, .8, .92], [1900, .92, 1]];   // balon yolculuğunda turuncudan mora, ilk yıldızlar
  // Gün ilerleyişi (sütuna göre): 0 öğleden sonra (durak 1–4) … .33 altın saat (5–7) … .66 gün batımı (8–9) … 1 yıldızlı gece (10). Geçişler ~40 sütunda yumuşak.
  function dn15Gun(x) {
    const c = (Number.isFinite(x) ? x : (typeof P !== 'undefined' ? P.x : 0)) / T;
    let v = 0;
    for (const [s, a, b] of GUN_SINIR) { const u = Math.max(0, Math.min(1, (c - (s - 40)) / 80)); if (u > 0) v = a + (b - a) * u * u * (3 - 2 * u); }
    return v;
  }
  window.dn15Gun = dn15Gun;

  // ── Karakter tonu: gün aşamasına göre 24 kutu (dizeler hazır, nesneler yeniden kullanılır) ──
  const TON_ANA = [   // gün 0 / .33 / .66 / 1 (Feza'nın değerleri; Babaanne ve Bilbo'da ton akşama doğru güçlenir)
    {ton: '#ffc89a', tonA: .06, alt: '#5fbf8f', altA: .05, kenar: '#ffe0a8', kenarA: .26, amb0: [255, 238, 206], amb1: [108, 196, 150], isik: [.62, -.78]},
    {ton: '#ffb070', tonA: .09, alt: '#6fae7a', altA: .05, kenar: '#ffc070', kenarA: .32, amb0: [255, 214, 150], amb1: [150, 186, 118], isik: [.72, -.69]},
    {ton: '#e07aa0', tonA: .08, alt: '#a284d2', altA: .07, kenar: '#ffb3cf', kenarA: .36, amb0: [255, 186, 206], amb1: [168, 132, 214], isik: [.86, -.5]},
    {ton: '#7f86d8', tonA: .1, alt: '#3a3f8a', altA: .08, kenar: '#c9b8ff', kenarA: .4, amb0: [208, 196, 255], amb1: [92, 98, 176], isik: [.55, -.83]}
  ];
  const TON_KUTU = [];
  for (let i = 0; i < 24; i++) {
    const gun = i / 23, u = gun * 3, a = Math.min(2, Math.floor(u)), f = u - a, A = TON_ANA[a], B = TON_ANA[a + 1];
    const sayi = (x, y) => x + (y - x) * f, rgb = (p, q) => 'rgb(' + p.map((v, j) => Math.round(v + (q[j] - v) * f)).join(',') + ')';
    const lx = sayi(A.isik[0], B.isik[0]), ly = sayi(A.isik[1], B.isik[1]), ll = Math.hypot(lx, ly);
    TON_KUTU.push({gun, ton: karis(A.ton, B.ton, f), tonA: sayi(A.tonA, B.tonA), alt: karis(A.alt, B.alt, f), altA: sayi(A.altA, B.altA),
      kenar: karis(A.kenar, B.kenar, f), kenarA: sayi(A.kenarA, B.kenarA), lx: lx / ll, ly: ly / ll, kdx: -lx / ll * 1.2, kdy: -ly / ll * 1.2,
      amb: [rgb(A.amb0, B.amb0), rgb(A.amb1, B.amb1)], dis: '#8a5878', disA: .3, ic: '#3a1d3c', icA: .7});
  }
  const tonKutu = x => TON_KUTU[Math.max(0, Math.min(23, Math.round(dn15Gun(x) * 23)))];
  window.dn15Ton = tonKutu;
  window.FZ_ORTAM = (bx, by) => tonKutu(bx);   // feza.js okur (yalnız Bölüm 15'te tanımlı; yoksa Feza her bölümde eskisi gibi)
  // Karakter tonlayıcı: ciz(c) karakteri dünya koordinatında c'ye çizer. Ara tuval → gün tonu (source-atop) → alt yansıma →
  // kenar ışığı (ışığın tersine 1,2·S px kaydırılmış kopya destination-out, kalan bant source-in ile ışık rengi) → ana tuval.
  let KC = null, KCc = null, KR = null, KRc = null, kcMs = 0;
  const temasResmi = () => al('temas', () => { const im = tuval(128, 32), c = im.getContext('2d'), q = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    q.addColorStop(0, 'rgba(56,40,70,.55)'); q.addColorStop(.55, 'rgba(56,40,70,.22)'); q.addColorStop(1, 'rgba(56,40,70,0)'); c.setTransform(1, 0, 0, .25, 0, 0); c.fillStyle = q; c.fillRect(0, 0, 128, 128); return im; });
  function dn15KarakterCiz(ciz, x, y, o) {
    const tk = tonKutu(x), gun = tk.gun, guc = .7 + gun * 1.5, tonA = tk.tonA * guc, altA = tk.altA * guc;
    const tablet = typeof OM_MASA !== 'undefined' && !OM_MASA, kenarA = gun >= .33 && (!tablet || kcMs <= .35 || gun >= .66) ? tk.kenarA : 0;
    g.globalAlpha = .14 + gun * .08; g.drawImage(temasResmi(), x - 48, y - 8, 96, 16); g.globalAlpha = 1;   // yere temas gölgesi (önbellekli oval)
    const t0 = simdi();
    const w = (o && o.w) || 300, ust = (o && o.ust) || 250, alt = (o && o.alt) || 40;
    const pxL = Math.floor((x - w / 2 - cam.x) * S), pyT = Math.floor((y - ust - cam.y) * S), pw = Math.ceil(w * S) + 2, ph = Math.ceil((ust + alt) * S) + 2;
    if (!KC) { KC = document.createElement('canvas'); KCc = KC.getContext('2d'); KR = document.createElement('canvas'); KRc = KR.getContext('2d'); }
    if (KC.width < pw || KC.height < ph) { KC.width = KR.width = Math.max(KC.width, pw); KC.height = KR.height = Math.max(KC.height, ph); }
    KCc.setTransform(1, 0, 0, 1, 0, 0); KCc.globalAlpha = 1; KCc.globalCompositeOperation = 'source-over'; KCc.clearRect(0, 0, pw, ph);
    KCc.setTransform(S, 0, 0, S, -cam.x * S - pxL, -cam.y * S - pyT);   // tam piksel kaydırma: doğrudan çizimle aynı pikseller
    KCc.save(); ciz(KCc); KCc.restore();
    KCc.setTransform(1, 0, 0, 1, 0, 0); KCc.globalCompositeOperation = 'source-atop';
    if (tonA > .004) { KCc.globalAlpha = tonA; KCc.fillStyle = tk.ton; KCc.fillRect(0, 0, pw, ph); }
    if (altA > .004) { const ya = Math.max(0, Math.floor((y - 72 - cam.y) * S) - pyT); KCc.globalAlpha = altA; KCc.fillStyle = tk.alt; KCc.fillRect(0, ya, pw, ph - ya); }
    if (kenarA > .02) {
      KRc.setTransform(1, 0, 0, 1, 0, 0); KRc.globalAlpha = 1;
      KRc.globalCompositeOperation = 'copy'; KRc.drawImage(KC, 0, 0, pw, ph, 0, 0, pw, ph);
      KRc.globalCompositeOperation = 'destination-out'; KRc.drawImage(KC, 0, 0, pw, ph, tk.kdx * S, tk.kdy * S, pw, ph);
      KRc.globalCompositeOperation = 'source-in'; KRc.fillStyle = tk.kenar; KRc.fillRect(0, 0, pw, ph);
      KRc.globalCompositeOperation = 'source-over'; const yk = Math.floor((y - 7 - cam.y) * S) - pyT; KRc.clearRect(0, yk, pw, ph - yk);   // ayak ve gölge kenar ışığı almaz
      KCc.globalAlpha = kenarA; KCc.drawImage(KR, 0, 0, pw, ph, 0, 0, pw, ph);
    }
    KCc.globalAlpha = 1; KCc.globalCompositeOperation = 'source-over';
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.drawImage(KC, 0, 0, pw, ph, pxL, pyT, pw, ph); g.restore(); T0();
    kcMs += (simdi() - t0 - kcMs) * .05;
  }
  window.dn15KarakterCiz = function (ciz, x, y, o) {
    try { dn15KarakterCiz(ciz, x, y, o); }
    catch (e) { omHata('dunya15.karakterCiz', e); T0(); try { g.save(); ciz(g); g.restore(); } catch (e2) { /* çizimin kendi hatası */ } T0(); }
  };
  window.DN15_KC = () => ({ms: kcMs});

  // ── Kare çizimleri (oyun.js'in Bölüm 1 adlarına bağlanır) ──
  const BULUT_R = Array.from({length: 5}, () => ({x: 0, y: 0, w: 0, h: 0})), BULUT_POF = [0, 0, 0, 0, 0], BULUT_T = [9, 9, 9, 9, 9];
  // bulut pofurdayınca salınan lif ve pamuk tüyleri (ekran koordinatı, sabit havuz)
  const PUF = Array.from({length: 12}, () => ({aktif: false, x: 0, y: 0, vx: 0, vy: 0, r: 6, t: 0, tur: 0}));
  let saat = 0, sonT = null, bulutKay = 0, yumakX = 256 * 40, kareDt = 0;   // yumakX: ana yumağın yeri (ip onun ARKASINDA kalır)
  function zaman(tm) { const t = Number.isFinite(tm) ? tm : 0, dt = sonT === null ? 0 : Math.min(.1, Math.max(0, t - sonT)); sonT = t; saat += dt; kareDt = dt; return dt; }

  // Oyun sırasında kare başına en çok bir ek önbellek işi, rüyanın 1,2. saniyesinden sonra.
  // Sıra: yakında gereken gün aşaması (sınıra 160 sütun kala sonraki aşama başa) → YD15.isit() → durak istekleri
  // (kameraya en yakın sütun önce) → kalanlar (gök, yıldız, pamuk bulutlar).
  const ISTEK = [];
  function isitIste(sutun, is) { if (Number.isFinite(sutun) && is) ISTEK.push({sutun, is}); }
  if (window.YUN15) YUN15.isitIste = isitIste;
  window.dn15IsitIste = isitIste;
  const ISIT = [];
  for (let a = 0; a < 4; a++) ISIT.push(() => (ON['gok' + a] ? false : (ON['gok' + a] = gokCiz(a), true)));
  ISIT.push(() => (ON.yildiz ? false : (ON.yildiz = yildizCiz(), true)));
  for (let i = 0; i < 6; i++) ISIT.push(() => { const Y = YD(); if (!Y || !Y.bulutResmi || BULUT_HAZIR[i]) return false; Y.bulutResmi(i >> 1, i & 1); BULUT_HAZIR[i] = true; return true; });
  const GEREK = [];
  function gerekenler(mx) {   // ekrandaki ve 160 sütun ötedeki/gerideki gün aşamaları
    GEREK.length = 0;
    for (const dx of [0, 160 * T, -160 * T]) { const gun = dn15Gun(mx + dx), gk = Math.min(2, Math.floor(gun * 3)); if (GEREK.indexOf(gk) < 0) GEREK.push(gk); if (gun * 3 - gk > .001 && GEREK.indexOf(gk + 1) < 0) GEREK.push(gk + 1); }
    return GEREK;
  }
  function isit() {
    if (saat < 1.2) return;
    for (const a of gerekenler(cam.x + W / S / 2)) for (const ad of TONLU_AD) if (!hazir(ad, a)) { resim(ad, a); return; }
    const Y = YD();
    if (Y && Y.isit) { const t0 = simdi(); Y.isit(); if (simdi() - t0 > .6) return; }
    if (ISTEK.length && Y && Y.isitIste) {
      const kc = (cam.x + W / S / 2) / T; let en = 0;
      for (let i = 1; i < ISTEK.length; i++) if (Math.abs(ISTEK[i].sutun - kc) < Math.abs(ISTEK[en].sutun - kc)) en = i;
      try { Y.isitIste(ISTEK[en].is); } catch (e) { /* bozuk istek */ }
      ISTEK.splice(en, 1); return;
    }
    while (ISIT.length) { const f = ISIT.shift(); if (f()) return; }
  }
  window.dn15Isit = () => { isit(); return !ISIT.length && !ISTEK.length; };
  // İlk görünen dokular yatak sahnesi boyunca birer birer hazırlanır.
  let ilkHazir = false, ilkYumak = 0, ilkBulut = 0;
  function ilkAdim(x) {
    const Y = YD();
    if (Y && ilkYumak < TEPE_R.length * 2) {
      const i = ilkYumak++;
      Y.yumakResmi(TEPE_R[i >> 1], i % 2 ? 'o' : 'b', 0);
      return false;
    }
    if (Y && Y.bulutResmi && ilkBulut < 3) {
      const t0 = simdi(), i = ilkBulut++;
      if (!BULUT_HAZIR[i * 2]) {
        Y.bulutResmi(i, 0); BULUT_HAZIR[i * 2] = true;
        window.DN15_BULUT_MS = (window.DN15_BULUT_MS || 0) + simdi() - t0;
        return false;
      }
    }
    const gun = dn15Gun(x), gk = Math.min(2, Math.floor(gun * 3)), son = gun * 3 - gk > .001 ? gk + 1 : gk;
    for (const ad of TONLU_AD) if (!hazir(ad, 0)) { resim(ad, 0); return false; }
    for (let a = gk; a <= son; a++) {
      if (!ON['gok' + a]) { ON['gok' + a] = gokCiz(a); return false; }
      for (const ad of TONLU_AD) if (!hazir(ad, a)) { resim(ad, a); return false; }
    }
    return true;
  }
  window.dn15GirisIsit = () => ilkAdim(cam.x + W / S / 2);
  function ilkUret() {
    const t0 = simdi(), mx = cam.x + W / S / 2;
    // Giriş atlanmışsa veya başlangıç kadrajı başka bir gün aşamasındaysa yalnız eksikleri tamamla.
    while (!ilkAdim(mx)) {}
    ilkHazir = true;
    window.DN15_ILK_MS = simdi() - t0;
  }
  // Kamera payı (oyun.js'e dokunmadan): Feza SOLA bakıp/yürürken ekranda daha SAĞA (~%60) alınır ki solundaki Babaanne/Bilbo
  // zıplama düğmesinin sağında kalsın; sağa giderken motorun kadrajı (%44–49) aynen. stepCam'den ÖNCE (k15Esler.guncelle) geri alınır,
  // stepCam'den SONRA (arkaPlan başı) uygulanır → motorun yumuşatması bozulmaz, ani kayma yok (kamL yumuşak 0..1).
  let kamL = 0, kamEk = 0;
  function kamGeriAl(dt) {
    if (kamEk) { cam.x -= kamEk; kamEk = 0; }
    let sola = !P.ucus && (P.vx < -20 || (Math.abs(P.vx) <= 20 && P.f === -1)) ? 1 : 0;
    if (typeof V15 !== 'undefined' && V15 && V15.kamSag > 0) sola = Math.max(sola, Math.min(1, +V15.kamSag || 0));   // YELEK örerken: sola bakar gibi
    if (dt > 0) kamL += (sola - kamL) * (1 - Math.exp(-dt * 1.6));
  }
  function kamUygula() {
    if (kamEk || P.ucus || window.dn15KamKapali) return;
    const lo = -40, hi = COLS * T - VW, sagO = P.x > 1462 * T && P.x < 1500 * T ? .48 : .535, oran = window.dn15KamEski ? .60 : sagO + (.60 - sagO) * kamL;   // sağa %53,5 (balona binişte eski pay: sepet ekranda), sola %60
    const ek = Math.min(0, (P.x - oran * VW) - cam.x) * (window.dn15KamEski ? kamL : 1);   // yalnız Feza bu oranın solundaysa
    let hedef = Math.max(lo, Math.min(hi, cam.x + ek));
    if (W < H && P.ground && DURUM === 'oyun' && sagO !== .48 && !window.dn15KamEski) {
      const ba = window.BABAANNE15?.st, bi = window.BILBO15?.st;
      if (ba?.hazir && bi?.hazir && !ba.sahip && !bi.sahip && !bi.cizme && Number.isFinite(ba.x) && Number.isFinite(bi.x)) {
        const sol = Math.max(lo, Math.max(P.x, bi.x) + 50 - VW);
        const sag = Math.min(hi, Math.min(P.x, ba.x) - 30);
        if (sol <= sag) hedef = Math.max(sol, Math.min(sag, hedef));
      }
    }
    kamEk = hedef - cam.x; cam.x = hedef;
  }
  window.dn15Kam = () => ({ kamL, kamEk });

  // ── Uzak maketler (dikişsiz yün dünyası): yumak kubbe ev, iplik çarkı, ipe asılı yün çileleri ──
  // Alt sırtların arkasında durur, gerçek düğmeleri ve karakterleri örtemezler. Gün aşamasına göre tonlu kopyaları kullanılır.
  const MAKET_YER = [
    {s: 12, t: 'ev', b: 1.04}, {s: 155, t: 'cark', b: .70}, {s: 352, t: 'cile', b: .78},
    {s: 455, t: 'cark', b: .94}, {s: 578, t: 'cile', b: .72}, {s: 785, t: 'ev', b: .70},
    {s: 1007, t: 'cile', b: 1.14}, {s: 1225, t: 'cark', b: .70}, {s: 1525, t: 'cile', b: .8},
    {s: 1924, t: 'ev', b: .94}
  ];
  const tumsekY = x => -8 + .0026 * (x + 9) * (x + 9);
  function maketTaban(c) {   // yün çimli yumuşak tümsek
    const q = c.createLinearGradient(0, -12, 0, 80); q.addColorStop(0, '#b4d8b3'); q.addColorStop(1, '#84b09c');
    c.fillStyle = q; c.beginPath(); c.moveTo(-124, 91); c.bezierCurveTo(-112, 40, -71, -12, -9, -7); c.bezierCurveTo(50, -12, 98, 18, 124, 91); c.closePath(); c.fill();
    c.lineCap = 'round';
    for (let i = 0; i < 22; i++) { const x = -92 + i * 8.4 + hash(i * 3) * 3; cimIlmek(c, x, tumsekY(x) + 3, 2.2, 4 + hash(i * 7) * 2.5, ['#a6d6ae', '#93c9a0', '#b9e2bd'][i % 3]); }
  }
  function tahtaCizgi(c, x0, y0, x1, y1, k) {   // ahşap çubuk: koyu kenar + orta + ince ışık
    c.lineCap = 'round';
    c.strokeStyle = '#8a6040'; c.lineWidth = k; cizgi(c, x0, y0, x1, y1);
    c.strokeStyle = '#c99a68'; c.lineWidth = k * .58; cizgi(c, x0, y0, x1, y1);
    c.strokeStyle = 'rgba(255,232,196,.55)'; c.lineWidth = k * .18; cizgi(c, x0 + k * .15, y0 - k * .1, x1 + k * .15, y1 - k * .1);
  }
  function evCiz(c) {   // yumak kubbe ev: ahşap kemerli kapı, yuvarlak pencere, ribana baca
    const Y = YD(), r = 60, cy = -54;
    c.fillStyle = '#b77b6a'; c.fillRect(22, -118, 18, 30);   // ribana baca (kubbenin arkasından çıkar)
    for (let i = 0; i < 4; i++) { const xx = 25 + i * 4; c.strokeStyle = '#d99a86'; c.lineWidth = 2.6; cizgi(c, xx, -114, xx, -88); c.strokeStyle = 'rgba(255,236,220,.5)'; c.lineWidth = .8; cizgi(c, xx + .8, -113, xx + .8, -90); }
    elips(c, 31, -117, 11.5, 4.6, '#c98a76'); elips(c, 31, -118, 7.5, 2.6, '#7a4a40');
    if (Y) { Y.yumakResmi('#f4a995', 'o', 1); Y.yumak(c, 0, cy, r, '#f4a995', {lod: 'o', tohum: 1, uc: 0, don: .5, ez: .08}); } else yumakTop(c, 0, cy, r, RENK[2], 5, 33);
    elips(c, -30, -66, 13, 13, '#8a5a38'); elips(c, -30, -66, 9.5, 9.5, '#ffe7b0');   // pencere
    c.strokeStyle = '#8a5a38'; c.lineWidth = 2; cizgi(c, -39.5, -66, -20.5, -66); cizgi(c, -30, -75.5, -30, -56.5);
    c.beginPath(); c.moveTo(-15, 2); c.lineTo(-15, -24); c.arc(0, -24, 15, Math.PI, 0); c.lineTo(15, 2); c.closePath();   // kemerli ahşap kapı
    const q = c.createLinearGradient(-15, 0, 15, 0); q.addColorStop(0, '#8a5a36'); q.addColorStop(.65, '#b9824f'); q.addColorStop(1, '#93633d');
    c.fillStyle = q; c.fill(); c.strokeStyle = '#6a4228'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = 'rgba(80,50,30,.4)'; c.lineWidth = 1.2; for (const xx of [-7, 0, 7]) cizgi(c, xx, 0, xx, -34 + Math.abs(xx) * .6);
    elips(c, 8, -12, 2, 2, '#f2d39a');
    elips(c, 0, 4, 22, 4, '#c58b72');   // ribana paspas
  }
  function carkCiz(c) {   // ahşap iplik çarkı (tekerlek ayrı döner)
    tahtaCizgi(c, -46, -2, -30, -58, 6); tahtaCizgi(c, 8, -2, -6, -58, 6); tahtaCizgi(c, -60, -58, 24, -58, 8);
    tahtaCizgi(c, 33, -2, 33, -51, 5); tahtaCizgi(c, 24, -58, 33, -51, 4); tahtaCizgi(c, -50, -58, -60, -100, 4);
    const Y = YD();
    if (Y) Y.pamuk(c, -61, -108, 15, {renk: '#fbf0e2', golge: '#e7bfae', tohum: 2}); else elips(c, -61, -108, 13, 11, '#fbf0e2');   // eğirme kolundaki yün tutamı
    makaraCiz(c, -14, -61, 15, 7, '#c4b0e2');
    c.strokeStyle = 'rgba(150,120,190,.75)'; c.lineWidth = 1.3; cizgi(c, -8, -70, 33, -80);
  }
  function tekerResmi() {   // 96×96 birim: ahşap jant, 8 kol; dört kolda sarılı yün çilesi
    const im = tuval(192, 192), c = im.getContext('2d'); c.scale(2, 2); c.translate(48, 48);
    c.lineCap = 'round';
    for (let j = 0; j < 8; j++) { const a = j / 8 * TAU; tahtaCizgi(c, 0, 0, Math.cos(a) * 31, Math.sin(a) * 31, 3); }
    const CILE = ['#c48d95', '#d1ad78', '#9db3a5', '#ac9db9'];
    for (let j = 0; j < 4; j++) {
      const a = (j * 2 + .5) / 8 * TAU, ca = Math.cos(a), sa = Math.sin(a), col = CILE[j];
      for (let k = 0; k < 6; k++) { const d = 11 + k * 2.6; c.strokeStyle = k % 2 ? col : karis(col, '#3a2a40', .25); c.lineWidth = 4.2; cizgi(c, ca * d - sa * 3.5, sa * d + ca * 3.5, ca * d + sa * 3.5, sa * d - ca * 3.5); }
    }
    c.strokeStyle = '#8a6040'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 31, 0, TAU); c.stroke();
    c.strokeStyle = '#d4a777'; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, 31, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,236,200,.6)'; c.lineWidth = .9; c.beginPath(); c.arc(0, 0, 32, -2.2, -.4); c.stroke();
    elips(c, 0, 0, 5, 5, '#a8784e'); elips(c, -1, -1, 2.1, 2.1, '#efd5b4');
    im.olc = 2; return im;
  }
  function cileDirekCiz(c) {   // iki ahşap direk ve aralarında bükümlü ip
    for (const x of [-73, 76]) { tahtaCizgi(c, x, -4, x + 2, -89, 5.4); elips(c, x + 2, -92, 5, 5, '#a8784e'); elips(c, x + 1, -93.5, 2, 1.6, '#efd5b4'); }
    const Y = YD(); if (Y) Y.ip(c, -72, -85, 2, -61, 77, -85, 3.2, '#d9b38c'); else { c.strokeStyle = '#a58b94'; c.lineWidth = 2; c.beginPath(); c.moveTo(-72, -85); c.quadraticCurveTo(2, -61, 77, -85); c.stroke(); }
  }
  function cilelerResmi() {   // ipe asılı üç yün çilesi (180×64 birim; üst kenar = ip hattının 12 birim üstü)
    const im = tuval(360, 128), c = im.getContext('2d'); c.scale(2, 2); c.translate(90, 12);
    const RENKC = ['#b48aa2', '#91ae9c', '#cf9c83'];
    for (let i = 0; i < 3; i++) {
      const x = -40 + i * 40, y0 = 12 * (1 - Math.pow((x - 2.5) / 74.5, 2)), col = RENKC[i], L = 34 + (i % 2) * 7, w = 12 + (i % 2) * 2;   // y0: sarkık ipin bu x'teki yeri (0 = maket y −85)
      c.strokeStyle = karis(col, '#3a2a40', .3); c.lineWidth = 3.6; c.beginPath(); c.ellipse(x, y0, w * .42, 4, 0, Math.PI, TAU); c.stroke();   // ipin üstünden dolanan halka
      c.save(); c.beginPath(); c.moveTo(x - w * .45, y0); c.quadraticCurveTo(x - w * .62, y0 + L * .5, x - w * .3, y0 + L); c.lineTo(x + w * .3, y0 + L); c.quadraticCurveTo(x + w * .62, y0 + L * .5, x + w * .45, y0); c.closePath();
      c.fillStyle = karis(col, '#3a2a40', .22); c.fill(); c.clip();
      for (let k = -2; k < L / 4.5 + 2; k++) { const y = y0 + k * 4.5; c.strokeStyle = k % 2 ? col : karis(col, '#ffffff', .22); c.lineWidth = 3.2; cizgi(c, x - w, y + w * .5, x + w, y - w * .5); }   // iki katlı büküm
      c.restore();
      c.strokeStyle = 'rgba(255,250,240,.35)'; c.lineWidth = 1; cizgi(c, x + w * .18, y0 + 4, x + w * .14, y0 + L - 3);
      c.strokeStyle = karis(col, '#3a2a40', .4); c.lineWidth = 2.4; cizgi(c, x - w * .36, y0 + L * .8, x + w * .36, y0 + L * .8);   // bağ
      c.strokeStyle = col; c.lineWidth = 1.2; for (let k = -2; k <= 2; k++) cizgi(c, x + k * 2, y0 + L, x + k * 2.4, y0 + L + 5);   // püskül
    }
    im.olc = 2; return im;
  }
  function maket(t) {
    const im = tuval(336, 324), c = im.getContext('2d'); c.scale(1.35, 1.35); c.translate(124, 146);
    maketTaban(c);
    if (t === 'ev') evCiz(c); else if (t === 'cark') carkCiz(c); else cileDirekCiz(c);
    im.olc = 1.35; return im;
  }
  for (const t of ['ev', 'cark', 'cile']) kayit('maket_' + t, () => maket(t), .85, .03);
  kayit('teker', tekerResmi, .85, .03); kayit('cileler', cilelerResmi, .85, .03);
  const PAMUK_T = [0, 1, 2, 3].map(a => tonRenk('#fffaf2', a, .8)), PAMUK_O = {renk: '#fffaf2', golge: '#f3c9b8', tohum: 0, lod: 'k'};
  const pencereIsik = () => al('pencere', () => { const im = tuval(64, 64), c = im.getContext('2d'), q = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(255,226,150,.95)'); q.addColorStop(.3, 'rgba(255,206,120,.5)'); q.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); return im; });
  function maketManzarasi(tm, zy, gk, gu, gun) {
    const view = W / S, mid = cam.x + view * .5, Y = YD();
    for (const l of MAKET_YER) {
      const x = view * .5 + ((l.s + .5) * T - mid) * .62;
      if (x < -150 * l.b || x > view + 150 * l.b) continue;
      g.save(); g.translate(x * S, zy - 58 * S); g.scale(S * l.b, S * l.b);
      for (let e = 0; e < 2; e++) {
        const a = Math.min(3, gk + e), al2 = e ? gu : 1; if (al2 < .002) continue;
        g.globalAlpha = .93 * al2;
        g.drawImage(resim('maket_' + l.t, a), -124, -146, 336 / 1.35, 324 / 1.35);
        if (l.t === 'cark') { g.save(); g.translate(33, -51); g.rotate(tm * .29); g.drawImage(resim('teker', a), -48, -48, 96, 96); g.restore(); }
        else if (l.t === 'cile') { const sal = Math.sin(tm * 1.55 + l.s) * .07 + ruzgar(tm) * .06; g.save(); g.translate(0, -85); g.transform(1, 0, sal, 1, 0, 0); g.drawImage(resim('cileler', a), -90, -12, 180, 64); g.restore(); }   // ip hattı çevresinde salınır
      }
      if (l.t === 'ev') {
        g.globalAlpha = .93;
        if (gun > .45) { g.globalAlpha = Math.min(.9, (gun - .45) * 2); g.drawImage(pencereIsik(), -30 - 24, -66 - 24, 48, 48); }   // akşam pencerede ılık ışık
        const pa = Math.min(3, Math.round(gun * 3));
        for (let j = 0; j < 3; j++) {   // bacadan duman yerine pamuk tüyü
          const u = (tm * .19 + j / 3) % 1, px = 31 + u * 16 + Math.sin(u * 7) * 4, py = -122 - u * 42;
          g.globalAlpha = Math.sin(Math.PI * u) * .8;
          if (Y) { PAMUK_O.renk = PAMUK_T[pa]; Y.pamuk(g, px, py, 4 + u * 7, PAMUK_O); } else elips(g, px, py, 4 + u * 7, 3 + u * 5, PAMUK_T[pa]);
        }
      }
      g.restore();
    }
    g.globalAlpha = 1;
  }

  function arkaPlan(tm) {
    kamUygula();
    const dt = zaman(tm);
    if (!ilkHazir) ilkUret();
    isit();
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const gun = dn15Gun(cam.x + W / S / 2), gk = Math.min(2, Math.floor(gun * 3)), gu = gun * 3 - gk;
    bosalt(gk);
    g.drawImage(al('gok' + gk, () => gokCiz(gk)), 0, 0, W, H);
    if (gu > .001) { g.globalAlpha = gu; g.drawImage(al('gok' + (gk + 1), () => gokCiz(gk + 1)), 0, 0, W, H); g.globalAlpha = 1; }
    const zy = (ZEMIN - cam.y) * S;   // zemin çizgisinin ekran y'si
    if (gun > .7) { g.globalAlpha = (gun - .7) / .3; const yi = al('yildiz', yildizCiz), yw = 1024 * S; let yx = -((cam.x * .03 * S) % yw); for (; yx < W; yx += yw) g.drawImage(yi, yx, 0, yw, 512 * S); g.globalAlpha = 1; }
    // güneş ışığı (sağ üstte, kamerayla çok az kayar)
    const gr = 340 * S; g.globalAlpha = 1 - Math.max(0, gun - .6) * 1.6; if (g.globalAlpha > 0) g.drawImage(al('isik', isikCiz), W * .74 - gr - cam.x * .02 * S % 40, zy - 620 * S - gr, gr * 2, gr * 2);
    // pamuk bulutlar (çok yavaş kayar; akşama doğru solar). Dokununca .25 sn'de "çekik" pamuğa geçer, yatayda kabarır, lif saçar.
    bulutKay += dt * 6;
    for (let j = 0; j < 5; j++) {
      const sc = (.5 + (j % 3) * .12) * S, bw = 420 * sc;
      const per = W + bw * 2, bx = ((j * 520 + 140 - cam.x * .06 - bulutKay * (1 + j * .15)) * S % per + per) % per - bw;
      const pf = BULUT_POF[j], by = zy - (470 - j * 41 % 110) * S - 150 * sc;
      if (pf > 0) BULUT_POF[j] = Math.max(0, pf - dt * 1.1);
      BULUT_T[j] += dt;
      const R0 = BULUT_R[j]; R0.x = bx; R0.y = by; R0.w = bw; R0.h = 180 * sc;
      const sx = 1 + .1 * pf, sy = 1 + .03 * pf * Math.sin((1 - pf) * 14), ck = Math.min(1, BULUT_T[j] / .25) * Math.min(1, pf * 1.6), ga = .9 * (1 - gun * .6);
      const w2 = bw * sx, h2 = 180 * sc * sy, x2 = bx - (w2 - bw) / 2, y2 = by - (h2 - 180 * sc) / 2, bc = ck > .01 ? bulutResim(j, 1) : null;
      g.globalAlpha = ga * (bc ? 1 - ck : 1); g.drawImage(bulutResim(j, 0), x2, y2, w2, h2);
      if (bc) { g.globalAlpha = ga * ck; g.drawImage(bc, x2, y2, w2, h2); }
    }
    g.globalAlpha = 1;
    // paralaks yumak tepeleri: gün aşaması kopyaları karışır (alttaki α 1); boş üst kırpılmış
    for (let k = 0; k < KAT.length; k++) {
      const L = KAT[k], w = L.w * S;
      let x0 = -((cam.x * L.f * S) % w); if (x0 > 0) x0 -= w;
      for (let e = 0; e < 2; e++) {
        const a = Math.min(3, gk + e), al2 = e ? gu : 1; if (al2 < .002) continue;
        const im = resim('kat' + k, a), yT = im.yTop, y = zy - L.h * S + 40 * S + yT * S, h = (L.h - yT) * S;
        g.globalAlpha = al2;
        for (let x = x0; x < W; x += w) { const xa = Math.round(x), xb = Math.round(x + w); g.drawImage(im, xa, y, xb - xa, h); }
      }
      g.globalAlpha = 1;
      if (k === 2) maketManzarasi(saat, zy, gk, gu, gun);
    }
  }

  // Dünya: zemin, ip dere, bükümlü ip yolu (dünya dönüşümünde)
  function dunya(tm) {
    g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1;
    const x0 = cam.x - 60, x1 = cam.x + W / S + 60, D0 = B15_DERE.x0, D1 = B15_DERE.x1;
    const gun = dn15Gun(cam.x + W / S / 2);
    yolGerisi();
    zeminCiz(x0, x1, D0, D1, gun);
    if (x1 > D0 - 40 && x0 < D1 + 40) dere(tm, Math.max(x0, D0 - 30), Math.min(x1, D1 + 30));
    ipYolu(x0, x1);
    if (window.YUN15 && YUN15.cizArka) YUN15.cizArka(tm);   // durakların arka katmanı (nesnelerden önce)
    dokukCiz();
  }
  // Bükümlü ip demeti gibi akan dere: 512×300 birimlik karo üç dilim (her biri 3 şerit), dilimler farklı hızda kayar ve yavaşça iner kalkar.
  // Dere gündüz bölgesinde (sütun 150–214) olduğundan gün aşaması tonu gerekmez.
  const DERE_RENK = ['#86c6e8', '#7fb4e6', '#8fd3e0', '#93dcd6', '#86c6e8', '#9fe3d8', '#7ab9e2', '#8fd3e0', '#7fb4e6'];
  function dereDilim(i) {
    const O = 1.5, im = tuval(512 * O, 100 * O), c = im.getContext('2d'); c.scale(O, O);
    c.fillStyle = '#3d6aa8'; c.fillRect(0, 0, 512, 100);   // koyu kanallar
    c.lineCap = 'butt';
    for (let s = 0; s < 3; s++) {
      const col = DERE_RENK[i * 3 + s], y0 = s * 33.3 + 2.4, h = 28.6;
      const q = c.createLinearGradient(0, y0, 0, y0 + h); q.addColorStop(0, karis(col, '#ffffff', .3)); q.addColorStop(.38, col); q.addColorStop(1, karis(col, '#24477e', .5));
      c.fillStyle = q; c.fillRect(0, y0, 512, h);
      c.save(); c.beginPath(); c.rect(0, y0 + 1, 512, h - 2); c.clip();
      for (let x = -32; x < 544; x += 16) {   // büküm: 45° iki tonlu çapraz şerit (512/16 → dikişsiz)
        c.fillStyle = 'rgba(28,60,110,.2)'; c.beginPath(); c.moveTo(x, y0 + h); c.lineTo(x + 7, y0 + h); c.lineTo(x + 7 + h, y0); c.lineTo(x + h, y0); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1.2; cizgi(c, x + 9, y0 + h, x + 9 + h, y0);
      }
      c.restore();
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.3; cizgi(c, 0, y0 + h * .28, 512, y0 + h * .28);   // ince açık orta çizgi
      c.fillStyle = 'rgba(255,255,255,.22)';
      for (let j = 0; j < 26; j++) { const xx = hash(i * 50 + s * 9 + j) * 512, yy = y0 + 4 + hash(j * 3.3 + s) * (h - 8); c.fillRect(xx, yy, 2.2, .9); }   // lif ışıltıları
    }
    im.olc = O; return im;
  }
  const DERE_M = [null, null, null], DERE_HIZ = [24, 38, 54], KOPUK = [.04, .2, .36, .55, .74, .95], KOPUK_O = {renk: '#f6fbff', golge: '#a9c9ea', tohum: 0, lod: 'k'};
  function dere(tm, a, b) {
    const D0 = B15_DERE.x0, D1 = B15_DERE.x1, xa = Math.max(a, D0), xb = Math.min(b, D1), Y = YD();
    g.fillStyle = '#2f5a94'; g.fillRect(D0, ZEMIN - 6, D1 - D0, 1400);   // derin taban
    if (xb > xa) for (let i = 0; i < 3; i++) {
      const im = al('dere' + i, () => dereDilim(i)), ust = ZEMIN - 4 + i * 98 + Math.sin(saat * .55 + i * 1.9) * 3;
      let p = im._desen;
      if (p === undefined) { p = null; try { p = g.createPattern(im, 'repeat-x'); if (!(p && p.setTransform && typeof DOMMatrix === 'function')) p = null; else DERE_M[i] = new DOMMatrix([1 / im.olc, 0, 0, 1 / im.olc, 0, 0]); } catch (e) { p = null; } im._desen = p; }
      if (p) { const m = DERE_M[i]; m.e = (saat * DERE_HIZ[i]) % 512; m.f = ust; p.setTransform(m); g.fillStyle = p; g.fillRect(xa, ust, xb - xa, 100); }
      else { const kay = (saat * DERE_HIZ[i]) % 512; for (let x = Math.floor((xa - kay) / 512) * 512 + kay; x < xb; x += 512) g.drawImage(im, x, ust, 513, 100); }
    }
    // kıyılar: zemin tüpü suya kıvrılır (dürüm kesiti), kenarda yumuşak derinlik gölgesi
    for (const [x, d] of [[D0, 1], [D1, -1]]) {
      if (x < a - 60 || x > b + 60) continue;
      g.fillStyle = 'rgba(20,40,80,.22)'; g.fillRect(d > 0 ? x : x - 12, ZEMIN + 20, 12, 300);
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(x - d * 18, ZEMIN + 4); g.quadraticCurveTo(x + d * 7, ZEMIN + 1, x + d * 8, ZEMIN + 30);
      g.strokeStyle = '#4c8a6a'; g.lineWidth = 26; g.stroke();
      g.strokeStyle = '#94d4a6'; g.lineWidth = 19; g.stroke();
      g.strokeStyle = 'rgba(52,110,80,.35)'; g.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) { const u = i / 5, px = (1 - u) * (1 - u) * (x - d * 18) + 2 * u * (1 - u) * (x + d * 7) + u * u * (x + d * 8), py = (1 - u) * (1 - u) * (ZEMIN + 4) + 2 * u * (1 - u) * (ZEMIN + 1) + u * u * (ZEMIN + 30); cizgi(g, px - 4, py - 8 + u * 4, px + 4 - u * 2, py + 8); }
      g.beginPath(); g.moveTo(x - d * 16, ZEMIN - 4); g.quadraticCurveTo(x + d * 2, ZEMIN - 6, x + d * 10, ZEMIN + 8); g.strokeStyle = 'rgba(232,255,236,.5)'; g.lineWidth = 3.5; g.stroke();
      elips(g, x + d * 8, ZEMIN + 32, 11, 6.5, '#4c8a6a'); elips(g, x + d * 8, ZEMIN + 31, 8.5, 4.6, '#86c79a');
      g.strokeStyle = 'rgba(40,96,70,.7)'; g.lineWidth = 1.3; g.beginPath(); g.ellipse(x + d * 8, ZEMIN + 31, 4.5, 2.4, 0, 0, Math.PI * 1.6); g.stroke();
    }
    // köpük: suyun yüzünde sallanan 6 pamuk topu
    for (let i = 0; i < 6; i++) {
      const px = D0 + 18 + KOPUK[i] * (D1 - D0 - 36), py = ZEMIN + 2 + Math.sin(saat * 1.3 + i * 2.1) * 2.2, r = 13 + (i % 3) * 3;
      if (px < a - 30 || px > b + 30) continue;
      if (Y) { KOPUK_O.tohum = i; Y.pamuk(g, px, py, r, KOPUK_O); } else elips(g, px, py, r, r * .7, '#f6fbff');
    }
  }
  // Bükümlü ip yolu: hardal-altın yün (koyu alt + bükümlü desen + ince açık çizgi), ileriye kayan yumuşak ışıltı, 15 sütunda bir düğüm
  const isiltiResmi = () => al('isilti', () => { const im = tuval(96, 48), c = im.getContext('2d'), q = c.createRadialGradient(48, 24, 0, 48, 24, 24);
    q.addColorStop(0, 'rgba(255,252,226,.95)'); q.addColorStop(.4, 'rgba(255,240,190,.45)'); q.addColorStop(1, 'rgba(255,236,180,0)'); c.setTransform(2, 0, 0, 1, 0, 0); c.fillStyle = q; c.fillRect(0, 0, 48, 48); return im; });
  const dugumResmi = () => al('dugum', () => { const im = tuval(48, 32), c = im.getContext('2d'); c.scale(2, 2); c.translate(12, 8);
    elips(c, 0, 1.2, 8, 5.4, '#b8862e'); elips(c, -2.4, 0, 4.6, 4, '#e3b04b'); elips(c, 2.6, .4, 4.4, 3.8, '#d9a23a'); elips(c, -1, -1.4, 2.4, 1.3, 'rgba(255,240,192,.75)');
    c.strokeStyle = 'rgba(120,80,20,.5)'; c.lineWidth = .8; cizgi(c, -.4, -3, .8, 3.4); return im; });
  const ipY = x => ZEMIN - 4 + Math.sin(x * .006) * 3;
  function ipYolu(a, b) {
    const son = 2030 * T, o = anaYumak;
    ipParca(a, Math.min(b, yumakX - 64));   // yumağın arkasında: yumak ipi bırakarak yuvarlanır
    if (o && yumakX - 64 > a && yumakX - 64 < b + 80) {   // gevşek uç: ip yolunun başı yumağa bağlı
      const r = 58, ex = yumakX - 64, cy = o.y - r + 2 - o.hop - 16, tx = o.x + Math.sin(saat * .9) * 4 - r * .7, ty = cy + r * .5, Y = YD();
      if (Y) Y.ip(g, ex, ipY(ex), ex + 14, ipY(ex) + 2, tx, ty, 5.4, '#e3b04b', IP_O);
    }
    ipParca(Math.max(a, 256 * T + 60), Math.min(b, son));   // Örgü Köprü'den sonra
  }
  const IP_O = {alfa: 1};
  function ipParca(a, b) {
    const s = Math.max(a, 200), e = b; if (e <= s) return;
    g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
    for (let x = s; ; x += 30) { const xx = Math.min(x, e); if (xx === s) g.moveTo(xx, ipY(xx)); else g.lineTo(xx, ipY(xx)); if (xx >= e) break; }
    const Y = YD(), d = Y && Y.ipDesen ? Y.ipDesen(g, '#e3b04b') : null;
    g.globalAlpha = .6; g.strokeStyle = '#b8862e'; g.lineWidth = 7; g.stroke();
    g.globalAlpha = 1; g.strokeStyle = d || '#e3b04b'; g.lineWidth = 5; g.stroke();
    g.translate(.6, -1.2); g.globalAlpha = .6; g.strokeStyle = '#fff0c0'; g.lineWidth = 1.5; g.stroke(); g.translate(-.6, 1.2);
    g.globalAlpha = 1;
    const dg = dugumResmi(), DA = 15 * T;   // düğüm kabartıları
    for (let x = Math.ceil(s / DA) * DA; x < e; x += DA) g.drawImage(dg, x - 12, ipY(x) - 8, 24, 16);
    const per = 520, kay = (saat * 210) % per, im = isiltiResmi();   // ileriye kayan yumuşak ışıltı (yön ipucu)
    for (let x = Math.floor(s / per) * per + kay; x < e; x += per) { if (x < s) continue; g.globalAlpha = .85; g.drawImage(im, x - 34, ipY(x) - 12, 68, 24); }
    g.globalAlpha = 1;
  }

  // Havada süzülen tüyler (arka; YD15 lif tutamı + pamuk) ve öndeki parçacıklar (YD15 pof havuzu, ayak altı lifleri)
  function tuyler(tm, zMin) {
    const Y = YD();
    if (zMin !== 0) {   // ikinci çağrı (dünyadan sonra): parçacıklar dünya koordinatında
      g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      ayakCiz();
      if (Y && Y.parcacikCiz) Y.parcacikCiz(g);
      g.globalAlpha = 1;
      return;
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    const dt = kareDt, ga = .75 * (1 - dn15Gun(cam.x + W / S / 2) * .55);   // akşama doğru tüyler de söner
    for (let j = 0; j < TUY.length; j++) {
      const p = TUY[j], sx = p.sx * S, sy = p.sy * S, r = p.r * S;
      if (sx < -40 || sx > W + 40) continue;
      if (Y) { g.globalAlpha = ga; if (j % 2) Y.lifTutam(g, sx, sy, r * 1.5, '#fffaf2', 1); else { PAMUK_O.renk = '#fffaf2'; Y.pamuk(g, sx, sy, r, PAMUK_O); } }
      else { g.globalAlpha = ga; elips(g, sx, sy, r, r * .85, '#ffffff'); elips(g, sx - r * .6, sy + r * .2, r * .6, r * .55, '#fff4ea'); }
    }
    for (const p of PUF) {
      if (!p.aktif) continue;
      p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 12 * dt; p.vx *= Math.exp(-dt * .6);   // gerçek dt ile
      if (p.t > 2.6) { p.aktif = false; continue; }
      const a = Math.min(1, (2.6 - p.t)) * .85, r = p.r * S;
      if (Y) { g.globalAlpha = a; if (p.tur) Y.lifTutam(g, p.x, p.y, r * 1.7, '#fffaf2', 1); else { PAMUK_O.renk = '#fffaf2'; Y.pamuk(g, p.x, p.y, r, PAMUK_O); } }
      else { g.globalAlpha = a; elips(g, p.x, p.y, r, r * .85, '#ffffff'); }
    }
    g.globalAlpha = 1;
  }
  function onPlan() {}   // ön plan bilerek boş: Feza ve yol her an net
  function vinyet() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    const im = al('vin', () => { const v = tuval(256, 256), c = v.getContext('2d'), q = c.createRadialGradient(128, 128, 90, 128, 128, 182);
      q.addColorStop(0, 'rgba(255,200,160,0)'); q.addColorStop(1, 'rgba(214,140,110,.22)'); c.fillStyle = q; c.fillRect(0, 0, 256, 256); return v; });
    g.drawImage(im, 0, 0, W, H);
  }
  // Bölüm 15 açıkken Bölüm 1 çizim adlarını bu çizimlere bağla (oyun.js omDr çağrı anında adla arar)
  window.drawBackground = arkaPlan; window.drawWorld = dunya; window.drawMotes = tuyler;
  window.drawPetals = function () {}; window.drawForeground = onPlan; window.drawVignette = vinyet;

  // ── Dünya nesneleri ──
  const gorunur = (x, pay) => x > cam.x - pay && x < cam.x + W / S + pay;
  const ses = (ad, o) => { try { if (window.MZ15 && MZ15.cal) MZ15.cal(ad, o); } catch (e) { omHata('muzik15.' + ad, e); } };
  // Yedek ponpon resmi (YD15 yokken): kenarı tüylü top
  function ponponEski(k, r) {
    const im = tuval(r * 2 + 24, r * 2 + 24), c = im.getContext('2d'), m = r + 12, p = RENK[k];
    const q = c.createRadialGradient(m + r * .35, m - r * .4, r * .1, m, m, r * .95);
    q.addColorStop(0, karis(p[0], '#ffffff', .4)); q.addColorStop(.6, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(m, m, r * .95, 0, TAU); c.fill();
    return im;
  }
  // Ponpon (YD15): r yarıçap; o: {sx, sy, hale}. Ağaç ve çalılar gün aşamasının tonlu rengini alır.
  const PON_T = [0, 1, 2, 3].map(a => TEPE_R.map(r => tonRenk(r, a, .7))), PON_O = {sx: 1, sy: 1, hale: 1, don: 0};
  const ponRenk = (k, x) => PON_T[Math.min(3, Math.round(dn15Gun(x) * 3))][k];
  function ponCiz(c, x, y, r, k, sx, sy, hale, renk) {
    const Y = YD();
    if (Y) { PON_O.sx = sx; PON_O.sy = sy; PON_O.hale = hale; Y.ponpon(c, x, y, r, renk || TEPE_R[k], PON_O); return; }
    const im = al('pon' + k + '_60', () => ponponEski(k, 60)), w = r * 2.4 * sx, h = r * 2.4 * sy; c.drawImage(im, x - w / 2, y - h / 2, w, h);
  }
  // ── Dökülen küçük ponponlar (ağaca dokununca; yere düşüp zıplar, Feza çarpınca yuvarlanır). Sabit havuz. ──
  const DOKUK = Array.from({length: 10}, () => ({aktif: false, x: 0, y: 0, vx: 0, vy: 0, r: 16, renk: 0, t: 0, don: 0}));
  function ponponDok(x, y, renk) {
    let p = DOKUK.find(q => !q.aktif); if (!p) p = DOKUK.reduce((a, b) => a.t > b.t ? a : b);
    Object.assign(p, {aktif: true, x, y, vx: (Math.random() - .5) * 160, vy: -120 - Math.random() * 120, r: 14 + Math.random() * 6, renk, t: 0, don: 0});
  }
  function dokukAdim(dt) {
    for (const p of DOKUK) {
      if (!p.aktif) continue;
      p.t += dt; p.vy += 1500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.don += p.vx * dt / p.r;
      if (p.y > ZEMIN - p.r) {
        p.y = ZEMIN - p.r;
        if (p.vy > 60) { if (p.vy > 220) { const Y = YD(); if (Y) Y.pof(p.x, ZEMIN - 3, TEPE_R[p.renk], 4, .6); } p.vy *= -.55; if (p.vy < -90) ses('pof', {n: 5 + (p.renk % 3)}); }
        else p.vy = 0;
        p.vx *= .985;
      }
      const dx = p.x - P.x;   // Feza çarparsa tekme gibi yuvarlanır
      if (Math.abs(dx) < p.r + 16 && P.y > p.y - 40 && Math.abs(P.vx || 0) > 30 && Math.sign(dx) === Math.sign(P.vx)) { p.vx = P.vx * 1.3 + Math.sign(dx) * 60; p.vy = -180; }
      if (p.t > 9) p.aktif = false;
    }
  }
  function dokukCiz() {
    for (const p of DOKUK) {
      if (!p.aktif || !gorunur(p.x, 40)) continue;
      const a = p.t > 8 ? 9 - p.t : 1, ez = p.y >= ZEMIN - p.r - 1 && Math.abs(p.vy) > 1 ? .15 : 0;
      g.globalAlpha = Math.max(0, a);
      g.save(); g.translate(p.x, p.y + ez * p.r); g.rotate(p.don);
      ponCiz(g, 0, 0, p.r, p.renk, 1 + ez, 1 - ez, 1, ponRenk(p.renk, p.x));
      g.restore(); g.globalAlpha = 1;
    }
  }
  // Ponpon ağaç: bükümlü iple sarılı ahşap gövde + üç ponpon taç; ortak rüzgârla sallanır, dokununca silkinip ponpon döker
  const AGACLAR = [];
  TUR.kaydet('k15Agac', {
    kur(o) { o.salla = 0; o.sallaT = 0; o.dok = 0; AGACLAR.push(o); },
    guncelle(o, dt) { if (dt > 0 && o.salla > 0) { o.salla = Math.max(0, o.salla - dt * .9); o.sallaT += dt; } }
  });
  function agacSilk(o) {   // silkinme + 1–2 ponpon dökme (dokunma ve dn15AgacSalla ortak)
    const b = o.boy; o.salla = 1; o.sallaT = 0; ses('pof', {n: o.renk});
    const n = 1 + (Math.random() < .5 ? 1 : 0);
    for (let j = 0; j < n; j++) ponponDok(o.x + (Math.random() - .5) * 160 * b, o.y - 230 * b, j ? (o.renk + 1) % 4 : o.renk);
    const Y = YD(); if (Y) Y.pof(o.x, o.y - 250 * b, TEPE_R[o.renk], 6, .9);
  }
  window.dn15AgacSalla = (x, y) => {   // duraklar için (ör. atılan yumak ağaca çarpınca): en yakın ağacı silker; isabet varsa true
    for (const o of AGACLAR) if (gorunur(o.x, 100) && Math.abs(x - o.x) < 170 * o.boy && (!Number.isFinite(y) || y > o.y - 360 * o.boy)) { agacSilk(o); return true; }
    return false;
  };
  function agacCiz(o) {
      if (!gorunur(o.x, 260)) return;
      const b = o.boy, sil = (o.salla || 0) * Math.sin((o.sallaT || 0) * 16) * .16;   // silkinme: hızlı, sönen salınım
      const rz = ruzgar(saat + o.sira * .9), sal = rz * .05 + Math.sin(saat * 1.1 + o.sira * 1.7) * .012 + sil;
      const pr = ponRenk(o.renk, o.x), pr2 = ponRenk((o.renk + 1) % 4, o.x), ipr = RENK[(o.renk + 2) % 4];
      g.save(); g.translate(o.x, o.y);
      const ux = Math.sin(sal) * 200 * b, cx = -10 * b, cy = -90 * b, uy = -170 * b;
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(cx, cy, ux, uy);
      g.strokeStyle = '#7f5a3e'; g.lineWidth = 17 * b; g.stroke();
      g.strokeStyle = '#a77b5a'; g.lineWidth = 12.5 * b; g.stroke();
      g.translate(2.6 * b, 0); g.strokeStyle = 'rgba(214,174,132,.75)'; g.lineWidth = 3 * b; g.stroke(); g.translate(-2.6 * b, 0);
      // bükümlü ip sarımı: gövde boyunca çapraz turlar (tek yol, üç vuruş)
      g.beginPath();
      for (let i = 0; i < 11; i++) {
        const u = .1 + i * .075, px = 2 * u * (1 - u) * cx + u * u * ux, py = 2 * u * (1 - u) * cy + u * u * uy;
        const tx = 2 * (1 - u) * cx + 2 * u * (ux - cx), ty = 2 * (1 - u) * cy + 2 * u * (uy - cy), tl = Math.hypot(tx, ty) || 1, nx = -ty / tl * 7.4 * b, ny = tx / tl * 7.4 * b, ex = tx / tl * 3 * b, ey = ty / tl * 3 * b;
        g.moveTo(px - nx - ex, py - ny - ey); g.lineTo(px + nx + ex, py + ny + ey);
      }
      g.strokeStyle = ipr[2]; g.lineWidth = 4.4 * b; g.stroke();
      g.strokeStyle = ipr[1]; g.lineWidth = 3 * b; g.stroke();
      g.strokeStyle = 'rgba(255,250,240,.5)'; g.lineWidth = 1 * b; g.stroke();
      const Y = YD();   // dipte sarkan gevşek uç (rüzgârla)
      if (Y) Y.ip(g, 5 * b, -16 * b, 16 * b + rz * 3, -2 * b, 24 * b + rz * 5, 3 * b, 3.4 * b, ipr[1]);
      g.rotate(sal);
      const z = 1 + (o.salla || 0) * .06 * Math.sin((o.sallaT || 0) * 22);   // taç pofurdar
      const tt = Math.abs(rz);   // rüzgârla ±1 birim lif titreşimi
      ponCiz(g, -80 * b + Math.sin(saat * 3.1 + 1) * tt, -190 * b, 63 * b * z, 0, 1, 1, 1, pr2);
      ponCiz(g, 85 * b + Math.sin(saat * 3.4 + 2) * tt, -185 * b, 58 * b * z, 0, 1, 1, 1, pr2);
      ponCiz(g, 5 * b + Math.sin(saat * 2.9 + 3) * tt, -235 * b, 86 * b * z, 0, 1, 1, 1, pr);
      g.restore();
  }
  const CALILAR = [];
  TUR.kaydet('k15Cali', { kur(o) { CALILAR.push(o); } });
  function caliCiz(o) {
    if (!gorunur(o.x, 160)) return;
    const s = 1 + Math.sin(saat * 1.4 + o.sira) * .03, pr = ponRenk(o.renk, o.x), Y = YD();
    ponCiz(g, o.x - 43, o.y - 28 * s, 38, 0, 1, s, 1, pr); ponCiz(g, o.x + 44, o.y - 27 * s, 35, 0, 1, s, 1, pr); ponCiz(g, o.x + 3, o.y - 48 * s, 43, 0, 1, s, 1, pr);
    if (Y) for (let j = 0; j < 2 + (o.sira % 2); j++) { PAMUK_O.renk = PAMUK_T[Math.min(3, Math.round(dn15Gun(o.x) * 3))]; PAMUK_O.tohum = j; Y.pamuk(g, o.x - 30 + j * 28, o.y - 76 * s - (j % 2) * 10, 11, PAMUK_O); }   // pamuk kozaları
  }
  // Ağaçlar ve çalılar yolun GERİSİNDE: zemin karolarından ÖNCE çizilir, ön ilmek sırası dibini örter → Feza hep önde ve net
  function yolGerisi() {
    g.save(); g.translate(0, -16);
    for (const o of AGACLAR) agacCiz(o);
    anaYumakCiz(anaYumak);
    g.restore();
    g.save(); g.translate(0, -30);   // çalılar yolun gerisinde alçak çit: Feza'nın belini geçmez, Feza önlerinden geçerken içinde kaybolmaz
    for (const o of CALILAR) { g.save(); g.translate(o.x, o.y); g.scale(.62, .5); g.translate(-o.x, -o.y); caliCiz(o); g.restore(); }
    g.restore();
  }
  // Zıplatan iri ponpon: yan taraftan geçilir (üstten basılan cisim). Üstüne inince ezilir (lif hâlesi yanlara taşar), sonra uzayarak
  // fırlatır ve yaylanarak oturur. Basık hâlde bile yastık okunur (140×96).
  const PONPONLAR = [];
  TUR.kaydet('k15Ponpon', {
    kur(o) { o.ez = 0; o.ezV = 0; o.goz = 0; o.cisim = {w: 112, h: 62, tip: 'ustten', aktif: true, dx: 0, dy: 0}; PONPONLAR.push(o); },
    guncelle(o, dt) { if (!(dt > 0)) return; const k = 230, d = 6.5; o.ezV += (-k * o.ez - d * o.ezV) * dt; o.ez += o.ezV * dt; },
    ustune(o) {
      if (!ilkZipla) ilkZipla = saat || .01;
      o.ez = .42; o.ezV = -6;   // ez → hemen uzama (fırlatma) → yaylanma
      P.vy = -1060; P.ground = false; P.dj = true; P.buf = 0;
      const Y = YD(); if (Y) Y.pof(o.x, o.y - 30, TEPE_R[o.renk], 8, 1);   // inişte lif pofu
      else if (typeof burst === 'function') burst(o.x, o.y - 66, 8, ['#ffffff', RENK[o.renk][0]], 110, .8, 6);
      ses('zip', {g: .8});
    },
    ciz(o) {
      if (!gorunur(o.x, 120)) return;
      const ez = Math.max(-.28, Math.min(.42, o.ez)), sy = 1 - ez, sx = (140 / 96) * (1 + ez * .7), r = 48;
      elips(g, o.x, o.y + 2, 60 * (1 + ez * .7), 10, 'rgba(60,110,80,.25)');
      ponCiz(g, o.x, o.y + 10 - r * sy, r, o.renk, sx, sy, 1 + Math.max(0, ez) * 2.4);
    }
  });
  // Ana yumak: Feza'nın ~340 birim önünde (ekranın sağında) yuvarlanarak ilerler (durak 1–2 boyunca; sonra Örgü Köprü'nün kendi yumakları devralır).
  // YD15 yumağı: gövde ve ışık yerinde kalır, yalnız sarım döner → yuvarlanırken iplikler akar. Gevşek ucu ip yoluna bağlıdır.
  function sarimCiz(c, x, y, r, p, n, tohum) {   // yedek (YD15 yokken)
    c.save(); c.beginPath(); c.arc(x, y, r * .97, 0, TAU); c.clip(); c.lineCap = 'round';
    for (let j = 0; j < n; j++) {
      const a = -1.2 + j / n * 2.4 + hash(tohum + j) * .3, ry = r * (.3 + hash(tohum * 3 + j) * .6);
      c.strokeStyle = rgba(p[2], .55); c.lineWidth = Math.max(3, r * .06); c.beginPath(); c.ellipse(x, y, r * 1.02, ry, a, Math.PI * .05, Math.PI * .95); c.stroke();
      c.strokeStyle = rgba(karis(p[0], '#ffffff', .4), .75); c.lineWidth = Math.max(2, r * .035); c.beginPath(); c.ellipse(x, y - r * .03, r, ry, a, Math.PI * .1, Math.PI * .8); c.stroke();
    }
    c.restore();
  }
  const YUMAK_P = ['#ffe3a0', '#ffcf5a', '#d9a23a'], YUMAK_O = {don: 0, ez: 0, uc: 0, hale: 1, tohum: 0, lod: 'b'};
  let anaYumak = null;
  TUR.kaydet('k15Yumak', {
    kur(o) { o.x0 = o.x; o.don = 0; o.hop = 0; o.hopV = 0; o.sesT = 0; o.bilboT=0;o.patiVurdu=false;anaYumak = o; },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      const hedef = Math.max(o.x, o.x0, Math.min(256 * T, P.x + 340)), dx = hedef - o.x;   // asla geri yuvarlanmaz
      if (o.x < P.x + 40 && o.x < 256 * T - 40) o.x = Math.min(256 * T, P.x + 340);   // yalnız atlamada (?b15x) Feza'nın gerisinde kalırsa: içinden geçmesin, öne konur
      const yak = o.x - P.x, kap = yak < 280 ? Math.max(330, Math.abs(P.vx || 0) + 280) : 330;   // Feza yaklaşınca ondan hızlı kaçar: üstüne binmez
      const v = Math.sign(dx) * Math.min(Math.abs(dx) * (yak < 280 ? 4 : 2), kap);
      o.x += v * dt; o.don += v * dt / 58; yumakX = o.x;
      if(o.bilboT>0){
        o.bilboT=Math.max(0,o.bilboT-dt);
        const dog=window.BILBO15;
        if(dog&&dog.st.hazir&&!dog.st.sahip&&!o.patiVurdu&&Math.abs(dog.st.x-o.x)<95&&o.hop<32){
          o.patiVurdu=true;dog.poz('pati',.72);o.hopV=430;o.hop=1;ses('pof',{n:3});
          if(typeof burst==='function')burst(o.x-42,o.y-43,6,['#fff1c1','#ffc96e','#f3c1a5'],62,.45,3.5);
        }
      }
      if (Math.abs(v) > 60 && o.hop === 0 && !o.hopV) for (const q of PONPONLAR) if (Math.abs(q.x - (o.x + Math.sign(v) * 70)) < 20) { o.hopV = 560; o.hop = .1; q.ez = .3; q.ezV = -4; break; }   // önüne çıkan ponpondan sekerek geçer
      if (o.hop > 0 || o.hopV) { o.hopV -= 1800 * dt; o.hop += o.hopV * dt; if (o.hop <= 0) { o.hop = 0; o.hopV = Math.abs(o.hopV) > 200 ? -o.hopV * .4 : 0; } }
      o.sesT -= dt; if (Math.abs(v) > 40 && o.sesT <= 0 && gorunur(o.x, 0)) { o.sesT = .2; ses('yuvarla', {h: Math.min(1, Math.abs(v) / 230)}); }
    },
    ciz() {}
  });
  // ana yumak yolun gerisinde (yolGerisi) çizilir: karakterlerin önüne hiç geçmez
  function anaYumakCiz(o) {
      if (!o || !gorunur(o.x, 200)) return;
      const r = 58, x = o.x + Math.sin(saat * .9) * 4, y = o.y - r + 2 - o.hop;
      const yer = o.hop < 3 && Math.abs(o.hopV) > 50 ? .1 : 0;   // inişte hafif ezilme
      elips(g, o.x, o.y + 3, r * .9 * (1 - Math.min(.4, o.hop / 300)), 9, 'rgba(60,110,80,.25)');
      const Y = YD();
      if (Y) { YUMAK_O.don = o.don; YUMAK_O.ez = yer; Y.yumak(g, x, y, r, '#ffcf5a', YUMAK_O); return; }
      g.save(); g.translate(x, y + yer * r); g.scale(1 + yer, 1 - yer);
      g.drawImage(al('anaYumakG', () => { const im = tuval(140, 140); yumakTop(im.getContext('2d'), 70, 70, 58, YUMAK_P, 0, 77); return im; }), -70, -70, 140, 140);
      g.rotate(o.don);
      g.drawImage(al('anaYumakS', () => { const im = tuval(140, 140); sarimCiz(im.getContext('2d'), 70, 70, 58, YUMAK_P, 6, 77); return im; }), -70, -70, 140, 140);
      g.restore();
  }
  // Dere: dibinde kalan Feza'yı ip akışı yumuşakça karşı kıyıya taşır (takılma yok, düşme yok)
  TUR.kaydet('k15Dere', { guncelle(o, dt) {
    if (!(dt > 0) || DURUM !== 'oyun') return;
    const D0 = B15_DERE.x0, D1 = B15_DERE.x1;
    if (P.ground && P.y >= ZEMIN - 2 && P.x > D0 && P.x < D1 && (typeof ustundeki === 'undefined' || !ustundeki)) P.x += 85 * dt;
  }});
  // Each stepping button leaves a rosette on the river and calls its own knitted fish.
  function dereBaligiResmi(renk) {
    const im=tuval(110,70),c=im.getContext('2d'),ip=DUGME[renk];c.translate(56,34);
    c.lineCap='round';c.lineJoin='round';c.fillStyle=ip;c.strokeStyle=karis(ip,'#443448',.45);c.lineWidth=3;
    c.beginPath();c.moveTo(-16,0);c.quadraticCurveTo(-30,-11,-43,-15);c.quadraticCurveTo(-51,-3,-45,0);
    c.quadraticCurveTo(-49,12,-43,16);c.quadraticCurveTo(-26,11,-16,0);c.fill();c.stroke();
    c.beginPath();c.ellipse(1,0,27,17,-.05,0,TAU);c.fill();c.stroke();
    c.strokeStyle=karis(ip,'#fff6d4',.65);c.lineWidth=2.4;
    for(let row=0;row<3;row++)for(let j=0;j<4;j++){
      const x=-17+j*8+row%2*3,y=-9+row*7;c.beginPath();c.moveTo(x-3,y-2);c.lineTo(x,y+2);c.lineTo(x+3,y-2);c.stroke();
    }
    c.beginPath();c.moveTo(-43,-9);c.lineTo(-25,0);c.lineTo(-42,10);c.stroke();
    elips(c,18,-5,4.3,4.3,'#483644');elips(c,19,-6,1.3,1.3,'#fff8de');
    c.strokeStyle='#9f5f5f';c.lineWidth=1.7;c.beginPath();c.arc(24,1,4,.5,2);c.stroke();return im;
  }
  function dugmeOyna(o) {
    if(o.balikT>0)return;
    o.don=1;o.balikT=1;o.oruldu=true;ses('pit',{n:o.sira%8});
  }
  function dereBaligiCiz(o,top) {
    if(!o.oruldu)return;
    const u=1-o.balikT,yon=o.sira%2?-1:1;
    g.save();g.translate(o.x,top+12);g.scale(yon,1);
    // The stitched loop grows from a buttonhole and stays as a keepsake.
    g.strokeStyle=karis(DUGME[o.renk],'#fff4d7',.28);g.lineWidth=3;g.lineCap='round';
    g.beginPath();
    const steps=Math.min(36,Math.ceil(u*40));
    for(let i=0;i<=steps;i++){const k=i/36,a=k*TAU*3;const x=46+k*57+Math.cos(a)*7,y=8+Math.sin(a)*7; i?g.lineTo(x,y):g.moveTo(x,y);}
    g.stroke();
    if(o.balikT>0){const x=-80+u*181,y=9-Math.sin(u*Math.PI)*94;
      g.save();g.translate(x,y);g.rotate(-.54*Math.cos(u*Math.PI));
      g.drawImage(al('dereBaligi'+o.renk,()=>dereBaligiResmi(o.renk)),-43,-28,86,56);g.restore();
      for(let i=0;i<4;i++){const k=(u+i*.08)%1;elips(g,101+(i-1.5)*k*12,6-Math.sin(k*Math.PI)*(10+i*2),2,3,'#e4f9ed');}
    }g.restore();
  }
  // Düğme (iki/dört delikli, kenarı kabarık)
  function dugmeCiz(k, delik) {
    const R = 62, im = tuval(R * 2 + 8, R * 2 + 8), c = im.getContext('2d'), m = R + 4, col = DUGME[k];
    elips(c, m, m, R, R, karis(col, '#5a3a3a', .3));
    const q = c.createRadialGradient(m + R * .3, m - R * .35, 4, m, m, R);
    q.addColorStop(0, karis(col, '#ffffff', .45)); q.addColorStop(.7, col); q.addColorStop(1, karis(col, '#000000', .12));
    c.fillStyle = q; c.beginPath(); c.arc(m, m, R * .94, 0, TAU); c.fill();
    c.strokeStyle = rgba(karis(col, '#000000', .2), .5); c.lineWidth = 4; c.beginPath(); c.arc(m, m, R * .72, 0, TAU); c.stroke();
    const d = delik === 4 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[-1, 0], [1, 0]];
    for (const [a, b] of d) { elips(c, m + a * 15, m + b * 15, 8.5, 8.5, karis(col, '#3a2020', .55)); elips(c, m + a * 15 + 1.5, m + b * 15 - 2.5, 3.5, 2.5, 'rgba(255,255,255,.35)'); }
    elips(c, m + R * .38, m - R * .45, R * .3, R * .14, 'rgba(255,255,255,.4)');
    return im;
  }
  // Düğme basamak: üstüne basınca hafifçe batıp sallanır; dokununca kendi ekseninde döner ve yerine oturur
  TUR.kaydet('k15Dugme', {
    kur(o) { o.y0 = o.y; o.bat = 0; o.batV = 0; o.don = 0; o.balikT=0;o.oruldu=false;o.h0 = 24; o.cisim = {w: 128, h: 24, tip: 'ustten', aktif: true, dx: 0, dy: 0}; },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      const ust = (typeof ustundeki !== 'undefined' && ustundeki === o) ? 1 : 0;
      o.batV += ((ust * 7 - o.bat) * 40 - o.batV * 7) * dt; o.bat += o.batV * dt;
      const yeniH = o.h0 - o.bat + Math.sin(saat * 1.3 + o.sira) * 2;
      o.cisim.dy = o.cisim.h - yeniH; o.cisim.h = yeniH;
      if (o.don > 0) o.don = Math.max(0, o.don - dt * .9);
      o.balikT=Math.max(0,o.balikT-dt*.83);
      if (o.dokundu && Math.abs(P.x - o.x) > 200) o.dokundu = false;   // tekrar dokunulabilsin
    },
    dokun(o) { dugmeOyna(o); },
    ustune(o) { o.batV += 60;dugmeOyna(o); },
    ciz(o) {
      if (!gorunur(o.x, 120)) return;
      const im = al('dug' + o.renk + o.delik, () => dugmeCiz(o.renk, o.delik)), top = o.y - o.cisim.h, sal = Math.sin(saat * 1.6 + o.sira) * .03;
      const aci = (1 - Math.cos((1 - o.don) * Math.PI)) * Math.PI * (o.don > 0 ? 1 : 0);   // tam tur dönüp yerine oturur
      elips(g, o.x, top + 26, 70, 10, 'rgba(30,60,120,.25)');   // suda gölge
      // dönerken düğme hafifçe kalkıp eğilir: yüzü ve kalın kenarı birlikte görünür (kâğıt gibi incelmez)
      const egim = Math.sin(aci / 2), yuk = egim * 14, kal = 14 + egim * 6;
      g.fillStyle = karis(DUGME[o.renk], '#402020', .35); g.beginPath(); g.ellipse(o.x, top + 10 - yuk + kal * .45, 64, 22 + egim * 8, sal, 0, Math.PI); g.fill();   // kalınlık (yan kenar)
      g.fillStyle = karis(DUGME[o.renk], '#ffffff', .25); g.beginPath(); g.ellipse(o.x, top + 10 - yuk + kal * .2, 63, 21 + egim * 8, sal, .15, Math.PI - .15); g.fill();
      g.save(); g.translate(o.x, top + 10 - yuk); g.rotate(sal); g.scale(1, .34 + egim * .12); g.rotate(aci); g.drawImage(im, -66, -66, 132, 132); g.restore();
      dereBaligiCiz(o,top);
    }
  });
  // Yol kenarı dev düğmeleri (uzun düz yürüyüşler c424–496, c993–1084): yolun gerisinde dik duran düğmeler; Feza önünden geçince
  // sırayla bir tur döner ve her biri bir nota çalar (yürüdükçe ezgi). Dokununca da döner. Feza'yı kapatmaz (Feza'dan önce, yolun gerisinde).
  const SIRA_D = [];
  TUR.kaydet('k15SiraDugme', {
    kur(o) { o.don = 0; o.yan = Math.sign(P.x - o.x) || -1; SIRA_D.push(o); },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      const yan = Math.sign(P.x - o.x) || o.yan;
      if (yan !== o.yan && Math.abs(P.x - o.x) < 60) { o.yan = yan; if (o.don <= 0) { o.don = 1; ses('pit', {n: o.sira % 8}); } }
      else o.yan = yan;
      if (o.don > 0) o.don = Math.max(0, o.don - dt * 1.4);
    },
    ciz(o) {
      if (!gorunur(o.x, 80)) return;
      const im = al('dug' + o.renk + o.delik, () => dugmeCiz(o.renk, o.delik)), R = 38;
      const u = o.don > 0 ? 1 - o.don : 0, aci = (1 - Math.cos(u * Math.PI)) * Math.PI, cs = Math.cos(aci);
      const sx = Math.max(.32, Math.abs(cs)), zip = Math.sin(u * Math.PI) * 10, cx = o.x, cy = o.y - 22 - R - zip;   // yolun gerisinde: tabanı yolun arka kenarında
      elips(g, cx, o.y - 20, 30, 5, 'rgba(60,110,80,.22)');
      g.fillStyle = karis(DUGME[o.renk], '#402020', .35); g.beginPath(); g.ellipse(cx + (cs >= 0 ? 4 : -4) * (1 - sx), cy, R * sx + 5, R, 0, 0, TAU); g.fill();   // kalın kenar
      g.save(); g.translate(cx, cy); g.scale(cs >= 0 ? sx : -sx, 1); g.drawImage(im, -R, -R, R * 2, R * 2); g.restore();
    }
  });
  // Dünyanın kendi dokunma tepkileri (YUN15 dokunma yönlendirmesi, durakların isabetinden SONRA denenir)
  function dunyaDokun(x, y) {
    if (anaYumak && Math.hypot(x - anaYumak.x, y - (anaYumak.y - 58 - anaYumak.hop)) < 80) {
      anaYumak.hopV=520;anaYumak.hop=Math.max(anaYumak.hop,.1);ses('pof',{n:2});
      const dog=window.BILBO15;
      if(dog&&dog.st.hazir&&!dog.st.sahip&&anaYumak.bilboT<=0&&Math.abs(P.x-anaYumak.x)<620){
        anaYumak.bilboT=2.7;anaYumak.patiVurdu=false;dog.git(anaYumak.x-69);
      }
      return true;
    }
    for (const o of SIRA_D) if (o.don <= 0 && gorunur(o.x, 0) && Math.hypot(x - o.x, y - (o.y - 60)) < 46) { o.don = 1; ses('pit', {n: o.sira % 8}); return true; }
    for (const o of PONPONLAR) if (gorunur(o.x, 0) && Math.hypot(x - o.x, y - (o.y - 60)) < 80) { o.ez = .32; o.ezV = -5; ses('zip', {g: .4}); return true; }
    for (const o of NESNELER) if (o.tip === 'k15Dugme' && Math.abs(x - o.x) < 80 && Math.abs(y - (o.y - 20)) < 60) { dugmeOyna(o); return true; }
    for (const o of AGACLAR) {
      const b = o.boy; if (!gorunur(o.x, 0) || Math.hypot(x - o.x, y - (o.y - 250 * b)) > 150 * b) continue;
      agacSilk(o);
      return true;
    }
    const sx = (x - cam.x) * S, sy = (y - cam.y) * S;
    for (let j = 0; j < 5; j++) {
      const R0 = BULUT_R[j]; if (sx < R0.x + R0.w * .1 || sx > R0.x + R0.w * .9 || sy < R0.y + R0.h * .15 || sy > R0.y + R0.h * .9) continue;
      BULUT_POF[j] = 1; BULUT_T[j] = 0; ses('bulut');
      let k = 0; for (const p of PUF) if (!p.aktif && k < 5) { k++; Object.assign(p, {aktif: true, x: R0.x + R0.w * (.25 + Math.random() * .5), y: R0.y + R0.h * .72, vx: (Math.random() - .5) * 70, vy: 10 + Math.random() * 25, r: 5 + Math.random() * 5, t: 0, tur: k % 2}); }
      return true;
    }
    return false;
  }
  if (window.YUN15) YUN15.dunyaDokun = dunyaDokun;
  // Pırıl'ın kısa talimatları (durak 1–2). SES 'const' ile tanımlı (window.SES yok) → typeof ile denetlenir. Kayıt yoksa sessizce geçer. Her cümle bir kez; yardım yalnız 20 sn gerçek ilerleme yoksa bir kez.
  const soyle = (k, o) => { try { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k]) SES.soyle(k, {o}); } catch (e) { omHata('ses15.' + k, e); } };
  let ilkZipla = 0;   // ilk ponpon zıplaması (saat)
  TUR.kaydet('k15Rehber', {
    kur(o) { o.t = 0; o.basladi = -1; o.enIleri = 0; o.ilerT = 0; o.sevinc = {}; o.ip = {gec: 60 * T}; },
    guncelle(o, dt) {
      if (!(dt > 0) || DURUM !== 'oyun' || P.ucus) return;
      o.t += dt;
      if (P.x > o.enIleri + 120) { o.enIleri = P.x; o.ilerT = o.t; }
      if (o.ad === 'tepe') {
        o.gec = 128 * T;
        if (!o.ipDendi && P.x > 9 * T) { o.ipDendi = true; soyle('p_yn_ip', o.ip); }
        if (o.basladi < 0 && P.x > nx(30) - 380) { o.basladi = o.t; soyle('p_yn_tepe_zipla', o); }
        if (o.basladi >= 0 && !ilkZipla && !o.yardim && o.t - o.basladi > 20 && o.t - o.ilerT > 20) { o.yardim = true; soyle('p_yn_tepe_yardim', o); }
        if (ilkZipla && !o.bitti && P.ground && saat - ilkZipla > .4) { o.bitti = true; soyle('p_yn_tepe_sevinc', o.sevinc); }
      } else {
        const D0 = B15_DERE.x0, D1 = B15_DERE.x1; o.gec = D1;
        if (o.basladi < 0 && P.x > D0 - 420) { o.basladi = o.t; soyle('p_yn_dugme_atla', o); }
        if (o.basladi >= 0 && !o.yardim && P.x < D1 && o.t - o.basladi > 20 && o.t - o.ilerT > 20) { o.yardim = true; soyle('p_yn_dugme_yardim', o); }
        if (!o.bitti && P.x > D1 + 60 && P.ground) { o.bitti = true; soyle('p_yn_dugme_sevinc', o.sevinc); }
      }
    }
  });
  // Eşlikçiler: Babaanne ve Bilbo dosyaları varsa bölüm döngüsüne bağlanır; yoksa bölüm yine açılır
  const zeminF = x => ZEMIN; zeminF.valueOf = () => ZEMIN;   // hem işlev hem sayı gibi kullanılabilir
  let eslerHazir = false;
  TUR.kaydet('k15Esler', {
    guncelle(o, dt) {
      kamGeriAl(dt);   // kamera payı stepCam'den önce geri alınır
      o.x = P.x;   // çizim elemesi Feza'yla birlikte
      if (dt > 0) { const d = Math.min(dt, .05); dokukAdim(d); tuyAdim(d); ayakAdim(d); const Y = YD(); if (Y && Y.parcacikAdim) Y.parcacikAdim(d); }
      if (!eslerHazir) { eslerHazir = true;
        try { if (window.BABAANNE15 && BABAANNE15.sifirla) BABAANNE15.sifirla(P.x - 100, ZEMIN); } catch (e) { omHata('babaanne15.sifirla', e); }
        try { if (window.BILBO15 && BILBO15.sifirla) BILBO15.sifirla(P.x + 140, ZEMIN); } catch (e) { omHata('bilbo15.sifirla', e); } }
      if (!(dt > 0)) return;
      try { if (window.BABAANNE15 && BABAANNE15.adim) BABAANNE15.adim(dt, P, zeminF); } catch (e) { omHata('babaanne15.adim', e); }
      try { if (window.BILBO15 && BILBO15.adim) BILBO15.adim(dt, P, zeminF); } catch (e) { omHata('bilbo15.adim', e); }
      if (window.YUN15 && YUN15.adimSonra) YUN15.adimSonra(dt);   // yerleşim düzeltmeleri
    },
    // Bilbo Feza'nın ÖNÜNDE çizilir (TASARIM3 sırası: … Feza → Bilbo); motorun 'cizOn' katmanı Feza'dan sonra gelir
    cizOn(o) {
      if (bilboOnce) { bilboOnce = false; return; }   // bu karede derinlikte geçiyordu: Babaanne'den önce çizildi
      bilboCiz();
    }
  });
  // Bilbo derinlikte (BILBO15.st.derin > 0) Babaanne'den ÖNCE çizilir; normalde en son.
  let bilboOnce = false;
  // Babaanne ve Bilbo gün aşamasının tonuyla (dn15KarakterCiz) çizilir: akşam ve gecede çıkartma gibi durmazlar
  const T0 = () => { g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  const bilboCizF = c => window.BILBO15.ciz(c), babaCizF = c => window.BABAANNE15.ciz(c);
  const bilboCiz = () => {
    const b = window.BILBO15; if (!b || !b.ciz) return;
    if (!b.st || !b.st.hazir || b.st.cizme) { try { b.ciz(g); } catch (e) { omHata('bilbo15.ciz', e); } T0(); return; }
    window.dn15KarakterCiz(bilboCizF, b.st.x, b.st.y, BILBO_KUTU);
  };
  const BILBO_KUTU = {w: 260, ust: 150, alt: 40}, BABA_KUTU = {w: 280, ust: 250, alt: 40};
  const bilboDerinde = () => { const b = window.BILBO15; return !!(b && b.st && b.st.derin > 0.02); };
  // Babaanne taşıyıcısı: dünya nesnelerinden (ponpon, düğme) SONRA, durak katmanlarından ÖNCE çizilir.
  // Sıra: arka süsler → YUN15.karakter katmanı (kuzular) → Babaanne → durak ciz katmanı (çiçek vb.) → Feza → Bilbo → Pırıl → ön katman.
  TUR.kaydet('k15Babaanne', {
    guncelle(o) { o.x = P.x; },
    ciz(o) {
      if (window.YUN15 && YUN15.cizKarakter) YUN15.cizKarakter(saat);   // kuzular: Babaanne'nin ARKASINDA
      if (bilboDerinde()) { bilboOnce = true; bilboCiz(); } else bilboOnce = false;   // derinlikteki Bilbo: Babaanne'nin ve Feza'nın ARKASINDA
      const b = window.BABAANNE15; if (!b || !b.ciz) return;
      if (!b.st || !b.st.hazir || b.st.sahip) { try { b.ciz(g); } catch (e) { omHata('babaanne15.ciz', e); } T0(); return; }
      window.dn15KarakterCiz(babaCizF, b.st.x, b.st.y, BABA_KUTU);
    }
  });
  // Test kancası (yalnız inceleme)
  window.DN15 = { on: ON, tonlu: TONLU, get saat() { return saat; }, get ilkMs() { return window.DN15_ILK_MS; } };
})();
