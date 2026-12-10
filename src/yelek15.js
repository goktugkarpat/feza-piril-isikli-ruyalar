/* yelek15.js — Bölüm 15 "Babaannemin Yün Ülkesi", Durak 6: Feza'nın yeleği (sütun 900–1080). Sahibi: b15-yelek (BOLUM15.md D6).
   Akış: yol kenarında bir yumak-koltuk (arkalık = dev yumak, oturak = yün puf). Feza koltuğu geçince arkadan gelen Babaanne
   koltuğa varır, oturur (BABAANNE15.devral + poz 'otur_or'). Feza'nın başının üstünde 3 iri yumak (Mario blokları gibi) süzülüp hoplar
   (V15.renkler'den; azsa kırmızı, hardal, gök mavisi, nane). Feza zıplayıp KAFASIYLA vurunca ya da dokununca yumak "boing" diye ezilir,
   Feza'nın eline iner; ipliği uçup Babaanne'nin şişlerine bağlanır. Gövdeyle değmek SEÇMEZ (yürüyen çocuk yanlışlıkla seçmesin).
   Birlikte örme: Feza'ya ya da Babaanne'ye her dokunuşta yelekte bir sıra parlayarak eklenir, V ilmekler sıçrar (yunYelekSira).
   Süs rozetleri (yün yıldız yastığı, ponpon kalp, ponpon çiçek) Feza'nın önünde, yolun gerisinde iri süzülür; zıplayarak ya da
   dokunarak alınır, uçup yeleğe "pıt" yapışır. Seçilmezse Babaanne kendisi seçer. Örgünün ortasında bir kez Bilbo sağdan gelip
   Feza'nın yumağını kapar; Babaanne ipi olta gibi çekip geri alır, Bilbo popo üstü kayar, Babaanne önce şaşırır sonra güler.
   Bitince yelek süzülerek Feza'nın üstüne geçer: "ta-da" (yakın kadraj, Feza iki kez döner, lif ve ponpon konfeti, Bilbo iki kez
   havlar, Babaanne öpücük yollar, Pırıl takla atar, yelekte kısa ışık halkası). V15.yelekRenk (+ V15.yelekSus); Feza rüyanın geri
   kalanında yeleği GİYER. Feza durmadan geçerse Babaanne yumağı kendisi seçer, pufunda Feza'nın ardından yuvarlanarak örer.
   Hiçbir şey yolu kapatmaz; kapı yok. Takılma çaresi: 'or' evresinde 1 sn ilerleme yoksa Babaanne yürüyerek örer.

   YELEĞİN FEZA'NIN ÜSTÜNDE ÇİZİLMESİ (feza.js DEĞİŞMEDİ): feza.js'in genel işlevleri klasik betikte global adlardır ve çizim
   anında adlarıyla çağrılır. Yalnız BOLUM_NO === 15 iken üç işlev sarılır:
     fzTorso   (yandan görünüş: gövde çizildikten hemen sonra, aynı yerel çerçevede yelek; yakın kol sonra çizilir → kolsuz görünür)
     fzDrawFront + fzPrint (önden görünüş: gövde kırpması içinde, pijama deseninden sonra, gölgelendirmeden önce yelek)
   Koşul: V15.yelekRenk dolu, DURUM === 'oyun'. Öteki bölümlerde hiçbir şey sarılmaz (bit düzeyinde aynı).
   Yelek yün NESNESİDİR: gövdesi YD15 stockinette ilmek karosu (pattern), etek ve yaka ribana, iki ponpon düğme, göğüste süs rozeti.

   Dışa açık:
     window.yelek15Ciz(c, x, y, olcek, renk, sus, o) — saf çizim: önden, düz duran yelek. (x, y) = omuz çizgisinin ortası; boy ≈ 30, en ≈ 28.
        o = { k: 0..1 (örülen kısım; varsayılan 1), aski: true (askıda), sallan: radyan, parla: 0..1 (son sıra ışıldar), susR }
     window.YELEK15 = { giydir(renk, sus), renk, sus, durum, D }   (test / final için)

   SES15 (yeni Pırıl cümleleri; kayıt gelene kadar SES.LINES[k] yoksa sessizce geçilir):
     p_yn_yelek_zipla     "Zıpla, kafanla yumağa dokun!"
     p_yn_yelek_sus       "Yeleğine bir süs seç. Zıpla ya da dokun!"
     p_yn_yelek_birlikte  "Babaanneye dokun, birlikte örelim!"
     p_yn_yelek_bilbo     "Bilbo yumağı kaptı! Babaanne geri aldı."
   (eski: p_yn_yelek_sec, p_yn_yelek_yardim, p_yn_yelek_or, p_yn_yelek_giy)
*/
'use strict';
// Pırıl'ın sevinç taklası. Pırıl'ın durumu ortak.js'in global D'sidir; aşağıdaki kapalı işlevin kendi D'si onu gölgelediği için
// bu küçük yardımcı dışarıda durur (tepki15.js'teki takla kalıbının aynısı: Feza'nın yüzüne yakınsa yerinde sevinir).
function yelek15PirilTakla() {
  try {
    if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || typeof P === 'undefined') return false;
    if (typeof D === 'undefined' || !D || typeof drFree !== 'function' || typeof drMode !== 'function' || !drFree()) return false;
    const yon = D.face || 1, tx = D.x + yon * 20, yakin = Math.abs(D.x - P.x) < 70 && D.y > P.y - 150;
    if (!yakin && !(Math.abs(tx - P.x) < 60 && D.y - 40 < P.y)) { drMode('ilgi'); D.ik = 'takla'; D.ip = 0; D.tx0 = D.x; D.ty0 = D.y; D.tkDir = yon; }
    else { const yan = Math.sign(D.x - P.x) || -(P.f || 1); drMode('sevin'); D.sx0 = yakin ? P.x + yan * 72 : D.x; D.sy0 = Math.min(D.y - 16, P.y - 150); D.sevDur = 0.8; }
    if (typeof drSparkle === 'function') drSparkle(D.x, D.y, 5, 70);
    return true;
  } catch (e) { return false; }
}
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15) return;

  // ══════════════ renkler ══════════════
  const VARSAYILAN = ['#e0453a', '#e8ac2a', '#58a6e6', '#5fc79a'];   // kırmızı, hardal sarısı, gök mavisi, nane yeşili
  const TON = {};   // renk → { ana, a: açık, aa: çok açık, g: koyu, k: kontur, r: ribana }
  function hexRGB(h) {
    if (typeof h !== 'string') return [224, 69, 58];
    let s = h.trim(); if (s[0] === '#') s = s.slice(1);
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    const n = parseInt(s.slice(0, 6), 16);
    return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [224, 69, 58];
  }
  function karis(c, h, k) { return 'rgb(' + Math.round(c[0] + (h[0] - c[0]) * k) + ',' + Math.round(c[1] + (h[1] - c[1]) * k) + ',' + Math.round(c[2] + (h[2] - c[2]) * k) + ')'; }
  function tonlar(renk) {
    let t = TON[renk];
    if (t) return t;
    const c = hexRGB(renk), B = [255, 250, 240], K = [40, 20, 30];
    t = TON[renk] = { ana: karis(c, c, 0), a: karis(c, B, 0.32), aa: karis(c, B, 0.6), g: karis(c, K, 0.22), k: karis(c, K, 0.5), r: karis(c, K, 0.12) };
    return t;
  }
  function renkAl(v) { return typeof v === 'string' ? v : v && typeof v.renk === 'string' ? v.renk : null; }
  function uclu() {   // V15.renkler'den 3 renk (tekrarsız), eksikse sıcak varsayılanlarla
    const r = [], kay = typeof V15 !== 'undefined' && V15 && Array.isArray(V15.renkler) ? V15.renkler : [];
    for (let i = kay.length - 1; i >= 0 && r.length < 3; i--) { const c = renkAl(kay[i]); if (c && r.indexOf(c) < 0) r.push(c); }
    for (let i = 0; i < VARSAYILAN.length && r.length < 3; i++) if (r.indexOf(VARSAYILAN[i]) < 0) r.push(VARSAYILAN[i]);
    return r;
  }
  const PI = Math.PI, P2 = PI * 2;
  const sn = (v, a, b) => v < a ? a : v > b ? b : v;
  const kr = (a, b, k) => a + (b - a) * k;
  const ym = k => { k = sn(k, 0, 1); return k * k * (3 - 2 * k); };
  const pirilti = (x, y, n, renk) => { if (typeof burst === 'function') { try { burst(x, y, n, [renk, '#fff6dc', '#ffffff'], 120, 0.9, 7); } catch (e) { /* yut */ } } };
  const DUGME_RENK = '#fff4e2';   // ponpon düğmeler (krem)

  // ══════════════ örgü desenleri: YD15 karoları, bağlam başına bir kez pattern (karede yalnız hazır pattern) ══════════════
  const DSN_V = new WeakMap(), DSN_R = new WeakMap();   // bağlam → Map(renk → {p, w}); w: karodaki bir ilmek/sütun eni (piksel)
  const DSN_M = typeof DOMMatrix === 'function' ? new DOMMatrix() : null;   // tek matris, her çağrıda yeniden yazılır
  function desen(c, rib, renk, en) {   // en: istenen ilmek (ya da ribana sütunu) eni, yerel birim → pattern ya da null (yedek çizim)
    const Y = window.YD15;
    if (!Y || !DSN_M || !c || typeof c.createPattern !== 'function') return null;
    const W = rib ? DSN_R : DSN_V;
    let m = W.get(c); if (!m) { m = new Map(); W.set(c, m); }
    let d = m.get(renk);
    if (d === undefined) {
      d = null;
      try {
        const im = rib ? Y.ribanaKaro(renk, { w: 6, h: 12, sutun: 4, olc: 1 }) : Y.ilmekKaro(renk, { iw: 10, ih: 8, sutun: 4, sira: 4, olc: 1 });
        const p = im ? c.createPattern(im, 'repeat') : null;
        if (p && typeof p.setTransform === 'function') d = { p, w: rib ? (im.pw || 9.6) * (im.olc || 1) : (im.iw || 10) * (im.olc || 1) };
      } catch (e) { d = null; }
      m.set(renk, d);
    }
    if (!d) return null;
    const s = en / d.w; DSN_M.a = s; DSN_M.b = 0; DSN_M.c = 0; DSN_M.d = s; DSN_M.e = 0; DSN_M.f = 0;
    d.p.setTransform(DSN_M);
    return d.p;
  }

  // ══════════════ süs rozetleri: iri 3B yün/ponpon rozetler (bir kez önbelleğe; karede yalnız drawImage) ══════════════
  const SUSLER = ['yildiz', 'kalp', 'cicek'];   // ('cizgi' eski kayıtlar için çizilmeye devam eder)
  const SUS_RENK = { yildiz: '#ffe7a3', kalp: '#f58fb2', cicek: '#fff6ea' };
  const ROZ = { yildiz: null, kalp: null, cicek: null };   // tur → {b: 128 px tuval, k: 32 px tuval}; tuvalin .R'si içeriğin yarıçapı (px)
  const ROZ_N = 128, ROZ_R = 46;
  let rs = 1;
  const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;   // tohumlu: rozet her açılışta aynı
  function tuval(w, h) { const t = document.createElement('canvas'); t.width = w; t.height = h; return t; }
  function yildizYolu(cx, cy, R, ri) {   // köşeleri yuvarlanmış beş köşeli yastık yıldız
    const p = new Path2D(), X = [], Yy = [];
    for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i & 1 ? ri : R; X.push(cx + Math.cos(a) * rr); Yy.push(cy + Math.sin(a) * rr); }
    p.moveTo((X[9] + X[0]) / 2, (Yy[9] + Yy[0]) / 2);
    for (let i = 0; i < 10; i++) { const j = (i + 1) % 10; p.quadraticCurveTo(X[i], Yy[i], (X[i] + X[j]) / 2, (Yy[i] + Yy[j]) / 2); }
    p.closePath(); return p;
  }
  function kalpYolu(cx, cy, r) {
    const p = new Path2D();
    p.moveTo(cx, cy + r * 0.92);
    p.bezierCurveTo(cx - r * 1.32, cy + r * 0.05, cx - r * 0.98, cy - r * 1.08, cx, cy - r * 0.4);
    p.bezierCurveTo(cx + r * 0.98, cy - r * 1.08, cx + r * 1.32, cy + r * 0.05, cx, cy + r * 0.92);
    p.closePath(); return p;
  }
  // ponpon dokusu: siluetin içinde biten sık, kısa tutamlar (ışık sağ üstten), alt-sol iç gölge
  function tuyluDoldur(c, yol, cx, cy, R, renk, n) {
    const k = hexRGB(renk), A = [255, 250, 242], K = [72, 36, 58];
    const gr = c.createRadialGradient(cx + R * 0.3, cy - R * 0.35, R * 0.05, cx, cy, R * 1.05);
    gr.addColorStop(0, karis(k, A, 0.28)); gr.addColorStop(0.55, karis(k, k, 0)); gr.addColorStop(1, karis(k, K, 0.2));
    c.fillStyle = gr; c.fill(yol);
    c.save(); c.clip(yol); c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = cx + (rnd() * 2 - 1) * R * 1.2, y = cy + (rnd() * 2 - 1) * R * 1.2;
      if (!c.isPointInPath(yol, x, y)) continue;
      const dx = x - cx, dy = y - cy, a = Math.atan2(dy, dx) + (rnd() - 0.5) * 1.6, L = 2 + rnd() * 3.4, isik = (dx * 0.62 - dy * 0.78) / R;
      c.strokeStyle = isik > 0.25 ? karis(k, A, 0.18 + rnd() * 0.2) : isik < -0.35 ? karis(k, K, 0.1 + rnd() * 0.1) : karis(k, rnd() < 0.5 ? A : K, rnd() * 0.12);
      c.globalAlpha = 0.5 + rnd() * 0.45; c.lineWidth = 1.1 + rnd() * 1.1;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke();
    }
    c.globalAlpha = 1;
    const ig = c.createRadialGradient(cx + R * 0.3, cy - R * 0.35, R * 0.45, cx + R * 0.1, cy - R * 0.1, R * 1.35);   // alt-sol kapanma
    ig.addColorStop(0, 'rgba(70,34,56,0)'); ig.addColorStop(1, 'rgba(70,34,56,0.3)');
    c.fillStyle = ig; c.fillRect(cx - R * 1.4, cy - R * 1.4, R * 2.8, R * 2.8);
    c.restore();
  }
  // lif hâlesi: siluetin kenarından dışa taşan ince, kıvrık, yarı saydam lifler (ışık alan sağ üstte daha açık)
  function lifKenar(c, yol, cx, cy, renk, n, L) {
    const k = hexRGB(renk), A = [255, 252, 246];
    c.save(); c.lineWidth = 4; c.lineCap = 'round';
    let say = 0;
    for (let i = 0; i < n * 40 && say < n; i++) {
      const x = cx + (rnd() * 2 - 1) * ROZ_R * 1.15, y = cy + (rnd() * 2 - 1) * ROZ_R * 1.15;
      if (!c.isPointInStroke(yol, x, y) || !c.isPointInPath(yol, x, y)) continue;
      say++;
      const a = Math.atan2(y - cy, x - cx), b = (rnd() - 0.5) * 1.1, l = L * (0.5 + rnd() * 0.8), isik = Math.cos(a) * 0.62 - Math.sin(a) * 0.78;
      c.strokeStyle = karis(k, A, isik > 0 ? 0.55 : 0.25); c.globalAlpha = (isik > 0 ? 0.55 : 0.32) + rnd() * 0.2; c.lineWidth = 0.7 + rnd() * 0.6;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + Math.cos(a + b) * l * 0.6, y + Math.sin(a + b) * l * 0.6, x + Math.cos(a - b * 0.6) * l, y + Math.sin(a - b * 0.6) * l); c.stroke();
    }
    c.restore();
  }
  function rozetUret(tur) {
    rs = tur === 'yildiz' ? 11 : tur === 'kalp' ? 23 : 37;
    const b = tuval(ROZ_N, ROZ_N), c = b.getContext('2d'), cx = ROZ_N / 2, cy = ROZ_N / 2 + 2, R = ROZ_R, Y = window.YD15;
    // yumuşak temas gölgesi (rozet yastık gibi durur)
    c.fillStyle = 'rgba(70,40,60,0.13)'; c.beginPath(); c.ellipse(cx + 3, cy + 6, R * 0.95, R * 0.9, 0, 0, P2); c.fill();
    if (tur === 'yildiz') {   // yün yıldız yastığı: örgü dokulu, kenara doğru şişkin
      const yol = yildizYolu(cx, cy, R, R * 0.56), renk = SUS_RENK.yildiz;
      c.fillStyle = renk; c.fill(yol);
      c.save(); c.clip(yol);
      try {
        if (Y) { const p = c.createPattern(Y.ilmekKaro(renk, { iw: 10, ih: 8, sutun: 4, sira: 4, olc: 1 }), 'repeat'); if (p) { c.fillStyle = p; c.fillRect(0, 0, ROZ_N, ROZ_N); } }
      } catch (e) { /* düz kalır */ }
      const gr = c.createRadialGradient(cx + R * 0.22, cy - R * 0.25, R * 0.08, cx, cy, R * 1.02);
      gr.addColorStop(0, 'rgba(255,252,240,0.38)'); gr.addColorStop(0.5, 'rgba(255,252,240,0)'); gr.addColorStop(1, 'rgba(110,64,40,0.36)');
      c.fillStyle = gr; c.fillRect(0, 0, ROZ_N, ROZ_N);
      c.lineWidth = R * 0.24; c.strokeStyle = 'rgba(120,76,40,0.15)'; c.stroke(yol);   // kenar şişkinliği
      c.restore();
      lifKenar(c, yol, cx, cy, renk, 90, 7);
    } else if (tur === 'kalp') {   // ponpon kalp
      const yol = kalpYolu(cx, cy + 3, R * 0.98);
      tuyluDoldur(c, yol, cx, cy, R, SUS_RENK.kalp, 1300);
      lifKenar(c, yol, cx, cy, SUS_RENK.kalp, 110, 7);
    } else {   // ponpon çiçek: beş beyaz ponpon yaprak + sarı ponpon göbek
      const yap = Y ? Y.ponponResmi(SUS_RENK.cicek, 'o') : null, gob = Y ? Y.ponponResmi('#f7c948', 'o') : null;
      for (let i = 0; i < 5; i++) {
        const a = -PI / 2 + i * P2 / 5, px = cx + Math.cos(a) * R * 0.55, py = cy + Math.sin(a) * R * 0.55, r = R * 0.44;
        if (yap && yap.yR) { const s = r / yap.yR; c.drawImage(yap, px - yap.width * s / 2, py - yap.height * s / 2, yap.width * s, yap.height * s); }
        else { const p = new Path2D(); p.arc(px, py, r, 0, P2); tuyluDoldur(c, p, px, py, r, SUS_RENK.cicek, 260); }
      }
      const r = R * 0.38;
      if (gob && gob.yR) { const s = r / gob.yR; c.drawImage(gob, cx - gob.width * s / 2, cy - gob.height * s / 2, gob.width * s, gob.height * s); }
      else { const p = new Path2D(); p.arc(cx, cy, r, 0, P2); tuyluDoldur(c, p, cx, cy, r, '#f7c948', 240); }
    }
    b.R = R;
    // küçük sürüm (yelekteki göğüs süsü): iki adımda küçültülür, kenar parlamasın
    const o = tuval(64, 64); o.getContext('2d').drawImage(b, 0, 0, 64, 64);
    const k = tuval(32, 32); k.getContext('2d').drawImage(o, 0, 0, 32, 32); k.R = R / 4;
    return { b, k };
  }
  function rozetResmi(tur, kucuk) {
    if (!(tur in ROZ)) return null;
    let r = ROZ[tur];
    if (!r) { try { r = ROZ[tur] = rozetUret(tur); } catch (e) { ROZ[tur] = false; return null; } }
    return r ? (kucuk ? r.k : r.b) : null;
  }
  // rozet çiz: (x, y) merkez, r yarıçap (yerel birim). Rozet yoksa false (çağıran eski düz süsü çizer)
  function rozetCiz(c, tur, x, y, r) {
    const im = rozetResmi(tur, r < 8);
    if (!im) return false;
    const w = im.width * r / im.R;
    c.drawImage(im, x - w / 2, y - w / 2, w, w);
    return true;
  }
  // eski düz süs (YD15/rozet yoksa yedek; 'cizgi' bandı ayrıca çizilir)
  function yildizYol(c, x, y, r) {
    c.beginPath();
    for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i & 1 ? r * 0.46 : r; if (i) c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath();
  }
  function kalpYol(c, x, y, r) {
    c.beginPath();
    c.moveTo(x, y + r * 0.9);
    c.bezierCurveTo(x - r * 1.3, y + r * 0.05, x - r * 0.95, y - r * 1.05, x, y - r * 0.38);
    c.bezierCurveTo(x + r * 0.95, y - r * 1.05, x + r * 1.3, y + r * 0.05, x, y + r * 0.9);
    c.closePath();
  }
  function susCiz(c, sus, x, y, r, renk) {
    if (rozetCiz(c, sus, x, y, r * 1.35)) return;
    if (sus === 'yildiz') { yildizYol(c, x, y, r); c.fillStyle = renk; c.fill(); }
    else if (sus === 'kalp') { kalpYol(c, x, y, r); c.fillStyle = renk; c.fill(); }
    else if (sus === 'cicek') {
      c.fillStyle = renk;
      for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * P2 / 5; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.45, 0, P2); c.fill(); }
      c.fillStyle = '#f5c443'; c.beginPath(); c.arc(x, y, r * 0.36, 0, P2); c.fill();
    }
  }
  // ponpon düğme (YD15 ponponu; yoksa krem daire)
  const PON_O = { sx: 1, sy: 1, don: 0, hale: 1 };
  function dugme(c, x, y, r) {
    const Y = window.YD15;
    if (Y) { PON_O.sx = PON_O.sy = 1; PON_O.don = 0; PON_O.hale = 1; Y.ponpon(c, x, y, r, DUGME_RENK, PON_O); return; }
    c.fillStyle = DUGME_RENK; c.beginPath(); c.arc(x, y, r, 0, P2); c.fill();
  }

  // ══════════════ yedek ilmek çizimi (YD15 yokken) ══════════════
  function ilmekler(c, x0, x1, y0, y1, w, h, renk, kal) {
    c.strokeStyle = renk; c.lineWidth = kal; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath();
    for (let y = y0; y < y1; y += h) for (let x = x0; x < x1; x += w) {
      c.moveTo(x + w * 0.1, y); c.quadraticCurveTo(x + w * 0.3, y + h * 0.75, x + w * 0.5, y + h * 0.85);
      c.quadraticCurveTo(x + w * 0.7, y + h * 0.75, x + w * 0.9, y);
    }
    c.stroke();
  }
  function ribana(c, x0, x1, y0, y1, ad, renk, kal) {
    c.strokeStyle = renk; c.lineWidth = kal; c.lineCap = 'round';
    c.beginPath(); for (let x = x0; x <= x1; x += ad) { c.moveTo(x, y0); c.lineTo(x, y1); } c.stroke();
  }

  // ══════════════ 1) Feza'nın ÜSTÜNDE yelek ══════════════
  const Y = { renk: null, sus: null, giy0: -1e9, onFlag: false };
  function giyiliMi() {
    if (typeof V15 === 'undefined' || !V15 || !V15.yelekRenk) return false;
    if (typeof DURUM === 'undefined' || DURUM !== 'oyun') return false;
    return true;   // (rüyadaki yatma/uzanma pozlarında da giyili; sabah yatağı DURUM 'oyun' değildir → pijama)
  }
  function giyAlfa() { const t = (performance.now() - Y.giy0) / 1000; return t < 0.35 && t >= 0 ? ym(t / 0.35) : 1; }   // (durak uzaktayken de doğru: gerçek saat)
  function susVar(s) { return s === 'yildiz' || s === 'kalp' || s === 'cicek'; }

  // Yandan görünüş: fzTorso'nun yerel çerçevesi (kalçada, eğimle döndürülmüş; yüz +x yönünde). Gövde ölçeği fzTorso'daki gibi.
  function yelekYan(x, R, tm) {
    const renk = V15.yelekRenk, t = tonlar(renk), sus = V15.yelekSus || null;
    // (fezaCizPoz'un poz nesnelerinde bazı alanlar olmayabilir: hepsi sayıya zorlanır, NaN yeleği silmesin)
    const q = fzQ || {}, air = +R.air || 0, ew = +q.a_esW || 0, vy = +q.vy || 0, lift = air * sn(vy / 700, -0.4, 1) * 1.4 + ew * 1.6, fl = (air + ew) * Math.sin((+tm || 0) * 23) * 0.35;
    const rz = Math.max(0, +R.shr || 0) * 0.4, hb = 1.4 - lift + fl - rz, hf = 1.4 - lift * 0.7 - fl - rz, b = +R.breath || 0, cl = +q.a_cl || 0, ca = Math.abs(cl) * 0.22;
    const ga = giyAlfa();
    x.save();
    if (ga < 1) x.globalAlpha = ga;
    x.scale((1 + 0.026 * b) * 1.06, (1 + 0.038 * b) * 0.9);
    const ex = cl * 0.55, hbv = hb - ca + 0.2, hfv = hf - ca + 0.2;
    // gövde parçası: pijamadan biraz daha tombul; önde V yaka (pijama görünür)
    x.beginPath();
    x.moveTo(-5.95 + ex, hbv);
    x.quadraticCurveTo(-6.75 + cl * 0.22, -5, -6.25, -9.4);
    x.quadraticCurveTo(-6.15, -14.3, -2.6, -15.55);
    x.quadraticCurveTo(-0.6, -16.15, 0.7, -15.85);          // omuz üstü (boyna kadar)
    x.quadraticCurveTo(3.0, -12.2, 5.9, -8.3);              // V yaka: boyundan göğsün önüne
    x.quadraticCurveTo(8.25 + cl * 0.22, -4.4, 6.65 + ex, hfv);
    x.quadraticCurveTo(0.3 + cl * 0.8, (hbv + hfv) / 2 + 1.2, -5.95 + ex, hbv);
    x.closePath();
    x.fillStyle = t.ana; x.fill();
    x.save(); x.clip();
    // stockinette ilmek dokusu (benekli yün); YD15 yoksa çizgi V'ler
    const pv = desen(x, false, renk, 2.3);
    if (pv) { x.fillStyle = pv; x.fillRect(-8, -17, 18, 23); } else ilmekler(x, -7.2, 8.5, -15.6, hfv - 1.4, 2.25, 1.75, t.g, 0.5);
    // ışık (göğüs, sağ üst) ve gölge (sırt); mat yün: yumuşak değer farkı
    x.fillStyle = 'rgba(255,248,232,0.13)'; x.beginPath(); x.ellipse(4.2, -8.5, 2.8, 4.8, 0.25, 0, P2); x.fill();
    x.fillStyle = 'rgba(40,20,40,0.15)'; x.beginPath(); x.ellipse(-6.0, -6.0, 2.6, 10, 0, 0, P2); x.fill();
    // çizgi süsü (eski kayıtlar): göğüs hizasında enine krem bant
    if (sus === 'cizgi') { x.fillStyle = '#fff3dc'; x.fillRect(-8, -6.6, 17, 1.7); x.fillStyle = t.aa; x.fillRect(-8, -4.3, 17, 0.8); }
    // etek ribanası (dikey kabartma sütunlar)
    x.beginPath(); x.moveTo(-8, hbv - 1.9); x.quadraticCurveTo(0.3 + cl * 0.8, (hbv + hfv) / 2 - 0.7, 9, hfv - 1.9); x.lineTo(9, 5); x.lineTo(-8, 5); x.closePath();
    const pr = desen(x, true, renk, 1.0);
    x.fillStyle = pr || t.r; x.fill();
    if (!pr) ribana(x, -6.6, 8.2, hbv - 2.4, hbv + 1.6, 0.95, t.g, 0.3);
    x.strokeStyle = 'rgba(40,20,30,0.2)'; x.lineWidth = 0.35;   // ribananın üstündeki yumuşak oyuk
    x.beginPath(); x.moveTo(-8, hbv - 1.9); x.quadraticCurveTo(0.3 + cl * 0.8, (hbv + hfv) / 2 - 0.7, 9, hfv - 1.9); x.stroke();
    x.restore();
    // V yaka ribanası: tombul kenar + ince açık orta çizgi
    x.lineCap = 'round';
    x.strokeStyle = t.g; x.lineWidth = 1.45;
    x.beginPath(); x.moveTo(0.85, -15.6); x.quadraticCurveTo(3.0, -12.0, 5.7, -8.5); x.stroke();
    x.strokeStyle = t.r; x.lineWidth = 1.05; x.stroke();
    x.strokeStyle = t.a; x.lineWidth = 0.3;
    x.beginPath(); x.moveTo(1.15, -15.4); x.quadraticCurveTo(3.25, -12.1, 5.85, -8.8); x.stroke();
    // kol oyuğu: pijama görünür, çevresi ribana (yakın kol üstüne çizilir → kolsuz)
    x.fillStyle = FZ.pj; x.beginPath(); x.ellipse(1.05, -12.0, 2.35, 3.0, 0.15, 0, P2); x.fill();
    x.strokeStyle = t.r; x.lineWidth = 0.95; x.beginPath(); x.ellipse(1.05, -12.0, 2.55, 3.2, 0.15, 0, P2); x.stroke();
    // ponpon düğmeler (ön kenar boyunca) ve göğüste süs rozeti
    dugme(x, 6.45, -6.9, 0.8); dugme(x, 6.85, -1.2, 0.8);
    if (susVar(sus)) susCiz(x, sus, 4.5, -4.2, 1.75, '#fff3dc');
    // dış çizgi (yumuşak, koyu ton)
    x.strokeStyle = t.k; x.lineWidth = 0.32; x.globalAlpha *= 0.55;
    x.beginPath(); x.moveTo(-5.95 + ex, hbv); x.quadraticCurveTo(-6.75 + cl * 0.22, -5, -6.25, -9.4); x.quadraticCurveTo(-6.15, -14.3, -2.6, -15.55); x.stroke();
    x.restore();
  }

  // Önden görünüş: fzDrawFront'un gövde kırpması içinde (fzPrint'in çerçevesi geri alınır → gövde çerçevesi)
  function yelekOn(x) {
    const renk = V15.yelekRenk, t = tonlar(renk), sus = V15.yelekSus || null, ga = giyAlfa();
    x.save();
    if (ga < 1) x.globalAlpha = ga;
    x.scale(1 / 1.1, 1 / 0.92); x.translate(-0.4, -1.8); x.scale(fzFS, 1);   // fzPrint çağrısındaki dönüşümün tersi
    x.beginPath();
    x.moveTo(-2.9, -14.8);
    x.lineTo(-4.5, -14.6);
    x.quadraticCurveTo(-4.6, -9.8, -7.5, -8.4);             // sol kol oyuğu
    x.lineTo(-7.5, 4); x.lineTo(7.5, 4); x.lineTo(7.5, -8.4);
    x.quadraticCurveTo(4.6, -9.8, 4.5, -14.6);              // sağ kol oyuğu
    x.lineTo(2.9, -14.8);
    x.lineTo(0, -6.6);                                      // V yaka
    x.closePath();
    x.fillStyle = t.ana; x.fill();
    x.save(); x.clip();
    const pv = desen(x, false, renk, 2.45);
    if (pv) { x.fillStyle = pv; x.fillRect(-8, -16, 16, 21); } else ilmekler(x, -7.4, 7.4, -15.0, 0, 2.45, 1.8, t.g, 0.5);
    x.fillStyle = 'rgba(255,248,232,0.12)'; x.beginPath(); x.ellipse(2.8, -8, 2.6, 4.6, 0, 0, P2); x.fill();
    x.fillStyle = 'rgba(40,20,40,0.1)'; x.beginPath(); x.ellipse(-6.4, -4, 2.2, 8, 0, 0, P2); x.fill();
    if (sus === 'cizgi') { x.fillStyle = '#fff3dc'; x.fillRect(-8, -5.6, 16, 1.7); x.fillStyle = t.aa; x.fillRect(-8, -3.3, 16, 0.8); }
    const pr = desen(x, true, renk, 1.05);
    x.fillStyle = pr || t.r; x.fillRect(-8, -0.6, 16, 5);
    if (!pr) ribana(x, -7, 7, -0.9, 3.2, 1.0, t.g, 0.3);
    x.fillStyle = 'rgba(40,20,30,0.18)'; x.fillRect(-8, -0.75, 16, 0.4);
    x.restore();
    // V yaka ve kol oyuğu ribanası
    x.lineCap = 'round'; x.lineJoin = 'round';
    x.strokeStyle = t.g; x.lineWidth = 1.4;
    x.beginPath(); x.moveTo(-2.9, -14.6); x.lineTo(0, -6.9); x.lineTo(2.9, -14.6); x.stroke();
    x.strokeStyle = t.r; x.lineWidth = 1.0; x.stroke();
    x.strokeStyle = t.a; x.lineWidth = 0.3; x.beginPath(); x.moveTo(-2.4, -14.5); x.lineTo(0, -7.7); x.lineTo(2.4, -14.5); x.stroke();
    x.strokeStyle = t.r; x.lineWidth = 0.95;
    x.beginPath(); x.moveTo(-4.5, -14.6); x.quadraticCurveTo(-4.6, -9.8, -7.5, -8.4); x.moveTo(4.5, -14.6); x.quadraticCurveTo(4.6, -9.8, 7.5, -8.4); x.stroke();
    dugme(x, 0, -4.7, 0.85); dugme(x, 0, -1.9, 0.85);
    if (susVar(sus)) susCiz(x, sus, -3.4, -5.0, 1.7, '#fff3dc');
    x.restore();
  }

  // sarmalar (yalnız bu bölümde; öteki bölümlerde bu dosya hiç çalışmaz)
  try {
    if (typeof fzTorso === 'function' && typeof fzPrint === 'function' && typeof fzDrawFront === 'function') {
      const ozTorso = fzTorso, ozPrint = fzPrint, ozOn = fzDrawFront;
      fzTorso = function (x, R, tm) {
        ozTorso(x, R, tm);
        if (giyiliMi()) { try { yelekYan(x, R, tm); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('yelek15.yan', e); } }
      };
      fzDrawFront = function (x, tm) {
        const once = Y.onFlag; Y.onFlag = true;
        try { return ozOn(x, tm); } finally { Y.onFlag = once; }
      };
      fzPrint = function (x) {
        ozPrint(x);
        if (Y.onFlag && giyiliMi()) { try { yelekOn(x); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('yelek15.on', e); } }
      };
    }
  } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('yelek15.sar', e); }

  // ══════════════ 2) düz duran yelek (kucakta, havada, askıda) ══════════════
  // (x, y) omuz çizgisinin ortası; boy ≈ 30, en ≈ 28 (olcek 1). o.k: örülen kısım (üstten aşağı), o.aski: askı, o.sallan: radyan
  function yelek15Ciz(c, x, y, olcek, renk, sus, o) {
    if (!c) return;
    renk = renk || VARSAYILAN[0];
    const t = tonlar(renk);
    const k = o && Number.isFinite(o.k) ? sn(o.k, 0, 1) : 1, parla = o && o.parla > 0 ? Math.min(1, o.parla) : 0;
    c.save();
    c.translate(x, y); c.scale(olcek || 1, olcek || 1);
    if (o && o.sallan) c.rotate(o.sallan);
    if (o && o.aski) {   // ahşap askı
      c.strokeStyle = '#b98a5a'; c.lineWidth = 1.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-13, 1); c.quadraticCurveTo(0, -5, 13, 1); c.stroke();
      c.strokeStyle = '#8c8c96'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(0, -3); c.lineTo(0, -6); c.arc(1.6, -6, 1.6, PI, PI * 1.9); c.stroke();
    }
    const H = 30, alt = -1 + H * k;   // örülen satırların alt sınırı
    c.save();
    c.beginPath(); c.rect(-20, -4, 40, alt + 4); c.clip();
    // gövde
    c.beginPath();
    c.moveTo(-4.5, -1.2); c.lineTo(-8.5, -1.6);
    c.quadraticCurveTo(-9.2, 7, -14, 9.5);                  // kol oyuğu
    c.quadraticCurveTo(-14.6, 20, -13.6, 28.5);
    c.quadraticCurveTo(0, 30.2, 13.6, 28.5);
    c.quadraticCurveTo(14.6, 20, 14, 9.5);
    c.quadraticCurveTo(9.2, 7, 8.5, -1.6);
    c.lineTo(4.5, -1.2); c.lineTo(0, 13.5); c.closePath();
    c.fillStyle = t.ana; c.fill();
    c.save(); c.clip();
    const pv = desen(c, false, renk, 3.2);
    if (pv) { c.fillStyle = pv; c.fillRect(-15, -2, 30, 32); } else ilmekler(c, -14.5, 14.5, -1.5, 27, 3.2, 2.5, t.g, 0.9);
    c.fillStyle = 'rgba(255,248,232,0.13)'; c.beginPath(); c.ellipse(6, 11, 4.5, 8, 0, 0, P2); c.fill();     // ışık sağ üstten
    c.fillStyle = 'rgba(40,20,40,0.12)'; c.beginPath(); c.ellipse(-13, 18, 3.5, 12, 0, 0, P2); c.fill();   // sol kenar gölgede
    if (sus === 'cizgi') { c.fillStyle = '#fff3dc'; c.fillRect(-15, 15, 30, 2.6); c.fillStyle = t.aa; c.fillRect(-15, 19, 30, 1.2); }
    const pr = desen(c, true, renk, 1.7);
    c.fillStyle = pr || t.r; c.fillRect(-15, 24.2, 30, 7);
    if (!pr) ribana(c, -13, 13, 24.4, 29.5, 1.7, t.g, 0.9);
    c.fillStyle = 'rgba(40,20,30,0.2)'; c.fillRect(-15, 24, 30, 0.7);
    c.restore();
    // yaka ve kol oyukları: tombul ribana kenar (koyu alt vuruş + ana + ince ışık)
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = t.g; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(-4.4, -1); c.lineTo(0, 12.8); c.lineTo(4.4, -1); c.stroke();
    c.strokeStyle = t.r; c.lineWidth = 1.9; c.stroke();
    c.strokeStyle = t.a; c.lineWidth = 0.5; c.beginPath(); c.moveTo(-3.6, -0.8); c.lineTo(0, 11.2); c.lineTo(3.6, -0.8); c.stroke();
    c.strokeStyle = t.g; c.lineWidth = 2.1;
    c.beginPath(); c.moveTo(-8.5, -1.4); c.quadraticCurveTo(-9.2, 7, -14, 9.5); c.moveTo(8.5, -1.4); c.quadraticCurveTo(9.2, 7, 14, 9.5); c.stroke();
    c.strokeStyle = t.r; c.lineWidth = 1.4; c.stroke();
    if (alt > 16) dugme(c, 0, 16.6, 1.35);
    if (alt > 21) dugme(c, 0, 21.0, 1.35);
    if (susVar(sus)) {
      const big = o && o.susR;
      susCiz(c, sus, big ? 0 : -6.6, 17, big ? o.susR : 2.5, '#fff3dc');
    }
    // yumuşak dış çizgi
    c.strokeStyle = t.k; c.lineWidth = 0.9; c.globalAlpha *= 0.5;
    c.beginPath(); c.moveTo(-14, 9.5); c.quadraticCurveTo(-14.6, 20, -13.6, 28.5); c.quadraticCurveTo(0, 30.2, 13.6, 28.5); c.quadraticCurveTo(14.6, 20, 14, 9.5); c.stroke();
    c.restore();
    // örülmekte olan satırın kenarı (şişin altında ilmek sırası); yeni sıra eklenince ışıldar
    if (k < 1 && k > 0.02) {
      if (parla > 0) { c.fillStyle = 'rgba(255,246,214,' + (0.55 * parla).toFixed(2) + ')'; c.fillRect(-14.5, alt - 3.2, 29, 3.4); }
      c.strokeStyle = parla > 0.3 ? '#fff6d6' : t.a; c.lineWidth = 1.2 + parla * 0.6; c.lineCap = 'round';
      c.beginPath(); for (let i = -13; i <= 13; i += 2.6) { c.moveTo(i, alt - 0.6); c.lineTo(i + 1.3, alt + 0.9); } c.stroke();
    }
    c.restore();
  }
  window.yelek15Ciz = yelek15Ciz;

  // ══════════════ 3) durak ══════════════
  // Koltuk durağın BAŞINDA: Feza onu geçince yumaklar Feza'nın başının üstünde belirir; Babaanne (arkada) Feza'yı geçmeden koltuğa varır.
  const SX = 958 * T, ZY = 720;                       // koltuğun yeri (Babaanne'nin ayak noktası)
  const SEC_DX = [185, 267, 349], YR = 30, SEC_Y = ZY - 150;   // Mario yumakları: başın üstünde, aralarında 82 birim (Pırıl'ın uçtuğu yerden biraz ileride)
  const BAS_PAY = 78;                                 // Feza'nın baş tepesi: P.y - 78
  const SUS_R = 30, SUS_OLC = 0.85, SUS_Y = ZY - 100; // süs rozetleri: iri, yolun gerisinde (y −22, ölçek .85), Feza'nın başı hizası
  const SUS_DX0 = 170, SUS_ARA = 92;                  // Feza'nın önünde ilk rozetin uzaklığı ve aralık
  const TOP_R = 11;                                   // Feza'nın elindeki yumak
  const SIRA_K = 1 / 12;                              // bir dokunuşta eklenen sıra (yelek 12 sıra)
  const D = {
    evre: 'bekle',     // bekle → sec (yumaklar; Babaanne koltuğa yürür) → or (örüyor) → goster → uc → don (Feza döner) → bitti
    t: 0, evT: 0, bax: 0, baFaz: 0, sahip: false, oturdu: false, yuruyerek: false,
    renkler: VARSAYILAN.slice(0, 3), yum: [], susB: [], secilen: -1, kendi: false,
    k: 0, hiz: 0, susGos: false, susT: 0, orT: 0, renk: null, sus: null, susTak: false, susKendi: false, yardim: false, ziplaSoz: false, sozT: -1,
    birlikteSoz: false, bagT: -1, ipUc: 1, ipX0: 0, ipY0: 0, ipDalga: 0, siraParla: 0, sira: 0, mrd: 0, mrdT: -9, susParla: 0,
    kSon: 0, baxSon: 0, kxSon: 0, durT: 0,
    ux: 0, uy: 0, ux0: 0, uy0: 0, donT: 9, donF: 1, donGec: 0, bilbo: false, baYur: false, giydirdik: false, taDa: false, hav: false,
    opucuk: false, pirilT: false, halkaT: 9, ifadeT: 0, ipBag: false, ilm: []
  };
  for (let i = 0; i < 3; i++) {
    D.yum.push({ x: 0, y: 0, a: 0, s: 1, ez: 0, ezv: 0, vy: 0, don: 0, durum: 'yok', t: 0, ph: i * 1.9 });
    D.susB.push({ x: 0, y: 0, hx: 0, x0: 0, y0: 0, a: 0, s: 1, durum: 'yok', t: 0, ph: i * 1.3 + 0.5 });
  }
  for (let i = 0; i < 10; i++) D.ilm.push({ x: 0, y: 0, vx: 0, vy: 0, t: 9 });   // örerken sıçrayan ilmekler (havuz; karede nesne üretilmez)
  // Feza'nın elindeki yumak: yok → in (Mario yumağından ele) → fez (elde) → kap (Bilbo'nun ağzına) → bilbo → ucBa (Babaanne'ye) → geri → fez … → bitti
  const TOP = { durum: 'yok', x: 0, y: 0, x0: 0, y0: 0, r0: TOP_R, t: 0, sure: 0.7, don: 0, f: 1, fir: 0 };
  // Bilbo şakası (örgünün ortasında bir kez): yok → gel → kap → kac → cek → popo → geri → bitti
  const BS = { ad: 'yok', t: 0, kayV: 0 };
  // ta-da konfetisi: sabit havuz (24 lif + 12 ponpon); karede nesne üretilmez
  const KONF = [];
  for (let i = 0; i < 40; i++) KONF.push({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, omur: 1, r: 4, tur: 0, renk: '#fff', don: 0, vd: 0 });
  const KONF_RENK = ['#f58fb2', '#ffe7a3', '#a8d8f0', '#b9a3dc', '#9fdcc8', '#fff6ea'];
  const YURU_OPT = { orgu: { renk: null, boy: 0 } };
  const BA_O = { poz: 'otur_or', yon: 1, ifade: '', faz: 0, sepet: true, pozB: '', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0, pozT: 0, orgu: { renk: null, boy: 0 } };
  let baPoz = 'yuru', baPozOnce = 'yuru', baGecis = 1, baPozT = 0, baIfade = '';
  function baPozAyarla(ad) { if (ad !== baPoz) { baPozOnce = baPoz; baPoz = ad; baGecis = 0; baPozT = 0; } }
  const ba = () => (typeof BABAANNE15 !== 'undefined' && BABAANNE15 && BABAANNE15.st) ? BABAANNE15 : null;
  const bil = () => (typeof BILBO15 !== 'undefined' && BILBO15 && BILBO15.st) ? BILBO15 : null;
  // yeni pozlar (b15-karakter) yayınlanmışsa onlar, yoksa eski karşılığı
  const biPoz = (ad, yedek) => { const B = bil(); return B && B.POZLAR && B.POZLAR[ad] ? ad : yedek; };
  const baPozSec = (ad, yedek) => { const B = ba(); return B && B.POZLAR && B.POZLAR[ad] ? ad : yedek; };
  const mz = (ad, o) => { if (window.MZ15 && typeof MZ15.cal === 'function') { try { MZ15.cal(ad, o); } catch (e) { /* yut */ } } };
  const soz = k => { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k] && typeof SES.soyle === 'function') { try { SES.soyle(k); } catch (e) { /* yut */ } } };
  const MZ_O = { n: 0, g: 0, kez: 0 };   // ses seçenekleri (karede yeni nesne olmasın)
  const mzN = (ad, n) => { MZ_O.n = n; MZ_O.g = 0; MZ_O.kez = 0; mz(ad, MZ_O); };
  const mzG = (ad, gg) => { MZ_O.n = 0; MZ_O.g = gg; MZ_O.kez = 0; mz(ad, MZ_O); };
  function evre(ad) { D.evre = ad; D.evT = 0; }
  // Babaanne'nin kucağı (örgünün şişleri) — oturan pozda ellerin yaklaşık yeri
  function kucakX() { return D.bax + 19; }
  function kucakY() { return ZY - 52; }
  // örgü şişlerinin ucu (dünya): oturup örerken kucak; yoksa Babaanne'nin son çizimindeki önde el (yedek: tahmin)
  const IG = { x: 0, y: 0 };
  function igne() {
    const B = ba(), E = window.BABAANNE15_ELLER, bx = D.sahip ? D.bax : B && B.st.hazir ? B.st.x : P.x - 100;
    if (D.sahip && D.oturdu && baPoz === 'otur_or') { IG.x = kucakX() + 3; IG.y = kucakY() + 1; }
    else if (E && Number.isFinite(E.onX) && Number.isFinite(E.onY) && Math.abs(E.onX - bx) < 90) { IG.x = E.onX; IG.y = E.onY; }
    else { IG.x = bx + 18; IG.y = ZY - 66; }
    return IG;
  }
  // Feza'nın eli (yumağı tuttuğu yer): önündeki el, göğüs hizası
  const EL = { x: 0, y: 0 };
  function el() { EL.x = P.x + TOP.f * 17; EL.y = P.y - 40 + 16 * sn(+P.a_sit || 0, 0, 1) + Math.sin(D.t * 5) * 1.1; return EL; }
  // Bilbo'nun ağzı (bilbo15 yayınlıyorsa onun noktası)
  const AG = { x: 0, y: 0 };
  function agiz() {
    const Bi = bil(), N = window.BILBO15_NOKTA;
    if (N && Number.isFinite(N.agizX) && Bi && Math.abs(N.agizX - Bi.st.x) < 80) { AG.x = N.agizX; AG.y = N.agizY; }
    else if (Bi) { const yon = Bi.st.yon === 1 ? 1 : -1; AG.x = Bi.st.x + yon * 33; AG.y = Bi.st.y - 33; }
    else { AG.x = P.x + 50; AG.y = ZY - 30; }
    return AG;
  }
  function ilmekSicrat(n) {
    for (let j = 0; j < n; j++) for (const p of D.ilm) if (p.t > 0.9) {
      const I = igne();
      p.x = I.x + (Math.random() - 0.5) * 16; p.y = I.y + 8 + Math.random() * 14 * D.k;
      p.vx = 30 + Math.random() * 70; p.vy = -110 - Math.random() * 70; p.t = 0; break;
    }
  }
  function konfeti(x, y, nLif, nPon, renk) {   // lif + ponpon konfeti (sabit havuzdan)
    let lif = nLif, pon = nPon;
    for (const p of KONF) {
      if (p.on) continue;
      if (lif <= 0 && pon <= 0) break;
      const tur = lif > 0 ? 0 : 1; if (tur === 0) lif--; else pon--;
      const a = -PI / 2 + (Math.random() - 0.5) * 2.4, v = 120 + Math.random() * 170;
      p.on = true; p.tur = tur; p.x = x + (Math.random() - 0.5) * 14; p.y = y + (Math.random() - 0.5) * 10;
      p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 60; p.t = 0; p.omur = tur ? 1.5 + Math.random() * 0.6 : 1.0 + Math.random() * 0.6;
      p.r = tur ? 3.2 + Math.random() * 2 : 5 + Math.random() * 4; p.don = Math.random() * P2; p.vd = (Math.random() - 0.5) * 6;
      p.renk = renk && Math.random() < 0.4 ? renk : KONF_RENK[(Math.random() * KONF_RENK.length) | 0];
    }
  }

  // ── Mario yumağı seçildi (kafa / dokunuş / Babaanne kendi seçti)
  function sec(i, nasil) {
    if (D.secilen >= 0 || i < 0 || i > 2) return;
    const y = D.yum[i]; if (y.durum !== 'var' && y.durum !== 'gel') return;
    D.secilen = i; D.renk = D.renkler[i]; D.kendi = nasil === 'kendi';
    y.durum = 'boing'; y.t = 0; y.vy = nasil === 'kafa' ? -190 : -120; y.ezv = 6.5; y.a = 1; y.s = 1;   // aşağıdan vurulunca ezilip sıçrar
    for (let j = 0; j < 3; j++) if (j !== i && D.yum[j].durum !== 'yok') { D.yum[j].durum = 'uc'; D.yum[j].t = 0; }
    pirilti(y.x, y.y + YR * 0.6, 10, D.renk); mzG('boing', nasil === 'kafa' ? 0.8 : 0.5);
    if (D.kendi && D.sahip && D.oturdu === false) baPozAyarla('isaret');
    try { OLAY.emit('yunYelekRenk', { renk: D.renk, kendi: D.kendi }); } catch (e) { /* yut */ }
    if (!D.sahip) D.yuruyerek = true;   // Babaanne devralınmadı (st.368): yürürken örer, 'or' k=0'da kalmaz
    evre('or');
  }
  // boing bitti: yumak Feza'nın eline iner, ipliğinin ucu Babaanne'nin şişlerine uçar
  function topEleGonder(y) {
    TOP.durum = 'in'; TOP.t = 0; TOP.sure = 0.7; TOP.x0 = y.x; TOP.y0 = y.y; TOP.x = y.x; TOP.y = y.y; TOP.r0 = YR * y.s; TOP.f = P.f === -1 ? -1 : 1;
    D.ipUc = 0; D.ipX0 = y.x; D.ipY0 = y.y; mzG('zip', 0.35);
  }
  function topGit(durum, x0, y0, sure) { TOP.durum = durum; TOP.t = 0; TOP.sure = sure; TOP.x0 = x0; TOP.y0 = y0; TOP.r0 = TOP_R; }
  // ── süs rozeti seçildi (zıplama / dokunuş / Babaanne kendi seçti)
  const SIRA_SUS = [1, 0, 2];   // Babaanne'nin seçme sırası (kalp önce)
  function susSec(i, nasil) {
    if (D.sus || i < 0 || i > 2) return;
    const b = D.susB[i]; if (b.durum !== 'var' && b.durum !== 'gel' && b.durum !== 'gel2') return;
    D.sus = SUSLER[i]; D.susKendi = nasil === 'kendi'; D.susTak = false;
    b.durum = 'git'; b.t = 0; b.x0 = b.x; b.y0 = b.y;
    for (let j = 0; j < 3; j++) if (j !== i && D.susB[j].durum !== 'yok' && D.susB[j].durum !== 'git') { D.susB[j].durum = 'uc'; D.susB[j].t = 0; }
    pirilti(b.x, b.y, 8, SUS_RENK[D.sus]); mzN('yildiz', 3 + i); ilmekSicrat(2);
  }
  // rozetin yeleğe yapışacağı nokta (kucaktaki yeleğin göğsü; yürüyerek örerken şişlerin altı)
  const SUSH = { x: 0, y: 0 };
  function susHedef() {
    if (D.sahip && D.oturdu && !D.yuruyerek) { SUSH.x = kucakX() + 1 - 6.6 * 0.95; SUSH.y = kucakY() + 1 + 17 * 0.95; }
    else { const I = igne(); SUSH.x = I.x; SUSH.y = I.y + 12; }
    return SUSH;
  }
  function susGoster() {
    D.susGos = true; D.susT = D.evT;
    for (let i = 0; i < 3; i++) { const b = D.susB[i]; b.durum = 'gel'; b.t = -0.15 * i; b.a = 0; b.hx = P.x + SUS_DX0 + SUS_ARA * i; b.x = b.hx; b.y = SUS_Y; b.x0 = b.x; b.y0 = SUS_Y + 30; }
  }
  // birlikte örme: Feza'ya ya da Babaanne'ye dokununca bir sıra (tepki merdiveni: 4 sn içinde 3. büyük, 5. gizli sürpriz)
  function siraEkle() {
    D.mrd = D.t - D.mrdT < 4 ? D.mrd + 1 : 1; D.mrdT = D.t;
    const tavan = susTavan();
    D.k = Math.min(tavan, D.k + SIRA_K); D.sira++;
    D.hiz = Math.min(3, D.hiz + 0.9); D.siraParla = 1; D.ipDalga = 1;
    ilmekSicrat(D.mrd >= 3 ? 6 : 3);
    mzN('tikir', (D.sira % 4) + (D.mrd >= 3 ? 3 : 0));
    try { OLAY.emit('yunYelekSira', { n: D.sira }); } catch (e) { /* yut */ }
    if (D.mrd === 3) { baIfade = 'mutlu'; D.ifadeT = 0.9; mzN('kikir', 1); const I = igne(); konfeti(I.x, I.y, 6, 0, D.renk); }
    if (D.mrd === 5) { TOP.fir = 1; yelek15PirilTakla(); mzN('zincir', 5); konfeti(TOP.x, TOP.y, 8, 2, D.renk); }
  }
  function susTavan() { return !D.sus && (!D.susGos || D.evT - D.susT < 4) ? 0.88 : 1; }   // süs seçilmeden yelek bitmez (en çok 4 sn bekler)
  function giydir(renk, sus) {
    if (typeof V15 === 'undefined' || !V15) return;
    V15.yelekRenk = renk || VARSAYILAN[0]; V15.yelekSus = sus || null;
    Y.giy0 = performance.now();
    try { OLAY.emit('yunYelekGiydi', { renk: V15.yelekRenk, sus: V15.yelekSus }); } catch (e) { /* yut */ }
  }
  function yumaklariGoster() {
    D.renkler = uclu();
    for (let i = 0; i < 3; i++) { const y = D.yum[i]; y.durum = 'gel'; y.t = -0.18 * i; y.x = SX + SEC_DX[i]; y.y = SEC_Y; y.a = 0; y.ez = 0; y.ezv = 0; }
    bilboAl();   // Bilbo yalnız Feza dururken ve Feza'nın en az 85 sağındaysa devralınır (sıra kuzular → Babaanne → Feza → Bilbo)
    soz('p_yn_yelek_sec'); D.sozT = D.t;
    try { OLAY.emit('yunYelekGoster', { x: SX + SEC_DX[1], y: SEC_Y }); } catch (e) { /* yut */ }
    const Yd = window.YD15;   // yumak önbelleklerini ısıt (karede ≤ 1 iş, dunya15 işletir)
    if (Yd && typeof Yd.isitIste === 'function') { try { for (let i = 0; i < 3; i++) Yd.isitIste(['yumak', D.renkler[i], 'o', i]); } catch (e) { /* yut */ } }
  }
  // Yuvarlanan yumak-puf: KX koltuğun şimdiki yeri, KXh gideceği yer (renk seçilince Babaanne'nin yanına yuvarlanır)
  let KX = SX, KXh = SX, kDon = 0;
  function koltukAdim(dt) {
    const f = KXh - KX; if (Math.abs(f) < 0.5) { KX = KXh; return; }
    const v = Math.sign(f) * Math.min(Math.abs(f), Math.max(60, Math.min(420, Math.abs(f) * 3), typeof P !== 'undefined' && D.oturdu ? Math.abs(P.vx || 0) * 1.15 : 0) * dt);   // Feza'nın hızına yetişir
    KX += v; kDon += v / 33;   // yuvarlanma: sarım çizgileri döner
    if (D.oturdu && D.sahip) D.bax = KX;   // Babaanne pufun üstünde birlikte yuvarlanır
  }
  function babaanneYurut(dt, px) {
    const B = ba(); if (!D.sahip || D.oturdu) return;
    // renk seçilmeden: koltuğa doğru (Feza'yı geçmeden). Seçildikten sonra: Feza'nın ~110 gerisine (ekranda), puf ona yuvarlanır
    const hedef = D.renk ? px - 100 : Math.min(SX, px - 95), fark = hedef - D.bax, v = D.renk || px - D.bax < 110 ? 320 : 150;
    D.baYur = Math.abs(fark) > 1.5;
    if (D.baYur) { const ad = Math.sign(fark) * Math.min(Math.abs(fark), v * dt); D.bax += ad; D.baFaz = (D.baFaz + Math.abs(ad) / 64) % 1; baPozAyarla(D.renk ? 'or' : 'yuru'); }
    else if (baPoz !== 'isaret' || baPozT > 1.2) baPozAyarla(D.renk ? 'or' : 'dur');
    if (B) { B.st.x = D.bax; B.st.y = ZY; B.st.yon = 1; }
    if (D.renk) KXh = D.bax;   // puf Babaanne'ye gelir
    if ((!D.renk && D.bax >= SX - 1.5 && Math.abs(KX - SX) < 2) || (D.renk && Math.abs(KX - D.bax) < 6 && px - D.bax < 360)) {
      D.bax = KX; KXh = KX; D.oturdu = true; D.oturT = 0; baPozAyarla('otur_or');
    }
  }

  // ── Bilbo şakası: Feza'nın yumağını kapar, Babaanne ipi olta gibi çekip geri alır, Bilbo popo üstü kayar
  function bilboSakaDene() {
    if (BS.ad !== 'yok' || D.evre !== 'or' || D.k < 0.35 || D.k > 0.86 || TOP.durum !== 'fez' || !D.sahip || !D.oturdu || D.yuruyerek) return;
    const Bi = bil(); if (!Bi || !Bi.st.hazir || (Bi.st.sahip && !D.bilbo)) return;
    if (!P.ground || P.ucus || Math.abs(P.vx || 0) > 18 || P.f !== 1) return;   // Feza duruyor ve sağa (Bilbo'ya) bakıyor
    const dx = Bi.st.x - P.x; if (dx < 75 || dx > 380) return;
    if (!D.bilbo) { Bi.devral('yelek'); D.bilbo = true; }
    Bi.git(P.x + 92); BS.ad = 'gel'; BS.t = 0;
  }
  function bilboSakaBitir() {   // (yarıda kalırsa yumak Feza'ya kibarca döner)
    const Bi = bil();
    if (Bi && D.bilbo) { Bi.tasi(null); Bi.poz(null); }
    if (TOP.durum === 'kap' || TOP.durum === 'bilbo' || TOP.durum === 'ucBa' || TOP.durum === 'ba') { const ox = TOP.durum === 'bilbo' ? agiz().x : TOP.x, oy = TOP.durum === 'bilbo' ? AG.y : TOP.y; topGit('geri', ox, oy, 0.45); }
    bilboBirak(); BS.ad = 'bitti'; baIfade = '';
    if (D.sahip && D.oturdu) baPozAyarla('otur_or');
  }
  function bilboSakaAdim(dt) {
    if (BS.ad === 'yok' || BS.ad === 'bitti') return;
    const Bi = bil(); BS.t += dt;
    if (!Bi || !D.bilbo || !D.sahip || (BS.ad !== 'geri' && (Math.abs(P.vx || 0) > 60 || P.ucus))) { bilboSakaBitir(); return; }   // (yerinde hoplamak bozmaz; yürümeye başlarsa biter)
    if (Bi.st.x < P.x + 80) Bi.st.x = P.x + 80;   // Bilbo hep Feza'nın sağında (≥ 75)
    switch (BS.ad) {
      case 'gel':   // sağdan yaklaşır, Feza'ya döner
        if (Math.abs(Bi.st.x - (P.x + 92)) < 5 || BS.t > 1.6) { BS.ad = 'kap'; BS.t = 0; Bi.st.yon = -1; Bi.poz('kokla', 0.8); const E = el(); topGit('kap', E.x, E.y, 0.34); mzG('zip', 0.25); }
        break;
      case 'kap':   // boynunu uzatıp yumağı kapar
        Bi.st.yon = -1;
        if (TOP.durum === 'bilbo') {
          BS.ad = 'kac'; BS.t = 0; Bi.tasi(D.renk); const tp = biPoz('tasi', null); Bi.poz(tp, tp ? 0.9 : 0); Bi.git(P.x + 140);
          soz('p_yn_yelek_bilbo'); baPozAyarla('otur_or'); baIfade = 'sasir'; mzN('kikir', 0);
          try { OLAY.emit('yunBilboSaka', { tur: 'yelekKap' }); } catch (e) { /* yut */ }
        }
        break;
      case 'kac':   // gururla birkaç adım kaçar; ip gerilir
        if (BS.t > 0.75) { BS.ad = 'cek'; BS.t = 0; baPozAyarla(baPozSec('cek', 'isaret')); }
        break;
      case 'cek':   // Babaanne ipi olta gibi çeker: yumak ağızdan fırlayıp Babaanne'ye uçar
        if (BS.t > 0.3) {
          const A = agiz(); Bi.tasi(null); topGit('ucBa', A.x, A.y, 0.5); mzG('boing', 0.6);
          BS.ad = 'popo'; BS.t = 0; BS.kayV = 120; Bi.st.yon = -1; Bi.poz(biPoz('popo', 'otur'), 1.5);
        }
        break;
      case 'popo':   // Bilbo popo üstü kayar; Babaanne önce şaşırır, sonra güler
        Bi.st.yon = -1; Bi.st.x += BS.kayV * dt; BS.kayV *= Math.exp(-dt * 4);
        if (BS.t > 0.5 && baIfade === 'sasir') { baIfade = 'kahkaha'; baPozAyarla('otur_or'); mzN('kikir', 2); }
        if (BS.t > 1.5) { const ox = TOP.x, oy = TOP.y; topGit('geri', ox, oy, 0.55); BS.ad = 'geri'; BS.t = 0; }
        break;
      case 'geri':   // Babaanne yumağı Feza'ya geri atar
        if (TOP.durum === 'fez') { baIfade = ''; Bi.poz(null); bilboBirak(); BS.ad = 'bitti'; }
        break;
    }
  }

  if (typeof YUN15 !== 'undefined' && YUN15 && typeof YUN15.durak === 'function') YUN15.durak({
    ad: 'yelek', x0: 900, x1: 1080,
    kur() {
      if (typeof V15 !== 'undefined' && V15) { V15.yelekSus = V15.yelekSus || null; if (V15.yelekRenk) evre('bitti'); }
    },
    adim(dt) {
      D.t += dt;
      if (typeof DURUM === 'undefined' || DURUM !== 'oyun' || typeof P === 'undefined') return;
      D.evT += dt; baGecis = Math.min(1, baGecis + dt / 0.32); baPozT += dt;
      D.orT += dt * (1 + D.hiz * 1.6);   // şişlerin hızı (dokundukça hızlanır)
      D.siraParla = Math.max(0, D.siraParla - dt * 2); D.ipDalga = Math.max(0, D.ipDalga - dt * 1.6); D.susParla = Math.max(0, D.susParla - dt * 1.5);
      if (D.ifadeT > 0) { D.ifadeT -= dt; if (D.ifadeT <= 0 && baIfade === 'mutlu') baIfade = ''; }
      for (const p of D.ilm) if (p.t < 0.9) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; }
      for (const p of KONF) if (p.on) {
        p.t += dt; if (p.t >= p.omur) { p.on = false; continue; }
        const sur = Math.max(0, 1 - (p.tur ? 1.2 : 2.6) * dt);
        p.vx *= sur; p.vy = p.vy * sur + (p.tur ? 260 : 70) * dt; p.x += (p.vx + Math.sin(p.t * 6 + p.don) * 12) * dt; p.y += p.vy * dt; p.don += p.vd * dt;
      }
      if (D.halkaT < 9) D.halkaT += dt;
      // rozet önbellekleri: durağa yaklaşırken karede en çok bir tane hazırlanır
      if (P.x > SX - 2400 && P.x < SX + 7000) { for (const s of SUSLER) if (ROZ[s] === null) { rozetResmi(s, false); break; } }
      const B = ba(), px = P.x;
      // ── bekle: Feza koltuğu geçince yumaklar HEMEN belirir; Babaanne arkadan koltuğa gelir
      if (D.evre === 'bekle') {
        if (typeof V15 !== 'undefined' && V15 && V15.yelekRenk) { evre('bitti'); return; }
        if (px > SX + 70 && px < SX + 1400) {
          if (B && B.st.hazir && B.st.x < SX + 10 && B.st.x > SX - 1200) { B.devral('yelek'); D.sahip = true; D.bax = B.st.x; D.baFaz = B.st.faz || 0; baPoz = baPozOnce = 'yuru'; baGecis = 1; }
          yumaklariGoster(); evre('sec');
        } else if (px > SX + 1400) {   // (b15x ile ileriden başlandı) yelek doğrudan gelir
          D.renkler = uclu(); D.renk = D.renkler[0]; D.kendi = true; D.k = 1; D.yuruyerek = true; D.sus = 'kalp'; D.susTak = true; TOP.durum = 'yok'; evre('or');
        }
        return;
      }
      if (D.evre !== 'bitti' && D.evre !== 'don' && !D.giydirdik && typeof V15 !== 'undefined' && V15 && V15.yelekRenk) {   // başka yoldan giydirildi (test/final): durak sessizce kapanır
        for (const y of D.yum) if (y.durum !== 'yok') { y.durum = 'uc'; y.t = 0; }
        for (const b of D.susB) if (b.durum !== 'yok') { b.durum = 'uc'; b.t = 0; }
        if (BS.ad !== 'yok' && BS.ad !== 'bitti') bilboSakaBitir();
        TOP.durum = 'yok'; birakYuru(); evre('bitti'); return;
      }
      // Feza uzaklaşırsa puf Babaanne'yle birlikte yuvarlanıp Feza'nın ~100 gerisine gelir (oturup örme hep ekranda, zıplama düğmesinin sağında)
      if (D.oturdu && D.sahip && (D.evre === 'sec' || D.evre === 'or' || D.evre === 'goster') && (px - KX > 115 || px - KX < 92)) KXh = px - 100;   // geri yürüyen Feza'dan da kaçar: Babaanne hep ≥ 85 arkada
      koltukAdim(dt);
      if (D.sahip && B && D.oturdu) { B.st.x = D.bax; B.st.y = ZY; }   // puf yuvarlanınca Babaanne'nin ortak yeri de güncel kalır
      bilboDenetle();
      // puf sahnedeyken (renk seçildi, örgü sürüyor) kamera Feza'yı biraz sağa alır: puf + Babaanne zıplama düğmesinden uzak kalır
      if (typeof V15 !== 'undefined' && V15) {
        const pufVar = D.sahip && D.renk && (D.evre === 'sec' || D.evre === 'or' || D.evre === 'goster');
        if (pufVar) { V15.kamSag = 1; D.kamYaz = true; } else if (D.kamYaz) { V15.kamSag = 0; D.kamYaz = false; }
      }
      if (D.evre === 'sec' && !D.bilbo) { D.bilboBekle = (D.bilboBekle || 0) - dt; if (D.bilboBekle <= 0) bilboAl(); }
      if (!D.yuruyerek) babaanneYurut(dt, px);
      yumakAdim(dt);
      topAdim(dt);
      susAdim(dt);
      bilboSakaAdim(dt);
      // ── sec: seçim bekleniyor (yardım: 4 sn'de zıpla ipucu, 20 sn'de Pırıl söyler, 30 sn'de ya da Feza uzaklaşınca Babaanne kendi seçer)
      if (D.evre === 'sec') {
        // Mario bloğu: Feza zıplayıp kafasıyla vurursa (gövdeyle değmek seçmez)
        if (!P.ground && !P.ucus && P.fade <= 0) {
          const bas = P.y - BAS_PAY;
          for (let i = 0; i < 3; i++) {
            const y = D.yum[i]; if (y.durum !== 'var') continue;
            if (Math.abs(y.x - px) < YR + 10 && bas < y.y + YR * 0.92 && bas > y.y - YR * 1.3) { if (P.vy < 0) P.vy = Math.max(P.vy, 40); sec(i, 'kafa'); break; }
          }
        }
        if (D.evre === 'sec') {
          const uzak = px > SX + 560 || px < SX - 400;
          if (D.evT > 4 && !D.ziplaSoz) { D.ziplaSoz = true; soz('p_yn_yelek_zipla'); }
          if (D.evT > 20 && !D.yardim) { D.yardim = true; soz('p_yn_yelek_yardim'); }
          if (D.evT > 30 || uzak) sec(1, 'kendi');   // (puf Babaanne'ye yuvarlanır, Babaanne Feza'nın gerisinde ekranda oturup örer)
        }
        return;
      }
      // ── or: birlikte örme (Babaanne koltuğa varmadan seçildiyse önce varır; devralınmadıysa yürürken örer)
      if (D.evre === 'or') {
        const bagli = TOP.durum !== 'in' && TOP.durum !== 'yok' || D.yuruyerek && TOP.durum === 'yok';
        const saka = BS.ad !== 'yok' && BS.ad !== 'bitti';
        if (bagli && !D.birlikteSoz) { D.birlikteSoz = true; D.bagT = D.evT; soz(D.yuruyerek && !D.sahip ? 'p_yn_yelek_or' : 'p_yn_yelek_birlikte'); }
        if (bagli && !D.susGos && !D.sus && D.evT - D.bagT > 1.6) { susGoster(); soz('p_yn_yelek_sus'); }
        D.hiz = Math.max(0, D.hiz - dt * 0.9);
        const tavan = susTavan();
        if (bagli && !saka && (D.oturdu || D.yuruyerek) && D.k < tavan) D.k = Math.min(tavan, D.k + dt * (1 / 7.5) * (1 + D.hiz));   // Babaanne oturunca (ya da yürürken) örer
        if (!D.sus && D.susGos && D.k >= 0.88 && D.evT - D.susT >= 4) {   // Babaanne süsü kendi seçer
          for (const i of SIRA_SUS) { const b = D.susB[i]; if (b.durum === 'var' || b.durum === 'gel' || b.durum === 'gel2') { susSec(i, 'kendi'); break; } }
        }
        if (D.oturdu && Math.floor(D.orT * 2.2) !== Math.floor((D.orT - dt * (1 + D.hiz * 1.6)) * 2.2) && !saka) mzN('tikir', (Math.floor(D.orT * 2.2) % 4) + (D.hiz > 0.5 ? 3 : 0));
        if (D.oturdu && D.sahip) D.oturT = (D.oturT || 0) + dt;
        if (D.yuruyerek && B && !B.st.sahip) { YURU_OPT.orgu.renk = D.renk; YURU_OPT.orgu.boy = D.k; B.poz('or', 0.5, YURU_OPT); }
        bilboSakaDene();
        // takılma çaresi: 1 sn hiçbir ilerleme yoksa (k, Babaanne, puf) Babaanne yürüyerek örer
        const ilerliyor = D.k > D.kSon + 1e-6 || Math.abs(D.bax - D.baxSon) > 0.3 || Math.abs(KX - D.kxSon) > 0.3 || !bagli || saka || D.k >= tavan;
        D.kSon = D.k; D.baxSon = D.bax; D.kxSon = KX;
        D.durT = ilerliyor ? 0 : D.durT + dt;
        if (D.durT > 1 && !D.yuruyerek) { birakYuru(); D.yuruyerek = true; D.durT = 0; }
        if (D.k >= 1 && !saka) {
          bilboBirak();   // Bilbo yeniden serbest: yeleği koklamaya gelir
          for (let i = 0; i < 3; i++) if (D.susB[i].durum === 'var' || D.susB[i].durum === 'gel' || D.susB[i].durum === 'gel2') { D.susB[i].durum = 'uc'; D.susB[i].t = 0; }
          if (TOP.durum === 'fez' || TOP.durum === 'geri') topGit('bitti', TOP.x, TOP.y, 0.5);   // kalan yumak yeleğe sarılır
          if (D.yuruyerek || !D.oturdu) {
            D.ux = B && B.st.hazir ? (D.sahip ? D.bax : B.st.x) + 14 : px - 90; D.uy = ZY - 58; D.ux0 = D.ux; D.uy0 = D.uy;
            if (D.sahip && !D.oturdu) { D.oturdu = true; baPozAyarla('goster'); }
            evre('uc');
          } else evre('goster');
        }
        return;
      }
      if (D.evre === 'goster') {   // Babaanne ayağa kalkıp yeleği gösterir
        baPozAyarla('goster');
        if (D.evT > 1.6) { D.ux = D.bax + 16; D.uy = ZY - 104; D.ux0 = D.ux; D.uy0 = D.uy; evre('uc'); baPozAyarla('alkis'); }
        return;
      }
      if (D.evre === 'uc') {   // yelek süzülerek Feza'nın üstüne geçer
        const k = ym(D.evT / 1.1), hx = px, hy = P.y - 50;
        D.ux = kr(D.ux0, hx, k); D.uy = kr(D.uy0, hy, k) - Math.sin(k * PI) * 60;
        if (D.sahip) baPozAyarla('alkis');
        if (D.evT >= 1.1) {
          D.giydirdik = true; giydir(D.renk, D.sus);
          pirilti(hx, hy, 18, D.renk); mz('senlik');
          soz('p_yn_yelek_giy');
          D.donT = 0; D.donF = P.f || 1;   // Feza kendi etrafında döner (feza.js'in hacimli dönüşüyle: yan → önden → öbür yan)
          const Bi = bil(); if (Bi && !Bi.st.sahip) Bi.poz('kokla', 1.4);   // Bilbo yeleği koklar
          // ta-da: yakın kadraj, 24 lif + ponpon konfeti, yelekte kısa ışık halkası
          konfeti(px, P.y - 48, 24, 12, D.renk); D.halkaT = 0;
          try {
            if (typeof omDikkat === 'function') omDikkat('yelekTada', 2.5, tadaKutu, 1, 0.82);
            else if (typeof OYUN !== 'undefined' && OYUN && typeof OYUN.omDikkat === 'function') OYUN.omDikkat('yelekTada', 2.5, tadaKutu, 1, 0.82);
          } catch (e) { /* yut */ }
          evre('don');
        }
        return;
      }
      if (D.evre === 'don') {
        if (D.donT === 0) { D.donGec = P.a_sit > 0.5 ? 0.5 : 0; if (D.donGec) P.a_getup = 0.5; }   // oturuyorsa önce yumuşakça kalkar
        D.donT += dt;
        const u = D.donT - D.donGec;
        if (u < 1.6) { P.a_sit = 0; P.a_act = ''; P.a_idle = 0; P.a_seq = 0; if (typeof FZ_SEQ !== 'undefined') P.a_nextAct = FZ_SEQ[0][0]; }   // boşta oturma sırası baştan (tekrar oturmasın)
        if (u >= 0 && u < 1.05 && Math.abs(P.vx || 0) < 40) P.f = Math.floor(u / 0.26) % 2 ? -D.donF : D.donF;   // iki tam dönüş: her yarım dönüş feza.js'in hacimli dönüşüyle önden geçer
        else if (u >= 1.05 && u < 1.1) P.f = D.donF;
        if (u > 1.1 && !D.taDa) { D.taDa = true; if (P.a_tadaT !== undefined) { P.a_tadaT = 0; P.a_sit = 0; P.a_act = ''; } }   // "ta-da!" pozu
        if (u > 0.3 && !D.opucuk) { D.opucuk = true; if (!D.sahip && B && !B.st.sahip) B.poz('opucuk', 2.0); }   // Babaanne öpücük yollar
        if (u > 0.5 && !D.pirilT) { D.pirilT = true; yelek15PirilTakla(); }                                 // Pırıl takla atar
        if (u > 1.5 && !D.hav) { D.hav = true; const Bi = bil(); if (Bi && !Bi.st.sahip) Bi.poz('havla', 1.1); mz('hav', { kez: 2 }); }   // Bilbo iki sevinç havlaması
        if (D.sahip) baPozAyarla(u > 0.3 ? 'opucuk' : 'alkis');
        if (u > 2.6) { evre('bitti'); if (typeof window.YN15ovgu === 'function') { try { window.YN15ovgu(); } catch (e) { /* yut */ } } }
        return;
      }
      if (D.evre === 'bitti' && D.sahip) {   // öpücük biter, sonra Babaanne kalkar ve yine arkadan gelir
        if (D.evT < 0.6) baPozAyarla('opucuk');
        else { D.sahip = false; if (B) { B.st.x = D.bax; B.birak('yelek'); } }
      }
    },
    cizArka() {
      const c = g, l = cam.x - 220, r = cam.x + VW + 220;
      // yumak-koltuk (arkalık: dev yumak; oturak: yün puf — Babaanne oturunca kendi pufu tam üstüne gelir)
      if (KX > l && KX < r) koltukCiz(c);
      // Mario yumakları ve süs rozetleri yolun gerisinde: karakterlerin önünden geçmez ("balonun içinde" görünmesinler)
      for (let i = 0; i < 3; i++) {
        const y = D.yum[i]; if (y.durum === 'yok' || y.durum === 'alindi' || y.a <= 0.01 || y.x < l || y.x > r) continue;
        marioCiz(c, y, i);
      }
      for (let i = 0; i < 3; i++) {
        const b = D.susB[i]; if ((b.durum !== 'gel' && b.durum !== 'var' && b.durum !== 'gel2' && b.durum !== 'uc') || b.a <= 0.01 || b.x < l || b.x > r) continue;
        susRozetCiz(c, b, i);
      }
    },
    ciz() {
      const c = g, B = ba();
      const goruntude = D.bax + 400 > cam.x && Math.min(D.bax, KX) - 400 < cam.x + VW;   // (puf ve Babaanne yer değiştirir: şimdiki yerlerine göre)
      if (D.sahip && B && goruntude) {   // Babaanne (devraldığımızda biz çizeriz; akşam tonu ve kenar ışığı dunya15'ten)
        const o = BA_O;
        o.poz = baPoz; o.yon = 1; o.faz = D.baFaz; o.pozB = baPozOnce; o.gecis = baGecis; o.pozT = baPozT; o.yuruK = baPoz === 'or' && !D.oturdu && D.baYur ? 1 : 0; o.yuruKB = 0; o.sepet = true;
        o.ifade = baIfade || (baPoz === 'alkis' || baPoz === 'goster' ? 'mutlu' : D.evre === 'or' && D.k > 0.85 ? 'mutlu' : '');
        o.bak = D.evre === 'sec' ? 0.5 : 0;
        o.puf = true; o.orguRenk = D.renk || undefined; o.yelekRenk = D.renk || null;
        o.orguGizle = !!D.renk && D.oturdu;   // otururken büyüyen yeleği biz çizeriz; yürürken onun örgü parçası uzar
        o.orgu.renk = D.renk; o.orgu.boy = D.k;
        if (typeof babaanne15Ciz === 'function') {
          if (typeof window.dn15KarakterCiz === 'function') window.dn15KarakterCiz(baCiz, D.bax, ZY); else baCiz(c);
        }
      }
      if (D.evre === 'or' && !D.yuruyerek && D.sahip && D.oturdu && goruntude && baPoz === 'otur_or') {   // kucakta büyüyen yelek (şişlerin altında)
        const sal = Math.sin(D.orT * 7.5) * 0.04;
        YC_O.k = Math.max(0.06, D.k); YC_O.sallan = sal; YC_O.parla = Math.max(D.siraParla, D.susParla * 0.6);
        yelek15Ciz(c, kucakX() + 1, kucakY() + 1, 0.95, D.renk, D.susTak ? D.sus : null, YC_O);
        const tik = (Math.sin(D.orT * 15) + 1) * 0.5;   // şiş tıkırtısı: şişlerin ucunda minik ışık
        c.globalAlpha = 0.35 + 0.5 * tik; c.fillStyle = '#fffae6'; c.beginPath(); c.arc(kucakX() + 3, kucakY() - 1, 1.6 + tik + D.hiz * 0.6, 0, P2); c.fill(); c.globalAlpha = 1;
      }
      // sıçrayan ilmekler (küçük tombul V'ler)
      if (D.renk) {
        const t = tonlar(D.renk); c.lineCap = 'round'; c.lineJoin = 'round';
        for (const p of D.ilm) if (p.t < 0.9) {
          c.globalAlpha = 1 - p.t / 0.9; const r = 3.2;
          c.beginPath(); c.moveTo(p.x - r, p.y - r * 0.6); c.lineTo(p.x, p.y + r * 0.6); c.lineTo(p.x + r, p.y - r * 0.6);
          c.strokeStyle = t.g; c.lineWidth = 2.8; c.stroke(); c.strokeStyle = t.ana; c.lineWidth = 1.9; c.stroke(); c.strokeStyle = t.aa; c.lineWidth = 0.5; c.stroke();
        }
        c.globalAlpha = 1;
      }
      // seçilen yumak boing'den sonra Feza'nın eline iner; ipliği şişlere uzanır
      ipCiz(c);
      topCiz(c);
      for (let i = 0; i < 3; i++) { const b = D.susB[i]; if (b.durum === 'git') susRozetCiz(c, b, i); }   // yeleğe uçan rozet
      if (D.evre === 'uc') {   // uçan yelek
        const k = ym(D.evT / 1.1);
        YC_O.k = 1; YC_O.sallan = Math.sin(D.t * 6) * 0.12 * (1 - k); YC_O.parla = 0;
        yelek15Ciz(c, D.ux, D.uy - 14 * (1 - k), kr(1.3, 0.62, k), D.renk, D.sus, YC_O);
        if (typeof glow === 'function') { c.globalAlpha = 0.35; c.drawImage(glow('#fff2c8'), D.ux - 30, D.uy - 20, 60, 60); c.globalAlpha = 1; }
      }
    },
    cizOn() {   // yalnız kısa anlar: ta-da ışık halkası ve konfeti (Feza'nın yüzünü kapatmaz)
      const c = g;
      if (D.halkaT < 0.9 && typeof P !== 'undefined') {   // yelekte kısa kenar ışığı: gövdeden dışa açılan parıltı halkası (balon gibi kapalı çember değil)
        const u = D.halkaT / 0.9, cx = P.x, cy = P.y - 36, gl = typeof glow === 'function' ? glow('#fff2c8') : null;
        if (gl) { c.globalAlpha = 0.45 * (1 - u); c.drawImage(gl, cx - 26, cy - 28, 52, 56); }
        c.fillStyle = '#fff6d8';
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * P2 + u * 1.2, rx = 11 + 17 * ym(u), ry = 14 + 18 * ym(u), px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry, r = (1.9 - 1.2 * u) * (i & 1 ? 0.75 : 1);
          if (gl) { c.globalAlpha = 0.5 * (1 - u); c.drawImage(gl, px - r * 3, py - r * 3, r * 6, r * 6); }
          c.globalAlpha = 0.9 * (1 - u); c.beginPath(); c.arc(px, py, r, 0, P2); c.fill();
        }
        c.globalAlpha = 1;
      }
      konfetiCiz(c);
    },
    dokun(x, y) {
      // Hepsi tepki verip false döner: yürüme parmağı yutulmaz (seçmek tutup sürüklemek değildir, Feza yine yürüyebilir)
      if (D.evre === 'sec') {
        for (let i = 0; i < 3; i++) { const o = D.yum[i]; if ((o.durum === 'var' || o.durum === 'gel') && Math.hypot(x - o.x, y - o.y) < YR + 8) { sec(i, 'dokun'); return false; } }
        return false;
      }
      if (D.evre === 'or') {
        for (let i = 0; i < 3; i++) {
          const b = D.susB[i], r = SUS_R * SUS_OLC + 8;
          if ((b.durum === 'var' || b.durum === 'gel' || b.durum === 'gel2') && Math.hypot(x - b.x, y - b.y) < r) { susSec(i, 'dokun'); return false; }
        }
        if (BS.ad !== 'yok' && BS.ad !== 'bitti') return false;
        const bx = D.sahip ? D.bax : (ba() ? ba().st.x : -1e9);
        const fezaya = typeof P !== 'undefined' && Math.abs(x - P.x) < 26 && y > P.y - 92 && y < P.y + 6;
        const babaanneye = Math.abs(x - (bx + 6)) < 40 && y > ZY - 128 && y < ZY + 10;
        if ((fezaya || babaanneye) && (D.oturdu || D.yuruyerek) && TOP.durum !== 'in') siraEkle();   // (Feza'ya dokununca tepki15 ayrıca hoplatır)
      }
      return false;
    }
  });
  const YC_O = { k: 1, sallan: 0, parla: 0 };
  function baCiz(c) { babaanne15Ciz(c, D.bax, ZY, 1, D.orT || D.t, BA_O); }
  function tadaKutu() {   // ta-da kadrajı: Feza (motor ekler) + Babaanne + yakındaki Bilbo
    if (typeof omDkEkle !== 'function') return;
    const B = ba(), Bi = bil(), bx = D.sahip ? D.bax : B && B.st.hazir ? B.st.x : P.x;
    if (Math.abs(bx - P.x) < 320) omDkEkle(bx - 40, ZY - 140, bx + 40, ZY + 8);
    if (Bi && Bi.st.hazir && Math.abs(Bi.st.x - P.x) < 300) omDkEkle(Bi.st.x - 45, Bi.st.y - 70, Bi.st.x + 45, Bi.st.y + 6);
  }

  // ── adımlar
  function yumakAdim(dt) {
    for (let i = 0; i < 3; i++) {
      const y = D.yum[i]; y.t += dt;
      // ezilme-uzama yayı (k 240, d 14)
      y.ezv += (-240 * y.ez - 14 * y.ezv) * dt; y.ez += y.ezv * dt;
      if (y.durum === 'gel') { y.a = ym(y.t / 0.5); y.s = 0.4 + 0.6 * ym(y.t / 0.5); if (y.t > 0.5) y.durum = 'var'; }
      if (y.durum === 'gel' || y.durum === 'var') {   // "bana vur": sırayla hoplar (kalkışta uzar, inişte ezilir), hafif nabız
        const sira = (D.t * 0.8) % 3, aktif = Math.floor(sira) === i, f = sira % 1, hop = aktif ? Math.sin(f * PI) : 0;
        if (aktif && !y.hopB) { y.hopB = 1; y.ezv -= 2.4; }
        if (!aktif && y.hopB) { y.hopB = 0; y.ezv += 2.6; }
        y.x = SX + SEC_DX[i] + Math.sin(D.t * 1.1 + y.ph) * 3; y.y = SEC_Y - hop * 16 + Math.sin(D.t * 1.7 + y.ph) * 2.5;
        if (y.durum === 'var') y.s = 1 + 0.03 * Math.sin(D.t * 4 + i);
        y.don = Math.sin(D.t * 0.8 + y.ph) * 0.25;
      }
      else if (y.durum === 'boing') {   // vurulunca: ezilip yukarı sıçrar, döner; sonra Feza'nın eline iner
        y.vy += 900 * dt; y.y += y.vy * dt; y.don += dt * 9;
        if (y.t > 0.32) { y.durum = 'alindi'; topEleGonder(y); }
      }
      else if (y.durum === 'uc') { y.y -= 70 * dt; y.a = Math.max(0, 1 - y.t / 0.8); if (y.a <= 0) y.durum = 'yok'; }
    }
  }
  function topAdim(dt) {
    if (TOP.durum === 'yok') return;
    TOP.t += dt; TOP.f += ((P.f === -1 ? -1 : 1) - TOP.f) * Math.min(1, dt * 8);
    TOP.fir = Math.max(0, TOP.fir - dt * 1.2);
    const k = sn(TOP.t / TOP.sure, 0, 1), e = ym(k);
    TOP.don += dt * (0.6 + D.hiz * 1.4 + TOP.fir * 22) * (D.evre === 'or' && BS.ad !== 'kac' ? 1 : 0.3);   // ip çözüldükçe döner
    if (TOP.durum === 'fez') { const E = el(); TOP.x = E.x; TOP.y = E.y; return; }
    if (TOP.durum === 'bilbo') { const A = agiz(); TOP.x = A.x; TOP.y = A.y; return; }
    if (TOP.durum === 'ba') { const I = igne(); TOP.x = I.x - 4; TOP.y = I.y + 10; return; }
    // uçuşlar: hedef her karede yeniden (hareketli)
    let hx, hy, tep;
    if (TOP.durum === 'in' || TOP.durum === 'geri') { const E = el(); hx = E.x; hy = E.y; tep = TOP.durum === 'in' ? 40 : 70; }
    else if (TOP.durum === 'kap') { const A = agiz(); hx = A.x; hy = A.y; tep = 18; }
    else if (TOP.durum === 'ucBa') { const I = igne(); hx = I.x - 4; hy = I.y + 10; tep = 95; }
    else { const I = igne(); hx = I.x; hy = I.y + 14; tep = 20; }   // 'bitti': kalan yumak yeleğe
    TOP.x = kr(TOP.x0, hx, e); TOP.y = kr(TOP.y0, hy, e) - Math.sin(k * PI) * tep;
    if (TOP.durum === 'in') {   // ipliğin ucu şişlere uçar
      D.ipUc = Math.min(1, D.ipUc + dt / 0.8);
      if (D.ipUc >= 1 && !D.ipBag) { D.ipBag = true; mzN('pit', 2); }
    }
    if (k >= 1) {
      if (TOP.durum === 'in') { TOP.durum = 'fez'; D.ipUc = 1; mzN('pit', 3); }
      else if (TOP.durum === 'kap') TOP.durum = 'bilbo';
      else if (TOP.durum === 'ucBa') { TOP.durum = 'ba'; mzN('pit', 4); const I = igne(); konfeti(I.x, I.y, 5, 0, D.renk); }
      else if (TOP.durum === 'geri') { TOP.durum = 'fez'; mzN('pit', 2); }
      else if (TOP.durum === 'bitti') { TOP.durum = 'yok'; konfeti(TOP.x, TOP.y, 6, 0, D.renk); mzN('pof', 3); }
    }
  }
  function susAdim(dt) {
    let hepsiGeride = true, hepsiUzak = true, var_ = 0;
    for (let i = 0; i < 3; i++) {
      const b = D.susB[i]; b.t += dt;
      if (b.durum === 'gel' || b.durum === 'gel2') {   // belirir / Feza'nın önüne süzülür (bu sırada alınmaz ama dokunulabilir)
        const sure = b.durum === 'gel' ? 0.55 : 0.9, k = ym(b.t / sure);
        b.a = b.durum === 'gel' ? k : 1; b.s = b.durum === 'gel' ? 0.5 + 0.5 * k : 1;
        b.x = kr(b.x0, b.hx, k); b.y = kr(b.y0, SUS_Y, k) - (b.durum === 'gel2' ? Math.sin(k * PI) * 60 : 0);
        if (b.t >= sure) b.durum = 'var';
      } else if (b.durum === 'var') {
        b.x = b.hx + Math.sin(D.t * 1.3 + b.ph) * 4; b.y = SUS_Y - Math.abs(Math.sin(D.t * 2.2 + b.ph)) * 6; b.s = 1 + 0.04 * Math.sin(D.t * 3 + b.ph);
      } else if (b.durum === 'git') {   // yeleğe uçar, "pıt" yapışır
        const H = susHedef(), k = ym(b.t / 0.6);
        b.x = kr(b.x0, H.x, k); b.y = kr(b.y0, H.y, k) - Math.sin(k * PI) * 70; b.s = kr(1, 0.3, k); b.a = 1;
        if (b.t >= 0.6) { b.durum = 'yok'; D.susTak = true; D.susParla = 1; mzN('pit', 4); konfeti(H.x, H.y, 6, 0, SUS_RENK[D.sus] || '#fff6ea'); }
      } else if (b.durum === 'uc') { b.y -= 60 * dt; b.a = Math.max(0, 1 - b.t / 0.7); if (b.a <= 0) b.durum = 'yok'; }
      if (b.durum === 'var') { var_++; if (P.x < b.hx + 110) hepsiGeride = false; if (b.hx < P.x + 600) hepsiUzak = false; }
    }
    // Feza hepsini geçtiyse (ya da çok gerideyse) rozetler başının üstünden yay çizip yine önüne süzülür
    if (var_ === 3 && (hepsiGeride || hepsiUzak)) {
      for (let i = 0; i < 3; i++) { const b = D.susB[i]; b.durum = 'gel2'; b.t = 0; b.x0 = b.x; b.y0 = b.y; b.hx = P.x + SUS_DX0 + SUS_ARA * i; }
    }
    // zıplayarak alınır: Feza havadayken rozete değerse (yürüyerek değmek almaz)
    if (D.evre === 'or' && !D.sus && !P.ground && !P.ucus && P.fade <= 0 && P.y < ZY - 6) {
      const bas = P.y - BAS_PAY;
      for (let i = 0; i < 3; i++) {
        const b = D.susB[i]; if (b.durum !== 'var') continue;
        if (Math.abs(b.x - P.x) < 30 && bas < b.y + 14 && P.y > b.y - 16) { susSec(i, 'zipla'); break; }
      }
    }
  }

  // ── çizimler
  const YO = { don: 0, ez: 0, uc: 1, ucFaz: 0, hale: 1, tohum: 0, golgeY: null, lod: undefined };   // YD15.yumak seçenekleri (yeniden kullanılır)
  function yumak(c, x, y, r, renk, don, ez, uc, ucFaz, tohum) {
    const Yd = window.YD15;
    if (Yd) { YO.don = don; YO.ez = ez; YO.uc = uc; YO.ucFaz = ucFaz; YO.hale = 1; YO.tohum = tohum; YO.golgeY = null; Yd.yumak(c, x, y, r, renk, YO); return; }
    yumakEski(c, x, y, r, renk, don);
  }
  function koltukCiz(c) {
    const x = KX, yol = sn(Math.abs(KX - SX) / 80, 0, 1), ax = x - 26 + 16 * yol, Yd = window.YD15;   // yuvarlanınca arkalık Babaanne'nin altına toplanır (sola taşmaz)
    c.fillStyle = 'rgba(60,40,70,0.16)'; c.beginPath(); c.ellipse(x - 10 + 10 * yol, ZY, 40 - 8 * yol, 5, 0, 0, P2); c.fill();
    yumak(c, ax, ZY - 36, 33 - 5 * yol, '#e88f7c', kDon, 0, 0, 0, 1);
    if (yol < 1) {   // arkalık yumağından yere sarkan gevşek ip
      if (Yd) { IP_O.alfa = 1 - yol; Yd.ip(c, ax - 26, ZY - 18, ax - 38, ZY - 2, ax - 52, ZY - 1, 2.2, '#e88f7c', IP_O); IP_O.alfa = 1; }
      else { c.strokeStyle = '#e88f7c'; c.lineWidth = 2; c.globalAlpha = 1 - yol; c.beginPath(); c.moveTo(x - 52, ZY - 18); c.quadraticCurveTo(x - 64, ZY - 2, x - 78, ZY - 1); c.stroke(); c.globalAlpha = 1; }
    }
    if (!(D.sahip && baPoz === 'otur_or')) {
      // Feza tam pufun önünde durursa puf solar (Feza yumurtanın içinde gibi görünmesin)
      if (typeof P !== 'undefined') c.globalAlpha = sn(Math.abs(P.x - (x - 3)) / 45, 0.3, 1);
      if (Yd) { PON_O.sx = 1.14; PON_O.sy = 0.9; PON_O.don = Math.sin(kDon) * 0.2; PON_O.hale = 1; Yd.ponpon(c, x - 3, ZY - 14, 17, '#b9a3dc', PON_O); }
      else {
        c.beginPath(); c.ellipse(x - 3, ZY - 15, 19, 15, 0, 0, P2); c.fillStyle = '#b9a3dc'; c.fill();
        c.strokeStyle = '#977fc0'; c.lineWidth = 1;
        c.beginPath(); c.ellipse(x - 3, ZY - 15, 13 * Math.abs(Math.cos(kDon)) + 2, 15, 0, -1.2, 1.2); c.stroke();
      }
      c.globalAlpha = 1;
    }
    yumak(c, x + 40, ZY - 9, 9, '#f5c95c', kDon * 1.6, 0, 0.8, 1.3, 2);
  }
  function marioCiz(c, y, i) {
    const r = YR * y.s, renk = D.renkler[i];
    c.globalAlpha = y.a * 0.1; c.fillStyle = '#3c2846'; c.beginPath(); c.ellipse(y.x, ZY - 1, r * 0.75, 4, 0, 0, P2); c.fill();   // yerde yumuşak gölge
    const parla = D.evre === 'sec' && D.evT > 8 && y.durum === 'var' ? 0.5 + 0.5 * Math.sin(D.t * 4 + i) : 0;   // uzun beklemede "bana vur" ışıltısı
    if (parla > 0 && typeof glow === 'function') { c.globalAlpha = y.a * 0.4 * parla; c.drawImage(glow(tonlar(renk).aa), y.x - r * 2.2, y.y - r * 2.2, r * 4.4, r * 4.4); }
    c.globalAlpha = y.a;
    yumak(c, y.x, y.y, r, renk, y.don, sn(y.ez, -0.45, 0.55), 1, y.ph, i);
    c.globalAlpha = 1;
  }
  function susRozetCiz(c, b, i) {
    const tur = SUSLER[i], r = SUS_R * SUS_OLC * b.s, uc = b.durum === 'git';
    if (!uc) {   // yolun gerisindeki gölge ve parlak hâle
      c.globalAlpha = b.a * 0.1; c.fillStyle = '#3c2846'; c.beginPath(); c.ellipse(b.x, ZY - 8, r * 0.7, 3, 0, 0, P2); c.fill();
      if (typeof glow === 'function') { c.globalAlpha = b.a * (0.55 + 0.15 * Math.sin(D.t * 4 + i)); c.drawImage(glow('#fff6dc'), b.x - r * 2.2, b.y - r * 2.2, r * 4.4, r * 4.4); }
    }
    c.globalAlpha = b.a;
    c.save(); c.translate(b.x, b.y); c.rotate(Math.sin(D.t * 2 + b.ph) * 0.08);
    if (!rozetCiz(c, tur, 0, 0, r)) susCiz(c, tur, 0, 0, r * 0.8, SUS_RENK[tur]);
    c.restore();
    c.globalAlpha = 1;
  }
  const IP_O = { alfa: 1 };
  function ipCiz(c) {   // Feza'nın yumağından (ya da Bilbo'nun ağzından) Babaanne'nin şişlerine bükümlü ip
    if (!D.renk || TOP.durum === 'yok' || D.evre !== 'or' && TOP.durum !== 'bitti') return;
    const I = igne();
    let x0 = TOP.x, y0 = TOP.y, x1 = I.x, y1 = I.y;
    if (TOP.durum === 'in' && D.ipUc < 1) {   // ipliğin ucu şişlere doğru uçuyor
      const k = ym(D.ipUc); x1 = kr(D.ipX0, I.x, k); y1 = kr(D.ipY0, I.y, k) - Math.sin(D.ipUc * PI) * 60;
    }
    const gergin = TOP.durum === 'bilbo' && (BS.ad === 'kac' || BS.ad === 'cek') ? 1 : 0;
    const sark = gergin ? 3 : 16 + Math.sin(D.t * 2) * 3 + Math.sin(D.t * 18) * 10 * D.ipDalga;
    const cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + sark * (Math.abs(x1 - x0) > 30 ? 1 : 0.4);
    const Yd = window.YD15;
    if (Yd) Yd.ip(c, x0, y0, cx, cy, x1, y1, 1.6, D.renk, IP_O);
    else { c.strokeStyle = tonlar(D.renk).ana; c.lineWidth = 1.3; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); }
    if (TOP.durum === 'in' && D.ipUc < 1 && Yd) Yd.lifTutam(c, x1, y1, 4, tonlar(D.renk).aa, 0.8);   // uçan ucun püskülü
  }
  function topCiz(c) {
    if (TOP.durum === 'yok' || TOP.durum === 'bilbo' || !D.renk) return;   // (Bilbo'nun ağzındakini bilbo15 çizer)
    const k = sn(TOP.t / TOP.sure, 0, 1);
    let r = TOP_R - 2.5 * D.k;
    if (TOP.durum === 'in') r = kr(TOP.r0, TOP_R - 2.5 * D.k, ym(k));
    else if (TOP.durum === 'bitti') r = (TOP_R - 2.5) * (1 - ym(k) * 0.8);
    yumak(c, TOP.x, TOP.y, Math.max(2, r), D.renk, TOP.don, 0, TOP.durum === 'fez' ? 0.5 : 0.8, 0.7, D.secilen);
  }
  function konfetiCiz(c) {
    const Yd = window.YD15, l = cam.x - 100, r = cam.x + VW + 100;
    for (const p of KONF) {
      if (!p.on || p.x < l || p.x > r) continue;
      const u = p.t / p.omur, a = 1 - u * u;
      if (p.tur === 1) {   // minik ponpon
        c.globalAlpha = a;
        if (Yd) { PON_O.sx = PON_O.sy = 1; PON_O.don = p.don; PON_O.hale = 1; Yd.ponpon(c, p.x, p.y, p.r, p.renk, PON_O); }
        else { c.fillStyle = p.renk; c.beginPath(); c.arc(p.x, p.y, p.r, 0, P2); c.fill(); }
      } else if (Yd) Yd.lifTutam(c, p.x, p.y, p.r * (1 + u * 0.4), p.renk, a);
      else { c.globalAlpha = a * 0.7; c.fillStyle = p.renk; c.beginPath(); c.arc(p.x, p.y, p.r * 0.4, 0, P2); c.fill(); }
    }
    c.globalAlpha = 1;
  }
  // eski düz yumak (YD15 yoksa yedek)
  function yumakEski(c, x, y, r, renk, tt) {
    const t = tonlar(renk);
    c.fillStyle = t.ana; c.beginPath(); c.arc(x, y, r, 0, P2); c.fill();
    c.fillStyle = 'rgba(40,20,40,0.16)'; c.beginPath(); c.arc(x + r * 0.18, y + r * 0.2, r * 0.86, 0, P2); c.fill();
    c.fillStyle = t.ana; c.beginPath(); c.arc(x - r * 0.08, y - r * 0.1, r * 0.8, 0, P2); c.fill();
    c.strokeStyle = t.g; c.lineWidth = Math.max(1.2, r * 0.13); c.lineCap = 'round';
    const d = Math.sin(tt * 0.8) * 0.15;
    c.beginPath(); c.ellipse(x, y, r * 0.95, r * 0.38, -0.6 + d, 0, P2); c.stroke();
    c.beginPath(); c.ellipse(x, y, r * 0.38, r * 0.95, -0.6 + d, 0, P2); c.stroke();
    c.beginPath(); c.ellipse(x, y, r * 0.95, r * 0.66, 0.7 + d, -0.5, 2.5); c.stroke();
  }

  // Bilbo kuralı: devral altında da her karede Bilbo.x − Feza.x ≥ 80. Feza yürüyünce hemen bırakılır (kendi takibi öne kaçar).
  function fezaDuruyor() { return typeof P !== 'undefined' && Math.abs(P.vx || 0) < 20 && !P.ucus; }
  function bilboAl() {
    const Bi = bil(); if (!Bi || D.bilbo || Bi.st.sahip || !fezaDuruyor() || Bi.st.x - P.x < 85) return;
    Bi.devral('yelek'); Bi.git(Math.max(SX + SEC_DX[2] + 100, P.x + 90, Bi.st.x)); D.bilbo = true;
  }
  function bilboDenetle() {
    const Bi = bil(); if (!Bi || typeof P === 'undefined') return;
    const saka = BS.ad !== 'yok' && BS.ad !== 'bitti';
    if (D.bilbo && !saka && (!fezaDuruyor() || Bi.st.x - P.x < 85)) { bilboBirak(); D.bilboBekle = 0.6; return; }
    if (D.bilbo && Bi.st.mod === 'git' && Bi.st.gitX < P.x + 90) Bi.git(P.x + 90);
  }
  function bilboBirak() { const Bi = bil(); if (D.bilbo && Bi) { Bi.birak('yelek'); D.bilbo = false; } }
  function birakYuru() {   // Feza durmadan geçti / takıldı: Babaanne kalkar, arkadan yürürken örer
    const B = ba(); bilboBirak();
    if (D.sahip && B) { B.st.x = D.bax; B.birak('yelek'); }
    D.sahip = false;
  }

  // Bilbo'nun kendi adımı yönünü/yerini yeniden yazabilir: şaka sürerken kural ondan SONRA uygulanır (Feza'ya dönük, ≥ 80 sağında)
  if (typeof YUN15 !== 'undefined' && YUN15 && typeof YUN15.sonra === 'function') YUN15.sonra(() => {
    if (BS.ad === 'yok' || BS.ad === 'bitti' || !D.bilbo || typeof P === 'undefined') return;
    const Bi = bil(); if (!Bi) return;
    if (Bi.st.x < P.x + 80) Bi.st.x = P.x + 80;
    if (BS.ad === 'kap' || BS.ad === 'popo' || BS.ad === 'geri' || (BS.ad === 'gel' && Math.abs(Bi.st.x - (P.x + 92)) < 6)) Bi.st.yon = -1;
  });

  window.YELEK15 = {
    giydir, get renk() { return typeof V15 !== 'undefined' && V15 ? V15.yelekRenk : null; }, get sus() { return typeof V15 !== 'undefined' && V15 ? V15.yelekSus : null; },
    get durum() { return D.evre; }, D, TOP, BS
  };
})();
