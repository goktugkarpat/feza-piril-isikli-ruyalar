/* kaydirak15.js — Bölüm 15 "Babaannemin Yün Ülkesi", durak 8: KURDELE KAYDIRAĞI (sütun 1280–1480, gün batımına doğru).
   Yol yumuşak bir yün tepesine çıkar (görünmez, 16'şar birim yükselen basamak cisimleri: Feza yürüyerek, zıplamadan çıkar).
   Tepeden dalga dalga inen uzun, tek renk bir kurdele uzanır. Feza tepeden kurdeleye adım atınca oturur ve KAYAR (P.ucus yolculuğu):
   hızlanır, üç yumuşak tümsekte havalanır, havada asılı 9 ponponu toplayabilir (toplamak şart değil), sonda büyük ponpon yığınına
   "puf" diye gömülür, başını çıkarıp güler ve yığından sıçrayarak iner. Dokunmasa da kayış kendiliğinden tamamlanır;
   kayarken ekrana dokunmak (ya da boşluk tuşu) Feza'yı hoplatır, tümsek tepesinde daha yükseğe.
   Yığının ilerisinde parlayan bir zıplatan ponpon var: üstüne zıplayınca Feza tepeye geri uçar, yeniden kayabilir (yolu kapatmaz).
   Babaanne kaymaz: kendi takibiyle aşağıdaki yoldan yürür, varınca alkışlar. Bilbo yanında koşar; yığına dalıp başını çıkarır.
   Yalnız BOLUM_NO === 15 iken iş yapar. Kare başına nesne/gradyan üretmez; gradyanlar ve ponponlar önbellek tuvallerine bir kez çizilir. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  // ── yerleşim (dünya birimi; T = 40) ──
  const TEPE0 = 1284 * T;              // tepenin eteği (ilk basamak)
  const BAS_N = 10, BAS_W = 64, BAS_H = 16;
  const TEPE_Y = 720 - BAS_N * BAS_H;  // tepenin üstü (y 560)
  const RS = 1306 * T;                 // kurdelenin başı (tepenin sağ kenarı)
  const RE = 1425 * T;                 // kurdelenin sonu (yığına fırlatan dudak)
  const HX = 1433 * T;                 // ponpon yığınının ortası
  const HR = 150, HH = 122;            // yığının yarı genişliği, yüksekliği
  const CIK_X = HX + 300;              // Feza yığından buraya sıçrayıp iner
  const ZX = 1449 * T;                 // tepeye geri fırlatan zıplatan ponpon
  const G = 1300;                      // kayarken yerçekimi
  const KUR = { ana: '#ff7c9c', acik: '#ffc0cf', koyu: '#d9566f', golge: '#b8455d' };   // kurdele: tek renk, ışık-gölgeyle hacim
  const PON = [
    ['#e6dcf5', '#c4b0e2', '#9a84c4'], ['#d4f0e2', '#a3d9c0', '#74b39a'], ['#ffd9cc', '#f4a995', '#d27f6c'],
    ['#fbebb8', '#e9c56a', '#c39a3f'], ['#ffd6e0', '#ff9db5', '#d9607e'], ['#d6ecff', '#9fcdf2', '#6c9fcc']];
  const TAU = Math.PI * 2;
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const kel = (a, b, u) => a + (b - a) * u;
  const sin = (v, a, b) => v < a ? a : v > b ? b : v;

  // ── kurdelenin çizgisi: dalga dalga iniş + üç tümsek + sonda yukarı kıvrılan dudak ──
  const TUMSEK = [[0.36, 58, 100], [0.6, 56, 100], [0.82, 50, 96]];   // [konum 0..1, yükseklik, genişlik]
  function kurY(x) {
    const u = (x - RS) / (RE - RS);
    let y = TEPE_Y + 62 * sm(u / 0.15) + 22 * sin(u, 0, 1);
    for (let i = 0; i < TUMSEK.length; i++) { const d = x - (RS + TUMSEK[i][0] * (RE - RS)); y -= TUMSEK[i][1] * Math.exp(-d * d / (2 * TUMSEK[i][2] * TUMSEK[i][2])); }
    y -= 34 * sm((u - 0.955) / 0.045);
    return y;
  }
  const kurEgim = x => (kurY(x + 6) - kurY(x - 6)) / 12;
  // tepenin üstü (basamakların orta noktalarından geçen yumuşak çizgi)
  const TEPE_N = [[TEPE0 - 50, 720]];
  for (let i = 0; i < BAS_N; i++) TEPE_N.push([TEPE0 + BAS_W * (i + 0.5), 720 - BAS_H * (i + 1)]);
  TEPE_N.push([RS, TEPE_Y]);
  function tepeY(x) {
    if (x <= TEPE_N[0][0]) return 720;
    for (let i = 1; i < TEPE_N.length; i++) if (x <= TEPE_N[i][0]) { const a = TEPE_N[i - 1], b = TEPE_N[i]; return kel(a[1], b[1], sm((x - a[0]) / (b[0] - a[0]))); }
    return TEPE_Y;
  }
  const yiginUst = x => { const d = (x - HX) / HR; return d <= -1 || d >= 1 ? 720 : 720 - HH * Math.sqrt(1 - d * d); };

  // önceden hesaplanmış çizgi noktaları (çizim için; 30 birim aralık)
  const KX = [], KY = [];
  for (let x = RS - 150; x <= RE + 0.1; x += 30) { KX.push(x); KY.push(kurY(x)); }
  const TX = [], TY = [];
  for (let x = TEPE0 - 60; x <= RS + 0.1; x += 30) { TX.push(x); TY.push(tepeY(x)); }

  // ── tepe basamakları (görünmez, üstten basılan; her biri öncekinden 16 birim yüksek → yürüyerek çıkılır) ──
  TUR.kaydet('k15KayBasamak', {});
  for (let i = 0; i < BAS_N; i++) {
    const w = i === BAS_N - 1 ? RS - (TEPE0 + BAS_W * i) : BAS_W;
    const n = nesne('k15KayBasamak', 0, 720, {});
    n.x = TEPE0 + BAS_W * i + w / 2;
    n.cisim = { w, h: BAS_H * (i + 1), tip: 'ustten', aktif: true, dx: 0, dy: 0 };
  }
  // ── tepeye geri fırlatan zıplatan ponpon (üstüne zıplanınca; yandan geçilir) ──
  TUR.kaydet('k15KayZiplat', {
    kur(o) { o.ez = 0; o.ezV = 0; o.cisim = { w: 104, h: 44, tip: 'ustten', aktif: true, dx: 0, dy: 0 }; },
    guncelle(o, dt) { if (!(dt > 0)) return; o.ezV += (-170 * o.ez - 9 * o.ezV) * dt; o.ez += o.ezV * dt; },
    ustune(o) { o.ez = 0.4; o.ezV = -2; if (!P.ucus && DURUM === 'oyun') firlat(o); }
  });
  const ZIP = nesne('k15KayZiplat', 0, 720, {}); ZIP.x = ZX;

  // ── önbellek tuvalleri ──
  const ON = Object.create(null);
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
  function ponSprite(k) {   // tombul ponpon (r 40): kenarda yumuşak tüyler, ışık sol üstten
    const ad = 'p' + k; if (ON[ad]) return ON[ad];
    const r = 40, im = tuval(r * 2 + 24, r * 2 + 24), c = im.getContext('2d'), m = r + 12, p = PON[k];
    c.lineCap = 'round';
    for (let j = 0; j < 80; j++) {
      const a = j / 80 * TAU + hash(j + k * 100) * 0.1, l = r * (0.92 + hash(j * 3 + k) * 0.16);
      c.strokeStyle = j % 3 ? p[1] : p[2]; c.lineWidth = 4;
      c.beginPath(); c.moveTo(m + Math.cos(a) * r * 0.6, m + Math.sin(a) * r * 0.6); c.lineTo(m + Math.cos(a) * l, m + Math.sin(a) * l); c.stroke();
    }
    const q = c.createRadialGradient(m - r * 0.35, m - r * 0.4, r * 0.1, m, m, r * 0.95);
    q.addColorStop(0, '#ffffff'); q.addColorStop(0.18, p[0]); q.addColorStop(0.62, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(m, m, r * 0.9, 0, TAU); c.fill();
    c.lineWidth = 2.5;
    for (let j = 0; j < 22; j++) {
      const a = hash(j * 7 + k) * TAU, d = Math.sqrt(hash(j * 11 + k)) * r * 0.72, x = m + Math.cos(a) * d, y = m + Math.sin(a) * d;
      c.strokeStyle = y < m ? 'rgba(255,255,255,.35)' : 'rgba(80,40,60,.12)';
      c.beginPath(); c.arc(x, y, 6, a, a + 1.6); c.stroke();
    }
    return (ON[ad] = im);
  }
  function parlakSprite() {   // yumuşak ışık halesi (toplanabilir ponponların ve zıplatanın arkasında)
    if (ON.hale) return ON.hale;
    const im = tuval(128, 128), c = im.getContext('2d'), q = c.createRadialGradient(64, 64, 4, 64, 64, 62);
    q.addColorStop(0, 'rgba(255,250,225,.9)'); q.addColorStop(0.4, 'rgba(255,230,200,.35)'); q.addColorStop(1, 'rgba(255,230,200,0)');
    c.fillStyle = q; c.fillRect(0, 0, 128, 128); return (ON.hale = im);
  }
  let tepeGrad = null;
  function tepeDolgu() {   // tepe + kurdelenin altındaki yamaç: yün tepe rengi (dünya koordinatında bir kez)
    if (tepeGrad) return tepeGrad;
    tepeGrad = g.createLinearGradient(0, TEPE_Y - 20, 0, 740);
    tepeGrad.addColorStop(0, '#d9c8f0'); tepeGrad.addColorStop(0.55, '#c3ace3'); tepeGrad.addColorStop(1, '#a98fd0');
    return tepeGrad;
  }

  // ── yığının ponponları: [dx, dy(yığın tabanından yukarı), boy, renk, ön?] ──
  const YIGIN = [];
  (function () {
    const R = [[-120, 26, .9, 0], [-70, 40, 1.05, 2], [-10, 48, 1.15, 3], [55, 42, 1.05, 1], [112, 28, .9, 4], [-95, 70, .85, 1], [-40, 92, 1.0, 4], [30, 96, 1.0, 0], [90, 66, .85, 2],
      [-5, 120, .8, 5], [-60, 112, .7, 3], [60, 114, .7, 2]];
    for (let i = 0; i < R.length; i++) YIGIN.push({ dx: R[i][0], dy: R[i][1], b: R[i][2], k: R[i][3], on: R[i][1] < 60 });
  })();
  // ── havada asılı toplanabilir ponponlar ──
  const ASILI = [];
  [[0.2, 52], [0.29, 64], [0.36, 118], [0.45, 52], [0.53, 58], [0.6, 124], [0.7, 52], [0.82, 112], [0.9, 56]].forEach((a, i) => {
    const x = RS + a[0] * (RE - RS);
    ASILI.push({ x, y: kurY(x) - a[1], k: i % PON.length, alindi: false, pof: 0, faz: i * 1.7 });
  });

  // ── durum ──
  const KZ = { tip: 'k15Kaydirak', faz: '', t: 0, ft: 0, x: 0, y: 0, vx: 0, vy: 0, yer: false, ez: 0, aci: 0, sevinc: 0,
    basOnce: false, gx: 0, gy: 0, fx0: 0, fy0: 0, adim: null, takla: 0, taklaV: 0 };
  const PR = { x: 0, y: 0, vx: 0, vy: 0 };
  const FZ_O = { aci: 0, vy: 0, ruzgar: 1, sevinc: 0 };
  const BI_O = { poz: 'otur', yon: -1, kuyruk: 1, faz: 0 };
  const st = { yigin: 0, yiginV: 0, kayis: 0, toplanan: 0, alkisBekle: 0, sesKay: false, sesYardim: false, sesSevinc: false,
    yakinT: 0, tm: 0, zipla: 0, pufT: 0, bilboOldu: false, makaraA: 0, makaraV: 0 };
  V15.kaydirak = V15.kaydirak || 0;
  const ses = (k, o) => { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, o || {}); } catch (e) { /* ses yoksa sessiz geç */ } };
  const mz = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) { /* yut */ } };
  const olay = (ad, v) => { try { OLAY.emit(ad, v); } catch (e) { /* yut */ } };
  const puf = (x, y, n, cols, hiz, boy) => { if (typeof burst === 'function') burst(x, y, n, cols, hiz, 0.9, boy); };

  // ── Bilbo kurdelede Feza'nın ÖNÜNDE kayar (devral 'kaydirak', kendimiz çizeriz), yığına önce o dalar ──
  // faz: '' (eşlikte) · bin (kurdeleye sıçrar) · kay · dal (yığına uçar) · yigin (gömülü, sonra başını çıkarır) · cik (silkelenip eşliğe döner)
  const BB = { faz: '', t: 0, x: 0, y: 0, x0: 0, y0: 0, aci: 0, bas: 0, cikT: 0, off: 0 };
  const BB_ON = 135;                    // Feza'nın en az bu kadar önünde (≥ 75 kuralı)
  const BB_YX = HX + 98;                // yığındaki yeri (Feza'nın gömüldüğü yerden ~110 sağda)
  function bilboBasla() {
    if (!window.BILBO15 || BB.faz) return;
    BILBO15.devral('kaydirak', true);
    BB.faz = 'bin'; BB.t = 0; BB.x0 = BILBO15.st.x; BB.y0 = BILBO15.st.y;
    if (!(Math.abs(BB.x0 - KZ.x) < 500) || !Number.isFinite(BB.y0)) { BB.x0 = KZ.x + 160; BB.y0 = 720; } BB.x = BB.x0; BB.y = BB.y0; BB.aci = 0; BB.bas = 0; BB.cikT = 0;
  }
  function bilboBirak(x) {
    if (!window.BILBO15) { BB.faz = ''; return; }
    BILBO15.st.x = x; BILBO15.st.y = 720; BILBO15.st.yon = 1;
    BILBO15.birak('kaydirak'); BB.faz = '';
  }
  function bilboAdim(dt) {
    if (!BB.faz || !window.BILBO15) return;
    BB.t += dt;
    const fz = P.ucus === KZ ? KZ.faz : '';
    if (BB.faz === 'bin') {   // yerden kurdeleye yaylı sıçrayış
      const u = Math.min(1, BB.t / 0.45), tx = Math.max(KZ.x + BB_ON, RS - 40), ty = kurY(tx) - 4;
      BB.x = kel(BB.x0, tx, sm(u)); BB.y = kel(BB.y0, ty, u) - Math.sin(u * Math.PI) * 70; BB.aci = 0;
      if (u >= 1) { BB.faz = 'kay'; BB.t = 0; BB.off = BB.x - KZ.x; }
    } else if (BB.faz === 'kay') {
      // Feza'ya göre aralık (≥ 75): ara yumuşakça BB_ON'a oturur, hafifçe açılıp kapanır; Feza yığına uçunca Bilbo öne fırlar
      if (fz === 'kay' && KZ.x < RE - 40) { BB.off = kel(BB.off, BB_ON + Math.sin(st.tm * 1.3) * 12, 1 - Math.exp(-dt * 3)); BB.x = Math.max(BB.x, KZ.x + Math.max(90, BB.off)); }
      else BB.x += 650 * dt;
      BB.y = kurY(Math.min(BB.x, RE)) - 4;
      BB.aci += (sin(Math.atan(kurEgim(Math.min(BB.x, RE))), -0.6, 0.6) - BB.aci) * (1 - Math.exp(-dt * 10));
      if (BB.x >= RE) { BB.faz = 'dal'; BB.t = 0; BB.x0 = BB.x; BB.y0 = BB.y; mz('hav', { kez: 2 }); }
    } else if (BB.faz === 'dal') {   // dudaktan yığına kafa üstü
      const u = Math.min(1, BB.t / 0.5);
      BB.x = kel(BB.x0, BB_YX, u); BB.y = kel(BB.y0, 690, u) - Math.sin(u * Math.PI) * 60; BB.aci = kel(-0.3, 0.9, u);
      if (u >= 1) { BB.faz = 'yigin'; BB.t = 0; st.yigin = Math.max(st.yigin, 0.7); mz('puf'); puf(BB_YX, 650, 14, ['#ffffff', PON[3][1], PON[0][1]], 160, 7); }
    } else if (BB.faz === 'yigin') {   // gömülü bekler; Feza başını çıkarınca o da çıkarır
      const feza = fz === 'gomul' ? KZ.t : fz === '' ? 9 : 0;
      if (feza > 1.0 || fz === 'cik') BB.bas = Math.min(1, BB.bas + dt / 0.5);
      if (fz === '' && !BB.cikT) BB.cikT = 0.001;
      if (BB.cikT) BB.cikT += dt;
      if (BB.cikT > 1.1) {   // yığından sıçrayıp Feza'nın ÖNÜNE (≥ 100 birim) iner
        BB.faz = 'cik'; BB.t = 0; BB.x0 = BB_YX; BB.y0 = 690;
        puf(BB_YX, 650, 10, ['#ffffff', PON[2][1]], 120, 6); mz('hav', { kez: 1 });
      }
    } else if (BB.faz === 'cik') {
      const u = Math.min(1, BB.t / 0.6), hx = Math.max(CIK_X, P.x) + 115;
      BB.x = kel(BB.x0, hx, sm(u)); BB.y = kel(BB.y0, 720, u) - Math.sin(u * Math.PI) * 90; BB.aci = 0;
      if (u >= 1) { bilboBirak(hx); BILBO15.st.yon = -1; BILBO15.poz('silkelen', 1.3); return; }
    }
    // Feza kayışı yarıda bıraktıysa (başka bir şey devraldıysa) Bilbo hemen eşliğe döner
    if (BB.faz && BB.faz !== 'yigin' && BB.faz !== 'cik' && P.ucus !== KZ) bilboBirak(Math.min(BB.x, P.x + 150));
    if (BB.faz) { BILBO15.st.x = BB.x; BILBO15.st.y = BB.faz === 'yigin' ? 720 : BB.y; }
  }
  function bilboCiz(tm, katman) {
    if (!BB.faz || typeof bilbo15Ciz !== 'function') return;
    // başka bir durak Bilbo'yu bu karede devraldıysa (ör. uzaktaki köprü), kayış sürerken sahipliği geri al: iki Bilbo çizilmesin
    if (window.BILBO15 && katman === 'yigin' && (BILBO15.st.sahip !== 'kaydirak' || !BILBO15.st.cizme)) BILBO15.devral('kaydirak', true);
    try {
      if (BB.faz === 'yigin') {
        if (katman !== 'yigin') return;
        if (BB.bas <= 0) return;   // tamamen gömülü
        const u = sm(BB.bas), y = 770 - 108 * u;
        BI_O.poz = 'otur'; BI_O.yon = -1; BI_O.kuyruk = 1;
        g.save(); g.beginPath(); g.rect(BB_YX - 120, 400, 240, 318); g.clip();   // yerin altına taşan kısmı görünmez (yığının içinde)
        bilbo15Ciz(g, BB_YX, y, 1, tm, BI_O);
        g.restore();
        return;
      }
      if (katman !== 'kay') return;
      BI_O.poz = BB.faz === 'kay' ? 'kay' : BB.faz === 'dal' ? 'yakala' : 'zipla'; BI_O.yon = 1; BI_O.kuyruk = 1;
      g.save(); g.translate(BB.x, BB.y); g.rotate(BB.aci); bilbo15Ciz(g, 0, 0, 1, tm, BI_O); g.restore();
    } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('kaydirak15.bilbo', e); }
  }

  // ── kayışı başlat ──
  function basla(x, y, vy) {
    KZ.faz = 'kay'; KZ.t = 0; KZ.x = x; KZ.y = y; KZ.vx = 330; KZ.vy = vy || 0; KZ.yer = true; KZ.ez = 0; KZ.aci = 0; KZ.sevinc = 0.6; KZ.basOnce = true;
    KZ.adim = kayAdim;
    P.ucus = KZ; P.vx = P.vy = 0; P.kilit = 0; P.fade = 0; P.buf = 0; P.f = 1;
    PR.x = Number.isFinite(D.x) ? D.x : x - 60; PR.y = Number.isFinite(D.y) ? D.y : y - 120; PR.vx = PR.vy = 0;
    for (const a of ASILI) { a.alindi = false; a.pof = 0; }
    st.kayis++; st.toplanan = 0; KZ.takla = 0; KZ.taklaV = 0;
    bilboBasla(); mz('kay', { sn: 9 });
    olay('yunKaydirakBasla', { x, y });
  }
  // zıplatan ponpondan tepeye geri uçuş
  function firlat(o) {
    KZ.faz = 'firla'; KZ.t = 0; KZ.fx0 = P.x; KZ.fy0 = P.y; KZ.x = P.x; KZ.y = P.y; KZ.sevinc = 1; KZ.basOnce = true;
    KZ.adim = kayAdim;
    P.ucus = KZ; P.vx = P.vy = 0; P.kilit = 0; P.fade = 0; P.buf = 0;
    PR.x = Number.isFinite(D.x) ? D.x : P.x - 60; PR.y = Number.isFinite(D.y) ? D.y : P.y - 120; PR.vx = PR.vy = 0;
    puf(o.x, o.y - 40, 12, ['#ffffff', PON[1][1], PON[4][1]], 150, 7);
    mz('zip', { g: 1 });
    olay('yunKaydirakFirla', { x: o.x, y: o.y });
  }
  function bitir() {
    P.ucus = null; P.x = KZ.x; P.y = 720; P.vx = 0; P.vy = 0; P.ground = true; P.safeX = P.x; P.safeY = 720; P.dj = true; P.buf = 0; P.f = 1;
    D.x = PR.x; D.y = PR.y;
    KZ.faz = '';
  }

  // ── her fizik adımı (P.ucus === KZ iken motor çağırır) ──
  function kayAdim(dt, gir) {
    if (P.ucus !== KZ || !(dt > 0)) return;
    KZ.t += dt; KZ.ft += dt;
    const bas = !!(gir && (gir.basili || gir.eksenY < 0));
    const yeniBas = bas && !KZ.basOnce; KZ.basOnce = bas;
    KZ.sevinc = Math.max(0, KZ.sevinc - dt * 0.8);
    if (KZ.faz === 'kay') {
      if (KZ.yer) {
        const s = kurEgim(KZ.x), a = 1150 * s / Math.sqrt(1 + s * s) - 35;
        KZ.vx = sin(KZ.vx + a * dt, 360, 760);
        const yOnce = KZ.y;
        KZ.x += KZ.vx * dt;
        const ys = kurY(KZ.x), yYer = yOnce + KZ.vy * dt + G * dt * dt;
        if (KZ.x >= RE) { KZ.yer = false; KZ.vy = Math.min(KZ.vy, -330); }   // dudaktan yığına fırla
        else if (ys > yYer + 0.5) { KZ.yer = false; KZ.y = yYer; KZ.vy += G * dt; }   // tümsekten havalan
        else { KZ.y = ys; KZ.vy = (ys - yOnce) / dt; }
        if (yeniBas && KZ.yer) {   // hop! tümsek tepesinde daha yükseğe
          const tepe = TUMSEK.some(b => Math.abs(KZ.x - (RS + b[0] * (RE - RS))) < 130);
          KZ.yer = false; KZ.vy = Math.min(KZ.vy, 0) - (tepe ? 660 : 480); KZ.sevinc = 1; KZ.ez = -0.6;   // eksi: zıplarken uzar
          if (tepe) { KZ.taklaV = TAU / 0.95; puf(KZ.x, KZ.y, 10, ['#ffffff', '#fff3b0', KUR.acik], 140, 6); }   // tümsekte zamanında: havada takla!
          mz('zip', { g: tepe ? 1 : 0.6 });
          olay('yunKaydirakZipla', { x: KZ.x, y: KZ.y, takla: tepe });
        }
      } else {
        KZ.vy += G * dt; KZ.x += KZ.vx * dt; KZ.y += KZ.vy * dt;
        if (KZ.x < RE) {
          const ys = kurY(KZ.x);
          if (KZ.y >= ys) {   // kurdeleye iniş: yaylanma + tüy
            const vur = KZ.vy - kurEgim(KZ.x) * KZ.vx;
            KZ.y = ys; KZ.yer = true; KZ.vy = kurEgim(KZ.x) * KZ.vx; KZ.takla = 0; KZ.taklaV = 0;
            if (vur > 260) { KZ.ez = sin(vur / 700, 0.3, 1); puf(KZ.x, ys, 6, ['#ffffff', KUR.acik], 90, 5); olay('yunKaydirakIn', { x: KZ.x, y: ys }); }
          }
        } else if (KZ.x > HX - HR + 20 && KZ.y >= yiginUst(KZ.x) + 18 || KZ.x > HX + 30) {   // yığına gömül
          KZ.faz = 'gomul'; KZ.t = 0; KZ.fx0 = KZ.x; KZ.fy0 = KZ.y;
          st.yigin = 1; st.yiginV = 0; st.pufT = 0.001; st.bilboOldu = false;
          puf(KZ.x, KZ.y - 20, 26, ['#ffffff', PON[0][1], PON[2][1], PON[3][1], PON[4][1], PON[1][1]], 230, 9);
          KZ.takla = 0; KZ.taklaV = 0; mz('puf');
          olay('yunKaydirakPuf', { x: KZ.x, y: KZ.y });
        }
      }
      // asılı ponponları topla
      const cy = KZ.y - 30;
      for (const p of ASILI) {
        if (p.alindi || Math.abs(p.x - KZ.x) > 60) continue;
        if (Math.hypot(p.x - KZ.x, p.y - cy) < 50) {
          p.alindi = true; p.pof = 1; st.toplanan++; V15.kaydirak = Math.max(V15.kaydirak, st.toplanan); KZ.sevinc = 1;
          puf(p.x, p.y, 10, ['#ffffff', PON[p.k][1], '#fff3b0'], 120, 6);
          mz('pof', { n: st.toplanan % 8 });
          olay('yunKaydirakPonpon', { x: p.x, y: p.y, renk: PON[p.k][1], n: st.toplanan });
        }
      }
      // poz açısı: kurdelede eğim, havada hız yönünün yarısı
      const hedefAci = KZ.yer ? Math.atan(kurEgim(KZ.x)) : 0.5 * Math.atan2(KZ.vy, Math.max(200, KZ.vx));
      KZ.aci += (sin(hedefAci, -0.7, 0.7) - KZ.aci) * (1 - Math.exp(-dt * 10));
      if (KZ.taklaV) { KZ.takla += KZ.taklaV * dt; if (KZ.takla >= TAU) { KZ.takla = 0; KZ.taklaV = 0; } }
      KZ.ez = KZ.ez > 0 ? Math.max(0, KZ.ez - dt * 3) : Math.min(0, KZ.ez + dt * 2.2);
      // hız tüyleri: hızlıyken arkada küçük beyaz yün tüyleri uçuşur
      if (KZ.yer && KZ.vx > 400 && Math.random() < dt * 18 && typeof parca === 'function') parca(KZ.x - 20, KZ.y - 6 - Math.random() * 14, -KZ.vx * 0.25, -20 - Math.random() * 30, 0.6, '#ffffff', 3 + Math.random() * 3);
    } else if (KZ.faz === 'gomul') {
      // 0–0,25 sn içeri batar · 0,25–0,8 gömülü (yığın sallanır) · 0,8–1,3 başını çıkarır · 1,3–2,0 güler · sonra sıçrayıp çıkar
      const t = KZ.t, gx = HX - 12, gy = 745;
      if (t < 0.25) { const u = sm(t / 0.25); KZ.x = kel(KZ.fx0, gx, u); KZ.y = kel(KZ.fy0, gy, u); }
      else if (t < 0.8) { KZ.x = gx; KZ.y = gy; }
      else if (t < 1.3) { KZ.x = gx; KZ.y = kel(gy, 652, sm((t - 0.8) / 0.5)); if (t - dt < 0.8) puf(gx, 610, 8, ['#ffffff', PON[3][1]], 90, 6); }
      else { KZ.x = gx; KZ.y = 652 + Math.sin((t - 1.3) * 18) * 1.5; KZ.sevinc = 1; }
      KZ.aci *= Math.exp(-dt * 6);
      if (t >= 2.05) { KZ.faz = 'cik'; KZ.t = 0; KZ.fx0 = KZ.x; KZ.fy0 = KZ.y - 40; puf(KZ.x, 640, 12, ['#ffffff', PON[4][1], PON[1][1]], 140, 7); }
    } else if (KZ.faz === 'cik') {   // yığından sıçrayıp sağda yere iner (önden, kollar havada)
      const u = sm(Math.min(1, KZ.t / 0.85));
      KZ.x = kel(KZ.fx0, CIK_X, u); KZ.y = kel(KZ.fy0 + 40, 720, u) - Math.sin(u * Math.PI) * 120;
      if (KZ.t >= 0.85) {
        KZ.x = CIK_X; bitir();
        puf(P.x, 718, 8, ['#ffffff', PON[2][1]], 80, 5);
        st.alkisBekle = 14; basPonKur();
        if (!st.sesSevinc) { st.sesSevinc = true; setTimeout(() => ses('p_yn_kaydirak_sevinc'), 600); }
        olay('yunKaydirakBitti', { x: P.x, n: st.toplanan });
        return;
      }
    } else if (KZ.faz === 'firla') {   // zıplatandan tepeye: büyük, yavaş bir yay
      const S0 = 2.2, u = Math.min(1, KZ.t / S0), e = sm(u);
      const hx = RS - 120;
      KZ.x = kel(KZ.fx0, hx, e); KZ.y = kel(KZ.fy0, TEPE_Y, e) - Math.sin(u * Math.PI) * 300;
      if (u >= 1) { KZ.x = hx; P.ucus = null; P.x = hx; P.y = TEPE_Y; P.vx = P.vy = 0; P.ground = true; P.safeX = hx; P.safeY = TEPE_Y; P.dj = true; P.f = 1; D.x = PR.x; D.y = PR.y; KZ.faz = '';
        puf(hx, TEPE_Y - 4, 8, ['#ffffff', '#d9c8f0'], 80, 5); return; }
    }
    // kamera: uçuş kamerası Feza'yı ekranın ortasına alır; kayarken P.y'yi biraz yukarı yazarak kurdele + yamaç ekrana sığar
    // (Feza'yı ve Pırıl'ı bu dosya KZ.x/KZ.y'den çizer; eşlikçiler kendi zeminlerinde yürür)
    P.x = KZ.faz === 'gomul' ? KZ.x - 240 : KZ.x; P.y = KZ.faz === 'gomul' ? KZ.y - 70 : KZ.faz === 'kay' ? KZ.y - 70 - 0.75 * Math.max(0, kurY(Math.min(KZ.x, RE)) - KZ.y) : KZ.y;   // havada kamera önden yukarı bakar (Feza ekrandan çıkmasın) P.vx = KZ.faz === 'kay' ? KZ.vx : 0; P.vy = 0; P.ground = false; P.f = KZ.faz === 'firla' ? -1 : 1;
    // Pırıl: Feza'nın arkasında-üstünde yaylı süzülür (P.ucus iken oyun Pırıl'ı çizmez; biz çizeriz)
    const hx = KZ.x - 92 * (KZ.faz === 'firla' ? -1 : 1), hy = Math.min(KZ.y, 700) - 125 + Math.sin(KZ.ft * 1.7) * 8;
    const kk = 30, dd = 2 * Math.sqrt(kk) * 0.9;
    PR.vx += (kk * (hx - PR.x) - dd * (PR.vx - (KZ.faz === 'kay' ? KZ.vx : 0))) * dt; PR.vy += (kk * (hy - PR.y) - dd * PR.vy) * dt;
    PR.x += PR.vx * dt; PR.y += PR.vy * dt;
    if (Math.abs(PR.x - KZ.x) > 260) PR.x = KZ.x - Math.sign(KZ.x - PR.x) * 260;
    D.x = PR.x; D.y = PR.y;
  }
  KZ.adim = kayAdim;

  // ── çizim yardımcıları ──
  const gor = (x0, x1) => x1 > cam.x - 60 && x0 < cam.x + (typeof VW === 'number' ? VW : 1200) / Math.max(0.5, cam.zoom || 1) + 60;
  // Tepe: yuvarlak bir yün yumağı tepesi (yalnız tırmanılan kısım); kurdelenin altı BOŞ kalır, arka plan görünür
  // Tepe: dev bir YÜN YUMAĞI tepesi. Görünüş bir kez önbellek tuvaline çizilir (küre ışığı, kalın kavisli sarımlar, tüylü kenar);
  // Feza'nın yürüdüğü yüzey aynı eğridir (görünmez basamaklar değişmedi).
  const TP = { ox: TEPE0 - 90, oy: TEPE_Y - 60, w: RS + 270 - (TEPE0 - 90), h: 742 + 20 - (TEPE_Y - 60), k: 2 };
  function tepeYol(c) {   // tepenin dış çizgisi (önbellek koordinatında)
    c.beginPath(); c.moveTo(TEPE0 - 60 - TP.ox, 742 - TP.oy);
    for (let i = 0; i < TX.length; i++) c.lineTo(TX[i] - TP.ox, TY[i] - TP.oy);
    c.bezierCurveTo(RS + 90 - TP.ox, TEPE_Y + 2 - TP.oy, RS + 150 - TP.ox, 690 - TP.oy, RS + 230 - TP.ox, 742 - TP.oy);
    c.closePath();
  }
  function tepeSprite() {
    if (ON.tepe) return ON.tepe;
    const im = tuval(TP.w * TP.k, TP.h * TP.k), c = im.getContext('2d');
    c.scale(TP.k, TP.k);
    const mx = RS - 260 - TP.ox, my = 790 - TP.oy;          // yumağın (kürenin) merkezi
    // küre ışığı: üst-sol açık, alt-sağ koyu
    const q = c.createRadialGradient(mx - 200, my - 230, 30, mx, my, 640);
    q.addColorStop(0, '#f6eefe'); q.addColorStop(0.35, '#d9c6f2'); q.addColorStop(0.75, '#b79ce0'); q.addColorStop(1, '#8e72bd');
    tepeYol(c); c.fillStyle = q; c.fill();
    // kalın, kavisli iplik sarımları (kürenin etrafında dönen elipsler; her birinin altında gölge, üstünde ışık)
    c.save(); tepeYol(c); c.clip(); c.lineCap = 'round';
    const SAR = [[-0.35, 520, 150], [-0.15, 470, 210], [0.12, 430, 120], [0.4, 520, 180], [0.75, 380, 260], [-0.7, 420, 230]];
    for (let i = 0; i < SAR.length; i++) {
      const [a, rx, ry] = SAR[i];
      c.save(); c.translate(mx, my); c.rotate(a);
      c.strokeStyle = 'rgba(100,70,150,.30)'; c.lineWidth = 13; c.beginPath(); c.ellipse(0, 4, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.strokeStyle = i % 2 ? 'rgba(236,224,250,.75)' : 'rgba(214,196,242,.85)'; c.lineWidth = 10; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -3, rx, ry, 0, Math.PI * 1.15, Math.PI * 1.7); c.stroke();
      c.restore();
    }
    // alt-sağ gölge (küre hissi)
    const q2 = c.createLinearGradient(0, TEPE_Y - TP.oy, 0, 742 - TP.oy);
    q2.addColorStop(0, 'rgba(90,60,140,0)'); q2.addColorStop(1, 'rgba(90,60,140,.28)');
    c.fillStyle = q2; c.fillRect(0, 0, TP.w, TP.h);
    c.restore();
    // tüylü kenar: dış çizgi boyunca kısa yün tüyleri
    const NK = [];
    for (let i = 0; i < TX.length; i++) NK.push([TX[i], TY[i]]);
    for (let u = 0; u <= 1; u += 0.04) { const v = 1 - u;
      NK.push([v * v * v * RS + 3 * v * v * u * (RS + 90) + 3 * v * u * u * (RS + 150) + u * u * u * (RS + 230), v * v * v * TEPE_Y + 3 * v * v * u * (TEPE_Y + 2) + 3 * v * u * u * 690 + u * u * u * 742]); }
    c.lineCap = 'round'; c.lineWidth = 3;
    for (let i = 1; i < NK.length; i++) {
      const [x0, y0] = NK[i - 1], [x1, y1] = NK[i], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L;
      for (let j = 0; j < L; j += 7) {
        const x = x0 + dx * j / L - TP.ox, y = y0 + dy * j / L - TP.oy;
        if (y > 742 - TP.oy - 6) continue;
        const l = 5 + hash(i * 13 + j) * 5, a = (hash(i * 7 + j) - 0.5) * 0.8;
        c.strokeStyle = hash(i + j * 3) < 0.5 ? '#cbb4ec' : '#e6d8f8';
        c.beginPath(); c.moveTo(x - nx * 2, y - ny * 2); c.lineTo(x + (nx * Math.cos(a) - ny * Math.sin(a)) * l, y + (ny * Math.cos(a) + nx * Math.sin(a)) * l); c.stroke();
      }
    }
    return (ON.tepe = im);
  }
  function tepeCiz() {
    if (!gor(TP.ox, TP.ox + TP.w)) return;
    g.drawImage(tepeSprite(), TP.ox, TP.oy, TP.w, TP.h);
  }
  // Kurdele: kalın, yuvarlak kesitli bir YÜN ŞERİT (örgü atkı gibi). Kesit, alttan üste daralan üst üste çizgilerle (gradyan yok);
  // üstünde iri örgü ilmekleri (V'ler) akış yönünde yavaşça kayar. Şerit havada kıvrılır, ponpon direklere asılı durur.
  const KUR_R = 14;                       // şeridin yarı kalınlığı
  const DIREK = [];                        // ponpon direkler
  for (let x = RS + 300; x < RE - 160; x += 560) DIREK.push(x);
  DIREK.push(RE - 40);
  function seritYol(a, b, dy) { g.beginPath(); g.moveTo(KX[a], KY[a] + dy); for (let i = a + 1; i <= b; i++) g.lineTo(KX[i], KY[i] + dy); }
  function direkCiz(tm) {
    for (let i = 0; i < DIREK.length; i++) {
      const x = DIREK[i]; if (!gor(x - 40, x + 40)) continue;
      const ust = kurY(x) + KUR_R + 6, k = i % PON.length;
      g.fillStyle = 'rgba(90,60,110,.2)'; g.beginPath(); g.ellipse(x, 722, 22, 5, 0, 0, TAU); g.fill();
      g.fillStyle = PON[k][2]; g.fillRect(x - 7, ust, 14, 720 - ust);   // yün sarılı direk: koyu gövde + açık ışık şeridi + sarımlar
      g.fillStyle = PON[k][1]; g.fillRect(x - 5, ust, 8, 720 - ust);
      g.fillStyle = PON[k][0]; g.fillRect(x - 3, ust, 2.5, 720 - ust);
      g.strokeStyle = PON[k][2]; g.lineWidth = 1.6;
      for (let y = ust + 10; y < 712; y += 14) { g.beginPath(); g.moveTo(x - 7, y + 3); g.lineTo(x + 7, y - 2); g.stroke(); }
      ponCiz(k, x, 714, 16, 1, 0.8);                          // dipte tombul ponpon ayak
      ponCiz((k + 2) % PON.length, x, ust - 2, 15, 1, 1);   // şeridi taşıyan ponpon
    }
  }
  function kurdeleCiz(tm) {
    const sol = cam.x - 80, sag = cam.x + VW + 80;
    let a = 0; while (a < KX.length - 1 && KX[a + 1] < sol) a++;
    let b = a; while (b < KX.length - 1 && KX[b] < sag) b++;
    if (b <= a) return;
    const R = KUR_R, oy = 7;   // şeridin ortası yüzeyin 7 birim altında (Feza üst yüzeyde oturur)
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = 'rgba(90,60,110,.12)'; g.lineWidth = 16; g.beginPath();   // yerde çok hafif gölge
    for (let i = a; i <= b; i += 2) { i === a ? g.moveTo(KX[i], 718) : g.lineTo(KX[i], 718); } g.stroke();
    // yuvarlak kesit: koyu alt → ana → açık → parlak üst
    seritYol(a, b, oy + 2); g.strokeStyle = KUR.golge; g.lineWidth = R * 2 + 2; g.stroke();
    seritYol(a, b, oy); g.strokeStyle = KUR.koyu; g.lineWidth = R * 2 - 2; g.stroke();
    seritYol(a, b, oy - 3); g.strokeStyle = KUR.ana; g.lineWidth = R * 2 - 9; g.stroke();
    seritYol(a, b, oy - 7); g.strokeStyle = '#ff9fb6'; g.lineWidth = R - 3; g.stroke();
    seritYol(a, b, oy - 10); g.strokeStyle = 'rgba(255,225,232,.8)'; g.lineWidth = 3.5; g.stroke();
    // iri örgü ilmekleri: şerit boyunca iki sıra "V" (akış yönünde yavaşça kayar)
    const adim = 22, kay = (tm * 14) % adim;
    g.lineWidth = 2.6;
    for (let sira = 0; sira < 2; sira++) {
      g.strokeStyle = sira ? 'rgba(170,50,80,.38)' : 'rgba(255,255,255,.32)';
      const ofs = sira ? oy + 4 : oy - 6, bas = KX[a] - ((KX[a] - KX[0]) % adim) + kay + sira * adim / 2;
      g.beginPath();
      for (let x = bas; x < KX[b]; x += adim) {
        const y = kurY(x) + ofs, e = kurEgim(x);
        g.moveTo(x - 5, y - 5 - e * 5); g.lineTo(x + 1, y + 1); g.lineTo(x + 7, y - 5 + e * 7);
      }
      g.stroke();
    }
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.beginPath();   // akan ışık
    const ak = (tm * 220) % 700;
    for (let i = a; i <= b; i++) { const f = (KX[i] - RS - ak) % 700; if (f > 0 && f < 110) g.lineTo(KX[i], KY[i] + oy - 10); else g.moveTo(KX[i], KY[i] + oy - 10); }
    g.stroke();
  }
  function kurdeleUcu(tm) {   // kurdelenin sonu: yukarı kıvrılıp tombul bir ponponla biten şerit ucu
    if (!gor(RE - 60, RE + 80)) return;
    const x = RE, y = kurY(RE) + 7, s2 = Math.sin(tm * 2) * 1.5;
    g.lineCap = 'round';
    g.strokeStyle = KUR.golge; g.lineWidth = KUR_R * 2 + 2; g.beginPath(); g.moveTo(x - 10, y + 2); g.quadraticCurveTo(x + 18, y + 2, x + 24, y - 16 + s2); g.stroke();
    g.strokeStyle = KUR.ana; g.lineWidth = KUR_R * 2 - 9; g.beginPath(); g.moveTo(x - 10, y - 3); g.quadraticCurveTo(x + 16, y - 3, x + 22, y - 19 + s2); g.stroke();
    ponCiz(4, x + 24, y - 24 + s2, 15, 1, 1);
  }
  function makaraCiz(tm) {   // tepedeki kurdele makarası: kurdele buradan açılıp aşağı uzanır
    const x = RS - 150, y = TEPE_Y - 39, r = 32;
    if (!gor(x - 40, x + 40)) return;
    g.fillStyle = 'rgba(90,50,110,.2)'; g.beginPath(); g.ellipse(x, TEPE_Y + 2, 36, 6, 0, 0, TAU); g.fill();
    g.fillStyle = KUR.koyu; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.fillStyle = KUR.ana; g.beginPath(); g.arc(x - 3, y - 3, r - 4, 0, TAU); g.fill();
    g.strokeStyle = KUR.koyu; g.lineWidth = 2;
    for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(x - 3, y - 3, (r - 4) * i / 4, 0.4 + st.makaraA, 4.6 + st.makaraA); g.stroke(); }
    g.fillStyle = '#f7e6c8'; g.beginPath(); g.arc(x - 3, y - 3, 7, 0, TAU); g.fill();
    g.strokeStyle = KUR.acik; g.lineWidth = 3; g.beginPath(); g.arc(x - 3, y - 3, r - 7, 3.6, 4.6); g.stroke();
  }
  function ponCiz(k, x, y, r, sx, sy) { const im = ponSprite(k), w = im.width * r / 40 * (sx || 1), h = im.height * r / 40 * (sy || 1); g.drawImage(im, x - w / 2, y - h / 2, w, h); }
  function yiginCiz(on, tm) {
    if (!gor(HX - HR - 40, HX + HR + 40)) return;
    const sy = 1 - 0.18 * st.yigin, sx = 1 + 0.1 * st.yigin;
    if (!on) { g.fillStyle = 'rgba(90,60,110,.22)'; g.beginPath(); g.ellipse(HX, 722, HR + 20, 12, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < YIGIN.length; i++) {
      const p = YIGIN[i]; if (p.on !== on) continue;
      const nef = 1 + Math.sin(tm * 1.3 + i) * 0.015;
      ponCiz(p.k, HX + p.dx * sx, 720 - p.dy * sy, 40 * p.b * nef, 1, 1);
    }
  }
  function asiliCiz(tm) {
    const hale = parlakSprite();
    for (const p of ASILI) {
      if (!gor(p.x - 40, p.x + 40)) continue;
      const y = p.y + Math.sin(tm * 1.6 + p.faz) * 5 - Math.sin((p.hop || 0) * Math.PI) * 22;
      if (!p.alindi) {
        g.globalAlpha = 0.55 + 0.2 * Math.sin(tm * 3 + p.faz); g.drawImage(hale, p.x - 34, y - 34, 68, 68); g.globalAlpha = 1;
        ponCiz(p.k, p.x, y, 17, 1, 1);
      } else if (p.pof > 0) {   // "pof": büyüyüp sönen halka
        g.globalAlpha = p.pof; g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, y, 18 + (1 - p.pof) * 30, 0, TAU); g.stroke(); g.globalAlpha = 1;
      }
    }
  }
  function ziplatCiz(tm) {
    if (!gor(ZX - 80, ZX + 80)) return;
    const o = ZIP, sy = 1 - o.ez, sx = 1 + o.ez * 0.6;
    g.globalAlpha = 0.35 + 0.15 * Math.sin(tm * 2.4); g.drawImage(parlakSprite(), ZX - 80, 650 - 80, 160, 160); g.globalAlpha = 1;
    g.fillStyle = 'rgba(80,60,110,.22)'; g.beginPath(); g.ellipse(ZX, 722, 58 * sx, 9, 0, 0, TAU); g.fill();
    ponCiz(1, ZX, 720 - 40 * sy + 6, 58, sx, sy);
    ponCiz(4, ZX + 4, 720 - 76 * sy + 6, 20, sx, sy);   // tepesinde minik pembe ponpon (bunun zıplattığı anlaşılsın)
  }
  function fezaCiz(tm) {
    if (typeof fezaCizPoz !== 'function') return;
    try {
      if (KZ.faz === 'cik' || KZ.faz === 'firla') { fezaCizPoz(g, KZ.x, KZ.y, KZ.faz === 'firla' ? -1 : 1, 'sevinc', KZ.ft); return; }
      FZ_O.aci = KZ.aci; FZ_O.vy = KZ.yer ? 0 : KZ.vy * 0.4; FZ_O.ruzgar = KZ.faz === 'gomul' ? 0.3 : sin(0.5 + KZ.vx / 900, 0.5, 1); FZ_O.sevinc = KZ.sevinc;
      // ezilme (iniş, ez>0) / uzama (zıplayış ez<0, havada yükselirken) ; takla gövdenin ortasından
      const uz = !KZ.yer && KZ.vy < 0 ? sin(-KZ.vy / 900, 0, 0.6) * 0.08 : 0;
      const sx = 1 + 0.09 * KZ.ez - uz, sy = 1 - 0.11 * KZ.ez + uz * 1.3;
      if (KZ.taklaV) FZ_O.sevinc = 1;
      g.save(); g.translate(KZ.x, KZ.y);
      if (KZ.takla) { g.translate(0, -30); g.rotate(KZ.takla); g.translate(0, 30); }
      g.scale(sx, sy);
      fezaCizPoz(g, 0, 0, 1, 'kayma', KZ.ft, null, FZ_O);
      g.restore();
    } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('kaydirak15.feza', e); }
  }
  // hız hissi: Feza'nın arkasında kurdelenin üstünde akan ışık çizgileri (hızla uzar)
  function hizCizgi(tm) {
    const h = sin((KZ.vx - 320) / 260, 0, 1); if (h <= 0.02) return;
    g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const kay = ((KZ.ft * 900 + i * 47) % 160), x1 = KZ.x - 30 - kay - i * 22, x0 = x1 - 30 - 50 * h;
      if (x0 < RS - 100) continue;
      g.globalAlpha = (0.55 - kay / 400) * h; g.strokeStyle = i % 2 ? '#ffffff' : '#fff1d6'; g.lineWidth = 2.5;
      const ox = -10 - i * 8;
      g.beginPath(); g.moveTo(x0, kurY(x0) + ox); g.lineTo(x1, kurY(x1) + ox); g.stroke();
    }
    g.globalAlpha = 1;
  }
  // yığından çıkınca Feza'nın başında bir ponpon kalır: yaylı sallanır, zıplayınca ya da biraz sonra "pof" diye düşer
  const BP = { var: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, dus: false, k: 4, ez: 0 };
  function basPonKur() { BP.var = true; BP.t = 0; BP.dus = false; BP.x = P.x; BP.y = P.y - 84; BP.vx = BP.vy = 0; BP.ez = 0.5; }
  function basPonAdim(dt) {
    if (!BP.var) return;
    BP.t += dt; BP.ez *= Math.exp(-dt * 5);
    if (!BP.dus) {
      const px = P.rx ?? P.x, py = P.ry ?? P.y, hx = px + (P.f || 1) * 2, hy = py - 75;
      BP.vx += (260 * (hx - BP.x) - 16 * BP.vx) * dt; BP.vy += (260 * (hy - BP.y) - 16 * BP.vy) * dt;
      BP.x += BP.vx * dt; BP.y += BP.vy * dt;
      if (Math.abs(BP.x - hx) > 40 || Math.abs(BP.y - hy) > 40) { BP.x = hx; BP.y = hy; }
      if ((P.vy < -300 && !P.ground) || BP.t > 7 || P.ucus) { BP.dus = true; BP.vx = -(P.f || 1) * 90; BP.vy = -260; BP.t = 0; mz('pof', { n: 5 }); }
    } else {
      BP.vy += 1300 * dt; BP.x += BP.vx * dt; BP.y += BP.vy * dt;
      if (BP.y > 706) { BP.y = 706; BP.vy = -BP.vy * 0.45; BP.vx *= 0.7; BP.ez = 0.6; }
      if (BP.t > 1.3) { BP.var = false; puf(BP.x, BP.y, 8, ['#ffffff', PON[BP.k][1]], 90, 5); }
    }
  }
  function basPonCiz() {
    if (!BP.var || !gor(BP.x - 30, BP.x + 30)) return;
    ponCiz(BP.k, BP.x, BP.y, 10, 1 + 0.25 * BP.ez, 1 - 0.25 * BP.ez);
  }
  // kuzular için (KUZU durağı isterse): yığına düşen kuzu "pof" yapar
  function kuzuPof(x, y) { st.yigin = Math.max(st.yigin, 0.5); puf(x, (y || 680) - 20, 10, ['#ffffff', PON[0][1], PON[1][1]], 140, 6); mz('pof', { n: 3 }); mz('mee', { n: Math.floor(Math.random() * 3) }); }
  function pirilCiz() {
    if (typeof pirilCizPoz !== 'function') return;
    try { pirilCizPoz(g, PR.x, PR.y, 1, 'ucus', KZ.ft); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('kaydirak15.piril', e); }
  }

  // ── durak kaydı ──
  YUN15.durak({
    ad: 'kaydirak', x0: 1280, x1: 1480,
    adim(dt) {
      st.tm += dt;
      st.yiginV += (-140 * st.yigin - 6 * st.yiginV) * dt; st.yigin += st.yiginV * dt;
      if (Math.abs(st.yigin) < 0.002 && Math.abs(st.yiginV) < 0.01) st.yigin = st.yiginV = 0;
      for (const p of ASILI) { if (p.pof > 0) p.pof = Math.max(0, p.pof - dt * 2.2); if (p.hop > 0) p.hop = Math.max(0, p.hop - dt * 2); }
      st.makaraA += st.makaraV * dt; st.makaraV *= Math.exp(-dt * 2.5);
      if (DURUM !== 'oyun') return;
      // tepeden kurdeleye adım: kayış başlar
      if (!P.ucus && !(P.fade > 0)) {
        if (P.ground && P.x >= RS - 96 && P.x < RS + 80 && P.y <= TEPE_Y + 4) basla(P.x, kurY(P.x), 0);
        else if (!P.ground && P.vy > 0 && P.x > RS && P.x < RE - 300) { const ys = kurY(P.x); if (P.y >= ys - 4 && P.y <= ys + 22) basla(P.x, ys, 0); }
      }
      // Pırıl'ın cümleleri: yaklaşınca bir kez; 20 sn tepeye çıkmazsa bir yardım
      if (!st.sesKay && P.x > 1279 * T && P.x < RS) { st.sesKay = true; ses('p_yn_kaydirak_kay'); }
      if (st.sesKay && !st.kayis && !st.sesYardim && P.x > 1278 * T && P.x < RS + 200) { st.yakinT += dt; if (st.yakinT > 20) { st.sesYardim = true; ses('p_yn_kaydirak_yardim'); } }
      bilboAdim(dt);
      basPonAdim(dt);
      // Babaanne yetişince alkışlar
      if (st.alkisBekle > 0) {
        st.alkisBekle -= dt;
        if (window.BABAANNE15 && !P.ucus && Math.abs(BABAANNE15.st.x - P.x) < 300 && Math.abs(BABAANNE15.st.vx) < 120) { BABAANNE15.poz('alkis', 3.2); st.alkisBekle = 0; }
      }
    },
    cizArka(tm) {
      if (!gor(TEPE0 - 80, RE + 40)) return;
      tepeCiz(); direkCiz(tm); kurdeleCiz(tm); kurdeleUcu(tm); makaraCiz(tm);   // kurdele makaranın altından açılır (basamaksız)
    },
    ciz(tm) {
      yiginCiz(false, tm);
      if (P.ucus === KZ && KZ.faz === 'gomul' && KZ.y < 728) { g.save(); g.beginPath(); g.rect(HX - 200, 380, 400, 338); g.clip(); fezaCiz(tm); g.restore(); }   // tamamen gömülüyken hiç görünmez
      bilboCiz(tm, 'yigin');   // yığından başını çıkaran Bilbo (gövdesi ön ponponların arkasında)
      yiginCiz(true, tm);
      ziplatCiz(tm);
      asiliCiz(tm);
      bilboCiz(tm, 'kay');
    },
    // dokununca tepki: yığın sallanıp ponpon tüyü saçar, zıplatan ezilip "boing" der, makara döner, asılı ponpon hoplar (hiçbir şeyi ilerletmez)
    dokun(x, y) {
      if (P.ucus) return false;   // kayarken her dokunuş hoplatmaya gider (yutma)
      if (Math.abs(x - HX) < HR && y > 720 - HH - 30 && y < 735) { st.yigin = Math.max(st.yigin, 0.55); puf(x, y, 8, ['#ffffff', PON[(x | 0) % 6][1]], 120, 6); mz('pof', { n: (x | 0) % 8 }); return true; }
      if (Math.abs(x - ZX) < 70 && y > 620 && y < 735) { ZIP.ez = 0.35; ZIP.ezV = -2; mz('zip', { g: 0.4 }); return true; }
      if (Math.hypot(x - (RS - 150), y - (TEPE_Y - 39)) < 45) { st.makaraV = 7; mz('pit', { n: 4 }); return true; }
      for (const p of ASILI) if (!p.alindi && Math.hypot(x - p.x, y - p.y) < 40) { p.hop = 1; mz('pof', { n: p.k }); return true; }
      return false;
    },
    cizOn(tm) {
      basPonCiz();
      if (P.ucus !== KZ) return;
      if (KZ.faz === 'kay') hizCizgi(tm);
      if (KZ.faz !== 'gomul') fezaCiz(tm);
      pirilCiz();
    }
  });
  // test kancası
  window.KAYDIRAK15 = { st, KZ, BB, BP, RS, RE, HX, HR, ZX, kurY, yiginUst, kuzuPof, basla: () => basla(RS, kurY(RS), 0) };
})();
