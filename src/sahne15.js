/* sahne15.js — Babaannemin Yün Ülkesi: raftaki kavanoz ve sabah hatırası (sahibi: b15-tepki; BOLUM15.md §C2.2 son satır, §C4 "sahne").
   Her bölümde yüklenir (kavanoz rafta da görünür); kendi başına hiçbir şey çalıştırmaz, yalnız sahne.js'in çağırdığı çizim
   işlevlerini verir:
     sh15Fon(c, w, h)                      kavanozun / uyku sahnesinin durağan iç resmi (bir kez önbelleğe çizilir): dev yumak tepeleri
     sh15Canli(ox, oy, w, h, tm, a, hov)   kavanozda ışıldayan yumak, iki şiş, bükümlü ip, süzülen pamuk tüyleri
     sh15Ikon(c, r)                        kavanoz etiketindeki minik yumak
     sh15Sabah(tm, a)                      sabah penceresi (yumak tepeleri, pamuk bulut, ponpon ağaç)
     sh15Battaniye(tm, nefes, otur)        yataktaki battaniyenin üstüne Babaanne'nin tığ kareli (granny square) battaniyesi
     sh15Hediye(tm, a, u)                  komodinde yumak + iki şiş, duvardaki askıda Feza'nın yeleği
   Yün dokusu window.YD15 (yundoku15.js) ile; YD15 yoksa (ya da hata verirse) eski düz çizim KESİN çalışır.
   Karede gölge bulanıklığı, filtre ya da piksel okuma yok; ışık halesi, tığ kareleri ve yumak resimleri bir kez önbelleğe çizilir.
   SES15: yok (sahne konuşmaz; yeni cümle yok). */
'use strict';
const SH15 = {
  hale: new Map(),
  // süzülen pamuk tüyleri (kavanoz içi oranları)
  tuy: Array.from({ length: 6 }, (_, i) => ({ x: (i * 0.618 + 0.12) % 1, y: (i * 0.383 + 0.08) % 0.55, r: 0.75 + (i % 3) * 0.25, p: i * 1.9 })),
  kayitli: false,
  gran: { anah: '', im: [] },     // tığ kare önbelleği: renk takımı değişince boşalır; dizin i1*36 + i2*6 + i3
  yelekDesen: null                // {renk, c, pt}: yelek ilmek dokusu deseni (bağlam ve renk başına bir kez)
};
const SH15_TAU = Math.PI * 2;
// Babaanne'nin sıcak yün renkleri (rüyada renk toplanmadıysa)
const SH15_VARSAYILAN = ['#f19d94', '#f5cf78', '#9fd6bb', '#b9a7e2', '#8fc5ea', '#f5b3cd'];
const SH15_YELEK_VARSAYILAN = '#f19d94';
// sabah odasında yerleşim (oda birimi; yatak x −48…3, üst 60; komodin −65…−53; pencere 14…40)
const SH15_ASKI = { x: -9.5, y: 35.0 };    // duvardaki tahta askı çengeli: resmin altında, yatağın ayak ucunun üstünde (yelek bunun altında)
const SH15_KREM = '#fbf0dd';                // tığ karelerini birleştiren krem iplik

// ── YD15 yardımcıları (yoksa null; varlık çağrı anında denetlenir) ──
const sh15YD = () => (typeof window !== 'undefined' && window.YD15 && typeof window.YD15.yumak === 'function') ? window.YD15 : null;
const sh15Lod = (px) => px <= 22 ? 'k' : px <= 70 ? 'o' : 'b';    // ekran pikseli yarıçapa göre ayrıntı (YD15 LOD eşikleri)
const SH15_YO = { don: 0, ez: 0, uc: 1, ucFaz: 0, hale: 1, tohum: 0, lod: 'o' };              // YD15.yumak seçenekleri (yeniden kullanılır)
const SH15_PO = { sx: 1, sy: 1, don: 0, hale: 1, lod: 'o' };                                   // YD15.ponpon seçenekleri
const SH15_PAM = { renk: '#fffaf2', golge: '#f3c9b8', tohum: 0, cekik: 0, lod: 'k' };          // YD15.pamuk seçenekleri
const SH15_IPO = { alfa: 1, desen: true };
const sh15Hex = (r) => typeof r === 'string' && /^#[0-9a-f]{6}$/i.test(r);
function sh15PikselOlc(c) {   // bağlamın birim başına ekran pikseli (yalnız önbellek çizimlerinde; karede kullanılmaz)
  try { const m = c.getTransform(); return Math.max(0.01, Math.hypot(m.a, m.b)); } catch (e) { return 1; }
}

// ── renkler ──
function sh15RenkMi(r) { return typeof r === 'string' && /^(#[0-9a-f]{3,8}|rgba?\(|hsla?\()/i.test(r.trim()); }
function sh15RenkAl(r) { return r && typeof r === 'object' ? (r.renk || r.col || r.c || null) : r; }
function sh15Renkler() {   // V15.renkler → kayıt → varsayılan; en çok 6
  let r = [];
  try { if (typeof V15 !== 'undefined' && V15 && Array.isArray(V15.renkler)) r = V15.renkler.map(sh15RenkAl).filter(sh15RenkMi); } catch (e) {}
  if (!r.length) { const k = sh15KayitOku(); if (k && Array.isArray(k.renkler)) r = k.renkler.filter(sh15RenkMi); }
  if (!r.length) r = SH15_VARSAYILAN.slice();
  r = r.slice(0, 6);
  // 3'ten az renk varsa battaniye cansız görünmesin: varsayılanlardan tamamla
  for (let i = 0; r.length < 4 && i < SH15_VARSAYILAN.length; i++) if (r.indexOf(SH15_VARSAYILAN[i]) < 0) r.push(SH15_VARSAYILAN[i]);
  return r;
}
function sh15YelekRenk() {
  let r = null;
  try { if (typeof V15 !== 'undefined' && V15) r = sh15RenkAl(V15.yelekRenk); } catch (e) {}
  if (!sh15RenkMi(r)) { const k = sh15KayitOku(); r = k && sh15RenkMi(k.yelekRenk) ? k.yelekRenk : SH15_YELEK_VARSAYILAN; }
  return r;
}
function sh15YelekSus() {   // rüyada seçilen süs (yıldız / kalp / çiçek) → kayıt → yok
  try { if (typeof V15 !== 'undefined' && V15 && typeof V15.yelekSus === 'string') return V15.yelekSus; } catch (e) {}
  const k = sh15KayitOku();
  return k && typeof k.yelekSus === 'string' ? k.yelekSus : null;
}
// Kalıcı kayıt: rüyada seçilen renkler sabahta ve sonraki açılışlarda da aynı kalsın
function sh15KayitOku() { try { return JSON.parse(localStorage.getItem('fezaIsikYun15') || 'null'); } catch (e) { return null; } }
function sh15Kaydet() {
  if (SH15.kayitli || typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || typeof V15 === 'undefined' || !V15) return;
  SH15.kayitli = true;
  try {
    const renkler = (Array.isArray(V15.renkler) ? V15.renkler.map(sh15RenkAl).filter(sh15RenkMi) : []).slice(0, 6), yr = sh15RenkAl(V15.yelekRenk);
    if (!renkler.length && !sh15RenkMi(yr)) return;   // bu rüyada hiç seçim yapılmadı: eski kaydı silme
    const k = sh15KayitOku() || {};
    if (renkler.length) k.renkler = renkler;
    if (sh15RenkMi(yr)) { k.yelekRenk = yr; k.yelekSus = typeof V15.yelekSus === 'string' ? V15.yelekSus : null; }
    localStorage.setItem('fezaIsikYun15', JSON.stringify(k));
  } catch (e) {}
}
function sh15Kat(hex, k) {   // rengi koyulaştır (k<0) / açıklaştır (k>0); yalnız #rrggbb, değilse olduğu gibi
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k));
  return 'rgb(' + f(n >> 16 & 255) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')';
}
function sh15AcikHex(hex, k) {   // #rrggbb'yi beyaza doğru k kadar aç (sonuç yine #rrggbb)
  if (!sh15Hex(hex)) return hex;
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(v + (255 - v) * k);
  return '#' + ((1 << 24) | (f(n >> 16 & 255) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1);
}
const sh15Hash = (n) => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };

