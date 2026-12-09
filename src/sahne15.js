/* sahne15.js — Babaannemin Yün Ülkesi: raftaki kavanoz ve sabah hatırası.
   Her bölümde yüklenir (kavanoz Bölüm 1'in seçim rafında da görünür); kendi başına hiçbir şey çalıştırmaz,
   yalnız sahne.js'in çağırdığı çizim işlevlerini verir:
     sh15Fon(c, w, h)                      kavanozun durağan iç resmi (bir kez önbelleğe çizilir)
     sh15Canli(ox, oy, w, h, tm, a, hov)   kavanozda ışıldayan yumak, iki şiş, süzülen pamuk tüyleri
     sh15Ikon(c, r)                        kavanoz etiketindeki minik yumak
     sh15Sabah(tm, a)                      sabah penceresi (yumuşak yün tepeleri)
     sh15Battaniye(tm, nefes, otur)        yataktaki battaniyenin üstüne Babaanne'nin iri kareli battaniyesi
     sh15Hediye(tm, a, u)                  komodinde yumak + iki şiş, duvardaki askıda Feza'nın yeleği
   Karede gölge bulanıklığı, filtre ya da piksel okuma yok; ışık halesi bir kez önbellek tuvaline çizilir. */
'use strict';
const SH15 = {
  hale: new Map(),
  // süzülen pamuk tüyleri (kavanoz içi oranları)
  tuy: Array.from({ length: 6 }, (_, i) => ({ x: (i * 0.618 + 0.12) % 1, y: (i * 0.383 + 0.08) % 0.55, r: 0.75 + (i % 3) * 0.25, p: i * 1.9 })),
  kayitli: false
};
const SH15_TAU = Math.PI * 2;
// Babaanne'nin sıcak yün renkleri (rüyada renk toplanmadıysa)
const SH15_VARSAYILAN = ['#f19d94', '#f5cf78', '#9fd6bb', '#b9a7e2', '#8fc5ea', '#f5b3cd'];
const SH15_YELEK_VARSAYILAN = '#f19d94';
// sabah odasında yerleşim (oda birimi; yatak x −48…3, üst 60; komodin −65…−53; pencere 14…40)
const SH15_ASKI = { x: -9.5, y: 35.0 };    // duvardaki tahta askı çengeli: resmin altında, yatağın ayak ucunun üstünde (yelek bunun altında)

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
    if (sh15RenkMi(yr)) k.yelekRenk = yr;
    localStorage.setItem('fezaIsikYun15', JSON.stringify(k));
  } catch (e) {}
}
function sh15Kat(hex, k) {   // rengi koyulaştır (k<0) / açıklaştır (k>0); yalnız #rrggbb, değilse olduğu gibi
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k));
  return 'rgb(' + f(n >> 16 & 255) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')';
}

