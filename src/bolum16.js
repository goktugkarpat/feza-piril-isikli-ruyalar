/* bolum16.js — Babaannemin Mutfağı (Bölüm 16, uzun sürüm): harita (634 sütun), bölgeler, kamera, ortak kanca window.MUTFAK16,
   dokunma/klavye yönlendiricisi, kaşık zilleri ve mutfak tezgâhlarının taşıyıcısı ('mutfakAilesi'). Sözleşme: src/BOLUM16.md
   (§4 harita, §10 ortak arayüzler, §15.2 ?b16x). Bölge dosyaları (bahce16, kumes16, camasir16, kiler16, salon16, canli16) bu dosyadan
   SONRA, oyun.js'ten ÖNCE yüklenir: geometriyi MUTFAK16.zemin/raf, nesneleri MUTFAK16.nesne, durakları MUTFAK16.durak ile ekler.
   Test: ?bolum=16&b16x=<sütun> Feza'yı o sütunda başlatır; atlanan bölgelerin malzemeleri "yedekle gelmiş" sayılır. */
'use strict';
const ROWS = 30, COLS = 634;
const ZEMIN_SATIR = 18;   // y720: her sütunun altı en geç burada katı (kaybetme yok, çukur yok)
const grid = Array.from({length: ROWS}, (_, r) => new Uint8Array(COLS).fill(r >= ZEMIN_SATIR ? 1 : 0));
// En üstteki KATI (1) satır. Tek yönlü raflar (2) sayılmaz: başlangıç, hedef ve eşlikçiler hep katı yüzeyde durur.
const topOf = c => { c = Math.floor(c); if (c < 0 || c >= COLS) return ROWS; for (let r = 0; r < ROWS; r++) if (grid[r][c] === 1) return r; return ROWS; };
// Hücre: 1 katı, 2 tek yönlü raf (yalnız üstten basılır), 0 boş. Dünyanın iki yanı duvar, altı katı.
const cell = (c, r) => c < 0 || c >= COLS ? 1 : r < 0 ? 0 : r >= ROWS ? 1 : grid[r][c];
const yuzey = c => topOf(c) * T;
const nx = c => c * T + T / 2;
// Nesne ekle (x = o.x verilmezse nx(c)). Bütün dünya, bölge ve durak nesneleri 'mutfakAilesi' ile 'k16Esler'den ÖNCE durur (§10.1 çizim sırası).
let n16Sira = 0;
function nesne(tip, c, y, o = {}) {
  const n = Object.assign({tip, x: nx(c), y, id: tip + (n16Sira++)}, o);
  if (!Number.isFinite(n.x)) n.x = nx(c);
  const i = NESNELER.findIndex(k => k.tip === 'mutfakAilesi' || k.tip === 'k16Esler');
  if (i < 0) NESNELER.push(n); else NESNELER.splice(i, 0, n);
  return n;
}
const FLOWERS = [], TREE = null;

// ── Sabitler (tek kaynak: başka dosya sayı yazmaz, MUTFAK16.X'ten okur) ──
const M16X0 = 20640, CANLI_W = 1200, ESKI_PANEL = 1152;   // mutfak başlangıcı (c516); canlanan mutfak eski 1. panelden sonra araya girer
const m16mx = eski => eski < ESKI_PANEL ? M16X0 + eski : M16X0 + CANLI_W + eski;   // eski mutfak x'i → yeni dünya x'i
const X16 = {
  kasik: [m16mx(374), m16mx(430), m16mx(486)], kasikSapY: 470,
  kofte: m16mx(840), canli0: M16X0 + ESKI_PANEL, canli1: M16X0 + ESKI_PANEL + CANLI_W,
  pisi: m16mx(1820), teras0: m16mx(2304), sofra: m16mx(2750), aileEsik: m16mx(3000), yolIpucu: m16mx(3070),
  final: m16mx(3200), son: m16mx(3520),
  panel: [M16X0, m16mx(ESKI_PANEL), m16mx(2 * ESKI_PANEL)]   // kitchenOne, kitchenTwo, teras (eski 0 / 1152 / 2304)
};
// ?b16x=<sütun> (test): o sütunda başla. Yoksa nx(10).
let B16_BAS = 10, B16_ATLA = false;
try { const q = /[?&]b16x=(\d+)/.exec(location.search); if (q) { B16_BAS = Math.max(2, Math.min(COLS - 4, +q[1])); B16_ATLA = true; } } catch (e) {}
function B16_YAKIN() { return (window.innerHeight || 800) < 520 ? 1.15 : 1; }   // telefon: 1,15 kat yakın; iPad boyları değişmez

// Bölgeler (§4.1; müzik, ışık ve test kullanır) ve kamera bölgeleri (§4.3, sütun → dünya x)
const BOLGE16 = [['kapi', 0, 1600], ['bahce', 1600, 6000], ['kumes', 6000, 8880], ['balkon', 8880, 12800], ['kiler', 12800, 17800],
  ['salon', 17800, 20320], ['kapi2', 20320, M16X0], ['mutfak', M16X0, X16.canli0], ['canli', X16.canli0, X16.canli1],
  ['pisi', X16.canli1, X16.teras0], ['teras', X16.teras0, COLS * T]];