// ── küçük çizim yardımcıları ──
function sh15Oval(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0.001, rx), Math.max(0.001, ry), 0, 0, SH15_TAU); c.fill(); }
function sh15Hale(col) {   // yumuşak ışık halesi: renk başına bir kez önbelleğe
  let a = SH15.hale.get(col); if (a) return a;
  a = document.createElement('canvas'); a.width = a.height = 128; const c = a.getContext('2d'), r = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, col); r.addColorStop(0.3, col + 'aa'); r.addColorStop(0.65, col + '33'); r.addColorStop(1, col + '00');
  c.fillStyle = r; c.fillRect(0, 0, 128, 128); SH15.hale.set(col, a); return a;
}
function sh15Isik(c, x, y, r, col, a) { if (!(a > 0 && r > 0)) return; c.save(); c.globalAlpha *= a; c.drawImage(sh15Hale(col), x - r, y - r, r * 2, r * 2); c.restore(); }
// Pamuk tüyü: YD15 pamuk topu (yoksa üç yumuşak beyaz top)
function sh15Tuy(c, x, y, r, a, px) {
  if (!(a > 0.01 && r > 0)) return;
  const Y = sh15YD();
  if (Y) {
    try { const ga = c.globalAlpha; c.globalAlpha = ga * a; SH15_PAM.lod = sh15Lod(r * (px || 1)); Y.pamuk(c, x, y, r * 1.1, SH15_PAM); c.globalAlpha = ga; return; } catch (e) {}
  }
  c.save(); c.globalAlpha *= a; c.fillStyle = '#fffaf2';
  c.beginPath(); c.arc(x - r * 0.55, y + r * 0.12, r * 0.62, 0, SH15_TAU); c.arc(x + r * 0.5, y + r * 0.1, r * 0.66, 0, SH15_TAU); c.arc(x, y - r * 0.3, r * 0.78, 0, SH15_TAU); c.fill();
  c.restore();
}
// Yün yumağı: YD15 (iplik sarımı + lif hâlesi + gevşek uç). o: {px: birim başına ekran pikseli, don, uc, ucFaz, tohum, ez,
// hazirla: true → resim önce eşzamanlı üretilir (bir kez önbelleğe çizilen resimlerde yedek çizim kalıcı olmasın)}.
// YD15 yoksa eski düz top + birkaç yumuşak sarım çizgisi.
function sh15Yumak(c, x, y, r, col, koyu, acik, o) {
  if (!(r > 0)) return;
  const Y = sh15YD();
  if (Y && sh15Hex(col)) {
    try {
      const lod = (o && o.lod) || sh15Lod(r * ((o && o.px) || 1)), toh = (o && o.tohum) || 0;
      if (o && o.hazirla && typeof Y.yumakResmi === 'function') Y.yumakResmi(col, lod, toh);
      SH15_YO.lod = lod; SH15_YO.tohum = toh; SH15_YO.don = (o && o.don) || 0; SH15_YO.ez = (o && o.ez) || 0;
      SH15_YO.uc = o && o.uc != null ? o.uc : 1; SH15_YO.ucFaz = (o && o.ucFaz) || 0; SH15_YO.hale = o && o.hale != null ? o.hale : 1;
      Y.yumak(c, x, y, r, col, SH15_YO);
      return;
    } catch (e) {}
  }
  c.save();
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, SH15_TAU); c.fill();
  c.beginPath(); c.arc(x, y, r * 0.99, 0, SH15_TAU); c.clip();
  // alt-sol gölge hilali (ışık sağ üstten)
  c.fillStyle = koyu; c.globalAlpha = 0.45; c.beginPath(); c.arc(x - r * 0.28, y + r * 0.3, r * 0.95, 0, SH15_TAU); c.arc(x + r * 0.12, y - r * 0.1, r * 0.98, 0, SH15_TAU, true); c.fill('evenodd'); c.globalAlpha = 1;
  c.lineCap = 'round'; c.lineWidth = r * 0.09;
  // sarım çizgileri: iki yönde yatık elipsler
  c.strokeStyle = koyu; c.globalAlpha = 0.7;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x + r * (i - 1) * 0.22, y, r * 0.42, r * 1.05, 0.65, 0, SH15_TAU); c.stroke(); }
  c.strokeStyle = acik; c.globalAlpha = 0.8;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x, y + r * (i - 1) * 0.25, r * 1.05, r * 0.36, -0.35, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
  c.restore();
}
// Ponpon: YD15 (yoksa yumuşak iki daire)
function sh15Ponpon(c, x, y, r, col, px, hazirla) {
  if (!(r > 0)) return;
  const Y = sh15YD();
  if (Y && sh15Hex(col) && typeof Y.ponpon === 'function') {
    try {
      const lod = sh15Lod(r * (px || 1));
      if (hazirla && typeof Y.ponponResmi === 'function') Y.ponponResmi(col, lod);
      SH15_PO.lod = lod; Y.ponpon(c, x, y, r, col, SH15_PO);
      return;
    } catch (e) {}
  }
  sh15Oval(c, x, y, r, r * 0.96, sh15Kat(col, -0.12));
  sh15Oval(c, x + r * 0.06, y - r * 0.08, r * 0.84, r * 0.8, col);
}
// Bükümlü ip (YD15; yoksa düz çizgi)
function sh15Ip(c, x0, y0, cx, cy, x1, y1, w, col) {
  const Y = sh15YD();
  if (Y && sh15Hex(col) && typeof Y.ip === 'function') { try { Y.ip(c, x0, y0, cx, cy, x1, y1, w, col, SH15_IPO); return; } catch (e) {} }
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke();
}
// Örgü şişi: ahşap çubuk + yuvarlak topuz (x1,y1 sivri uç, x2,y2 baş)
function sh15Sis(c, x1, y1, x2, y2, w, bas) {
  c.save(); c.lineCap = 'round';
  c.strokeStyle = '#b98d5f'; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  c.strokeStyle = '#e8c79a'; c.lineWidth = w * 0.4; c.beginPath(); c.moveTo(x1 + (x2 - x1) * 0.12, y1 + (y2 - y1) * 0.12 - w * 0.15); c.lineTo(x2, y2 - w * 0.15); c.stroke();
  c.fillStyle = bas; c.beginPath(); c.arc(x2, y2, w * 1.25, 0, SH15_TAU); c.fill();
  sh15Oval(c, x2 + w * 0.35, y2 - w * 0.4, w * 0.42, w * 0.3, 'rgba(255,255,255,0.4)');   // ahşap topuzda yumuşak ışık (sağ üstten)
  c.restore();
}