// ── küçük çizim yardımcıları ──
function sh15Oval(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0.001, rx), Math.max(0.001, ry), 0, 0, SH15_TAU); c.fill(); }
function sh15Hale(col) {   // yumuşak ışık halesi: renk başına bir kez önbelleğe
  let a = SH15.hale.get(col); if (a) return a;
  a = document.createElement('canvas'); a.width = a.height = 128; const c = a.getContext('2d'), r = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, col); r.addColorStop(0.3, col + 'aa'); r.addColorStop(0.65, col + '33'); r.addColorStop(1, col + '00');
  c.fillStyle = r; c.fillRect(0, 0, 128, 128); SH15.hale.set(col, a); return a;
}
function sh15Isik(c, x, y, r, col, a) { if (!(a > 0 && r > 0)) return; c.save(); c.globalAlpha *= a; c.drawImage(sh15Hale(col), x - r, y - r, r * 2, r * 2); c.restore(); }
// Pamuk tüyü: üç yumuşak beyaz top
function sh15Tuy(c, x, y, r, a) {
  c.save(); c.globalAlpha *= a; c.fillStyle = '#fffaf2';
  c.beginPath(); c.arc(x - r * 0.55, y + r * 0.12, r * 0.62, 0, SH15_TAU); c.arc(x + r * 0.5, y + r * 0.1, r * 0.66, 0, SH15_TAU); c.arc(x, y - r * 0.3, r * 0.78, 0, SH15_TAU); c.fill();
  c.restore();
}
// Yün yumağı: düz renk top + birkaç yumuşak sarım çizgisi (yoğun doku yok)
function sh15Yumak(c, x, y, r, col, koyu, acik) {
  if (!(r > 0)) return;
  c.save();
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, SH15_TAU); c.fill();
  c.beginPath(); c.arc(x, y, r * 0.99, 0, SH15_TAU); c.clip();
  // alt-sağ gölge hilali
  c.fillStyle = koyu; c.globalAlpha = 0.45; c.beginPath(); c.arc(x + r * 0.28, y + r * 0.3, r * 0.95, 0, SH15_TAU); c.arc(x - r * 0.12, y - r * 0.1, r * 0.98, 0, SH15_TAU, true); c.fill('evenodd'); c.globalAlpha = 1;
  c.lineCap = 'round'; c.lineWidth = r * 0.09;
  // sarım çizgileri: iki yönde yatık elipsler
  c.strokeStyle = koyu; c.globalAlpha = 0.7;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x + r * (i - 1) * 0.22, y, r * 0.42, r * 1.05, 0.65, 0, SH15_TAU); c.stroke(); }
  c.strokeStyle = acik; c.globalAlpha = 0.8;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x, y + r * (i - 1) * 0.25, r * 1.05, r * 0.36, -0.35, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
  c.globalAlpha = 1;
  // parlak tepe
  sh15Oval(c, x - r * 0.38, y - r * 0.42, r * 0.22, r * 0.13, 'rgba(255,255,255,0.55)');
  c.restore();
}
// Örgü şişi: ince tahta çubuk + yuvarlak başlık (x1,y1 sivri uç, x2,y2 baş)
function sh15Sis(c, x1, y1, x2, y2, w, bas) {
  c.save(); c.lineCap = 'round';
  c.strokeStyle = '#b98d5f'; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  c.strokeStyle = '#e8c79a'; c.lineWidth = w * 0.4; c.beginPath(); c.moveTo(x1 + (x2 - x1) * 0.12, y1 + (y2 - y1) * 0.12 - w * 0.15); c.lineTo(x2, y2 - w * 0.15); c.stroke();
  c.fillStyle = bas; c.beginPath(); c.arc(x2, y2, w * 1.25, 0, SH15_TAU); c.fill();
  sh15Oval(c, x2 - w * 0.4, y2 - w * 0.4, w * 0.45, w * 0.32, 'rgba(255,255,255,0.6)');
  c.restore();
}