const KAMERA16 = [[0, 40, .92, -40], [40, 150, .84, -70], [150, 222, .85, -65], [222, 320, .84, -70], [320, 445, .83, -80],
  [445, 508, .84, -75], [508, 516, .90, -40], [516, 544.8, .93, -30], [544.8, 574.8, .84, -75], [574.8, COLS, .93, -30]];
const BOLUM = {
  ad: 'Babaannemin Mutfağı', baslangic: {x: nx(B16_BAS), y: 720}, gol: null, gollar: [],
  bolgeler: BOLGE16.map(([ad, x0, x1]) => ({ad, x0, x1})),
  kamera: KAMERA16.map(([c0, c1, z, yOfs]) => ({x0: c0 * T, x1: c1 * T, get zoom() { return z * B16_YAKIN(); }, yOfs})),
  final: {tip: 'mutfakSofra', x: X16.final, y: 720}
};
P.x = P.safeX = BOLUM.baslangic.x; P.y = P.safeY = 720; P.vx = P.vy = 0; P.ground = true;
D.x = P.x - 44; D.y = P.y - 112;
light = lightTarget = 1;

// Atlanan bölgelerin malzemeleri ve süsleri "yedekle gelmiş" sayılır (§15.2); sepete de konur ki Babaanne'nin sepeti dolu görünsün.
if (B16_ATLA && typeof V16 !== 'undefined') {
  const b = B16_BAS, koy = tur => V16.sepet.push({tur, renk: ''});
  if (b > 75) { V16.malz.maydanoz = true; koy('maydanoz'); }
  if (b > 100) { V16.malz.domates = true; koy('domates'); }
  if (b > 186) { V16.malz.yumurta = true; V16.civciv = true; koy('yumurta'); }
  if (b > 300) V16.patik = true;
  if (b > 356) { V16.malz.un = true; koy('un'); }
  if (b > 371) { V16.katik = ['recel', 'zeytin', 'peynir']; for (const k of V16.katik) koy(k); }
  if (b > 500) { V16.bere = true; V16.onluk = true; }
  V16.kucuk = b < 510;
}

