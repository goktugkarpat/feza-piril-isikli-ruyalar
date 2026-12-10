/* tepki15.js — Bölüm 15 (Babaannemin Yün Ülkesi): "eğlence" katmanı (sahibi: b15-tepki; BOLUM15.md §C4 "Genel tepkiler").
   Ebeveynin isteği: "oynanış çok eğlenceli olsun" → rüyanın her anında çocuğun elinin altında eğlenceli bir şey olsun.
   1) Karakterlere dokununca TEPKİ MERDİVENİ (aynı karaktere 4 sn içinde yeniden dokununca tepki büyür; 5. dokunuş gizli sürpriz):
        Feza:     hop → yüksek hop → ta-da → yeleğini Babaanne'ye gösterip döner → (gizli) sepetten uçan yumak kafasına şapka olur
        Bilbo:    hav → silkelen → davet → kuyruk kovala → (gizli) sırt üstü yuvarlanır, lif saçar
        Babaanne: tıkır tıkır örer → yumak gösterir → öpücük → kahkaha → (gizli) ipten kalp örer, kalp pof diye dağılır
      Pırıl (takla / sevinç) ve peşteki kuzular (KZ15.tepki) da tepki verir. Dokunuş YALNIZ Feza'da yutulur; ötekiler tepki verip
      false döner (çocuk yürümek için parmağını Bilbo'ya bastığında Feza yine yürür). Bir etkinlik karakteri devralmışsa karışmaz.
   2) Yol boyu toplanabilir PONPONLAR: havada yay çizen 3–5'li diziler. Feza değince "pof" + yükselen nota, ponpon Babaanne'nin
      sepetine süzülür (V15.sepet artar, BABAANNE15.sepetHop). Dizi bitince ödül sırayla: ponpon treni (ponponlar sıraya girip
      tek tek sepete hoplar) → Bilbo sevinci → ponpon yağmuru. Sayaç/yazı yok.
   3) Küçük sürprizler (her biri bir kez, aynı anda tek): kaçak düğme (Bilbo'nun ÖNÜNDEN fırlar, Bilbo sağda kovalar), pamuk
      mantar-minderler ("gıy"), ponpon ağaçtan sarkan bükümlü ip salıncak, yün top ailesi, sepetten fırlayan yumak.
   4) window.YN15ovgu(): durakların ortak, seyrek ve çeşitli övgüsü (§C6).
   Görsel: ponpon, yumak, pamuk ve ip window.YD15 ile (yoksa eski çizim). Zamanlama oyun saatiyle (setTimeout yok).
   Yalnız BOLUM_NO===15 iken iş yapar. Karede yeni nesne/renk dizesi üretilmez (sabit havuzlar, hazır renkler); ekran dışı çizilmez;
   gradyan yalnız önbellekte.

   SES15 — yeni Pırıl cümleleri (ses.js'e b15-koord ekler; kayıt yoksa sessizce geçilir):
     p_yn_ovgu1  "Ne güzel oldu!"
     p_yn_ovgu2  "Vay be, harika!"
     p_yn_ovgu3  "Babaanne çok sevindi!"
     p_yn_ovgu4  "Bilbo da bayıldı!"
     p_yn_tren   "Ponpon treni! Çuf çuf, sepete!"
     p_yn_sapka  "Yumak şapka oldu! Ne komik!"
     p_yn_kalp   "Babaanne ipten kalp ördü!"
*/
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const ZEMIN = 720;
  const sut = c => c * T + T / 2;
  const PI2 = Math.PI * 2;
  const yumusak = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ses = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} };
  const gorunur = (x, pay) => { const vw = typeof VW === 'number' ? VW : 1400; return x > cam.x - pay && x < cam.x + vw + pay; };
  const oyunda = () => typeof DURUM !== 'undefined' && DURUM === 'oyun';
  const parilti = (x, y, n, renkler) => { try { if (typeof burst === 'function') burst(x, y, n || 5, renkler || PAR_BEYAZ, 90, .55, 5); } catch (e) {} };
  const YD = () => window.YD15 || null;   // varlığı çağrı anında denetlenir (yükleme sırasına güvenilmez)
  // lif pofu (YD15'in 48'lik ortak havuzu); kütüphane yoksa motorun ışıltısı
  const pof = (x, y, renk, n, guc) => { const Y = YD(); if (Y) { try { Y.pof(x, y, renk, n, guc); } catch (e) {} } else parilti(x, y, Math.min(5, n || 3)); };
  const soyle = k => { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k] && typeof SES.soyle === 'function') { SES.soyle(k); return true; } } catch (e) {} return false; };
  const hata = (ad, e) => { try { if (typeof omHataBildir === 'function') omHataBildir('tepki15.' + ad, e); } catch (e2) {} };
  const babaanne = () => (window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null);
  const bilbo = () => (window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null);

  // Sıcak pastel renkler (yün dünyasıyla aynı aile)
  const RENK = ['#f4a58f', '#8fd6b4', '#b9a2e6', '#f2c45e', '#f59bbd', '#8cc8ee'];
  const koyu = (hex, k) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r * (1 - k)) + ',' + Math.round(gg * (1 - k)) + ',' + Math.round(b * (1 - k)) + ')'; };
  const acik = (hex, k) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r + (255 - r) * k) + ',' + Math.round(gg + (255 - gg) * k) + ',' + Math.round(b + (255 - b) * k) + ')'; };
  // ışıltı renk dizileri yüklemede bir kez (olay anında yeni dizi kurulmaz)
  const PAR_BEYAZ = ['#fff6d8', '#ffd6f2', '#ffffff'];
  const PAR_RENK = RENK.map(r => [r, '#ffffff', acik(r, .5)]);
  const PAR_BILBO = ['#ffe9b0', '#ffffff', '#8cc8ee'], PAR_BABA = ['#ffd6e0', '#ffffff', '#f59bbd'], PAR_KALP = ['#ff8fb8', '#ffffff', '#ffd0e0'];
  const GOLGE = 'rgb(90,60,70)';   // yer gölgeleri: renk sabit, koyuluk globalAlpha ile (karede dize birleştirme yok)

  const SAY = { ponpon: 0, dizi: 0, tren: 0, mantar: 0, salincak: 0, dugme: 0, aile: 0, firla: 0, sapka: 0, kalp: 0, ovgu: 0 };   // test sayaçları (olay anında)
  // ── küçük zamanlayıcı: oyun saatiyle (rüya duraklayınca o da durur; setTimeout yok) ──
  let t = 0;
  const ZAMAN = [];   // {t, fn} — yalnız olay anında eklenir
  const zamanla = (sn, fn) => { ZAMAN.push({ t: t + sn, fn }); };
  function zamanAdim() {
    for (let i = ZAMAN.length - 1; i >= 0; i--) {
      if (ZAMAN[i].t > t) continue;
      const z = ZAMAN[i]; ZAMAN.splice(i, 1);
      try { z.fn(); } catch (e) { hata('zaman', e); }
    }
  }

  // ══════════ Ponpon çizimi: YD15.ponpon (yoksa eski önbellekli ponpon) ══════════
  const PP_R = 17, PP_OLC = 3, PP_BOY = Math.ceil((PP_R + 8) * 2 * PP_OLC);
  const PP_IM = [];
  function ponponResmiEski(i) {   // YD15 yokken: renk başına bir kez çizilen sade ponpon (gradyan yalnız burada)
    if (PP_IM[i]) return PP_IM[i];
    const cv2 = document.createElement('canvas'); cv2.width = cv2.height = PP_BOY;
    const c = cv2.getContext('2d'); c.scale(PP_OLC, PP_OLC); c.translate(PP_BOY / PP_OLC / 2, PP_BOY / PP_OLC / 2);
    const R = PP_R, col = RENK[i];
    for (let k = 0; k < 18; k++) {   // tüylü kenar: küçük tombul kabarıklar
      const a = k / 18 * PI2 + (k % 2) * .12, rr = R * (.86 + (k % 3) * .05);
      c.fillStyle = Math.sin(a) > .2 ? koyu(col, .16) : col;
      c.beginPath(); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, R * .3, 0, PI2); c.fill();
    }
    const gr = c.createRadialGradient(R * .3, -R * .4, R * .1, 0, 0, R * 1.05);   // ışık sağ üstten (mat; parlak benek yok)
    gr.addColorStop(0, acik(col, .3)); gr.addColorStop(.55, col); gr.addColorStop(1, koyu(col, .18));
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, R * .92, 0, PI2); c.fill();
    c.strokeStyle = acik(col, .4); c.lineWidth = 1.1; c.lineCap = 'round';
    for (let k = 0; k < 7; k++) { const a = k * 2.3, rr = R * (.3 + (k % 3) * .18); c.beginPath(); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, R * .22, a, a + 1.6); c.stroke(); }
    PP_IM[i] = cv2; return cv2;
  }
  const PO = { sx: 1, sy: 1, don: 0, hale: 1 };   // YD15.ponpon seçenekleri (karede yeniden kullanılır)
  // ponpon çiz: (x,y) merkez, olcek, ezilme (sx, sy). Ezilen ponponun lifleri yanlara taşar (hale > 1).
  function ponponCiz(x, y, renk, olc, sx, sy) {
    const Y = YD();
    if (Y) { PO.sx = sx; PO.sy = sy; PO.don = 0; PO.hale = sx > 1.12 ? 1 + (sx - 1) * 2 : 1; Y.ponpon(g, x, y, 18 * olc, RENK[renk], PO); return; }
    const im = ponponResmiEski(renk), b = PP_BOY / PP_OLC * olc;
    g.drawImage(im, x - b * sx / 2, y - b * sy / 2, b * sx, b * sy);
  }
  // yumak çiz (YD15; yoksa düz top + sarım çizgileri). o: YD15.yumak seçenekleri (çağıranın sabit nesnesi)
  function yumakCiz(x, y, r, renk, o, koyuRenk) {
    const Y = YD();
    if (Y) { Y.yumak(g, x, y, r, renk, o); return; }
    g.fillStyle = renk; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fill();
    g.strokeStyle = koyuRenk || GOLGE; g.globalAlpha = .45; g.lineWidth = Math.max(1, r * .1);
    const d = o && o.don || 0;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x, y, r * .85, r * (.3 + k * .22), d + k * .9, 0, PI2); g.stroke(); }
    g.globalAlpha = 1;
  }
  // bükümlü ip (YD15; yoksa düz çizgi)
  function ipCiz(x0, y0, cx, cy, x1, y1, kalin, renk, o) {
    const Y = YD();
    if (Y) { Y.ip(g, x0, y0, cx, cy, x1, y1, kalin, renk, o); return; }
    g.strokeStyle = renk; g.lineWidth = kalin; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
  }

  // ══════════ Sepet: yeri, sayaç, hop ══════════
  if (typeof V15 !== 'undefined' && V15) V15.sepet = V15.sepet || 0;   // §C6: sepete giren ponpon/yumak sayısı (Babaanne'nin sepeti dolar)
  const HEDEF = { x: 0, y: 0, yon: 1 };
  function sepetYeri() {
    const B = babaanne();
    if (B) {
      HEDEF.yon = B.yon || 1;
      const sx = BABAANNE15.sepetX, sy = BABAANNE15.sepetY;   // son çizimdeki sepet (babaanne15.js yazar)
      if (Number.isFinite(sx) && Number.isFinite(sy) && Math.abs(sx - B.x) < 70 && sy > B.y - 120 && sy < B.y + 10) { HEDEF.x = sx; HEDEF.y = sy - 8; }
      else { HEDEF.x = B.x + HEDEF.yon * 16; HEDEF.y = B.y - 50; }   // kol sepeti önde kalan elde, bel hizasında
    } else { HEDEF.x = P.x; HEDEF.y = P.y - 120; HEDEF.yon = P.f || 1; }
    return HEDEF;
  }
  // Ponpon/yumak sepete girdi: sayaç + sepet yaylanır + minik lif pofu
  function sepeteGirdi(renk, x, y) {
    if (typeof V15 !== 'undefined' && V15) V15.sepet = (V15.sepet || 0) + 1;
    try { if (window.BABAANNE15 && typeof BABAANNE15.sepetHop === 'function') BABAANNE15.sepetHop(renk); } catch (e) { hata('sepetHop', e); }
    pof(x, y, renk, 3, .45);
  }
  // (x0,y0) → sepet: önden, alçak yay (Babaanne'nin yüzünden geçmez). Sonuç YAY'a yazılır.
  const YAY = { x: 0, y: 0 };
  function sepeteYay(x0, y0, u) {
    const h = sepetYeri(), tx = h.x, ty = h.y, cx = (x0 + tx) / 2 + h.yon * 50, cy = Math.min(y0 - 50, ty - 30);
    YAY.x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * tx;
    YAY.y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * ty;
    return YAY;
  }

  // ══════════ 2) Yol boyu ponpon dizileri ══════════
  // [baş sütunu, adet, tepe yüksekliği (zeminden; ~150 zıplamayla, ~110 yürüyerek kafayla değer)]
  // Duraklarla çakışmayan boş yerler. KAYDIRAK, BALON ve FINAL'de YOK.
  const DIZI_TANIM = [
    [263, 4, 150], [330, 5, 160], [383, 4, 150], [438, 3, 120],
    [528, 4, 155], [646, 5, 165], [671, 3, 130], [928, 4, 150], [1004, 4, 150], [1050, 5, 160], [1262, 4, 150]
  ];
  const DIZILER = [], PONPON = [];
  DIZI_TANIM.forEach(([c0, n, h], di) => {
    const d = { i: di, n, kalan: n, bitti: false, sevT: 0 };
    DIZILER.push(d);
    for (let k = 0; k < n; k++) {
      const u = n === 1 ? .5 : k / (n - 1);
      const x = sut(c0) + k * 52;
      const yuk = 62 + (h - 62) * Math.sin(u * Math.PI);   // uçlar yürürken alınır, tepe zıplayınca
      PONPON.push({ d, x, y: ZEMIN - yuk, renk: (di + k) % RENK.length, faz: di * 1.3 + k * .9,
        durum: 0,           // 0 havada, 1 hazırlık (ezilme), 2 sepete uçuyor, 3 bitti
        t: 0, x0: 0, y0: 0, ez: 0, ezV: 0 });
    }
  });
  let notaN = 0, notaT = 9, yagmurT = 0, kutlamaSira = 0, renkKatki = 0;

  // ponpon yağmuru havuzu (12 tane, yeniden kullanılır)
  const YAGMUR = [];
  for (let k = 0; k < 12; k++) YAGMUR.push({ aktif: false, x: 0, y: 0, vx: 0, vy: 0, r: 0, renk: 0, don: 0, t: 0 });
  function yagmurBaslat(x) {
    let k = 0;
    for (const p of YAGMUR) {   // sıralı yerleşim (rastgele değil): her seferinde aynı güzel dağılım
      p.aktif = true; p.t = 0; p.x = x + (k - 5.5) * 26 + ((k * 7) % 5 - 2) * 4; p.y = cam.y - 30 - ((k * 5) % 7) * 18;
      p.vx = ((k * 3) % 5 - 2) * 8; p.vy = 60 + ((k * 4) % 6) * 10; p.r = .45 + ((k * 2) % 4) * .07; p.renk = k % RENK.length; p.don = 0; k++;
    }
    yagmurT = 2.6;
  }

  // ── Ponpon treni: dizi bitince ponponlar havada sıraya girer, "çuf çuf" dalgalanır, sonra tek tek sepete hoplar ──
  const TREN_N = 6;
  const TREN = { aktif: false, t: 0, yon: 1, varan: 0, ilk: true, P: [] };
  for (let k = 0; k < TREN_N; k++) TREN.P.push({ durum: 0, t: 0, x: 0, y: 0, x0: 0, y0: 0, renk: (k + 2) % RENK.length, ez: 0, ezV: 0 });
  // durum: 0 yok, 1 beliriyor, 2 sırada (çuf çuf), 3 sepete hopluyor, 4 vardı
  function trenBaslat() {
    const B = babaanne();
    if (TREN.aktif || !B || B.sahip || !gorunur(B.x, -40)) return false;
    TREN.aktif = true; TREN.t = 0; TREN.varan = 0; SAY.tren++;
    const y = P.y - 175;   // başların üstünde (kimsenin yüzünü kapatmaz)
    for (let k = 0; k < TREN_N; k++) { const p = TREN.P[k]; p.durum = 0; p.t = 0; p.x = P.x + 24 + k * 30; p.y = y; p.ez = 0; p.ezV = 0; }
    if (TREN.ilk) { TREN.ilk = false; soyle('p_yn_tren'); }
    return true;
  }
  function trenAdim(dt) {
    if (!TREN.aktif) return;
    TREN.t += dt;
    const tt = TREN.t;
    for (let k = 0; k < TREN_N; k++) {
      const p = TREN.P[k];
      p.ezV += (-p.ez * 240 - p.ezV * 14) * dt; p.ez += p.ezV * dt;   // ortak yay kalıbı
      if (p.durum === 0 && tt > k * .07) {   // sırayla "pıt" diye belirir
        p.durum = 1; p.t = 0; p.ez = -.35; ses('pit', { n: k });
        if (k === 0 || k === TREN_N - 1) parilti(p.x, p.y, 3, PAR_RENK[p.renk]);
      } else if (p.durum === 1) { p.t += dt; if (p.t > .22) p.durum = 2; }
      else if (p.durum === 2) {
        // çuf çuf: baştan sona dalga gibi hoplar
        const w = tt - .55 - k * .09;
        if (w > 0 && w < .1 && p.ez > -.05) p.ezV -= 7;
        if (tt > 1.25 + k * .17) { p.durum = 3; p.t = 0; p.x0 = p.x; p.y0 = p.y; ses('zip', { g: .2 + k * .04 }); }
      } else if (p.durum === 3) {
        p.t += dt / .62;
        const q = sepeteYay(p.x0, p.y0, yumusak(Math.min(1, p.t)));
        p.x = q.x; p.y = q.y;
        if (p.t >= 1) {
          p.durum = 4; TREN.varan++;
          sepeteGirdi(RENK[p.renk], p.x, p.y);
          ses('pof', { n: 2 + k });   // yükselen notalar: do-re-mi…
        }
      }
    }
    if (TREN.varan >= TREN_N || tt > 6) {
      TREN.aktif = false;
      const B = babaanne();
      if (B && !B.sahip) try { BABAANNE15.poz('alkis', 1.2, BA_OPT_MUTLU); } catch (e) {}
    }
  }
  function trenCiz() {
    if (!TREN.aktif) return;
    for (let k = 0; k < TREN_N; k++) {
      const p = TREN.P[k];
      if (p.durum === 0 || p.durum === 4 || !gorunur(p.x, 40)) continue;
      let olc = .62, y = p.y;
      if (p.durum === 1) olc *= yumusak(p.t / .22) * 1.1;
      if (p.durum === 3) olc *= 1 - .35 * yumusak(p.t);
      // sıradayken vagonları bağlayan ince ip
      if (p.durum === 2 && k > 0 && TREN.P[k - 1].durum === 2) {
        const q = TREN.P[k - 1];
        ipCiz(q.x + 8, q.y + 2, (q.x + p.x) / 2, q.y + 9, p.x - 8, p.y + 2, 1.6, RENK[p.renk], null);
      }
      const ez = p.ez;
      ponponCiz(p.x, y - ez * 8, p.renk, olc, 1 + ez * .45, 1 - ez * .4);
    }
  }
  function trenDokun(x, y) {
    if (!TREN.aktif) return false;
    for (const p of TREN.P) if (p.durum === 2 && Math.hypot(x - p.x, y - p.y) < 22) { p.ezV -= 9; ses('pit', { n: 6 }); return true; }
    return false;
  }

  // ── Bilbo sevinci (dizi ödülü): zıplar, sonra iki kez havlar ──
  function bilboSevin() {
    const B = bilbo();
    if (!B || B.sahip || Math.abs(B.x - P.x) > 500) return false;
    try { BILBO15.poz('zipla', .7); } catch (e) {}
    zamanla(.65, () => { const b = bilbo(); if (b && !b.sahip) { try { BILBO15.poz('havla', 1); } catch (e) {} ses('hav', { kez: 2 }); } });
    return true;
  }

  const KUTLAMA = ['tren', 'bilbo', 'yagmur'];   // sıralı (rastgele değil): ilk seferde en komiği
  function diziBitti(d) {
    d.bitti = true; d.sevT = 1; SAY.dizi++;
    let tur = KUTLAMA[kutlamaSira++ % KUTLAMA.length];
    if (tur === 'tren' && !trenBaslat()) tur = 'bilbo';
    if (tur === 'bilbo' && !bilboSevin()) tur = 'yagmur';
    if (tur === 'yagmur') yagmurBaslat(P.x + (P.f || 1) * 60);
    // renk katkısı: rüya boyunca en çok iki kez, yalnız yer varsa
    if (renkKatki < 2 && (d.i === 2 || d.i === 8) && typeof V15 !== 'undefined') {
      V15.renkler = V15.renkler || [];
      const r = RENK[(d.i + 1) % RENK.length];
      if (V15.renkler.length < 6 && V15.renkler.indexOf(r) < 0) { V15.renkler.push(r); renkKatki++; }
    }
    window.YN15ovgu();
  }

  function ponponAdim(dt) {
    notaT += dt; if (notaT > 2.2) notaN = 0;
    const px = P.x, py = P.y;
    for (const p of PONPON) {
      if (p.durum === 3) continue;
      p.ezV += (-p.ez * 220 - p.ezV * 9) * dt; p.ez += p.ezV * dt;   // dokunulan/çarpılan ponpon yaylanır
      if (p.durum === 0) {
        if (Math.abs(p.x - px) > 600) continue;
        // Feza'nın gövdesi (ayak → baş ~86 birim) ponpona değdi mi
        const dx = p.x - px;
        if (Math.abs(dx) < 38 && p.y > py - 106 && p.y < py + 16 && !P.ucus) {
          p.durum = 1; p.t = 0; p.ez = .35; p.ezV = 0; SAY.ponpon++;
          if (notaT < 2.2) notaN = Math.min(7, notaN + 1); else notaN = 0;
          notaT = 0;
          ses('pof', { n: notaN });
          parilti(p.x, p.y, 5, PAR_RENK[p.renk]);
        }
      } else if (p.durum === 1) {        // hazırlık: ezilip kabarır (0,12 sn), sonra sepete fırlar
        p.t += dt;
        if (p.t > .12) { p.durum = 2; p.t = 0; p.x0 = p.x; p.y0 = p.y; }
      } else if (p.durum === 2) {        // sepete süzülür: yukarı yay, yavaşlayarak oturur, küçülür
        p.t += dt / .75;
        const q = sepeteYay(p.x0, p.y0, yumusak(Math.min(1, p.t)));
        p.x = q.x; p.y = q.y;
        if (p.t >= 1) {
          p.durum = 3; p.d.kalan--;
          sepeteGirdi(RENK[p.renk], p.x, p.y);
          if (p.d.kalan <= 0 && !p.d.bitti) diziBitti(p.d);
        }
      }
    }
    for (const d of DIZILER) if (d.sevT > 0) d.sevT = Math.max(0, d.sevT - dt);
    if (yagmurT > 0) {
      yagmurT -= dt;
      for (const p of YAGMUR) {
        if (!p.aktif) continue;
        p.t += dt; p.vy = Math.min(150, p.vy + 90 * dt); p.x += (p.vx + Math.sin(p.t * 3 + p.renk) * 24) * dt; p.y += p.vy * dt; p.don += dt * 2;
        if (p.y > ZEMIN - 10 || yagmurT <= 0) { p.aktif = false; if (p.y > ZEMIN - 14) parilti(p.x, ZEMIN - 12, 2, PAR_RENK[p.renk]); }
      }
    }
  }

  function ponponCizHepsi(tm, uctu) {
    for (const p of PONPON) {
      if (p.durum === 3) continue;
      // uçan ponpon Feza'dan ayrılana dek karakterlerin ARKASINDA çizilir (Feza'nın yüzünü kapatmasın)
      const onde = p.durum === 2 && p.t > .35;
      if (onde !== uctu) continue;
      if (!gorunur(p.x, 60)) continue;
      const nefes = Math.sin(tm * 2.1 + p.faz);
      const y = p.y + (p.durum === 0 ? nefes * 4 : 0);
      let sx = 1 + p.ez * .5 + nefes * .03, sy = 1 - p.ez * .45 - nefes * .03, olc = 1;
      if (p.durum === 1) { const u = p.t / .12; sx = 1 + .3 * (1 - u) - .1 * u; sy = 1 - .3 * (1 - u) + .2 * u; }
      if (p.durum === 2) { olc = 1 - .55 * yumusak(Math.min(1, p.t)); const sp = Math.sin(Math.min(1, p.t) * Math.PI); sx = 1 - .12 * sp; sy = 1 + .14 * sp; }
      if (p.durum === 0) {   // yerdeki soluk gölge: yüksekliği okutur
        const yuk = ZEMIN - y;
        g.globalAlpha = Math.max(.05, .16 - yuk * .0006); g.fillStyle = GOLGE;
        g.beginPath(); g.ellipse(p.x, ZEMIN - 3, 13 - yuk * .02, 3.5, 0, 0, PI2); g.fill(); g.globalAlpha = 1;
      }
      ponponCiz(p.x, y, p.renk, olc * 1.15, sx, sy);
    }
    if (uctu && yagmurT > 0) for (const p of YAGMUR) {
      if (!p.aktif || !gorunur(p.x, 40)) continue;
      const sw = Math.sin(p.don * 2) * .08;
      ponponCiz(p.x, p.y, p.renk, p.r, 1 + sw, 1 - sw);
    }
  }

  // ══════════ 1) Karakterlere dokununca: tepki merdiveni ══════════
  const MERDIVEN_SN = 4;   // bu süre içinde aynı karaktere yeniden dokununca bir basamak çıkılır
  const TP = { fz: { n: 0, t: -99 }, bi: { n: 0, t: -99 }, ba: { n: 0, t: -99 }, pirilI: 0, son: 0 };
  // 0..4 basamak; çok hızlı çift dokunuşu (0,3 sn) yok sayar → -1
  function basamak(m) {
    if (t - m.t < .3) return -1;
    m.n = t - m.t < MERDIVEN_SN ? m.n + 1 : 1; m.t = t;
    return (m.n - 1) % 5;
  }
  const CHEER_O = { x: 0, y: 0 };            // Feza'nın sevinçte baktığı nokta (yeniden kullanılır)
  const GOSTER = { t: 9, faz: 0 };           // yelek gösterisi: önce Babaanne'ye döner, sonra öne
  const HALKA = { t: 9 };                    // yelek gösterisinde gövdenin çevresinde dönen ışıltı halkası
  function fezaSevin(x, y, dir) {
    CHEER_O.x = x; CHEER_O.y = y;
    P.a_cheerT = .6; P.a_cheerO = CHEER_O; P.a_cheerDir = dir; P.a_sit = 0; P.a_act = '';
  }
  function fezaTepki() {
    if (P.ucus || !P.ground) return false;
    const i = basamak(TP.fz);
    if (i < 0) return true;                                    // çift dokunuş: yut, bir şey yapma
    const f = P.f || 1;
    if (i === 4 && sapkaBaslat()) return true;                 // gizli sürpriz: yumak şapka
    if (i === 3 && P.a_pose) {                                 // yeleğini Babaanne'ye gösterip döner (yelek yoksa sevinçle döner)
      const B = babaanne(), bx = B ? B.x : P.x - f * 90;
      fezaSevin(bx, P.y - 70, Math.sign(bx - P.x) || -f);
      GOSTER.t = 0; GOSTER.faz = 0;
      if (typeof V15 !== 'undefined' && V15 && V15.yelekRenk) HALKA.t = 0;
      ses('cin', { n: 4 }); ses('tikir', { n: 5 });
      return true;
    }
    if (i >= 2 && P.a_pose) {                                  // ta-da: kollar havada, küçük hop
      fezaSevin(P.x + f * 60, P.y - 40, f);
      P.vy = -330; P.ground = false; P.jumpT = 0;
      ses('cin', { n: 6 }); parilti(P.x, P.y - 92, 7);
      return true;
    }
    // hop (1) / yüksek hop (2)
    P.vy = i === 1 ? -620 : -420; P.ground = false; P.jumpT = 0; P.coyote = 0; P.bounce = false;
    ses('zip', { g: .25 + i * .15 });
    if (i === 1) pof(P.x, P.y - 4, '#fffaf2', 4, .6); else parilti(P.x, P.y - 90, 4);
    return true;
  }
  function gosterAdim(dt) {
    if (GOSTER.t < 2) {
      GOSTER.t += dt;
      if (GOSTER.faz === 0 && GOSTER.t > .85) {   // gösterdi: şimdi öne döner, yine kollar havada
        GOSTER.faz = 1;
        if (P.ground && !P.ucus && P.a_pose) { const f = P.f || 1; fezaSevin(P.x + f * 60, P.y - 40, f); }
      }
    }
    if (HALKA.t < 1.8) HALKA.t += dt;
  }
  // yelek halkası: ön yarı Feza'nın önünde (cizOn), arka yarı arkasında (ciz)
  function halkaCiz(on) {
    if (HALKA.t >= 1.8 || !gorunur(P.x, 80)) return;
    const Y = YD(), u = HALKA.t / 1.8, a = Math.sin(u * Math.PI), renk = (typeof V15 !== 'undefined' && V15 && V15.yelekRenk) || '#fff6d8';
    const cx = P.x, cy = P.y - 38 - u * 22, rx = 30, ry = 9;
    for (let k = 0; k < 10; k++) {
      const an = k / 10 * PI2 + HALKA.t * 4.5, s = Math.sin(an);
      if ((s > 0) !== on) continue;
      const x = cx + Math.cos(an) * rx, y = cy + s * ry;
      if (Y) Y.lifTutam(g, x, y, 5.5, renk, a * (.65 + .35 * s * s));
      else { g.globalAlpha = a; g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(x, y, 2.4, 0, PI2); g.fill(); g.globalAlpha = 1; }
    }
  }

  // ── Bilbo: hav → silkelen → davet → kuyruk kovala → sırt üstü yuvarlanma ──
  // [poz, süre, ses, eski bilbo15'te yoksa yerine geçen poz]
  const BI_MERDIVEN = [['havla', 1.0, 'hav'], ['silkelen', 1.1, 'zip'], ['davet', 1.5, 'hav', 'pati'], ['kuyruk_kovala', 1.8, 'kikir', 'kovala'], ['karin', 2.0, 'kikir']];
  function bilboPozVar(ad) {
    try { if (typeof BILBO15.pozVar === 'function') return !!BILBO15.pozVar(ad); } catch (e) {}
    if (ad === 'davet' || ad === 'kuyruk_kovala') return typeof BILBO15.govde === 'function';   // yeni pozlar §C6 uzantılarıyla birlikte gelir
    return true;
  }
  // Bilbo'nun kendi tepki düzeneği: yerinde kalır, Feza'ya bakar, Feza yaklaşınca kesilip sağa kaçar (kural 2 bozulmaz)
  function bilboTepkiPoz(ad, sn) {
    const B = BILBO15.st;
    try {
      if (typeof BILBO15.tepki === 'function' && BILBO15.tepki.length >= 1) return BILBO15.tepki(ad, sn);   // tepki(ad, sn) imzası varsa
      if (B.sahip && B.zorSure > 0 && B.zorPoz) return null;
      if ('tepkiPoz' in B && 'tepkiSure' in B) { B.tepkiPoz = ad; B.tepkiSure = sn; B.bosT = 0; return ad; }
      return typeof BILBO15.tepki === 'function' ? BILBO15.tepki() : null;
    } catch (e) { hata('bilbo', e); return null; }
  }
  function bilboTepki() {
    const B = BILBO15.st;
    if (!B.hazir || B.sahip) return false;
    const i = basamak(TP.bi);
    if (i < 0) return true;
    const r = BI_MERDIVEN[i], ad = bilboPozVar(r[0]) ? r[0] : (r[3] || r[0]);
    if (!bilboTepkiPoz(ad, r[1])) return false;
    if (r[2] === 'hav') ses('hav', { kez: i === 0 ? 1 : 2 }); else if (r[2] === 'zip') ses('zip', { g: .2 }); else ses('kikir');
    const bx = B.x + (B.yon || 1) * 26;
    parilti(bx, B.y - 60, i === 4 ? 6 : 3, PAR_BILBO);
    if (i === 1) pof(B.x, B.y - 30, '#c08a62', 4, .7);         // silkelenince tüy
    if (i === 4) { pof(B.x, B.y - 24, '#fffaf2', 7, 1); pof(B.x + 10, B.y - 34, '#ffd0e0', 4, .8); }   // gizli: lif konfeti
    return true;
  }

  // ── Babaanne: tıkır örgü → yumak gösterir → öpücük → kahkaha → (gizli) ipten kalp ──
  const BA_OPT_MUTLU = { ifade: 'mutlu' }, BA_OPT_KAHKAHA = { ifade: 'kahkaha' };
  function babaannePoz(ad, sn, opt) {
    try { return !!BABAANNE15.poz(ad, sn, opt); } catch (e) { hata('babaanne', e); return false; }
  }
  function babaanneTepki() {
    const s = BABAANNE15.st;
    if (!s.hazir || s.sahip) return false;
    const i = basamak(TP.ba);
    if (i < 0) return true;
    // kahkaha ifadesi §C6 uzantılarıyla gelir (sepetHop ile aynı sürüm); eskisinde "mutlu"
    const kahkaha = typeof BABAANNE15.sepetHop === 'function' ? BA_OPT_KAHKAHA : BA_OPT_MUTLU;
    let ok = false;
    if (i === 0) { ok = babaannePoz('or', 1.2, BA_OPT_MUTLU); ses('tikir', { n: TP.son++ % 8 }); }
    else if (i === 1) { ok = babaannePoz('yumak_goster', 1.8, BA_OPT_MUTLU); ses('pit', { n: 3 }); }
    else if (i === 2) { ok = babaannePoz('opucuk', 2.0, null); ses('cin', { n: 7 }); }
    else if (i === 3) { ok = babaannePoz('alkis', 1.7, kahkaha); ses('kikir'); }
    else { ok = babaannePoz('or', 1.4, BA_OPT_MUTLU); ses('tikir', { n: 6 }); kalpBaslat(); }
    if (!ok && typeof BABAANNE15.tepki === 'function') ok = !!BABAANNE15.tepki();   // eski sürüm: kendi sırası
    if (!ok) return false;
    parilti(s.x, s.y - 138, 3, PAR_BABA);
    return true;
  }

  function pirilTepki() {
    if (typeof D === 'undefined' || typeof drFree !== 'function' || typeof drMode !== 'function' || !drFree()) return false;
    const i = TP.pirilI++ % 2;
    // takla çemberi (R 20, ileri-yukarı) Feza'nın kutusuna (P.x±40, baş P.y-100) girmesin: yakınsa yerinde değil, Feza'dan uzakta sevinir
    const yon = D.face || 1, tx = D.x + yon * 20, yakin = Math.abs(D.x - P.x) < 70 && D.y > P.y - 150;
    if (i === 0 && !yakin && !(Math.abs(tx - P.x) < 60 && D.y - 40 < P.y)) { drMode('ilgi'); D.ik = 'takla'; D.ip = 0; D.tx0 = D.x; D.ty0 = D.y; D.tkDir = yon; }
    else {
      const yan = Math.sign(D.x - P.x) || -(P.f || 1);
      drMode('sevin'); D.sx0 = yakin ? P.x + yan * 72 : D.x; D.sy0 = Math.min(D.y - 16, P.y - 150); D.sevDur = .8;
    }
    ses('yildiz', { n: 2 + i * 2 });
    if (typeof drSparkle === 'function') drSparkle(D.x, D.y, 5, 70);
    return true;
  }
  // dünya noktası ekranda zıplama düğmesinin (oyun.js dugmede) üstüne mi düşüyor
  function dugmeArkasi(wx, wy) {
    try {
      if (typeof dugmede !== 'function' || typeof cv === 'undefined') return false;
      const r = cv.getBoundingClientRect();
      return !!dugmede((wx - cam.x) * S / DPR + r.left, (wy - cam.y) * S / DPR + r.top);
    } catch (e) { return false; }
  }
  function kuzuTepki(x, y) {
    if (!window.KZ15 || !KZ15.kuzular) return false;
    for (const k of KZ15.kuzular) {
      if (k.durum !== 'takip' && k.durum !== 'bekle') continue;
      const m = KZ15.topMerkez ? KZ15.topMerkez(k) : { x: k.x, y: k.y - 50, r: 50 };
      if (Math.hypot(x - m.x, y - m.y) > m.r) continue;
      if (dugmeArkasi(m.x, m.y)) continue;                  // düğmenin arkasındaki kuzu: dokunuş düğmenindir
      if (typeof KZ15.tepki === 'function') return !!KZ15.tepki(k.i);   // KUZU'nun kendi hop + mee'si (sesi de o çalar)
      if (k.sic) return false;
      k.meleT = .9; k.keyif = 1;
      k.sic = { u: 0, T: .45, x0: k.x, y0: k.y, x1: k.x, y1: k.y, h: 30 };
      ses('mee', { n: k.i % 3 });
      return true;
    }
    return false;
  }

  // Dönüş: true yalnız Feza'ya dokununca (olay yutulur). Ötekiler tepki verir ama dokunuş YUTULMAZ.
  function karakterDokun(x, y) {
    // önce küçük olanlar ve öndekiler: Pırıl → Feza (kafasındaki şapka dahil) → Bilbo → kuzular → Babaanne
    if (typeof D !== 'undefined' && Number.isFinite(D.x) && Math.hypot(x - D.x, y - D.y) < 42 && pirilTepki()) return false;
    if (SAPKA.durum === 2 && Math.hypot(x - SAPKA.x, y - SAPKA.y) < 24) { SAPKA.ezV -= 8; ses('kikir'); return true; }
    if (Math.abs(x - P.x) < 36 && y > P.y - 96 && y < P.y + 6 && fezaTepki()) return true;
    const B = bilbo();
    if (B && !B.cizme && Math.abs(x - B.x) < 50 && y > B.y - 66 && y < B.y + 6 && bilboTepki()) return false;
    if (kuzuTepki(x, y)) return false;
    const s = babaanne();
    if (s && Math.abs(x - s.x) < 38 && y > s.y - 140 && y < s.y + 6 && babaanneTepki()) return false;
    return false;
  }

  // ── Gizli sürpriz (Feza 5): sepetten uçan yumak Feza'nın kafasına şapka gibi konar ──
  const SAPKA_R = 12.5, SAPKA_SURE = 5.5;
  const SAPKA = { durum: 0, t: 0, x: 0, y: 0, x0: 0, y0: 0, renk: '#f59bbd', ez: 0, ezV: 0, ilk: true, yer: false, ucFaz: 0 };
  const SAPKA_O = { don: 0, ez: 0, uc: 1, ucFaz: 0, hale: 1, tohum: 2 };
  // durum 0 yok, 1 uçuyor (yay), 2 kafada, 3 sepete geri uçuyor
  const basX = () => P.x + (P.f || 1) * 2, basY = () => P.y - 80 - SAPKA_R * .9;   // saçın tepesine oturur (yüzü kapatmaz)
  function sapkaBaslat() {
    if (SAPKA.durum !== 0) return false;
    const B = babaanne();
    SAPKA.renk = typeof V15 !== 'undefined' && V15 && V15.renkler && V15.renkler.length ? V15.renkler[V15.renkler.length - 1] : '#f59bbd';
    if (typeof SAPKA.renk !== 'string' || SAPKA.renk[0] !== '#') SAPKA.renk = '#f59bbd';
    if (B && !B.sahip && gorunur(B.x, -20)) { const h = sepetYeri(); SAPKA.x0 = h.x; SAPKA.y0 = h.y; }   // Babaanne'nin sepetinden
    else { SAPKA.x0 = P.x + (P.f || 1) * 140; SAPKA.y0 = cam.y - 40; }                                   // yoksa gökten düşer
    SAPKA.durum = 1; SAPKA.t = 0; SAY.sapka++; SAPKA.ez = 0; SAPKA.ezV = 0; SAPKA.x = SAPKA.x0; SAPKA.y = SAPKA.y0;
    ses('zip', { g: .5 });
    if (B && !B.sahip) babaannePoz('yumak_goster', .8, BA_OPT_MUTLU);
    return true;
  }
  // yay: (x0,y0) → (x1,y1); önce öne çıkar (Babaanne'nin yüzünden geçmez), sonra yukarıdan iner
  function sapkaYay(x0, y0, x1, y1, u) {
    const cx = x1 + (x1 > x0 ? 10 : -10), cy = Math.min(y0, y1) - 95;
    YAY.x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1;
    YAY.y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1;
  }
  function sapkaAdim(dt) {
    const s = SAPKA;
    if (s.durum === 0) return;
    s.t += dt;
    s.ezV += (-s.ez * 260 - s.ezV * 13) * dt; s.ez += s.ezV * dt;
    if (s.durum === 1) {
      const u = Math.min(1, s.t / .75);
      sapkaYay(s.x0, s.y0, basX(), basY(), yumusak(u)); s.x = YAY.x; s.y = YAY.y;
      if (u >= 1) {   // kondu: "pof", ezilir, herkes güler
        s.durum = 2; s.t = 0; s.ez = .45; s.ezV = 0; s.yer = P.ground;
        ses('pof', { n: 4 }); ses('kikir'); pof(s.x, s.y - 4, s.renk, 5, .6);
        if (P.ground && !P.ucus && P.a_pose) fezaSevin(P.x + (P.f || 1) * 20, P.y - 160, P.f || 1);   // yukarı bakıp sevinir
        const B = babaanne();
        if (B && !B.sahip) babaannePoz('alkis', 1.6, typeof BABAANNE15.sepetHop === 'function' ? BA_OPT_KAHKAHA : BA_OPT_MUTLU);
        if (s.ilk) { s.ilk = false; soyle('p_yn_sapka'); }
      }
    } else if (s.durum === 2) {
      s.x = basX(); s.y = basY();
      if (P.ground && !s.yer) s.ezV += 4;   // Feza yere inince şapka da ezilir
      s.yer = P.ground;
      if (s.t > SAPKA_SURE || P.ucus) {
        const B = babaanne();
        if (B && !B.sahip && !P.ucus && Math.abs(B.x - P.x) < 260) { s.durum = 3; s.t = 0; s.x0 = s.x; s.y0 = s.y; ses('zip', { g: .35 }); }
        else { s.durum = 0; pof(s.x, s.y, s.renk, 6, .8); ses('pof', { n: 2 }); }   // pof diye lif olup dağılır
      }
    } else if (s.durum === 3) {
      const u = Math.min(1, s.t / .7), h = sepetYeri();
      sapkaYay(s.x0, s.y0, h.x, h.y, yumusak(u)); s.x = YAY.x; s.y = YAY.y;
      if (u >= 1) { s.durum = 0; sepeteGirdi(s.renk, s.x, s.y); ses('pof', { n: 1 }); }
    }
  }
  function sapkaCiz() {
    const s = SAPKA;
    if (s.durum === 0 || !gorunur(s.x, 40)) return;
    SAPKA_O.ez = Math.max(-.3, Math.min(.5, s.ez));
    SAPKA_O.don = s.durum === 2 ? Math.sin(t * 2.2) * .12 : s.t * 7;   // uçarken döner, kafada hafif kıpırdar
    SAPKA_O.ucFaz = 1.7; SAPKA_O.uc = s.durum === 2 ? 1.1 : .7;
    yumakCiz(s.x, s.y, SAPKA_R, s.renk, SAPKA_O, null);
  }

  // ── Gizli sürpriz (Babaanne 5): şişlerinden ipten bir kalp yükselir, sonra pof diye lif olur ──
  const KALP = { durum: 0, t: 0, x0: 0, y0: 0, x: 0, y: 0, ilk: true };
  const KALP_RENK = '#f58fb4', KALP_IP = { alfa: 1, desen: true };
  function kalpBaslat() {
    const B = babaanne();
    if (KALP.durum || !B) return;
    const E = window.BABAANNE15_ELLER;
    KALP.x0 = E && Number.isFinite(E.onX) && Math.abs(E.onX - B.x) < 60 ? E.onX : B.x + (B.yon || 1) * 14;
    KALP.y0 = E && Number.isFinite(E.onY) && Math.abs(E.onY - B.y) < 140 ? E.onY : B.y - 70;
    KALP.durum = 1; KALP.t = 0; SAY.kalp++;
    if (KALP.ilk) { KALP.ilk = false; soyle('p_yn_kalp'); }
  }
  function kalpAdim(dt) {
    if (!KALP.durum) return;
    KALP.t += dt;
    const B = babaanne(), u = yumusak(Math.min(1, KALP.t / 1.4));
    const bx = B ? B.x : KALP.x0;
    KALP.x = bx + (KALP.x0 - bx) * (1 - u) + Math.sin(KALP.t * 3) * 4;    // Babaanne'nin tam üstüne (Feza'nın solunda) çıkar
    KALP.y = KALP.y0 - u * 118;
    if (KALP.t > 2.4) { KALP.durum = 0; pof(KALP.x, KALP.y, KALP_RENK, 9, 1.1); parilti(KALP.x, KALP.y, 6, PAR_KALP); ses('pof', { n: 7 }); ses('cin', { n: 9 }); }
  }
  function kalpCiz() {
    if (!KALP.durum || !gorunur(KALP.x, 60)) return;
    const k = yumusak(Math.min(1, KALP.t / .6)) * (1 + .08 * Math.sin(KALP.t * 9)), s = 1.55 * k, x = KALP.x, y = KALP.y;
    if (s < .05) return;
    // şişlerden kalbe uzanan ip (ilk saniye)
    if (KALP.t < 1.2) { g.globalAlpha = 1 - KALP.t / 1.2; ipCiz(KALP.x0, KALP.y0, (KALP.x0 + x) / 2 + 12, (KALP.y0 + y) / 2, x, y + 9 * s, 1.6, KALP_RENK, KALP_IP); g.globalAlpha = 1; }
    // dört bükümlü yay = kalp
    const w = Math.max(1.4, 2.2 * s);
    ipCiz(x, y + 9 * s, x - 14 * s, y, x - 8 * s, y - 7 * s, w, KALP_RENK, KALP_IP);
    ipCiz(x - 8 * s, y - 7 * s, x - 2 * s, y - 12 * s, x, y - 4 * s, w, KALP_RENK, KALP_IP);
    ipCiz(x, y - 4 * s, x + 2 * s, y - 12 * s, x + 8 * s, y - 7 * s, w, KALP_RENK, KALP_IP);
    ipCiz(x + 8 * s, y - 7 * s, x + 14 * s, y, x, y + 9 * s, w, KALP_RENK, KALP_IP);
  }

  // ══════════ 3) Küçük sürprizler ══════════
  let surprizAktif = null;   // aynı anda tek sürpriz

  // a) Kaçak düğme: Feza köprüyü geçince Bilbo'nun ÖNÜNDE yerden "tık" diye fırlar, sağa yuvarlanıp kaçar; Bilbo sağda kovalar.
  //    (Eskiden arkadan gelip Bilbo'yu Feza'nın soluna koşturuyordu: kural 2 ihlali.)
  const DUGME = { tetik: sut(462), durum: 0, x: 0, y: ZEMIN, aci: 0, v: 0, t: 0, hop: 0, hopV: 0, hopN: 0, renk: '#e8735f', bilbo: false };
  const DG_KOYU32 = koyu(DUGME.renk, .32), DG_KOYU18 = koyu(DUGME.renk, .18), DG_KOYU45 = koyu(DUGME.renk, .45);
  function dugmeAdim(dt) {
    const d = DUGME;
    if (d.durum === 0) {
      const B = bilbo(), bilboBos = B && !B.sahip;
      if (!surprizAktif && P.x > d.tetik && P.x < d.tetik + 600 && (bilboBos || P.x > d.tetik + 30 * T)) {
        d.durum = 1; d.t = 0; d.v = 0; d.hop = 0; d.hopV = 330; d.hopN = 0; surprizAktif = d; SAY.dugme++;
        d.x = Math.max(P.x + 230, B ? B.x + 70 : 0);   // hep Bilbo'nun önünde (sağında)
        ses('tak'); ses('pit', { n: 5 }); pof(d.x, ZEMIN - 6, '#fffaf2', 3, .5);
      }
      return;
    }
    if (d.durum !== 1) return;
    d.t += dt;
    if (d.t > .35) d.v = Math.min(470, d.v + 620 * dt);   // önce yerinde hopla, sonra kaç
    d.x += d.v * dt; d.aci += d.v * dt / 24;
    // küçük taşlara çarpmış gibi sıralı seğirtmeler (hacimli zıplama; rastgele değil)
    d.hopV -= 1500 * dt; d.hop += d.hopV * dt;
    if (d.hop < 0) { d.hop = 0; d.hopN++; d.hopV = d.t < 3 && d.hopN % 2 === 1 ? 230 : 0; if (d.hopV) ses('tak'); }
    const B = bilbo();
    if (d.t > .5 && !d.bilbo && B && !B.sahip) {
      d.bilbo = true; try { BILBO15.devral('tepki15'); } catch (e) {} ses('hav', { kez: 2 });
    }
    if (d.bilbo && B && B.sahip === 'tepki15') {   // Bilbo kovalar ama Feza'nın sağında kalır (en az +100, en çok +280)
      try { BILBO15.git(Math.max(P.x + 100, Math.min(d.x - 46, P.x + 280))); } catch (e) {}
    }
    if (d.x > cam.x + (typeof VW === 'number' ? VW : 1400) + 120 || d.t > 5) {
      d.durum = 2; surprizAktif = null;
      if (d.bilbo) try { BILBO15.birak('tepki15'); BILBO15.poz('silkelen', 1); } catch (e) {}
    }
  }
  function dugmeDokun(x, y) {
    const d = DUGME;
    if (d.durum !== 1 || Math.hypot(x - d.x, y - (d.y - 24 - d.hop)) > 40) return false;
    d.hopV = 380; ses('tak'); ses('pit', { n: 7 });
    return true;
  }
  function dugmeCiz() {
    const d = DUGME; if (d.durum !== 1 || !gorunur(d.x, 60)) return;
    const R = 24, y = d.y - R - d.hop;
    g.globalAlpha = .14; g.fillStyle = GOLGE; g.beginPath(); g.ellipse(d.x, ZEMIN - 3, R * .9, 4, 0, 0, PI2); g.fill(); g.globalAlpha = 1;
    // kalınlık (arka kenar, biraz kaydırılmış): dönerken hacim görünür
    g.fillStyle = DG_KOYU32; g.beginPath(); g.arc(d.x - 4, y + 1, R, 0, PI2); g.fill();
    g.fillStyle = d.renk; g.beginPath(); g.arc(d.x, y, R, 0, PI2); g.fill();
    g.strokeStyle = DG_KOYU18; g.lineWidth = 3; g.beginPath(); g.arc(d.x, y, R * .72, 0, PI2); g.stroke();
    g.globalAlpha = .22; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(d.x + 8, y - 10, 7, 4, .6, 0, PI2); g.fill(); g.globalAlpha = 1;
    g.fillStyle = DG_KOYU45;
    for (let k = 0; k < 4; k++) { const a = d.aci + k * Math.PI / 2 + .785; g.beginPath(); g.arc(d.x + Math.cos(a) * 7, y + Math.sin(a) * 7, 3.2, 0, PI2); g.fill(); }
    // deliklerden geçen ip (düğme dikili gibi değil, iplik çarpı: yün dünyası)
    g.strokeStyle = '#fff3dc'; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath();
    for (let k = 0; k < 2; k++) { const a = d.aci + k * Math.PI / 2 + .785; g.moveTo(d.x + Math.cos(a) * 7, y + Math.sin(a) * 7); g.lineTo(d.x - Math.cos(a) * 7, y - Math.sin(a) * 7); }
    g.stroke();
  }

  // b) Pamuk mantar-minderler: üstüne basınca ezilip "gıy"; yaylanarak kabarır. (yolu kapatmaz; cisim değil)
  const MANTAR = [[704, '#f59bbd'], [711, '#f2c45e'], [1072, '#8fd6b4']].map(([c, r], i) => ({
    x: sut(c), renk: r, ez: 0, ezV: 0, ustte: false, pon: (i + 3) % RENK.length,
    PAM: { renk: r, golge: koyu(r, .22), tohum: i, cekik: 0, lod: 'o' },           // şapka: renkli pamuk
    KOY: koyu(r, .15), KOY12: koyu(r, .12) }));
  const MANTAR_SAP = { renk: '#fbf1e2', golge: '#e7c4ae', tohum: 1, cekik: 0, lod: 'o' };
  const MANTAR_BENEK = { renk: '#fffaf2', golge: '#f3c9b8', tohum: 0, cekik: 0, lod: 'k' };
  function mantarAdim(dt) {
    for (const m of MANTAR) {
      if (Math.abs(m.x - P.x) > 700) { m.ez = 0; continue; }
      const ust = Math.abs(P.x - m.x) < 28 && P.y > ZEMIN - 30 && !P.ucus;
      // basınca ince, komik "gıy": en tiz 'pit'
      if (ust && !m.ustte) { SAY.mantar++; m.ezV -= 6; ses('pit', { n: 7 }); parilti(m.x, ZEMIN - 30, 3, PAR_RENK[m.pon]); pof(m.x, ZEMIN - 26, '#fffaf2', 3, .5); }
      m.ustte = ust;
      const hedef = ust ? .45 : 0;
      m.ezV += ((hedef - m.ez) * 260 - m.ezV * 11) * dt; m.ez += m.ezV * dt;
    }
  }
  function mantarDokun(x, y) {
    for (const m of MANTAR) {
      if (Math.abs(x - m.x) > 34 || y < ZEMIN - 58 || y > ZEMIN + 4) continue;
      m.ezV += 7; ses('pit', { n: 6 }); pof(m.x, ZEMIN - 40, '#fffaf2', 3, .6);
      return true;
    }
    return false;
  }
  function mantarCiz(tm) {
    const Y = YD();
    for (const m of MANTAR) {
      if (!gorunur(m.x, 50)) continue;
      const ez = m.ez, sx = 1 + ez * .45, sy = 1 - ez * .55, x = m.x, y = ZEMIN;
      const sh = 22 * sy, sw = 27 * sx, ty = y - 16 * sy;
      g.globalAlpha = .16; g.fillStyle = GOLGE; g.beginPath(); g.ellipse(x, y - 1, sw * .9, 4, 0, 0, PI2); g.fill(); g.globalAlpha = 1;
      if (Y) {
        // sap: krem pamuk topu (tombul, basılınca yayvanlaşır)
        g.save(); g.translate(x, y - 10 * sy); g.scale(sx, sy * 1.05); Y.pamuk(g, 0, 0, 11, MANTAR_SAP); g.restore();
        // şapka: yassı renkli pamuk minder; üstünde beyaz pamuk benekleri
        g.save(); g.translate(x, ty - sh * .35); g.scale(sx * 1.12, sy * .74); Y.pamuk(g, 0, 0, 26, m.PAM); g.restore();
        Y.pamuk(g, x - sw * .42, ty - sh * .62, 4.6, MANTAR_BENEK);
        Y.pamuk(g, x + sw * .14, ty - sh * .9, 4, MANTAR_BENEK);
        Y.pamuk(g, x + sw * .5, ty - sh * .5, 3.6, MANTAR_BENEK);
      } else {
        g.fillStyle = '#fbefe0'; g.beginPath(); g.ellipse(x, y - 9 * sy, 10 * sx, 10 * sy, 0, 0, PI2); g.fill();
        g.fillStyle = m.KOY; g.beginPath(); g.ellipse(x, ty + 2, sw, 6 * sy + 2, 0, 0, PI2); g.fill();
        g.fillStyle = m.renk; g.beginPath(); g.ellipse(x, ty, sw, sh, 0, Math.PI, PI2); g.fill();
        g.strokeStyle = m.KOY12; g.lineWidth = 1.6;
        for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(x + k * sw * .32, ty - sh * .45, sw * .13, sh * .4, 0, 0, Math.PI); g.stroke(); }
        g.fillStyle = '#fff8ec';
        g.beginPath(); g.arc(x - sw * .4, ty - sh * .5, 3.6, 0, PI2); g.arc(x + sw * .15, ty - sh * .78, 3.2, 0, PI2); g.arc(x + sw * .5, ty - sh * .35, 2.8, 0, PI2); g.fill();
      }
      // tepe ponponu (bere gibi; ezilince kafa sallar)
      ponponCiz(x + ez * 6 * Math.sin(tm * 9), ty - sh - 4, m.pon, .38, 1 + ez * .3, 1 - ez * .3);
    }
  }

  // c) İp salıncak: ponpon ağaçtan (sütun 898) sarkan iki bükümlü ip ve örgü minder oturak. Dokununca ya da Feza çarpınca sallanır.
  const SAL = { x: sut(898) + 34, ust: ZEMIN - 196, boy: 140, a: 0, av: 0, ilk: true };
  const SAL_IP = '#dfa557', SAL_IP_O = { alfa: 1, desen: true };
  let salMinder = null;   // oturak önbelleği (bir kez)
  function salMinderResmi() {
    if (salMinder) return salMinder;
    const O = 4, w = 60, h = 18, cv2 = document.createElement('canvas'); cv2.width = w * O; cv2.height = h * O;
    const c = cv2.getContext('2d'); c.scale(O, O);
    const yol = new Path2D(); yol.roundRect(2, 3, w - 4, h - 6, 6);
    c.fillStyle = '#e0a83c'; c.fill(yol);
    const Y = YD();
    let rib = null;
    try { if (Y) rib = Y.ribanaKaro('#f2c45e', { w: 4, h: 12, sutun: 15, olc: O }); } catch (e) { rib = null; }
    c.save(); c.clip(yol);
    if (rib) {   // ribana dokusu: dikey kabartma sütunlar
      const pt = c.createPattern(rib, 'repeat');
      if (pt && pt.setTransform && typeof DOMMatrix === 'function') pt.setTransform(new DOMMatrix([1 / (rib.olc || O), 0, 0, 1 / (rib.olc || O), 0, 0]));
      c.fillStyle = pt || '#f2c45e'; c.fillRect(0, 0, w, h);
    } else {
      c.fillStyle = '#f2c45e'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d9a640'; c.lineWidth = 1.4;
      for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(6 + k * 8, 4); c.lineTo(6 + k * 8, h - 4); c.stroke(); }
    }
    // yumuşak hacim: üst ışık, alt gölge (önbellekte gradyan serbest)
    const gr = c.createLinearGradient(0, 3, 0, h - 3);
    gr.addColorStop(0, 'rgba(255,246,220,.35)'); gr.addColorStop(.45, 'rgba(255,246,220,0)'); gr.addColorStop(1, 'rgba(120,70,30,.3)');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.restore();
    return (salMinder = cv2);
  }
  function salincakAdim(dt) {
    if (Math.abs(SAL.x - P.x) > 900) return;
    // Feza oturağa çarparsa (yürürken) yumuşak itme
    const ox = SAL.x + Math.sin(SAL.a) * SAL.boy, oy = SAL.ust + Math.cos(SAL.a) * SAL.boy;
    if (Math.abs(P.x - ox) < 26 && P.y - 70 < oy && P.y > oy - 10 && Math.abs(P.vx || 0) > 40) { if (Math.abs(SAL.av) < .3) SAY.salincak++; SAL.av += Math.sign(P.vx) * 3.2 * dt * 8; }
    SAL.av += (-Math.sin(SAL.a) * 7.5 - SAL.av * .55) * dt; SAL.a += SAL.av * dt;
    if (Math.abs(SAL.a) > .75) { SAL.a = Math.sign(SAL.a) * .75; SAL.av *= -.3; }   // yumuşak sınır
  }
  // salıncak tepki verir ama dokunuşu YUTMAZ (süs; çocuk yürümek için basmış olabilir)
  function salincakDokun(x, y) {
    const ox = SAL.x + Math.sin(SAL.a) * SAL.boy, oy = SAL.ust + Math.cos(SAL.a) * SAL.boy;
    if (Math.abs(x - ox) > 50 || y < SAL.ust + 30 || y > oy + 30) return false;
    SAL.av += (x < ox ? 1 : -1) * 1.5 + (SAL.av >= 0 ? .35 : -.35);   // her dokunuş biraz daha sallar
    ses('tikir', { n: 4 }); parilti(ox, oy, 3, PAR_RENK[3]);
    const B = bilbo();
    if (SAL.ilk && B && !B.sahip) { SAL.ilk = false; try { BILBO15.poz('havla', .9); } catch (e) {} ses('hav', { kez: 1 }); }
    return true;
  }
  function salincakCiz(tm) {
    if (!gorunur(SAL.x, 200)) return;
    const a = SAL.a, s = Math.sin(a), c = Math.cos(a), L = SAL.boy;
    const ox = SAL.x + s * L, oy = SAL.ust + c * L;
    // iki bükümlü ip (hafif sarkık, dalga gecikmeli)
    for (let k = -16; k <= 16; k += 32) {
      const x0 = SAL.x + k, x1 = ox + k * c, y1 = oy - k * s * .3;
      ipCiz(x0, SAL.ust, (x0 + x1) / 2 - SAL.av * 6, (SAL.ust + y1) / 2, x1, y1, 4, SAL_IP, SAL_IP_O);
    }
    // düğüm ponponları (dalın altında)
    ponponCiz(SAL.x - 16, SAL.ust, 4, .3, 1, 1); ponponCiz(SAL.x + 16, SAL.ust, 4, .3, 1, 1);
    // oturak: önbellekli örgü minder (ribana dokulu)
    g.save(); g.translate(ox, oy); g.rotate(a * .6);
    g.drawImage(salMinderResmi(), -30, -9, 60, 18);
    g.restore();
  }

  // d) Yün top ailesi: büyük-orta-küçük üç yumak arka planda sağdan sola hoplayarak geçer (Feza'ya bakar gibi).
  const AILE = { tetik: sut(1030), durum: 0, t: 0, x: 0, uyeler: [
    { r: 24, renk: '#9d7fe0', faz: 0, ek: 0, ekV: 0 }, { r: 17, renk: '#4fb88a', faz: .35, ek: 0, ekV: 0 }, { r: 12, renk: '#ee7f62', faz: .7, ek: 0, ekV: 0 }] };
  const AILE_O = { don: 0, ez: 0, uc: 0, ucFaz: 0, hale: 1, tohum: 0 };
  function aileAdim(dt) {
    const a = AILE;
    if (a.durum === 0) {
      if (!surprizAktif && P.x > a.tetik && P.x < a.tetik + 800) { a.durum = 1; a.t = 0; a.x = cam.x + (typeof VW === 'number' ? VW : 1400) + 60; surprizAktif = a; SAY.aile++; }
      return;
    }
    if (a.durum !== 1) return;
    a.t += dt; a.x -= 110 * dt;
    for (const u of a.uyeler) { u.ekV += (-u.ek * 180 - u.ekV * 9) * dt; u.ek += u.ekV * dt; }   // dokununca ek hop (yay)
    if (a.t > .3 && !a.sesli) { a.sesli = true; ses('pof', { n: 5 }); }
    if (a.x < cam.x - 200 || a.t > 16) { a.durum = 2; surprizAktif = null; }
  }
  const aileUyeX = (a, i) => a.x + i * 40 + a.uyeler[i].r * .8;
  function aileDokun(x, y) {
    const a = AILE; if (a.durum !== 1) return false;
    for (let i = 0; i < 3; i++) {
      const u = a.uyeler[i], ux = aileUyeX(a, i);
      if (Math.abs(x - ux) < u.r + 14 && y > ZEMIN - 30 - u.r * 2 - 90 && y < ZEMIN - 10) { u.ekV -= 140; ses('kikir'); ses('pit', { n: 4 + i }); return true; }
    }
    return false;
  }
  function aileCiz(tm) {
    const a = AILE; if (a.durum !== 1) return;
    const yer = ZEMIN - 30;   // yolun gerisindeki çim şeridi (arka katman)
    a.uyeler.forEach((u, i) => {
      const x = aileUyeX(a, i);
      if (!gorunur(x, 40)) return;
      const ph = (a.t * 2.4 + u.faz) % 1, hop = Math.sin(ph * Math.PI) * (22 + u.r * .8) - Math.min(0, u.ek);
      const yer2 = ph < .12 || ph > .9 ? 1 : 0;     // yere değince ezilir
      const sx = 1 + yer2 * .18 - (1 - yer2) * .05 * Math.sin(ph * Math.PI), sy = 1 - yer2 * .2 + (1 - yer2) * .07 * Math.sin(ph * Math.PI);
      const cx = x, cy = yer - u.r * .8 * sy - hop * .8;
      g.globalAlpha = .12; g.fillStyle = GOLGE; g.beginPath(); g.ellipse(cx, yer, Math.max(2, u.r * (1 - hop / 120)), 3, 0, 0, PI2); g.fill(); g.globalAlpha = 1;
      // yumaktan arkaya uzanan bükümlü ip (ailenin izi)
      ipCiz(cx + u.r * .76, cy + u.r * .3, cx + u.r * .8 + 6, yer - 2, cx + u.r * .8 + 18, yer - 1, Math.max(1.2, u.r * .09), u.renk, null);
      g.save(); g.translate(cx, cy); g.scale(sx * .8, sy * .8);
      AILE_O.don = -a.t * 3.2 + i; AILE_O.tohum = i;   // sarım yuvarlandıkça akar (ışık yerinde)
      yumakCiz(0, 0, u.r, u.renk, AILE_O, GOLGE);
      // minik gözler (Feza'ya bakar) + gülümseme
      const bak = Math.sign(P.x - cx) * u.r * .12;
      g.fillStyle = '#4a3040'; g.beginPath(); g.arc(-u.r * .28 + bak, -u.r * .05, u.r * .1, 0, PI2); g.arc(u.r * .22 + bak, -u.r * .05, u.r * .1, 0, PI2); g.fill();
      g.strokeStyle = '#4a3040'; g.lineWidth = 1.3; g.beginPath(); g.arc(bak - u.r * .03, u.r * .12, u.r * .18, .2, Math.PI - .2); g.stroke();
      g.restore();
    });
  }

  // e) Sepetten fırlayan yumak: Babaanne'nin sepetinden bir yumak zıplayıp havada takla atar ve geri atlar.
  const FIRLA = { tetik: sut(560), bekle: 0, durum: 0, t: 0, x0: 0, y0: 0, x: 0, y: 0, renk: '#f59bbd' };
  const FIRLA_O = { don: 0, ez: 0, uc: 0, ucFaz: 0, hale: 1, tohum: 1 };
  function firlaAdim(dt) {
    const f = FIRLA;
    if (f.durum === 0) {
      const B = babaanne();
      const vw = typeof VW === 'number' ? VW : 1400;
      f.bekle = P.ground && Math.abs(P.vx || 0) < 20 && !P.ucus ? f.bekle + dt : 0;
      if (!surprizAktif && B && !B.sahip && P.x > f.tetik && P.x < sut(1470) && f.bekle > 4 && B.x > cam.x + 140 && B.x < cam.x + vw - 140) {
        f.durum = 1; f.t = 0; surprizAktif = f; SAY.firla++; ses('zip', { g: .5 });
        if (window.V15 && V15.renkler && V15.renkler.length && typeof V15.renkler[V15.renkler.length - 1] === 'string') f.renk = V15.renkler[V15.renkler.length - 1];
      }
      return;
    }
    if (f.durum !== 1) return;
    f.t += dt;
    const h = sepetYeri(); f.x0 = h.x; f.y0 = h.y;
    if (f.t > 1.5) {
      f.durum = 2; surprizAktif = null; ses('pof', { n: 1 });
      const B = babaanne();
      if (B && !B.sahip) babaannePoz('sasir', .9, null);
    }
  }
  function firlaCiz(tm) {
    const f = FIRLA; if (f.durum !== 1) return;
    const u = Math.min(1, f.t / 1.5);
    // hazırlık (sepette titrer) → yukarı yay → geri düşer → sepette oturur
    let x = f.x0, y = f.y0, ez = 0, don = 0;
    if (u < .15) { const k = u / .15; y -= 4 * Math.sin(k * 20); ez = .2 * k; }
    else if (u < .9) {
      const k = (u - .15) / .75, B = babaanne();
      x += Math.sin(k * Math.PI) * 46 * (B ? B.yon || 1 : 1); y -= Math.sin(k * Math.PI) * 130; don = k * PI2;
      ez = -.14 * Math.abs(Math.cos(k * Math.PI));
    } else { const k = (u - .9) / .1; ez = .25 * (1 - k); }
    // ip: sepete bağlı kalır (bükümlü)
    ipCiz(f.x0, f.y0, (f.x0 + x) / 2 - 10, (f.y0 + y) / 2 + 20, x, y + 10, 1.5, f.renk, null);
    FIRLA_O.don = don; FIRLA_O.ez = ez;
    yumakCiz(x, y, 13, f.renk, FIRLA_O, GOLGE);
    g.fillStyle = '#4a3040'; g.beginPath(); g.arc(x - 3.5, y, 1.6, 0, PI2); g.arc(x + 3.5, y, 1.6, 0, PI2); g.fill();   // minik gözler: yaramaz yumak
  }

  // ══════════ 4) Övgü: window.YN15ovgu() (§C6) ══════════
  // Döner liste (sıralı, rastgele değil); en çok 25 sn'de bir; uygun çağrıların yarısında (ilk uygun çağrı söyler).
  // p_yn_ cümleleri oyun başına bir kez söylenir (ses.js SES_TEK); "Babaanne/Bilbo" cümleleri yalnız o karakter ekrandayken.
  const OVGU = ['p_yn_ovgu1', 'p_yn_ovgu2', 'p_yn_ovgu3', 'p_yn_ovgu4', 'p_aferin3', 'p_aferin5', 'p_aferin7'];
  const OV = { i: 0, son: -99, hak: 0, dendi: {} };
  function ovguUygun(k) {
    if (OV.dendi[k] && /^p_yn_/.test(k)) return false;
    if (k === 'p_yn_ovgu3') { const B = babaanne(); return !!B && gorunur(B.x, -30); }
    if (k === 'p_yn_ovgu4') { const B = bilbo(); return !!B && gorunur(B.x, -30); }
    return true;
  }
  window.YN15ovgu = function () {
    try {
      if (t - OV.son < 25) return false;
      if (OV.hak++ % 2 === 1) return false;   // %50: her ikinci uygun çağrı
      for (let n = 0; n < OVGU.length; n++) {
        const k = OVGU[OV.i % OVGU.length]; OV.i++;
        if (!ovguUygun(k) || !soyle(k)) continue;
        OV.son = t; OV.dendi[k] = true; SAY.ovgu++;
        // cümleye eşlik: Babaanne güler, Bilbo havlar
        if (k === 'p_yn_ovgu3') { const B = babaanne(); if (B && !B.sahip) babaannePoz('alkis', 1.4, typeof BABAANNE15.sepetHop === 'function' ? BA_OPT_KAHKAHA : BA_OPT_MUTLU); }
        if (k === 'p_yn_ovgu4') { const B = bilbo(); if (B && !B.sahip) { bilboTepkiPoz('havla', 1); ses('hav', { kez: 2 }); } }
        return true;
      }
    } catch (e) { hata('ovgu', e); }
    return false;
  };

  // ══════════ Kayıt ══════════
  // ortak lif parçacık havuzu: dünya işletmiyorsa (window.DN15_PARCACIK yok) bu katman işletir; aynı karede iki kez adımlanmaz
  const parcacikIslet = () => !window.DN15_PARCACIK && YD();
  // ilk kullanımda takılmasın: ponpon ve yumak resimleri ısıtma kuyruğuna (kuyruğu işleten varsa)
  try { const Y = YD(); if (Y && Y.isitIste) Y.isitIste(RENK.map(r => ['ponpon', r, 'o'])); } catch (e) {}
  YUN15.durak({
    ad: 'tepki', x0: 0, x1: 2040,
    adim(dt) {
      if (!oyunda() || !(dt > 0)) return;
      t += dt;
      zamanAdim();
      ponponAdim(dt); trenAdim(dt);
      dugmeAdim(dt); mantarAdim(dt); salincakAdim(dt); aileAdim(dt); firlaAdim(dt);
      gosterAdim(dt); sapkaAdim(dt); kalpAdim(dt);
      const Y = parcacikIslet(); if (Y) Y.parcacikAdim(dt);
    },
    cizArka(tm) { g.globalAlpha = 1; aileCiz(t); },   // yumak ailesi yolun GERİSİNDE: karakterlerin önünden hiç geçmez
    ciz(tm) {
      g.globalAlpha = 1; salincakCiz(t); mantarCiz(t); ponponCizHepsi(t, false); dugmeCiz(); trenCiz(); kalpCiz(); halkaCiz(false);
    },
    cizOn(tm) {
      ponponCizHepsi(t, true); firlaCiz(t); halkaCiz(true); sapkaCiz();
      const Y = parcacikIslet(); if (Y) Y.parcacikCiz(g);
    },
    // Durakların dokunuşlarından SONRA gelir (bu durak en son kaydolur); yalnız kimse tüketmediyse çağrılır.
    // Yalnız Feza'ya dokunuş yutulur; süsler tepki verip false döner (yürüme parmağı yutulmaz).
    dokun(x, y) {
      if (salincakDokun(x, y)) return false;
      if (karakterDokun(x, y)) return true;
      if (trenDokun(x, y) || dugmeDokun(x, y) || mantarDokun(x, y)) return false;
      aileDokun(x, y);
      return false;
    }
  });

  // Test kancası
  window.TP15 = {
    get ponponlar() { return PONPON; }, get diziler() { return DIZILER; }, dugme: DUGME, aile: AILE, firla: FIRLA, sal: SAL, mantar: MANTAR,
    tren: TREN, sapka: SAPKA, kalp: KALP, ovgu: OV, merdiven: TP, say: SAY,
    get surpriz() { return surprizAktif; }, get t() { return t; }, karakterDokun, trenBaslat, sapkaBaslat, kalpBaslat
  };
})();