// ── kavanoz ──
// Durağan iç resim (d×d kare): krem → şeftali gök, uzakta yumuşak yün tepeleri, iki ponpon ağaç
function sh15Fon(c, w, h) {
  if (!c || !(w > 0 && h > 0)) return;
  const s = Math.min(w, h);
  c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.lineCap = 'round';
  let gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe7c8'); gr.addColorStop(0.5, '#f9c9a6'); gr.addColorStop(1, '#ee aa94'.replace(' ', ''));
  c.fillStyle = gr; c.fillRect(0, 0, w, h);
  // sıcak öğleden sonra güneşi
  gr = c.createRadialGradient(w * 0.74, h * 0.2, 0, w * 0.74, h * 0.2, s * 0.34); gr.addColorStop(0, 'rgba(255,248,214,0.95)'); gr.addColorStop(0.3, 'rgba(255,236,190,0.5)'); gr.addColorStop(1, 'rgba(255,236,190,0)');
  c.fillStyle = gr; c.fillRect(0, 0, w, h);
  // uzak pamuk bulutları
  for (const [bx, by, br] of [[0.22, 0.16, 0.06], [0.5, 0.1, 0.045]]) { c.globalAlpha = 0.75; sh15Tuy(c, w * bx, h * by, s * br, 1); }
  c.globalAlpha = 1;
  // üç kat yuvarlak yün tepesi (lavanta, nane, somon); her birinde iki-üç yumuşak sarım çizgisi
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
  // iki ponpon ağaç (ince gövde + tombul ponpon)
  for (const [tx, ty, tr, col] of [[0.16, 0.66, 0.065, '#f7a8b8'], [0.88, 0.7, 0.055, '#f6d27e']]) {
    c.strokeStyle = '#b48a68'; c.lineWidth = s * 0.012; c.beginPath(); c.moveTo(w * tx, h * ty); c.lineTo(w * tx, h * ty - s * tr * 1.9); c.stroke();
    sh15Oval(c, w * tx, h * ty - s * tr * 2.3, s * tr, s * tr * 0.95, col);
    sh15Oval(c, w * tx - s * tr * 0.3, h * ty - s * tr * 2.6, s * tr * 0.35, s * tr * 0.25, 'rgba(255,255,255,0.45)');
  }
  // yolu gösteren parlak ip (ön tepede kıvrılır)
  c.strokeStyle = '#fff3c9'; c.lineWidth = s * 0.008; c.globalAlpha = 0.9;
  c.beginPath(); c.moveTo(-s * 0.02, h * 0.93); c.bezierCurveTo(w * 0.25, h * 0.86, w * 0.4, h * 0.97, w * 0.62, h * 0.9); c.bezierCurveTo(w * 0.8, h * 0.85, w * 0.9, h * 0.92, w * 1.02, h * 0.88); c.stroke();
  c.globalAlpha = 1;
  c.restore();
}
// Canlı parçalar: ışıldayan pembe yumak, içine saplı iki şiş, açılan ip, süzülen pamuk tüyleri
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
  // yumaktan açılan ip: öne doğru kıvrılarak akar
  c.strokeStyle = '#e88282'; c.lineWidth = s * 0.016; c.lineCap = 'round';
  const dal = Math.sin(tm * 0.8) * s * 0.01;
  c.beginPath(); c.moveTo(bx + r * 0.6, by + r * 0.75); c.bezierCurveTo(bx + r * 1.4, by + r * 1.25 + dal, bx + r * 1.7, by + r * 0.6, w * 0.92, by + r * 1.15 - dal); c.stroke();
  // şişler (yumağın arkasından): çaprazlama, başlıkları yukarıda
  sh15Sis(c, bx + r * 0.15, by + r * 0.05, bx - r * 1.05, by - r * 1.55, s * 0.017, '#f6c86e');
  sh15Sis(c, bx - r * 0.1, by + r * 0.1, bx + r * 1.15, by - r * 1.45, s * 0.017, '#9fd6bb');
  sh15Yumak(c, bx, by, r, '#f39a92', '#cf6b70', '#ffd0c2');
  c.restore();
  if (par > 0) sh15Isik(c, bx, by, r * 1.6, '#fff6dc', par * 0.55);   // dokunuşta sıcak parıltı
  // yumağın üstünde parıldayan minik ışık
  const tw = 0.5 + 0.5 * Math.sin(tm * 2.1);
  sh15Isik(c, bx - r * 0.45, by - r * 0.5, r * 0.5, '#ffffff', 0.35 + 0.35 * tw);
  // süzülen pamuk tüyleri (az ve yavaş)
  for (const p of SH15.tuy) {
    const u = (p.y + tm * 0.018) % 0.6, x = w * p.x + Math.sin(tm * 0.5 + p.p) * s * 0.03, y = h * (0.06 + u);
    sh15Tuy(c, x, y, s * 0.018 * p.r, 0.85 * Math.sin(u / 0.6 * Math.PI));
  }
  c.restore();
}
// Etiket simgesi (merkez 0,0; yarıçap r): pembe yumak + iki şiş
function sh15Ikon(c, r) {
  if (!(r > 0)) return;
  sh15Sis(c, r * 0.1, r * 0.1, -r * 0.72, -r * 0.82, r * 0.1, '#f6c86e');
  sh15Sis(c, -r * 0.1, r * 0.1, r * 0.75, -r * 0.78, r * 0.1, '#7fc4a3');
  sh15Yumak(c, 0, r * 0.12, r * 0.62, '#f08a86', '#c95e66', '#ffc8bc');
}