// ── kavanoz ──
// Durağan iç resim (w×h): krem → şeftali gök, pamuk bulutlar, üç kat dev yumak tepesi (arkadakiler sisli), örgü zemin,
// ponpon ağaçlar ve yolu gösteren bükümlü ip. Bir kez önbelleğe çizilir (gradyan ve resim üretimi burada serbest).
const SH15_TEPE = [   // [taban y (h oranı), yarıçap (s oranı) en az–en çok, iki ton (melanj), sis, aralık (s oranı)]
  { y: 0.62, r0: 0.12, r1: 0.17, renk: ['#c9b6e8', '#f3d792'], sis: 0.4, adim: 0.25 },
  { y: 0.73, r0: 0.13, r1: 0.19, renk: ['#8fcdae', '#bba3dc'], sis: 0.16, adim: 0.28 },
  { y: 0.85, r0: 0.13, r1: 0.19, renk: ['#ec9a86', '#f2c45e'], sis: 0, adim: 0.3 }
];
function sh15Fon(c, w, h) {
  if (!c || !(w > 0 && h > 0)) return;
  const Y = sh15YD();
  if (Y) { try { c.save(); sh15FonYun(c, w, h, Y); c.restore(); return; } catch (e) { try { c.restore(); } catch (e2) {} } }
  sh15FonEski(c, w, h);
}
function sh15Gok(c, w, h, s) {
  let gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe7c8'); gr.addColorStop(0.5, '#f9c9a6'); gr.addColorStop(1, '#eeaa94');
  c.fillStyle = gr; c.fillRect(0, 0, w, h);
  // sıcak öğleden sonra güneşi
  gr = c.createRadialGradient(w * 0.74, h * 0.2, 0, w * 0.74, h * 0.2, s * 0.34); gr.addColorStop(0, 'rgba(255,248,214,0.95)'); gr.addColorStop(0.3, 'rgba(255,236,190,0.5)'); gr.addColorStop(1, 'rgba(255,236,190,0)');
  c.fillStyle = gr; c.fillRect(0, 0, w, h);
}
function sh15FonYun(c, w, h, Y) {
  const s = Math.min(w, h), px = sh15PikselOlc(c);
  c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.lineCap = 'round';
  sh15Gok(c, w, h, s);
  // pamuk bulutlar (YD15'in hazır 420×180 pamuk bulutu)
  if (typeof Y.bulutResmi === 'function') {
    for (const [bx, by, bw, tur] of [[0.2, 0.15, 0.3, 0], [0.55, 0.08, 0.22, 1], [0.86, 0.3, 0.18, 2]]) {
      const im = Y.bulutResmi(tur, 0), ww = s * bw * (w > h ? 1.25 : 1), hh = ww * im.height / im.width;
      c.globalAlpha = 0.9; c.drawImage(im, w * bx - ww / 2, h * by - hh / 2, ww, hh);
    }
    c.globalAlpha = 1;
  }
  // üç kat dev yumak tepesi: her katta iki sıra (iri arkada, küçük önde, yarım adım kaydırılmış) → aralarda gök görünmez
  const tekTohum = s * px < 400;   // küçük kavanoz resmi: tek tohum (rafta ilk çizimde az resim üretilsin)
  SH15_TEPE.forEach((k, ki) => {
    const yb = h * k.y + s * 0.1, adim = s * k.adim, n = Math.ceil(w / adim) + 2, lod = sh15Lod(s * k.r1 * px);
    for (let sira = 0; sira < 2; sira++) {
      for (let i = -1; i < n; i++) {
        const q = sh15Hash(ki * 31 + i * 7 + sira * 3), r = s * (k.r0 + (k.r1 - k.r0) * q) * (sira ? 0.68 : 1);
        const x = (i + (sira ? 0.5 : 0) + (ki % 2) * 0.33) * adim, col = k.renk[(i + sira + ki) & 1];
        if (x < -r * 1.2 || x > w + r * 1.2) continue;
        const y = yb - r * (sira ? 0.55 : 0.85);
        sh15Yumak(c, x, y, r, col, null, null, { px, lod, hazirla: true, tohum: tekTohum ? 0 : (i + sira) & 1, don: q * 3 - 1.5, uc: (i + ki) % 4 === 1 ? 1 : 0, ucFaz: i });
      }
    }
    if (k.sis > 0) {   // uzaktaki tepeler gök rengine erir (sis)
      const gr = c.createLinearGradient(0, h * k.y - s * 0.22, 0, h);
      gr.addColorStop(0, 'rgba(252,222,196,' + (k.sis * 0.6) + ')'); gr.addColorStop(1, 'rgba(250,208,178,' + k.sis + ')');
      c.fillStyle = gr; c.fillRect(0, h * k.y - s * 0.22, w, h);
    }
    if (ki === 2) {   // iki ponpon ağaç: zemin şeridinde dikilir (gövdeye sarılı bükümlü ip, tepede iri ponpon)
      for (const [tx, tr, col] of [[0.14, 0.075, '#f7a8b8'], [0.9, 0.062, '#f6d27e']]) {
        const x = w * tx, y0 = h * 0.93, y1 = y0 - s * tr * 3.2;
        c.strokeStyle = '#b48a68'; c.lineWidth = s * 0.014; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
        for (let j = 0; j < 4; j++) { const yy = y0 - (j + 0.5) * (y0 - y1) / 4.4; sh15Ip(c, x - s * 0.008, yy + s * 0.006, x, yy - s * 0.002, x + s * 0.008, yy - s * 0.008, s * 0.007, '#f2c45e'); }
        sh15Ponpon(c, x, y1 - s * tr * 0.7, s * tr, col, px, true);
      }
    }
  });
  // örgü zemin şeridi (stockinette V) + üst kenarda tombul ribana tüp
  const zy = h * 0.92;
  let desen = null;
  try { const kr = Y.ilmekKaro('#9fd6bb', { iw: 20, ih: 16, sutun: 8, sira: 4, olc: 2 }); desen = c.createPattern(kr, 'repeat'); const k = (s * 0.05) / 20 / (kr.olc || 2); if (desen && desen.setTransform && typeof DOMMatrix === 'function') desen.setTransform(new DOMMatrix([k, 0, 0, k, 0, zy])); } catch (e) { desen = null; }
  c.fillStyle = desen || '#9fd6bb'; c.fillRect(0, zy, w, h - zy);
  const gr = c.createLinearGradient(0, zy, 0, h); gr.addColorStop(0, 'rgba(60,110,90,0)'); gr.addColorStop(1, 'rgba(60,110,90,0.28)');
  c.fillStyle = gr; c.fillRect(0, zy, w, h - zy);
  c.fillStyle = '#b4e2cb'; c.beginPath(); c.roundRect(-s * 0.02, zy - s * 0.016, w + s * 0.04, s * 0.03, s * 0.015); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(0, zy - s * 0.012, w, s * 0.006);
  // yolu gösteren hardal-altın bükümlü ip
  const ipW = s * 0.012;
  sh15Ip(c, -s * 0.02, zy + s * 0.04, w * 0.25, zy - s * 0.0, w * 0.5, zy + s * 0.035, ipW, '#f2c45e');
  sh15Ip(c, w * 0.5, zy + s * 0.035, w * 0.78, zy + s * 0.07, w + s * 0.02, zy + s * 0.025, ipW, '#f2c45e');
}
function sh15FonEski(c, w, h) {   // YD15 yokken: düz yün tepeleri
  const s = Math.min(w, h);
  c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.lineCap = 'round';
  sh15Gok(c, w, h, s);
  for (const [bx, by, br] of [[0.22, 0.16, 0.06], [0.5, 0.1, 0.045]]) { c.globalAlpha = 0.75; sh15Tuy(c, w * bx, h * by, s * br, 1); }
  c.globalAlpha = 1;
  const tepeler = [[0.62, '#bba3dc', '#d6c8ee'], [0.72, '#8fcdae', '#b9e2cc'], [0.82, '#ec9a86', '#f6c2b2']];
  tepeler.forEach(([yy, col, acik], k) => {
    const y0 = h * yy;
    for (let i = -1; i < 4; i++) {
      const cx = w * (i * 0.36 + (k % 2) * 0.18), rx = s * (0.27 + (i + k) % 2 * 0.05), ry = s * (0.15 + (i % 2) * 0.03);
      sh15Oval(c, cx, y0 + ry * 0.55, rx, ry, col);
      c.strokeStyle = acik; c.lineWidth = s * 0.006; c.globalAlpha = 0.85;
      for (let j = 0; j < 2; j++) { c.beginPath(); c.ellipse(cx, y0 + ry * (0.62 + j * 0.28), rx * (0.78 - j * 0.15), ry * (0.75 - j * 0.12), 0, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); }
      c.globalAlpha = 1;
    }
    c.fillStyle = col; c.fillRect(0, y0 + s * 0.14, w, h);
  });
  for (const [tx, ty, tr, col] of [[0.16, 0.66, 0.065, '#f7a8b8'], [0.88, 0.7, 0.055, '#f6d27e']]) {
    c.strokeStyle = '#b48a68'; c.lineWidth = s * 0.012; c.beginPath(); c.moveTo(w * tx, h * ty); c.lineTo(w * tx, h * ty - s * tr * 1.9); c.stroke();
    sh15Oval(c, w * tx, h * ty - s * tr * 2.3, s * tr, s * tr * 0.95, col);
  }
  c.strokeStyle = '#fff3c9'; c.lineWidth = s * 0.008; c.globalAlpha = 0.9;
  c.beginPath(); c.moveTo(-s * 0.02, h * 0.93); c.bezierCurveTo(w * 0.25, h * 0.86, w * 0.4, h * 0.97, w * 0.62, h * 0.9); c.bezierCurveTo(w * 0.8, h * 0.85, w * 0.9, h * 0.92, w * 1.02, h * 0.88); c.stroke();
  c.globalAlpha = 1;
  c.restore();
}
// Canlı parçalar: ışıldayan pembe yumak, içine saplı iki şiş, açılan bükümlü ip, süzülen pamuk tüyleri
const SH15_KAV_O = { px: 1, don: 0, uc: 0, tohum: 1, ez: 0 };
function sh15Canli(ox, oy, w, h, tm, a, hov) {
  if (!(w > 0 && h > 0 && a > 0)) return;
  const c = g, s = Math.min(w, h), hv = hov || 0;
  c.save(); c.globalAlpha *= a; c.translate(ox, oy);
  // dokununca (kavanoz seçilince) yumak iki kez yaylanarak hoplar ve parlar: hazırlık basılması → zıplama → ezilerek iniş
  let hop = 0, ez = 0, par = 0;
  try {
    const S2 = typeof sh !== 'undefined' && sh.sec;
    if (S2 && S2.secili && S2.secili.ikon === 'yun' && Number.isFinite(S2.ts)) {
      const ds = sh.t - S2.ts;
      if (ds >= 0 && ds < 1.3) {
        const sonum = 1 - ds / 1.3;
        if (ds < 0.08) ez = ds / 0.08 * 0.6;                                       // hazırlık: hafif basılır
        else { const f = (ds - 0.08) * 2.4; hop = Math.abs(Math.sin(f * Math.PI)) * sonum * sonum; ez = Math.max(0, 1 - Math.abs(Math.sin(f * Math.PI)) * 6) * sonum; }   // havada uzar, yere değince ezilir
      }
      par = ds >= 0 ? Math.max(0, 1 - ds / 1.6) : 0;
    }
  } catch (e) {}
  const bx = w * 0.5, by0 = h * 0.6 + Math.sin(tm * 0.9) * s * 0.012, r = s * 0.17 * (1 + hv * 0.04), by = by0 - hop * s * 0.11;
  sh15Isik(c, bx, by0, r * (2.6 + par * 0.8), '#ffe2a6', 0.6 + 0.15 * Math.sin(tm * 1.3) + par * 0.4);
  // ezilme-uzama: yumak ve şişler topun alt noktasından ölçeklenir
  const sx = 1 + ez * 0.12 - hop * 0.05, sy = 1 - ez * 0.14 + hop * 0.07;
  c.save(); c.translate(bx, by + r); c.scale(sx, sy); c.translate(-bx, -(by + r));
  // yumaktan açılan bükümlü ip: öne doğru kıvrılarak akar (iki yay)
  const dal = Math.sin(tm * 0.8) * s * 0.01, ipW = s * 0.018;
  sh15Ip(c, bx + r * 0.62, by + r * 0.72, bx + r * 1.25, by + r * 1.3 + dal, bx + r * 1.55, by + r * 0.95, ipW, '#f39a92');
  sh15Ip(c, bx + r * 1.55, by + r * 0.95, bx + r * 1.85, by + r * 0.6, w * 0.92, by + r * 1.15 - dal, ipW, '#f39a92');
  // şişler (yumağın arkasından): çaprazlama, topuzları yukarıda
  sh15Sis(c, bx + r * 0.15, by + r * 0.05, bx - r * 1.05, by - r * 1.55, s * 0.017, '#f6c86e');
  sh15Sis(c, bx - r * 0.1, by + r * 0.1, bx + r * 1.15, by - r * 1.45, s * 0.017, '#9fd6bb');
  SH15_KAV_O.don = Math.sin(tm * 0.35) * 0.25;   // sarım nefes alır gibi hafifçe döner (ışık yerinde)
  sh15Yumak(c, bx, by, r, '#f39a92', '#cf6b70', '#ffd0c2', SH15_KAV_O);
  c.restore();
  if (par > 0) sh15Isik(c, bx, by, r * 1.6, '#fff6dc', par * 0.55);   // dokunuşta sıcak parıltı
  // yumağın yanında göz kırpan minik yıldız ışığı (yün mat kalır: üstünde parlak benek yok)
  const tw = 0.5 + 0.5 * Math.sin(tm * 2.1);
  sh15Isik(c, bx + r * 1.05, by - r * 1.0, r * 0.38, '#ffffff', 0.25 + 0.4 * tw);
  // süzülen pamuk tüyleri (az ve yavaş)
  for (const p of SH15.tuy) {
    const u = (p.y + tm * 0.018) % 0.6, x = w * p.x + Math.sin(tm * 0.5 + p.p) * s * 0.03, y = h * (0.06 + u);
    sh15Tuy(c, x, y, s * 0.02 * p.r, 0.85 * Math.sin(u / 0.6 * Math.PI), 1);
  }
  c.restore();
}
// Etiket simgesi (merkez 0,0; yarıçap r): pembe yumak + iki şiş
const SH15_IKON_O = { px: 1, don: 0.4, uc: 0, tohum: 2, hazirla: true };
function sh15Ikon(c, r) {
  if (!(r > 0)) return;
  sh15Sis(c, r * 0.1, r * 0.1, -r * 0.72, -r * 0.82, r * 0.1, '#f6c86e');
  sh15Sis(c, -r * 0.1, r * 0.1, r * 0.75, -r * 0.78, r * 0.1, '#7fc4a3');
  SH15_IKON_O.px = sh15PikselOlc(c);
  sh15Yumak(c, 0, r * 0.12, r * 0.62, '#f08a86', '#c95e66', '#ffc8bc', SH15_IKON_O);
}