// ══════════════ ORTAK KANCA: window.MUTFAK16 (§10.1) ══════════════
const MUTFAK16 = (() => {
  const DURAKLAR = [], KARAKTER = [], SONRA = [], DEKOR = [], YUZEYLER = [];
  const GUN16 = [[0, 0], [1600, .12], [6000, .30], [8880, .42], [12800, .55], [17800, .68], [M16X0, .80], [X16.teras0, .90], [COLS * T, 1]];
  const ESLIK_YUMUSAK = 13;           // eşlik zemini basamak kenarlarında ±13 birim yumuşar
  const KASA = {w: 60, h: 40, yakin: 100, pencere: 6, zipla: 3};   // yardım kasası: ±100 içinde 6 sn'de 3 zıplama
  const OVGU_ARA = 25, GUL_ARA = 25, OVGU_SAYI = 5;
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.' + ad, e); else console.error(e); }
  function cizimSifirla() { g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  // Durak işlevini güvenle çağır (karede dizi kurmamak için sabit dört bağımsız değişken)
  function ac(d, ad, a, b, c, e) { const f = d[ad]; if (typeof f !== 'function') return undefined;
    try { return f.call(d, a, b, c, e); } catch (err) { hata(d.ad + '.' + ad, err); return undefined; } }

  // ── geometri (yalnız yükleme anında; aralık DAHİL) ──
  let zOnbellek = null;   // eşlik zemini: sütun başına katı yüzey y'si
  function aralik(c0, c1) { return [Math.max(0, Math.floor(Math.min(c0, c1))), Math.min(COLS - 1, Math.floor(Math.max(c0, c1)))]; }
  // c0..c1 sütunlarında satir ve altı katı; üstündeki KATI hücreler boşaltılır (önceden yazılmış raflar korunur)
  function zemin(c0, c1, satir, stil) {
    satir = Math.max(1, Math.min(ZEMIN_SATIR, Math.floor(satir)));
    const [a, b] = aralik(c0, c1);
    for (let c = a; c <= b; c++) for (let r = 0; r < ROWS; r++) { if (r >= satir) grid[r][c] = 1; else if (grid[r][c] === 1) grid[r][c] = 0; }
    YUZEYLER.push({tip: 1, c0: a, c1: b, satir, stil: stil || ''}); zOnbellek = null;
  }
  // Tek yönlü raf: grid[satir][c] = 2 (katı hücreye yazılmaz)
  function raf(c0, c1, satir, stil) {
    satir = Math.max(1, Math.min(ZEMIN_SATIR - 1, Math.floor(satir)));
    const [a, b] = aralik(c0, c1);
    for (let c = a; c <= b; c++) if (grid[satir][c] !== 1) grid[satir][c] = 2;
    YUZEYLER.push({tip: 2, c0: a, c1: b, satir, stil: stil || ''});
  }
  // Eşlikçi zemini: yalnız katı yüzeylerin profili, basamak kenarında ±13 birim yumuşak geçiş
  function Z(x) {
    if (!zOnbellek) { zOnbellek = new Float32Array(COLS); for (let c = 0; c < COLS; c++) zOnbellek[c] = Math.min(ZEMIN_SATIR, topOf(c)) * T; }
    if (!Number.isFinite(x)) return 720;
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(x / T))), u = x - c * T, y = zOnbellek[c];
    if (u < ESLIK_YUMUSAK && c > 0 && zOnbellek[c - 1] !== y) return lerp(zOnbellek[c - 1], y, smooth(clamp((u + ESLIK_YUMUSAK) / (2 * ESLIK_YUMUSAK), 0, 1)));
    if (u > T - ESLIK_YUMUSAK && c < COLS - 1 && zOnbellek[c + 1] !== y) return lerp(y, zOnbellek[c + 1], smooth(clamp((u - T + ESLIK_YUMUSAK) / (2 * ESLIK_YUMUSAK), 0, 1)));
    return y;
  }
  function bolge(x) { for (const b of BOLGE16) if (x < b[2]) return b[0]; return 'teras'; }
  function dn16Gun(x) {
    if (!(x > 0)) return 0;
    for (let i = 1; i < GUN16.length; i++) if (x <= GUN16[i][0]) { const [x0, a] = GUN16[i - 1], [x1, b] = GUN16[i]; return a + (b - a) * (x - x0) / (x1 - x0); }
    return 1;
  }

  // ── duraklar: her kayda bir görünmez 'k16Durak' taşıyıcı (motorun guncelle/ciz/cizOn döngüsünden çağrılır) ──
  TUR.kaydet('k16Durak', {
    kur(o) { ac(o.d, 'kur'); },
    guncelle(o, dt) {
      const orta = cam.x + VW / 2;   // çizim elemesi: taşıyıcı durağın ekrana en yakın noktasında durur
      o.x = Math.max(o.d.x0 * T, Math.min(o.d.x1 * T, orta));
      if (dt > 0 && Number.isFinite(dt)) ac(o.d, 'adim', dt);
    },
    ciz(o, tm) { ac(o.d, 'ciz', tm); cizimSifirla(); },
    cizOn(o, tm) { ac(o.d, 'cizOn', tm); cizimSifirla(); }
  });
  function durak(d) {
    if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !d || !d.ad) return null;
    d.x0 = +d.x0 || 0; d.x1 = Number.isFinite(+d.x1) ? +d.x1 : COLS;
    DURAKLAR.push(d);
    d.nesne = nesne('k16Durak', Math.round((d.x0 + d.x1) / 2), 720, {d});
    return d;
  }
  // Arka katman: zemin çizildikten hemen sonra (DEV16'nın zemin sarıcısı çağırır), kamera ±400 elemesiyle
  function cizArka(tm) {
    for (const d of DURAKLAR) if (typeof d.cizArka === 'function' && d.x1 * T > cam.x - 400 && d.x0 * T < cam.x + VW + 400) { ac(d, 'cizArka', tm); cizimSifirla(); }
  }
  function karakter(fn) { if (typeof fn === 'function') KARAKTER.push(fn); }
  function sonra(fn) { if (typeof fn === 'function') SONRA.push(fn); }
  function dekor(fn) { if (typeof fn === 'function') DEKOR.push(fn); }
  function cizKarakter(tm) { for (const f of KARAKTER) { try { f(tm); } catch (e) { hata('karakter', e); } cizimSifirla(); } }
  function adimSonra(dt) { for (const f of SONRA) { try { f(dt); } catch (e) { hata('sonra', e); } } }

  // ── HEDEF (Pırıl'ın ışığı ve kayıp kontrolü; §10.1 kuralları) ──
  function fezaninDuragi() { const c = P.x / T; for (const d of DURAKLAR) if (c >= d.x0 && c < d.x1) return d; return null; }
  function hedef() {
    if (P.ucus || (typeof V16 !== 'undefined' && V16.final)) return null;
    const d0 = fezaninDuragi();
    if (d0 && ac(d0, 'mesgul') === true) return null;
    let en = null;
    for (const d of DURAKLAR) {
      const h = ac(d, 'hedef');
      if (h && Number.isFinite(h.x) && Number.isFinite(h.y) && h.x >= P.x - 65 && (!en || Math.abs(h.x - P.x) < Math.abs(en.x - P.x))) en = h;
    }
    if (en) return en;
    const t = window.MutfakOyun16 && typeof MutfakOyun16.hedef === 'function' ? MutfakOyun16.hedef() : null;
    if (t) return t;
    return window.MutfakOyun16 && MutfakOyun16.tamam ? BOLUM.final : null;
  }

  // ── zıplatıcı (R3, R5, R6) ──
  function zipla(o, guc) {
    P.vy = -guc; P.ground = false; P.bounce = true; P.dj = true; P.buf = 0; P.jumpT = 0; P.coyote = 0;
    if (o) { o.ez = 1; o.zipT = M.zaman; }
    OLAY.emit('mt16Zipla', {o, guc});
  }
  // guncelle içinde: aynı cisme yeniden yürüyerek çıkılınca da zıplatır
  function zipBak(o, guc) {
    if (window.OYUN && OYUN.ustundeki === o && P.ground && M.zaman - (Number.isFinite(o.zipT) ? o.zipT : -9) > .15) zipla(o, guc);
  }
  // Yardım kasası: zeminde gizli; çocuk yanında boşuna zıplayıp duruyorsa "pof" diye belirir ve basamak olur
  function kasaKur(o) { o.y = yuzey(Math.floor(o.x / T)); o.zipT3 = [-99, -99, -99]; o.zi = 0; o.yerdeydi = true; o.belir = 0; o.bekle = false; }
  TUR.kaydet('k16Kasa', {
    kur: kasaKur,
    guncelle(o, dt) {
      if (!o.zipT3) kasaKur(o);   // geç eklendiyse
      if (o.cisim.aktif) { o.belir = Math.min(1, o.belir + dt * 3); return; }
      if (DURUM !== 'oyun' || P.ucus) { o.yerdeydi = P.ground; return; }
      const yakin = Math.abs(P.x - o.x) < KASA.yakin;
      if (yakin && o.yerdeydi && !P.ground && P.vy < 0) { o.zipT3[o.zi] = M.zaman; o.zi = (o.zi + 1) % KASA.zipla; }
      o.yerdeydi = P.ground;
      const enEski = Math.min(o.zipT3[0], o.zipT3[1], o.zipT3[2]);
      if (yakin && P.ground && P.y >= o.y - 1 && M.zaman - enEski < KASA.pencere) o.bekle = true;
      // Feza kutunun içindeyken belirmez (içinde doğmasın); kenara çekilince ya da havadayken belirir
      if (o.bekle && (Math.abs(P.x - o.x) > KASA.w / 2 + PW + 2 || P.y < o.y - KASA.h)) {
        o.cisim.aktif = true; o.bekle = false;
        fx.pof(o.x, o.y - KASA.h / 2, 'toprak', 10); if (window.MZ16 && MZ16.sfx) MZ16.sfx('pof');
      }
    },
    ciz(o) {
      if (!o.cisim.aktif) return;
      const k = .4 + .6 * smooth(o.belir), w = KASA.w, h = KASA.h;
      g.save(); g.translate(o.x, o.y); g.scale(k, k);
      g.fillStyle = '#c98f5c'; g.strokeStyle = '#5a3d34'; g.lineWidth = 3;
      g.beginPath(); g.roundRect(-w / 2, -h, w, h, 5); g.fill(); g.stroke();
      g.strokeStyle = '#a06c45'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 6, -h + 12); g.lineTo(w / 2 - 6, -4); g.moveTo(w / 2 - 6, -h + 12); g.lineTo(-w / 2 + 6, -4); g.stroke();
      g.fillStyle = '#fff3d6'; g.fillRect(-w / 2 + 2, -h + 1, w - 4, 4);
      g.restore();
    }
  });
  function kasa(c) { return nesne('k16Kasa', c, 720, {cisim: {w: KASA.w, h: KASA.h, tip: 'ustten', aktif: false}}); }

  // ── efektler: DEV16.fx varsa ona (DEV16.fx MUTFAK16.fx'i ÇAĞIRMAZ), yoksa motorun burst'üne. Olay başına ≤ 12 parçacık ──
  const FX_RENK = { pof: ['#ffffff', '#fff3d6'], yaprak: ['#8cc56a', '#c6e59a', '#5f9d4c'], saman: ['#f1cf72', '#e2b04f', '#fff0b8'],
    un: ['#ffffff', '#fff7e8', '#f3e6cf'], tuy: ['#ffffff', '#ffe3e3'], kopuk: ['#ffffff', '#dff4ff', '#f6e4ff'], toprak: ['#b98a62', '#d9b48c', '#8d6a4d'],
    hav: ['#fff3d6', '#ffd9a8'], nota: ['#ffe9a8', '#ffd0e6', '#cdeaff'], kalp: ['#ff8fa8', '#ffc2d0'], yildiz: ['#fff3b4', '#ffe48b', '#ffffff'], damla: ['#bfe6ff', '#ffffff'] };
  const TUY_R = ['#ffffff', '#ffffff'];
  function fxDev(ad, a, b, c, d) { const f = window.DEV16 && DEV16.fx && DEV16.fx[ad]; if (typeof f !== 'function') return false;
    try { f.call(DEV16.fx, a, b, c, d); } catch (e) { hata('fx.' + ad, e); } return true; }
  const fx = {
    pof(x, y, tur, n) { if (!fxDev('pof', x, y, tur, n)) burst(x, y, Math.min(12, n || 8), FX_RENK[tur] || FX_RENK.pof, 110, .8, 9); },
    nota(x, y, n) { if (!fxDev('nota', x, y, n)) burst(x, y, 4, FX_RENK.nota, 70, 1, 7); },
    kalp(x, y) { if (!fxDev('kalp', x, y)) burst(x, y, 6, FX_RENK.kalp, 80, 1, 8); },
    yildiz(x, y) { if (!fxDev('yildiz', x, y)) burst(x, y, 8, FX_RENK.yildiz, 120, .9, 7); },
    tuy(x, y, renk) { if (fxDev('tuy', x, y, renk)) return; TUY_R[0] = renk || '#ffe3e3'; burst(x, y, 5, TUY_R, 60, 1.3, 7); },
    damla(x, y) { if (!fxDev('damla', x, y)) burst(x, y, 6, FX_RENK.damla, 90, .7, 6); }
  };

  // ── malzeme resmi (uçuş, sepet ve tarif kartı için ortak; yazı yok) ──
  const RENK16 = { maydanoz: '#6fb352', domates: '#e2533f', yumurta: '#fff4dc', un: '#efe0c4', recel: '#c9434f', zeytin: '#4f5b45',
    peynir: '#fff6d8', bal: '#f0b33a', kalp: '#e76f86', corap: '#7fb2e0', patik: '#f3a6c0' };
  function daire(cx, cy, r, renk) { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = renk; g.fill(); g.stroke(); }
  function ikon(tur, x, y, k = 1) {
    g.save(); g.translate(x, y); g.scale(k, k); g.lineWidth = 1.6; g.strokeStyle = '#5a3d34';
    if (tur === 'maydanoz') { g.strokeStyle = '#4c7f3a'; g.beginPath(); g.moveTo(0, 9); g.lineTo(0, -1); g.stroke(); g.strokeStyle = '#5a3d34'; daire(-4, -3, 4, '#6fb352'); daire(4, -3, 4, '#7cc25e'); daire(0, -7, 4.2, '#8bd06a'); }
    else if (tur === 'domates') { daire(0, 1, 8, '#e2533f'); g.fillStyle = '#4f9a3d'; g.beginPath(); g.ellipse(0, -7, 5, 2, 0, 0, Math.PI * 2); g.fill(); }
    else if (tur === 'yumurta') { g.beginPath(); g.ellipse(0, 0, 6, 8, 0, 0, Math.PI * 2); g.fillStyle = '#fff4dc'; g.fill(); g.stroke(); }
    else if (tur === 'un') { g.beginPath(); g.roundRect(-7, -6, 14, 15, 4); g.fillStyle = '#efe0c4'; g.fill(); g.stroke(); g.fillStyle = '#c9a27a'; g.fillRect(-4, -9, 8, 3); }
    else if (tur === 'recel' || tur === 'zeytin' || tur === 'peynir' || tur === 'bal') {
      g.beginPath(); g.ellipse(0, 2, 8, 5, 0, 0, Math.PI); g.fillStyle = '#fff1dc'; g.fill(); g.stroke();
      g.beginPath(); g.ellipse(0, 2, 7, 2.5, 0, 0, Math.PI * 2); g.fillStyle = RENK16[tur]; g.fill();
    } else if (tur === 'kalp') { g.beginPath(); g.moveTo(0, 7); g.bezierCurveTo(-10, 0, -5, -8, 0, -3); g.bezierCurveTo(5, -8, 10, 0, 0, 7); g.fillStyle = RENK16.kalp; g.fill(); g.stroke(); }
    else daire(0, 0, 6, RENK16[tur] || '#f3c26b');
    g.restore();
  }

  // ── sepete uçuş (Babaanne'nin sepetine yay çizerek; sabit havuz) ──
  const UCUS_SAYI = 8, UCUS_KAVIS = 90;
  const UCUSLAR = Array.from({length: UCUS_SAYI}, () => ({aktif: false, tur: '', renk: '', x0: 0, y0: 0, x: 0, y: 0, t: 0, sure: .9}));
  const SEPET_YEDEK = {x: 0, y: 0};
  function sepetNoktasi() {
    const e = window.ESLER16;
    if (e && typeof e.sepetNoktasi === 'function') { const p = e.sepetNoktasi(); if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) return p; }
    SEPET_YEDEK.x = P.x - 100; SEPET_YEDEK.y = 650; return SEPET_YEDEK;
  }
  function sepeteVardi(tur, renk) {
    if (typeof V16 !== 'undefined') V16.sepet.push({tur, renk: renk || ''});
    OLAY.emit('mt16Sepet', {tur});
  }
  function sepeteAt(tur, x, y, o) {
    const u = UCUSLAR.find(k => !k.aktif);
    if (!u) { sepeteVardi(tur, o && o.renk); return; }
    if (!Number.isFinite(x) || !Number.isFinite(y)) { x = P.x; y = P.y - 70; }
    const ekranH = H / S;   // ekran dışındaki malzeme ekranın kenarından uçar
    u.x0 = u.x = clamp(x, cam.x + 20, cam.x + VW - 20); u.y0 = u.y = clamp(y, cam.y + 20, cam.y + ekranH - 20);
    u.aktif = true; u.tur = tur; u.renk = (o && o.renk) || ''; u.t = 0; u.sure = (o && o.sure) || .9;
  }
  function ucuslariAdimla(dt) {
    for (const u of UCUSLAR) {
      if (!u.aktif) continue;
      u.t += dt; const s = sepetNoktasi(), k = Math.min(1, u.t / u.sure), e = smooth(k);
      u.x = lerp(u.x0, s.x, e); u.y = lerp(u.y0, s.y, e) - Math.sin(Math.PI * k) * (UCUS_KAVIS + Math.min(80, Math.abs(s.x - u.x0) * .15));
      if (k >= 1) { u.aktif = false; fx.yildiz(s.x, s.y - 6); sepeteVardi(u.tur, u.renk); }
    }
  }
  function ucuslariCiz(tm) {
    for (const u of UCUSLAR) if (u.aktif) {
      g.globalAlpha = .55; g.fillStyle = '#fff3b4'; g.beginPath(); g.arc(u.x, u.y, 14, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;   // altın hâle
      ikon(u.tur, u.x, u.y, 1.25 + .1 * Math.sin(tm * 10));
    }
  }
  function malzeme(ad, x, y) {
    if (typeof V16 === 'undefined' || !(ad in V16.malz) || V16.malz[ad]) return false;
    V16.malz[ad] = true;
    sepeteAt(ad, x, y, {renk: RENK16[ad], sure: .9});
    if (window.ESLER16 && typeof ESLER16.kart === 'function') { try { ESLER16.kart(true, 2); } catch (e) { hata('kart', e); } }
    OLAY.emit('mt16Malzeme', {ad});
    return true;
  }

  // ── ses ──
  function soyle(k) { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k]) { try { SES.soyle(k); } catch (e) { hata('soyle', e); } } }
  let ovguSay = 0, ovguSira = 0, ovguSon = -99, gulSon = -99;
  // Övgü ara sıra: çağrıların 1., 4., 7. ...'sinde ve son övgüden en az 25 sn sonra; p_mt_ov1..5 sırayla
  function ovgu() {
    ovguSay++;
    if (ovguSay % 3 !== 1 || M.zaman - ovguSon < OVGU_ARA) return false;
    ovguSon = M.zaman; soyle('p_mt_ov' + (ovguSira % OVGU_SAYI + 1)); ovguSira++; return true;
  }
  function gul() { if (M.zaman - gulSon < GUL_ARA) return false; gulSon = M.zaman; soyle('p_mt_gul'); return true; }

  const M = {
    T, M16X0, CANLI_W, X: X16, mx: m16mx, bas: B16_BAS, atla: B16_ATLA,
    bolge, dn16Gun, Z, zaman: 0,
    zemin, raf, yuzeyler: YUZEYLER,
    nesne, durak, karakter, sonra, hedef, cizArka, cizKarakter, adimSonra, get duraklar() { return DURAKLAR; },
    zipla, zipBak, kasa,
    sepeteAt, malzeme, soyle, ovgu, gul, fx, dekor, ikon, renk: RENK16,
    // yalnız bolum16 içi: yönlendirici ve taşıyıcı kullanır
    _ic: { ac, hata, cizimSifirla, ucuslariAdimla, ucuslariCiz, DEKOR, DURAKLAR }
  };
  return M;
})();
window.MUTFAK16 = MUTFAK16;