// ── sabah ──
// Pencerede sabah: açık mavi gök, şeftali ufuk, yumuşak yün tepeleri ve bir ponpon ağaç
function sh15Sabah(tm, a) {
  sh15Kaydet();
  if (!(a > 0.01) || typeof shOdaT !== 'function' || typeof shPencereYol !== 'function' || typeof SH_PEN === 'undefined') return;
  const c = g;
  c.save(); shOdaT(); shPencereYol(c, 0); c.clip(); c.globalAlpha = a;
  const x0 = SH_PEN.x0 - 1, w = SH_PEN.x1 - SH_PEN.x0 + 2;
  c.fillStyle = '#bfdde6'; c.fillRect(x0, SH_PEN.ust - 1, w, 56 - SH_PEN.ust);
  c.fillStyle = '#d9e8e4'; c.fillRect(x0, 26, w, 30);
  c.fillStyle = '#f6e4cc'; c.fillRect(x0, 34, w, 22);
  sh15Isik(c, 33, 24, 9, '#fff3c8', 0.9); sh15Oval(c, 33, 24, 2.6, 2.6, '#fff6d8');
  sh15Tuy(c, 21, 20, 2.2, 0.85); sh15Tuy(c, 27.5, 16.5, 1.5, 0.7);
  // yün tepeleri: lavanta arkada, nane önde; birer sarım çizgisi
  for (const [cx, cy, rx, ry, col, acik] of [[18, 45, 11, 7, '#d6c6ea', '#e6dcf4'], [36, 46, 12, 7.5, '#d6c6ea', '#e6dcf4'], [26, 51, 15, 7, '#b6dfc9', '#d0ecdd']]) {
    sh15Oval(c, cx, cy, rx, ry, col);
    c.strokeStyle = acik; c.lineWidth = 0.45; c.beginPath(); c.ellipse(cx, cy + 1, rx * 0.7, ry * 0.6, 0, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  c.strokeStyle = '#b48a68'; c.lineWidth = 0.5; c.beginPath(); c.moveTo(19, 46); c.lineTo(19, 41.5); c.stroke();
  const sal = Math.sin(tm * 0.9) * 0.25;
  sh15Oval(c, 19 + sal, 40, 2.3, 2.2, '#f6a9b9'); sh15Oval(c, 18.4 + sal, 39.3, 0.8, 0.55, 'rgba(255,255,255,0.5)');
  c.restore();
  // pencere kayıtları (öteki rüyalardaki gibi)
  c.save(); shOdaT(); c.globalAlpha = a; c.fillStyle = SH_SABAH.frame;
  c.fillRect((SH_PEN.x0 + SH_PEN.x1) / 2 - 0.6, SH_PEN.ust, 1.2, SH_PEN.alt - SH_PEN.ust); c.fillRect(SH_PEN.x0, 31, SH_PEN.x1 - SH_PEN.x0, 1.2);
  c.restore();
}
// Babaanne'nin iri kareli battaniyesi: sahne.js'in battaniyesiyle aynı biçim (Feza'nın gövdesini aynı yerden örter),
// üstünde rüyada toplanan renklerle "anneanne karesi" (granny square) kareleri.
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
  const R = sh15Renkler().map((r) => sh15Kat(r, 0.12)), K = 3.7;   // kare boyu (oda birimi); renkler biraz yumuşatılır
  c.save(); shOdaT();
  c.fillStyle = '#fbf0dd'; c.fill(yol);   // krem birleştirme ipliği (karelerin arası)
  c.save(); c.clip(yol);
  for (let i = 0; ; i++) {
    const cx0 = x0 - 2 + i * K; if (cx0 > x1 + 3) break;
    const dy = ust(cx0 + K / 2) - 58.2;   // kareler gövdenin kabarıklığını izler
    for (let j = -1; j < 5; j++) {
      const qx = cx0 + 0.3, qy = 57.6 + dy * (1 - j * 0.3 > 0 ? 1 - j * 0.3 : 0) + j * K + 0.3, q = K - 0.6;
      const a1 = R[(i * 2 + j * 3 + 12) % R.length], a2 = R[(i * 2 + j * 3 + 13) % R.length], a3 = R[(i + j * 2 + 14) % R.length];
      c.fillStyle = a1; c.beginPath(); c.roundRect(qx, qy, q, q, 0.9); c.fill();                           // dış halka
      c.fillStyle = '#fbf0dd'; c.beginPath(); c.roundRect(qx + 0.6, qy + 0.6, q - 1.2, q - 1.2, 0.7); c.fill();   // krem ara sıra
      c.fillStyle = a2; c.beginPath(); c.arc(qx + q / 2, qy + q / 2, q * 0.3, 0, SH15_TAU); c.fill();
      c.fillStyle = a3; c.beginPath(); c.arc(qx + q / 2, qy + q / 2, q * 0.13, 0, SH15_TAU); c.fill();         // ortadaki çiçek göbeği
    }
  }
  // yatağın kenarından sarkan kısım biraz gölgede kalsın (yan yüz)
  c.fillStyle = 'rgba(150,90,60,0.16)'; c.fillRect(x0 - 4, 62.3, x1 - x0 + 10, 10);
  c.fillStyle = 'rgba(255,250,235,0.35)'; c.fillRect(x0 - 4, 61.6, x1 - x0 + 10, 0.7);   // kenar kıvrımında ışık
  c.restore();
  // yumuşak kenar
  c.strokeStyle = '#e9d6bd'; c.lineWidth = 0.55; c.stroke(yol);
  // alt kenarda minik ponponlar (sallanır)
  for (let xx = x1 + 1.2, i = 0; xx > x0; xx -= 3.6, i++) {
    const py = altY + 0.9 + Math.sin(tm * 1.4 + i) * 0.12;
    sh15Oval(c, xx, py, 0.75, 0.75, R[i % R.length]);
  }
  c.restore();
}
// Komodinde yumak ve iki şiş; duvardaki askıda Feza'nın yeleği
function sh15Hediye(tm, a, u) {
  if (!(a > 0.01 && u > 0) || typeof shOdaT !== 'function' || typeof SH_KOMODIN === 'undefined') return;
  const c = g, kom = -(W / 2 + (sh.oxp || 0)) / sh.k0 < -57.5;   // komodin ekranda mı (dar ekranda rafın üstüne)
  const x = kom ? -55.6 : -36.8, y = kom ? SH_KOMODIN.ust - 0.2 : 36.9, k = kom ? 1 : 0.9;
  c.save(); shOdaT(); c.globalAlpha *= a * u;
  // yumak: hafif ışıldar, iki şiş çapraz saplı, ucu komodinden sarkan ip
  sh15Isik(c, x, y - 1.9 * k, 4.6 * k, '#ffe2a6', 0.35);
  sh15Oval(c, x + 0.2, y - 0.05, 2.1 * k, 0.4 * k, 'rgba(90,50,30,0.18)');
  sh15Sis(c, x + 0.2 * k, y - 1.8 * k, x - 2.7 * k, y - 5.4 * k, 0.24 * k, '#f6c86e');
  sh15Sis(c, x - 0.1 * k, y - 1.7 * k, x + 2.8 * k, y - 5.1 * k, 0.24 * k, '#9fd6bb');
  const R = sh15Renkler(), yc = R[0];
  sh15Yumak(c, x, y - 1.9 * k, 1.95 * k, yc, sh15Kat(yc, -0.22), sh15Kat(yc, 0.4));
  c.strokeStyle = yc; c.lineWidth = 0.22 * k; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 1.2 * k, y - 0.6 * k); c.quadraticCurveTo(x + 2.6 * k, y + 0.2, x + 2.4 * k, y + (kom ? 2.6 : 1.4)); c.stroke();
  c.restore();
  sh15Yelek(tm, a * u);
}
function sh15Yelek(tm, a) {
  if (!(a > 0.01)) return;
  const c = g, A = SH15_ASKI, renk = sh15YelekRenk(), sal = Math.sin(tm * 0.7) * 0.03;
  c.save(); shOdaT(); c.globalAlpha *= a;
  // tahta askı çengeli (duvara vidalı küçük yuvarlak)
  sh15Oval(c, A.x, A.y, 1.0, 1.0, '#c99a6c'); sh15Oval(c, A.x - 0.25, A.y - 0.3, 0.4, 0.3, '#f0cfa5');
  c.translate(A.x, A.y + 0.6); c.rotate(sal);
  // elbise askısı
  c.strokeStyle = '#b98d5f'; c.lineWidth = 0.45; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.arc(0, 0.9, 0.8, Math.PI * 1.1, Math.PI * 2.05); c.stroke();
  c.beginPath(); c.moveTo(0, 1.7); c.lineTo(-5.4, 4.4); c.lineTo(5.4, 4.4); c.closePath(); c.stroke();
  // yelek (YELEK ajanının çizimi varsa o)
  let ciz = false;
  if (typeof window.yelek15Ciz === 'function') { try { c.save(); window.yelek15Ciz(c, 0, 3.9, 0.43, renk, (typeof V15 !== 'undefined' && V15) ? V15.yelekSus || null : null, { k: 1 }); c.restore(); ciz = true; } catch (e) { try { c.restore(); } catch (e2) {} ciz = false; } }
  if (!ciz) sh15YelekBasit(c, 0, 3.6, 13, renk);
  c.restore();
}
// Basit önden yelek: (cx, ust) yakanın ortası, boy = yükseklik; kolsuz, V yaka, iki düğme, altta lastik örgü bandı
function sh15YelekBasit(c, cx, ust, boy, renk) {
  const s = boy / 13, koyu = sh15Kat(renk, -0.2), acik = sh15Kat(renk, 0.35);
  c.save(); c.translate(cx, ust); c.scale(s, s); c.lineJoin = 'round';
  const govde = new Path2D();
  govde.moveTo(-2.2, 0); govde.lineTo(-4.6, 0.6); govde.quadraticCurveTo(-4.2, 3.2, -5.2, 4.6);   // sol omuz → kol oyuğu
  govde.lineTo(-5.4, 12.2); govde.quadraticCurveTo(0, 13.2, 5.4, 12.2); govde.lineTo(5.2, 4.6);
  govde.quadraticCurveTo(4.2, 3.2, 4.6, 0.6); govde.lineTo(2.2, 0); govde.lineTo(0, 6.4); govde.closePath();
  c.fillStyle = renk; c.fill(govde);
  c.save(); c.clip(govde);
  // yumuşak dikey örgü çizgileri (seyrek)
  c.strokeStyle = acik; c.lineWidth = 0.28; c.globalAlpha = 0.7;
  for (let xx = -4.2; xx <= 4.3; xx += 1.4) { c.beginPath(); c.moveTo(xx, 0); c.lineTo(xx, 11); c.stroke(); }
  c.globalAlpha = 1;
  c.fillStyle = koyu; c.fillRect(-6, 10.6, 12, 3);                            // alt lastik bant
  c.fillStyle = acik; c.globalAlpha = 0.5; for (let xx = -5.2; xx < 5.5; xx += 0.8) c.fillRect(xx, 10.8, 0.3, 2.2); c.globalAlpha = 1;
  c.restore();
  // V yaka ve kol oyuğu bantları
  c.strokeStyle = koyu; c.lineWidth = 0.7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-2.2, 0); c.lineTo(0, 6.4); c.lineTo(2.2, 0); c.stroke();
  c.beginPath(); c.moveTo(-4.6, 0.6); c.quadraticCurveTo(-4.2, 3.2, -5.2, 4.6); c.moveTo(4.6, 0.6); c.quadraticCurveTo(4.2, 3.2, 5.2, 4.6); c.stroke();
  c.beginPath(); c.moveTo(0, 6.4); c.lineTo(0, 11); c.stroke();
  // iki iri düğme
  for (const by of [7.8, 9.8]) { sh15Oval(c, 0, by, 0.62, 0.62, '#fff4dc'); sh15Oval(c, -0.15, by - 0.15, 0.22, 0.18, '#ffffff'); }
  c.restore();
}

// ── sahne.js kayıtları (öteki rüyalar gibi) ──
if (typeof SH_BALON_RENK !== 'undefined') SH_BALON_RENK.yun = '#f7b7a3';
if (typeof SH_ONBELLEK !== 'undefined' && SH_ONBELLEK.indexOf('yun') < 0) SH_ONBELLEK.push('yun');
if (typeof SH_KUR !== 'undefined') SH_KUR.yun = () => { const A = { c: null, W, H, adim: [() => { A.c = shTuval(); sh15Fon(A.c.getContext('2d'), W, H); }] }; return A; };