// ── sabah ──
// Pencerede sabah: açık mavi gök, şeftali ufuk, yumuşak yumak tepeleri ve bir ponpon ağaç
const SH15_SABAH_O = { px: 1, don: 0, uc: 0, tohum: 0 };
const SH15_PEN_TEPE = [[18.5, 46.5, 6.2, '#d6c6ea', 0.2], [35, 47, 7.2, '#d8c9ec', 1.1], [26.5, 52, 8.4, '#b6dfc9', -0.6]];   // [x, y, r, renk, sarım açısı]
function sh15Sabah(tm, a) {
  sh15Kaydet();
  if (!(a > 0.01) || typeof shOdaT !== 'function' || typeof shPencereYol !== 'function' || typeof SH_PEN === 'undefined') return;
  const c = g, Y = sh15YD(), px = typeof sh !== 'undefined' && sh.k0 ? sh.k0 * (sh.zoom || 1) : 10;
  c.save(); shOdaT(); shPencereYol(c, 0); c.clip(); c.globalAlpha = a;
  const x0 = SH_PEN.x0 - 1, w = SH_PEN.x1 - SH_PEN.x0 + 2;
  c.fillStyle = '#bfdde6'; c.fillRect(x0, SH_PEN.ust - 1, w, 56 - SH_PEN.ust);
  c.fillStyle = '#d9e8e4'; c.fillRect(x0, 26, w, 30);
  c.fillStyle = '#f6e4cc'; c.fillRect(x0, 34, w, 22);
  sh15Isik(c, 33, 24, 9, '#fff3c8', 0.9); sh15Oval(c, 33, 24, 2.6, 2.6, '#fff6d8');
  sh15Tuy(c, 21, 20, 2.2, 0.85, px); sh15Tuy(c, 27.5, 16.5, 1.5, 0.7, px);
  if (Y) {
    // yumak tepeleri: lavanta arkada, nane önde; sarımlar yavaşça döner gibi değil, sabit (sabah sakin)
    SH15_SABAH_O.px = px;
    for (const [cx, cy, r, col, don] of SH15_PEN_TEPE) { SH15_SABAH_O.don = don; sh15Yumak(c, cx, cy, r, col, null, null, SH15_SABAH_O); }
  } else {
    for (const [cx, cy, rx, ry, col, acik] of [[18, 45, 11, 7, '#d6c6ea', '#e6dcf4'], [36, 46, 12, 7.5, '#d6c6ea', '#e6dcf4'], [26, 51, 15, 7, '#b6dfc9', '#d0ecdd']]) {
      sh15Oval(c, cx, cy, rx, ry, col);
      c.strokeStyle = acik; c.lineWidth = 0.45; c.beginPath(); c.ellipse(cx, cy + 1, rx * 0.7, ry * 0.6, 0, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    }
  }
  // ponpon ağaç (rüzgârda hafif salınır)
  c.strokeStyle = '#b48a68'; c.lineWidth = 0.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(19, 46); c.lineTo(19, 41.5); c.stroke();
  const sal = Math.sin(tm * 0.9) * 0.25;
  sh15Ponpon(c, 19 + sal, 40, 2.3, '#f6a9b9', px, false);
  c.restore();
  // pencere kayıtları (öteki rüyalardaki gibi)
  c.save(); shOdaT(); c.globalAlpha = a; c.fillStyle = SH_SABAH.frame;
  c.fillRect((SH_PEN.x0 + SH_PEN.x1) / 2 - 0.6, SH_PEN.ust, 1.2, SH_PEN.alt - SH_PEN.ust); c.fillRect(SH_PEN.x0, 31, SH_PEN.x1 - SH_PEN.x0, 1.2);
  c.restore();
}

// ── Tığ kare (granny square): üç renk halkası, her halka 3 çubuklu kümelerden; aralarda krem birleştirme ipliği ──
// final15'in battaniye kareleriyle aynı dil: düz renk halkalı tığ kareleri (nakış/desen yok). Bir kez önbelleğe (96 px).
const SH15_GR_PX = 96;
function sh15KumeCiz(c, x, y, ang, L, W, P) {   // 3 çubuklu küme: ang = dışa bakan yön; L boy, W toplam en
  c.save(); c.translate(x, y); c.rotate(ang);
  for (let k = -1; k <= 1; k++) {
    const yy = k * W / 3;
    c.fillStyle = P.g; c.beginPath(); c.ellipse(0, yy + W * 0.04, L / 2, W / 6.2, 0, 0, SH15_TAU); c.fill();       // gölgeli alt kenar
    c.fillStyle = P.o; c.beginPath(); c.ellipse(-L * 0.02, yy, L / 2.1, W / 7, 0, 0, SH15_TAU); c.fill();           // tombul çubuk
    c.fillStyle = P.a; c.globalAlpha = 0.55; c.beginPath(); c.ellipse(-L * 0.04, yy - W * 0.03, L / 3, W / 18, 0, 0, SH15_TAU); c.fill(); c.globalAlpha = 1;   // ince ışık
  }
  c.restore();
}
function sh15Palet(col) {
  const Y = sh15YD();
  if (Y && typeof Y.palet === 'function' && sh15Hex(col)) { try { const p = Y.palet(col); return { a: p.a, o: p.o, g: p.g, k: p.k }; } catch (e) {} }
  return { a: sh15Kat(col, 0.28), o: col, g: sh15Kat(col, -0.24), k: sh15Kat(col, -0.14) };
}
function sh15GrannyResmi(a1, a2, a3) {
  const N = SH15_GR_PX, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const c = cv.getContext('2d'), m = N / 2, P1 = sh15Palet(a1), P2 = sh15Palet(a2), P3 = sh15Palet(a3);
  // krem birleştirme ipliği (karenin zemini) + zincir boşluklarında hafif gölge
  c.fillStyle = SH15_KREM; c.beginPath(); c.roundRect(1, 1, N - 2, N - 2, N * 0.08); c.fill();
  c.fillStyle = 'rgba(170,120,90,0.2)'; c.beginPath(); c.roundRect(N * 0.05, N * 0.05, N * 0.9, N * 0.9, N * 0.07); c.fill();
  // halka zeminleri: kümelerin arası yer yer krem kalsın ama renk baskın olsun (zincir boşlukları koyu gölge)
  c.globalAlpha = 0.5;
  c.fillStyle = P1.k; c.beginPath(); c.roundRect(N * 0.07, N * 0.07, N * 0.86, N * 0.86, N * 0.07); c.fill();
  c.fillStyle = SH15_KREM; c.beginPath(); c.roundRect(N * 0.25, N * 0.25, N * 0.5, N * 0.5, N * 0.05); c.fill();
  c.fillStyle = P2.k; c.beginPath(); c.roundRect(N * 0.27, N * 0.27, N * 0.46, N * 0.46, N * 0.05); c.fill();
  c.globalAlpha = 1;
  // 3. halka (dış): kenar başına 2 küme + köşelerde çift küme
  const d3 = N * 0.34, L3 = N * 0.15, W3 = N * 0.21;
  for (let kenar = 0; kenar < 4; kenar++) {
    const ang = kenar * Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang);
    for (const u of [-0.78, -0.27, 0.27, 0.78]) {
      const lx = d3, ly = u * d3, x = m + lx * ca - ly * sa, y = m + lx * sa + ly * ca;
      const yon = ang + (Math.abs(u) > 0.5 ? Math.sign(u) * 0.35 : 0);   // köşedekiler köşeye doğru yatar
      sh15KumeCiz(c, x, y, yon, L3, W3, P1);
    }
  }
  // 2. halka: kenar başına 1 küme + köşelerde
  const d2 = N * 0.2, L2 = N * 0.12, W2 = N * 0.17;
  for (let kenar = 0; kenar < 4; kenar++) {
    const ang = kenar * Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang);
    for (const u of [-0.62, 0, 0.62]) {
      const lx = d2, ly = u * d2, x = m + lx * ca - ly * sa, y = m + lx * sa + ly * ca;
      sh15KumeCiz(c, x, y, ang + u * 0.6, L2, W2, P2);
    }
  }
  // 1. halka (orta çiçek): 8 küme halka
  for (let k = 0; k < 8; k++) { const ang = k / 8 * SH15_TAU + 0.39, d = N * 0.085; sh15KumeCiz(c, m + Math.cos(ang) * d, m + Math.sin(ang) * d, ang, N * 0.1, N * 0.09, P3); }
  sh15Oval(c, m, m, N * 0.035, N * 0.035, P3.g);   // ortadaki halka deliği
  // yumuşak hacim: kenarlar hafif koyu, sağ üst ışık (önbellekte gradyan serbest)
  const gr = c.createRadialGradient(m + N * 0.18, m - N * 0.2, N * 0.05, m, m, N * 0.72);
  gr.addColorStop(0, 'rgba(255,250,236,0.18)'); gr.addColorStop(0.6, 'rgba(255,250,236,0)'); gr.addColorStop(1, 'rgba(120,70,50,0.16)');
  c.fillStyle = gr; c.beginPath(); c.roundRect(1, 1, N - 2, N - 2, N * 0.08); c.fill();
  return cv;
}
// Babaanne'nin tığ kareli battaniyesi: sahne.js'in battaniyesiyle aynı biçim (Feza'nın gövdesini aynı yerden örter),
// üstünde rüyada toplanan renklerle tığ kareler. Kareler önbellekte; karede en çok 4 yeni kare üretilir (sabah açılırken azar azar).
function sh15Battaniye(tm, nefes, otur) {
  if (typeof shOdaT !== 'function' || typeof SH_YATAK === 'undefined') return;
  const c = g, n = nefes || 0, o = otur || 0, Y = SH_YATAK;
  const lerp_ = (p, q, t) => p + (q - p) * t, kenar = (v) => v < 0 ? 0 : v > 1 ? 1 : v, ease = (t) => t * t * (3 - 2 * t);
  const kalcaH = lerp_(3.2 + n * 0.35, 0.9, o), dizH = lerp_(1.6, 2.2, o), yat = 1 - o;
  const ust = (xx) => {   // sahne.js shBattaniye'deki üst kenarın aynısı
    const t = (xx + 38) / 41;
    const kalca = Math.exp(-Math.pow((xx + 25.5) / 4.6, 2)) * kalcaH, diz = Math.exp(-Math.pow((xx + 17 + o * 3) / 4, 2)) * dizH;
    const taban = 58.8 - kalca - diz + t * 0.6 - Math.max(0, -(xx + 33)) * 0.1;
    if (yat <= 0.001) return taban;
    const w = ease(kenar((xx + 35.2) / 2.6)) * (1 - ease(kenar((xx + 28.6) / 4.2)));
    const govde = 54.0 - n * 0.25 + Math.pow((xx + 31) / 5, 2) * 0.9;
    return lerp_(taban, Math.min(taban, govde), w * yat);
  };
  const x0 = lerp_(-37.6, -34.5, o), x1 = Y.x1 + 0.6, altY = 69.9;
  const yol = new Path2D();
  yol.moveTo(x0, ust(x0));
  for (let xx = x0; xx <= x1; xx += 1) yol.lineTo(xx, ust(xx));
  yol.quadraticCurveTo(x1 + 2.2, ust(x1) + 1, x1 + 2.1, altY);
  for (let xx = x1 + 2.1; xx >= x0 - 1; xx -= 1.5) yol.lineTo(xx, altY + Math.sin(xx * 1.1) * 0.35);
  yol.bezierCurveTo(x0 - 2.4, altY - 1, x0 - 2.2, 65.6, x0, ust(x0));
  yol.closePath();
  const R = sh15Renkler().map((r) => sh15Hex(r) ? sh15AcikHex(r, 0.1) : r), L = R.length, K = 3.7;   // kare boyu (oda birimi); renkler biraz yumuşatılır
  // renk takımı değişince kare önbelleği boşalır (tek join: karede kare başına dize kurulmaz)
  const anah = R.join(',');
  if (SH15.gran.anah !== anah) { SH15.gran.anah = anah; SH15.gran.im = []; }
  let uretim = 4;
  c.save(); shOdaT();
  c.fillStyle = SH15_KREM; c.fill(yol);   // krem birleştirme ipliği (karelerin arası)
  c.save(); c.clip(yol);
  for (let i = 0; ; i++) {
    const cx0 = x0 - 2 + i * K; if (cx0 > x1 + 3) break;
    const dy = ust(cx0 + K / 2) - 58.2;   // kareler gövdenin kabarıklığını izler
    for (let j = -1; j < 5; j++) {
      const qx = cx0 + 0.15, qy = 57.6 + dy * (1 - j * 0.3 > 0 ? 1 - j * 0.3 : 0) + j * K + 0.15, q = K - 0.3;
      const i1 = (i * 2 + j * 3 + 12) % L, i2 = (i * 2 + j * 3 + 13) % L, i3 = (i + j * 2 + 14) % L, ix = i1 * 36 + i2 * 6 + i3;
      let im = SH15.gran.im[ix];
      if (!im && uretim > 0 && sh15Hex(R[i1]) && sh15Hex(R[i2]) && sh15Hex(R[i3])) { uretim--; try { im = SH15.gran.im[ix] = sh15GrannyResmi(R[i1], R[i2], R[i3]); } catch (e) { im = null; } }
      if (im) { c.drawImage(im, qx, qy, q, q); continue; }
      // kare henüz hazır değil (ya da renk #rrggbb değil): sade halkalar
      c.fillStyle = R[i1]; c.beginPath(); c.roundRect(qx + 0.15, qy + 0.15, q - 0.3, q - 0.3, 0.9); c.fill();
      c.fillStyle = SH15_KREM; c.beginPath(); c.roundRect(qx + 0.75, qy + 0.75, q - 1.5, q - 1.5, 0.7); c.fill();
      c.fillStyle = R[i2]; c.beginPath(); c.arc(qx + q / 2, qy + q / 2, q * 0.3, 0, SH15_TAU); c.fill();
      c.fillStyle = R[i3]; c.beginPath(); c.arc(qx + q / 2, qy + q / 2, q * 0.13, 0, SH15_TAU); c.fill();
    }
  }
  // yatağın kenarından sarkan kısım biraz gölgede kalsın (yan yüz)
  c.fillStyle = 'rgba(150,90,60,0.16)'; c.fillRect(x0 - 4, 62.3, x1 - x0 + 10, 10);
  c.fillStyle = 'rgba(255,250,235,0.35)'; c.fillRect(x0 - 4, 61.6, x1 - x0 + 10, 0.7);   // kenar kıvrımında ışık
  c.restore();
  // yumuşak kenar
  c.strokeStyle = '#e9d6bd'; c.lineWidth = 0.55; c.stroke(yol);
  // alt kenarda minik ponponlar (sallanır)
  const px = typeof sh !== 'undefined' && sh.k0 ? sh.k0 * (sh.zoom || 1) : 10;
  for (let xx = x1 + 1.2, i = 0; xx > x0; xx -= 3.6, i++) {
    const py = altY + 0.9 + Math.sin(tm * 1.4 + i) * 0.12;
    sh15Ponpon(c, xx, py, 0.8, R[i % L], px, false);
  }
  c.restore();
}
// Komodinde yumak ve iki şiş; duvardaki askıda Feza'nın yeleği
const SH15_HED_O = { px: 1, don: -0.3, uc: 0, tohum: 0 };
function sh15Hediye(tm, a, u) {
  if (!(a > 0.01 && u > 0) || typeof shOdaT !== 'function' || typeof SH_KOMODIN === 'undefined') return;
  const c = g, kom = -(W / 2 + (sh.oxp || 0)) / sh.k0 < -57.5;   // komodin ekranda mı (dar ekranda rafın üstüne)
  const x = kom ? -55.6 : -36.8, y = kom ? SH_KOMODIN.ust - 0.2 : 36.9, k = kom ? 1 : 0.9;
  c.save(); shOdaT(); c.globalAlpha *= a * u;
  // yumak: hafif ışıldar, iki şiş çapraz saplı, ucu komodinden sarkan bükümlü ip
  sh15Isik(c, x, y - 1.9 * k, 4.6 * k, '#ffe2a6', 0.35);
  sh15Oval(c, x + 0.2, y - 0.05, 2.1 * k, 0.4 * k, 'rgba(90,50,30,0.18)');
  sh15Sis(c, x + 0.2 * k, y - 1.8 * k, x - 2.7 * k, y - 5.4 * k, 0.24 * k, '#f6c86e');
  sh15Sis(c, x - 0.1 * k, y - 1.7 * k, x + 2.8 * k, y - 5.1 * k, 0.24 * k, '#9fd6bb');
  const R = sh15Renkler(), yc = R[0];
  SH15_HED_O.px = sh.k0 * (sh.zoom || 1);
  sh15Yumak(c, x, y - 1.9 * k, 1.95 * k, yc, sh15Kat(yc, -0.22), sh15Kat(yc, 0.4), SH15_HED_O);
  sh15Ip(c, x + 1.3 * k, y - 0.7 * k, x + 2.6 * k, y + 0.2, x + 2.4 * k, y + (kom ? 2.6 : 1.4), 0.26 * k, sh15Hex(yc) ? yc : '#f19d94');
  c.restore();
  sh15Yelek(tm, a * u);
}
function sh15Yelek(tm, a) {
  if (!(a > 0.01)) return;
  const c = g, A = SH15_ASKI, renk = sh15YelekRenk(), sus = sh15YelekSus(), sal = Math.sin(tm * 0.7) * 0.03;
  c.save(); shOdaT(); c.globalAlpha *= a;
  // tahta askı çengeli (duvara vidalı küçük yuvarlak)
  sh15Oval(c, A.x, A.y, 1.0, 1.0, '#c99a6c'); sh15Oval(c, A.x + 0.25, A.y - 0.3, 0.4, 0.3, '#f0cfa5');
  c.translate(A.x, A.y + 0.6); c.rotate(sal);
  // elbise askısı
  c.strokeStyle = '#b98d5f'; c.lineWidth = 0.45; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.arc(0, 0.9, 0.8, Math.PI * 1.1, Math.PI * 2.05); c.stroke();
  c.beginPath(); c.moveTo(0, 1.7); c.lineTo(-5.4, 4.4); c.lineTo(5.4, 4.4); c.closePath(); c.stroke();
  // yelek: rüyadaki yeleğin çizimi (yelek15.js yalnız Bölüm 15'te yüklü); yoksa aynı biçimde sade yelek
  let ciz = false;
  if (typeof window.yelek15Ciz === 'function') { try { c.save(); window.yelek15Ciz(c, 0, 3.9, 0.43, renk, sus, { k: 1 }); c.restore(); ciz = true; } catch (e) { try { c.restore(); } catch (e2) {} ciz = false; } }
  if (!ciz) sh15YelekBasit(c, 0, 3.9, 13, renk, sus);
  c.restore();
}
// Yelek ilmek dokusu: YD15 stockinette karosundan desen (bağlam ve renk başına bir kez; yelek biriminde ~3 birimlik ilmek)
function sh15YelekDesen(c, renk) {
  const D = SH15.yelekDesen;
  if (D && D.c === c && D.renk === renk) return D.pt;
  const Y = sh15YD();
  let pt = null;
  if (Y && sh15Hex(renk) && typeof Y.ilmekKaro === 'function') {
    try {
      const kr = Y.ilmekKaro(renk, { iw: 20, ih: 16, sutun: 8, sira: 4, olc: 2 });
      pt = c.createPattern(kr, 'repeat');
      const k = 3.2 / 20 / (kr.olc || 2);
      if (pt && pt.setTransform && typeof DOMMatrix === 'function') pt.setTransform(new DOMMatrix([k, 0, 0, k, 0, 0]));
    } catch (e) { pt = null; }
  }
  SH15.yelekDesen = { c, renk, pt };
  return pt;
}
// Sade önden yelek — yelek15Ciz ile aynı biçim ve ölçü: (cx, ust) omuz çizgisinin ortası; boy ≈ 30 birimlik yeleğin ekrandaki boyu.
// Kolsuz, V yaka; ilmek dokusu, ribana yaka/kol oyuğu/alt bant, iki ponpon düğme, varsa süs rozeti (yıldız / kalp / çiçek).
function sh15YelekBasit(c, cx, ust, boy, renk, sus) {
  const s = boy / 30, koyu = sh15Kat(renk, -0.2), acik = sh15Kat(renk, 0.35), rib = sh15Kat(renk, -0.1);
  c.save(); c.translate(cx, ust); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round';
  const govde = new Path2D();
  govde.moveTo(-4.5, -1.2); govde.lineTo(-8.5, -1.6);
  govde.quadraticCurveTo(-9.2, 7, -14, 9.5);                  // kol oyuğu
  govde.quadraticCurveTo(-14.6, 20, -13.6, 28.5);
  govde.quadraticCurveTo(0, 30.2, 13.6, 28.5);
  govde.quadraticCurveTo(14.6, 20, 14, 9.5);
  govde.quadraticCurveTo(9.2, 7, 8.5, -1.6);
  govde.lineTo(4.5, -1.2); govde.lineTo(0, 13.5); govde.closePath();
  c.fillStyle = renk; c.fill(govde);
  c.save(); c.clip(govde);
  const pt = sh15YelekDesen(c, renk);
  if (pt) { c.fillStyle = pt; c.fillRect(-15, -2, 30, 32); }
  else {   // ilmek sütunları (seyrek V)
    c.strokeStyle = koyu; c.lineWidth = 0.55; c.globalAlpha = 0.45;
    for (let xx = -13; xx <= 13; xx += 3.2) for (let yy = 0; yy < 25; yy += 2.6) { c.beginPath(); c.moveTo(xx - 1.2, yy); c.lineTo(xx, yy + 1.6); c.lineTo(xx + 1.2, yy); c.stroke(); }
    c.globalAlpha = 1;
  }
  c.fillStyle = 'rgba(255,248,232,0.14)'; c.beginPath(); c.ellipse(6, 12, 4, 8, 0, 0, SH15_TAU); c.fill();   // ışık sağ üstten
  c.fillStyle = 'rgba(90,40,50,0.12)'; c.beginPath(); c.ellipse(-9, 18, 5, 10, 0, 0, SH15_TAU); c.fill();
  // alt ribana bant: dikey kabartma sütunlar
  c.fillStyle = rib; c.fillRect(-15, 24.2, 30, 7);
  c.strokeStyle = acik; c.lineWidth = 0.7; c.globalAlpha = 0.6;
  for (let xx = -13; xx <= 13; xx += 1.7) { c.beginPath(); c.moveTo(xx, 24.6); c.lineTo(xx, 29.4); c.stroke(); }
  c.globalAlpha = 1;
  c.restore();
  // V yaka ve kol oyuğu ribana bantları (tombul)
  c.strokeStyle = rib; c.lineWidth = 2.1;
  c.beginPath(); c.moveTo(-4.4, -1); c.lineTo(0, 12.8); c.lineTo(4.4, -1); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8.5, -1.4); c.quadraticCurveTo(-9.2, 7, -14, 9.5); c.moveTo(8.5, -1.4); c.quadraticCurveTo(9.2, 7, 14, 9.5); c.stroke();
  c.strokeStyle = acik; c.lineWidth = 0.45; c.globalAlpha = 0.7;
  c.beginPath(); c.moveTo(-3.9, -0.6); c.lineTo(0, 11.6); c.lineTo(3.9, -0.6); c.stroke(); c.globalAlpha = 1;
  // iki ponpon düğme
  const px = typeof sh !== 'undefined' && sh.k0 ? sh.k0 * (sh.zoom || 1) * s : 4;
  for (const by of [17.5, 22]) sh15Ponpon(c, 0, by, 1.35, '#fff4dc', px, false);
  // süs rozeti (yeleğin sol göğsünde iri ponpon)
  if (sus === 'yildiz' || sus === 'kalp' || sus === 'cicek') {
    const sr = sus === 'yildiz' ? '#ffd56a' : sus === 'kalp' ? '#ff8fb0' : '#ffb3d0';
    sh15Ponpon(c, -6.4, 16.5, 2.6, sr, px, false);
    if (sus === 'cicek') sh15Ponpon(c, -6.4, 16.5, 1.1, '#ffe48a', px, false);
  }
  // yumuşak dış çizgi
  c.strokeStyle = koyu; c.lineWidth = 0.8; c.globalAlpha = 0.6;
  c.beginPath(); c.moveTo(-14, 9.5); c.quadraticCurveTo(-14.6, 20, -13.6, 28.5); c.quadraticCurveTo(0, 30.2, 13.6, 28.5); c.quadraticCurveTo(14.6, 20, 14, 9.5); c.stroke();
  c.restore();
}

// ── sahne.js kayıtları (öteki rüyalar gibi) ──
// Uyku sahnesinin tam ekran fonu: önce yumak resimleri (her adımda bir renk; kareler arasına yayılır), sonra çizim.
if (typeof SH_BALON_RENK !== 'undefined') SH_BALON_RENK.yun = '#f7b7a3';
if (typeof SH_ONBELLEK !== 'undefined' && SH_ONBELLEK.indexOf('yun') < 0) SH_ONBELLEK.push('yun');
if (typeof SH_KUR !== 'undefined') SH_KUR.yun = () => {
  const A = { c: null, W, H, adim: [] }, Y = sh15YD();
  if (Y && typeof Y.yumakResmi === 'function') {
    const lod = sh15Lod(Math.min(W, H) * 0.15);
    for (const k of SH15_TEPE) for (const r of k.renk) for (const t of [0, 1]) A.adim.push(() => { try { Y.yumakResmi(r, lod, t); } catch (e) {} });
  }
  A.adim.push(() => { A.c = shTuval(); sh15Fon(A.c.getContext('2d'), W, H); });
  return A;
};