// ══════════════ Mutfak16: kaşık zilleri, tezgâh kadrajı, dokunma/klavye yönlendiricisi, tezgâh taşıyıcısı ══════════════
window.Mutfak16 = (() => {
  const {ac, hata, ucuslariAdimla, ucuslariCiz, DEKOR, DURAKLAR} = MUTFAK16._ic;
  const X = X16, kasikX = X.kasik, sapY = X.kasikSapY;
  const ziller = [0, 0, 0], kucukRenkler = ['#c57a46', '#67a8ad', '#d3a03d'];
  const KASIK_ARA = 56, KASIK_TUS_SOL = 84, KASIK_TUS_SAG = 79, KASIK_CUBUK = 32, DURAK_PAY = 300;
  function ses(adim, tur) { if (window.MZ16) MZ16.dokun(tur, adim); }
  function kasigaVur(i) { ziller[i] = 1; ses(i, 'kasik'); OLAY.emit('mt16Dokun', {ad: 'kasik'}); }
  function kasiklariCiz(tm) {
    if (kasikX[2] + 60 < cam.x || kasikX[0] - 60 > cam.x + VW) return;   // görünürlük denetimi
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = '#65412f'; g.lineWidth = 10; g.beginPath();
    g.moveTo(kasikX[0] - KASIK_CUBUK, sapY - 8); g.lineTo(kasikX[2] + KASIK_CUBUK, sapY - 8); g.stroke();
    for (let i = 0; i < 3; i++) {
      g.save(); g.translate(kasikX[i], sapY);
      g.rotate(Math.sin((1 - ziller[i]) * 17) * ziller[i] * .49 + .017 * Math.sin(tm * 1.7 + i));
      const alt = 48 + 8 * i;
      g.strokeStyle = '#684639'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, alt); g.stroke();
      g.strokeStyle = '#ffe0a8'; g.lineWidth = 3.5; g.stroke();
      g.fillStyle = kucukRenkler[i]; g.strokeStyle = '#744e3a'; g.lineWidth = 2.4;
      g.beginPath(); g.ellipse(0, alt + 12, 10 + i, 17 + i, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = '#fff3ce'; g.lineWidth = 2; g.beginPath(); g.ellipse(-2, alt + 11, 4, 9, .12, 2.65, 5); g.stroke();
      if (ziller[i] > .05) {
        const u = 1 - ziller[i]; g.globalAlpha = Math.sin(Math.PI * u) * .94;
        g.fillStyle = '#b64a43'; g.beginPath(); g.ellipse(18 + u * 8, alt - 15 - u * 37, 4.6, 3.2, -.3, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#b64a43'; g.beginPath(); g.moveTo(22 + u * 8, alt - 15 - u * 37); g.lineTo(22 + u * 8, alt - 29 - u * 37); g.lineTo(28 + u * 8, alt - 26 - u * 37); g.stroke();
      }
      g.restore();
    }
    g.restore();
  }
  function kasikBul(x, y) { return kasikX.findIndex((kx, i) => Math.abs(kx - x) < 24 && y > sapY - 9 && y < sapY + 84 + i * 8); }
  function aileMi() { return Boolean(window.MutfakAile16 && MutfakAile16.final); }
  const MUTFAK_PAY = 400;   // kamera mutfağa bu kadar yaklaşınca tezgâhlar çizilir
  function mutfakGorunur() { return cam.x + VW > M16X0 - MUTFAK_PAY || aileMi(); }
  // Tezgâh kadrajı (oyun.js stepCam okur; iki ekran yönünde)
  const tezgahlar = [X.kofte, X.pisi, X.sofra, X.final], kadraj = {x: 0, pay: 0};
  function kamera(px) {
    let merkez = tezgahlar[0];
    for (const x of tezgahlar) if (Math.abs(px - x) < Math.abs(px - merkez)) merkez = x;
    kadraj.x = merkez;
    kadraj.pay = 1 - smooth(clamp((Math.abs(px - merkez) - 100) / 165, 0, 1));
    return kadraj;
  }

  // ── dokunma yönlendiricisi (yakalama evresi; §10.1) ──
  function oyunGirdisi() { return DURUM === 'oyun' && !aileMi(); }
  const konum = e => { const r = cv.getBoundingClientRect(); return {x: cam.x + (e.clientX - r.left) * W / (r.width * S), y: cam.y + (e.clientY - r.top) * H / (r.height * S)}; };
  function yut(e) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); }
  const TEZGAH = {tezgah: true}, SAHIP = new Map();   // işaretçi → yakalayan sahip (durak ya da tezgâh)
  const fezayaUzaklik = d => Math.max(0, d.x0 * T - P.x, P.x - d.x1 * T);
  function yakinDuraklar(wx) {   // noktanın x0..x1 ±300 içindeki duraklar; Feza'ya yakın olan önce
    const liste = [];
    for (const d of DURAKLAR) if (wx >= d.x0 * T - DURAK_PAY && wx <= d.x1 * T + DURAK_PAY) liste.push(d);
    if (liste.length > 1) liste.sort((a, b) => fezayaUzaklik(a) - fezayaUzaklik(b));
    return liste;
  }
  // Süsler ve karakterler EN SONDA denenir ve olayı ASLA yutmaz: Feza yürümeye devam eder
  function dekorDene(x, y) {
    for (const fn of DEKOR) { try { fn(x, y); } catch (e) { hata('dekor', e); } }
    if (window.MutfakResim16 && typeof MutfakResim16.dokun === 'function') { try { MutfakResim16.dokun(x, y); } catch (e) { hata('resimDokun', e); } }
  }
  addEventListener('pointerdown', e => {
    if (e.target !== cv || !oyunGirdisi() || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const d = GIRDI.dugme;   // görünür zıplama düğmesi oyunundur
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < d.r + 5) return;
    const p = konum(e), id = e.pointerId;
    if (P.ucus) {   // uçuşta duraklar tepki verir ama olay yutulmaz: uçuşun sahibi girdi'yi okur
      for (const dk of yakinDuraklar(p.x)) ac(dk, 'dokun', p.x, p.y, id);
      dekorDene(p.x, p.y); return;
    }
    const i = kasikBul(p.x, p.y);
    if (i >= 0) { kasigaVur(i); yut(e); return; }
    let sahip = null;
    for (const dk of yakinDuraklar(p.x)) if (ac(dk, 'dokun', p.x, p.y, id) === true) { sahip = dk; break; }
    if (!sahip && window.MutfakOyun16 && MutfakOyun16.dokun(p.x, p.y, id)) sahip = TEZGAH;
    if (!sahip) { dekorDene(p.x, p.y); return; }
    SAHIP.set(id, sahip);
    try { cv.setPointerCapture(id); } catch (_) {}
    yut(e);
  }, true);
  addEventListener('pointermove', e => {
    const sahip = SAHIP.get(e.pointerId); if (!sahip) return;
    const p = konum(e);
    if (sahip === TEZGAH) MutfakOyun16.surukle(p.x, p.y, e.pointerId); else ac(sahip, 'surukle', p.x, p.y, e.pointerId);
    yut(e);
  }, true);
  function birakGonder(sahip, x, y, id, iptal) {
    if (sahip === TEZGAH) { if (window.MutfakOyun16) MutfakOyun16.birak(x, y, id, iptal); } else ac(sahip, 'birak', x, y, id, iptal);
  }
  function birak(e) {
    const sahip = SAHIP.get(e.pointerId); if (!sahip) return;
    SAHIP.delete(e.pointerId);
    const p = konum(e); birakGonder(sahip, p.x, p.y, e.pointerId, e.type !== 'pointerup'); yut(e);
  }
  for (const tip of ['pointerup', 'pointercancel', 'lostpointercapture']) addEventListener(tip, birak, true);
  function temizle() { for (const [id, sahip] of SAHIP) birakGonder(sahip, -1000, -1000, id, true); SAHIP.clear(); }
  addEventListener('blur', temizle); addEventListener('resize', temizle);
  document.addEventListener('visibilitychange', () => { if (document.hidden) temizle(); });
  OLAY.on('durum', temizle);
  // Klavye: Space her zaman zıplatır (burada ele alınmaz). E ve Enter: durak → tezgâh → kaşık.
  addEventListener('keydown', e => {
    if (!oyunGirdisi() || (e.code !== 'KeyE' && e.code !== 'Enter')) return;
    if (e.target?.closest?.('button,input,select,textarea,a')) return;
    if (e.repeat) { yut(e); return; }
    for (const dk of yakinDuraklar(P.x)) if (ac(dk, 'tus', e.code) === true) { yut(e); return; }
    if (!P.ucus && window.MutfakOyun16 && MutfakOyun16.tus(e.code)) { yut(e); return; }
    if (P.x > kasikX[0] - KASIK_TUS_SOL && P.x < kasikX[2] + KASIK_TUS_SAG) { kasigaVur(Math.max(0, Math.min(2, Math.round((P.x - kasikX[0]) / KASIK_ARA)))); yut(e); }
  }, true);
  OLAY.on('mutfakSabah16', () => { if (DURUM === 'oyun') omFinalPlanla(.45); });

  // ?b16x: geometri artık yazıldı (bölge dosyaları yüklendi); Feza o sütunun katı yüzeyinde başlar
  function basKonumu() {
    if (!B16_ATLA) return;
    P.y = P.safeY = BOLUM.baslangic.y = yuzey(B16_BAS); P.vy = 0; P.ground = true;
    D.x = P.x - 44; D.y = P.y - 112;
  }
  // Tezgâhlar ve final taşıyıcısı: kaşıklar, üç tezgâh, tabure, aile sofrası; sepete uçan malzemeler
  TUR.kaydet('mutfakAilesi', {
    kur() {
      basKonumu();
      try { if (window.MutfakOyun16) MutfakOyun16.kur(); if (window.MutfakAile16) MutfakAile16.kur(); } catch (e) { hata('kur', e); }
      if (window.ESLER16 && typeof ESLER16.sifirla === 'function') { try { ESLER16.sifirla(P.x); } catch (e) { hata('esler.sifirla', e); } }
    },
    guncelle(o, dt) {
      o.x = P.x;
      if (DURUM !== 'oyun' || !(dt > 0)) return;
      MUTFAK16.zaman += dt;
      for (let i = 0; i < ziller.length; i++) ziller[i] = Math.max(0, ziller[i] - dt * 1.3);
      ucuslariAdimla(dt);
      if (window.MutfakOyun16) MutfakOyun16.adim(dt);
      if (window.MutfakAile16) MutfakAile16.adim(dt);
      // Final tetiği (§7): sofra bitti, Feza terastaki yerinde ve yerde
      if (window.MutfakOyun16 && window.MutfakAile16 && MutfakOyun16.tamam && !aileMi() && Math.abs(P.x - X.final) < 120 && P.ground) {
        if (MutfakAile16.finalBasla() && window.ESLER16 && typeof ESLER16.devral === 'function') ESLER16.devral('final', {kim: 'ikisi', cizme: true});
      }
    },
    ciz(o, tm) {
      kasiklariCiz(tm);
      if (!mutfakGorunur()) return;   // dev dünyada tezgâh çizimi (ve mutfağın yol ipucu balonu) yok
      if (window.MutfakOyun16) { g.save(); MutfakOyun16.ciz(tm); g.restore(); }
      if (window.MutfakAile16) { g.save(); MutfakAile16.ciz(tm); g.restore(); }
    },
    cizOn(o, tm) { if (window.MutfakOyun16 && mutfakGorunur()) MutfakOyun16.cizOn(); ucuslariCiz(tm); }
  });
  NESNELER.push({tip: 'mutfakAilesi', x: P.x, y: 720});
  NESNELER.push({tip: 'k16Esler', x: P.x, y: 720});   // türünü esler16.js kaydeder; hep listenin sonunda durur
  return {ses, kamera};
})();
// Yükleme bitince taşıyıcıların sırası: ... → mutfakAilesi → k16Esler (biri doğrudan NESNELER.push yaptıysa da)
if (typeof BOLUM_NO !== 'undefined' && BOLUM_NO === 16) addEventListener('DOMContentLoaded', () => {
  for (const tip of ['mutfakAilesi', 'k16Esler']) { const i = NESNELER.findIndex(o => o.tip === tip); if (i >= 0 && i < NESNELER.length - 1) NESNELER.push(NESNELER.splice(i, 1)[0]); }
});
