/* bolum15.js — Babaannemin Yün Ülkesi (iç kimlik 15). Harita, nesne yerleşimi ve DURAK KANCASI (window.YUN15).
   Harita 2040 sütun, zemin y=720 (satır 18), baştan sona kesintisiz yürünür. Durak sahipleri kendi dosyalarında YUN15.durak({...}) ile bağlanır
   (bkz. src/BOLUM15.md › "Durak ekleme"). Bu dosya: durak 1 Yumak Tepeleri (0–130) + durak 2 Düğme Deresi (130–260) nesneleri ve aralardaki süsler.
   Çizimler ve nesne davranışları: src/dunya15.js. Test: ?b15x=<sütun> Feza'yı (ve Babaanne/Bilbo'yu) o sütunda başlatır. */
'use strict';
const ROWS = 30, COLS = 2040;
const grid = Array.from({length: ROWS}, () => new Uint8Array(COLS));
for (let c = 0; c < COLS; c++) for (let r = 18; r < ROWS; r++) grid[r][c] = 1;   // kesintisiz yürünür yol
const topOf = c => { c = Math.floor(c); if (c < 0 || c >= COLS) return ROWS; for (let r = 0; r < ROWS; r++) if (grid[r][c] === 1) return r; return ROWS; };
const cell = (c, r) => c < 0 || c >= COLS ? 1 : r < 0 || r >= ROWS ? 0 : grid[r][c];
const yuzey = c => topOf(c) * T;
const nx = c => c * T + T / 2;
function nesne(tip, c, y, o = {}) { const n = Object.assign({tip, x: nx(c), y, id: tip + NESNELER.length}, o); NESNELER.push(n); return n; }

// Derenin iki kıyısı (dünya birimi). dunya15.js aynı değerleri okur.
const B15_DERE = { x0: 150 * T, x1: 214 * T };
// Test bayrağı: ?b15x=<sütun>
let B15_BAS = 6;
try { const q = /[?&]b15x=(\d+)/.exec(location.search); if (q) B15_BAS = Math.max(2, Math.min(COLS - 4, +q[1])); } catch (e) {}

function B15_YAKIN() { return (window.innerHeight || 800) < 520 ? 1.15 : 1; }
const BOLUM = {
  ad: 'Babaannemin Yün Ülkesi', baslangic: {x: nx(B15_BAS), y: 720}, gol: null, gollar: [],
  bolgeler: [
    {ad: 'tepeler', x0: 0, x1: 130 * T}, {ad: 'dere', x0: 130 * T, x1: 260 * T}, {ad: 'kopru', x0: 260 * T, x1: 470 * T},
    {ad: 'kuzu', x0: 470 * T, x1: 720 * T}, {ad: 'bilbo', x0: 720 * T, x1: 900 * T}, {ad: 'yelek', x0: 900 * T, x1: 1080 * T},
    {ad: 'cicek', x0: 1080 * T, x1: 1280 * T}, {ad: 'kaydirak', x0: 1280 * T, x1: 1480 * T}, {ad: 'balon', x0: 1480 * T, x1: 1900 * T},
    {ad: 'final', x0: 1900 * T, x1: COLS * T}],
  // telefon (ekran yüksekliği < 520 px): 1,15 kat yakın; iPad boyları değişmez
  kamera: [{x0: 0, x1: 130 * T, get zoom() { return .94 * B15_YAKIN(); }, yOfs: -30}, {x0: 130 * T, x1: 260 * T, get zoom() { return .9 * B15_YAKIN(); }, yOfs: -20}, {x0: 260 * T, x1: COLS * T, get zoom() { return .92 * B15_YAKIN(); }, yOfs: -25}],
  final: {x: nx(1990), y: 720}
};
light = lightTarget = 1;   // sıcak öğleden sonra: dünya baştan aydınlık
P.x = P.safeX = BOLUM.baslangic.x; P.y = P.safeY = BOLUM.baslangic.y; P.vx = P.vy = 0; P.ground = true;
D.x = P.x - 60; D.y = P.y - 110;

// ══════════════ DURAK KANCASI ══════════════
// Her durak modülü (bu dosyadan SONRA yüklenir) YUN15.durak({...}) ile kendini kaydeder. Ayrıntı ve örnek: src/BOLUM15.md › "Durak ekleme".
const YUN15 = (() => {
  const DURAKLAR = [];
  const NOKTA = {x: 0, y: 0, id: 0};
  const ac = (d, ad, ...a) => { const f = d[ad]; if (typeof f !== 'function') return undefined;
    try { return f.apply(d, a); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('yun15.' + d.ad + '.' + ad, e); return undefined; } };
  // Her durak için tek bir görünmez taşıyıcı nesne: motorun kendi döngüsü (guncelle / ciz / cizOn) üzerinden çağrılır.
  TUR.kaydet('k15Durak', {
    kur(o) { ac(o.d, 'kur'); },
    guncelle(o, dt) {
      // çizim elemesi: taşıyıcı nesne durağın ekrana en yakın noktasında durur
      const mx = cam.x + (typeof VW === 'number' ? VW : 1200) / 2;
      o.x = Math.max(o.d.x0 * T, Math.min(o.d.x1 * T, mx));
      if (dt > 0 && Number.isFinite(dt)) ac(o.d, 'adim', dt);
    },
    ciz(o, tm) { ac(o.d, 'ciz', tm); g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; },
    cizOn(o, tm) { ac(o.d, 'cizOn', tm); g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  });
  function durak(d) {
    if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !d || !d.ad) return null;
    d.x0 = +d.x0 || 0; d.x1 = +d.x1 || COLS;
    DURAKLAR.push(d);
    const o = nesne('k15Durak', Math.round((d.x0 + d.x1) / 2), 720, {d});
    d.nesne = o;
    eslerSona();
    return d;
  }
  // Eşlikçi taşıyıcısı (Babaanne + Bilbo) hep dünya nesnelerinden SONRA çizilsin
  function eslerSona() { const i = NESNELER.findIndex(o => o.tip === 'k15Esler'); if (i >= 0 && i < NESNELER.length - 1) NESNELER.push(NESNELER.splice(i, 1)[0]); }
  // Arka katman: dünya zemini çizildikten hemen sonra, bütün nesnelerden önce (dunya15.js çağırır; dünya dönüşümü kurulu)
  function cizArka(tm) {
    for (const d of DURAKLAR) if (typeof d.cizArka === 'function' && d.x1 * T > cam.x - 400 && d.x0 * T < cam.x + VW + 400) {
      ac(d, 'cizArka', tm); g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
  }
  // Zemin isteği: c0..c1 sütunlarında yürünen yüzeyin üst satırı (18 = y720; 17 = 40 birim yüksek). Yalnız yükleme anında çağır.
  // Yüzeyi durak kendisi cizArka ile çizer; dunya15.js düz zemini yine çizer (yükseltiyi örtecek şekilde çiz).
  function zemin(c0, c1, satir) {
    for (let c = Math.max(0, c0); c <= Math.min(COLS - 1, c1); c++) for (let r = 0; r < ROWS; r++) grid[r][c] = r >= satir ? 1 : 0;
  }
  // Dokunma: yakalama evresinde; isabet eden durak true döndürürse olay yutulur (Feza oraya yürümez)
  function dokunmaOlayi(tur, e) {
    if (typeof DURUM === 'undefined' || DURUM !== 'oyun' || typeof cv === 'undefined' || e.target !== cv) return;
    if (tur === 'bas' && typeof dugmede === 'function' && dugmede(e.clientX, e.clientY)) return;   // zıplama düğmesi oyunun
    const r = cv.getBoundingClientRect();
    NOKTA.x = cam.x + (e.clientX - r.left) * DPR / S; NOKTA.y = cam.y + (e.clientY - r.top) * DPR / S; NOKTA.id = e.pointerId;
    if (!Number.isFinite(NOKTA.x) || !Number.isFinite(NOKTA.y)) return;
    const ad = tur === 'bas' ? 'dokun' : tur === 'surukle' ? 'surukle' : 'birak';
    let yut = false;
    for (const d of DURAKLAR) {
      if (typeof d[ad] !== 'function') continue;
      // İlk dokunuş durağın içinde olmalı. Sürüklenen yama, yumak veya kuzu
      // parmağını kendi kimliğiyle izler; dışarıda bırakılınca da bırakmayı alır.
      if (tur === 'bas' && (NOKTA.x < d.x0 * T - 300 || NOKTA.x > d.x1 * T + 300)) continue;
      if (ac(d, ad, NOKTA.x, NOKTA.y, NOKTA.id) === true) { yut = true; break; }
    }
    // dünyanın kendi tepkileri (ponpon ağaç, bulut, ponpon, düğme, yumak) EN SONDA denenir ve olayı ASLA yutmaz:
    // çocuk yürümek için parmağını bastığında süse denk gelse de Feza yine yürür (süs yalnız tepki verir).
    if (!yut && tur === 'bas' && typeof YUN.dunyaDokun === 'function') { try { YUN.dunyaDokun(NOKTA.x, NOKTA.y); } catch (err) { if (typeof omHataBildir === 'function') omHataBildir('yun15.dunyaDokun', err); } }
    if (yut) {
      if (tur === 'bas') { try { cv.setPointerCapture(e.pointerId); } catch (_) {} }
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
    }
  }
  if (typeof BOLUM_NO !== 'undefined' && BOLUM_NO === 15) {
    addEventListener('pointerdown', e => dokunmaOlayi('bas', e), true);
    addEventListener('pointermove', e => dokunmaOlayi('surukle', e), true);
    addEventListener('pointerup', e => dokunmaOlayi('birak', e), true);
    addEventListener('pointercancel', e => dokunmaOlayi('birak', e), true);
    addEventListener('lostpointercapture', e => dokunmaOlayi('birak', e), true);
    // Final: final15.js işi bitince OLAY.emit('yunFinalBitti') → sabah finali (oyun.js'in kendi akışı)
    OLAY.on('yunFinalBitti', () => { if (typeof omFinalPlanla === 'function') omFinalPlanla(2); });
  }
  // Karakter katmanı: Babaanne'den SONRA, Bilbo'dan ÖNCE çizilir (ör. takip eden kuzular). fn(tm), dünya dönüşümü kurulu.
  const KARAKTER = [], SONRA = [];
  function karakter(fn) { if (typeof fn === 'function') KARAKTER.push(fn); }
  // Eşlikçi adımlarından (Babaanne, Bilbo) hemen SONRA her kare çağrılır: yerleşim düzeltmeleri için. fn(dt)
  function sonra(fn) { if (typeof fn === 'function') SONRA.push(fn); }
  function cagir(liste, ad, a) { for (const f of liste) { try { f(a); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('yun15.' + ad, e); }
    g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } }
  const YUN = { durak, zemin, cizArka, karakter, sonra, cizKarakter: tm => cagir(KARAKTER, 'karakter', tm), adimSonra: dt => { for (const f of SONRA) { try { f(dt); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('yun15.sonra', e); } } },
    get duraklar() { return DURAKLAR; }, bas: B15_BAS, dunyaDokun: null };
  return YUN;
})();
window.YUN15 = YUN15;

// Pırıl'ın ışığı, uzun yürüyüşte gerçekten karşılaşılacak bir sonraki oyuncağa uzanır.
YUN15.hedef = function () {
  const sol = P.x - 65;
  let yakin = null;
  function ekle(x,y,tip) {
    if (x >= sol && (!yakin || x < yakin.x)) yakin = {x,y,tip};
  }
  for (const o of NESNELER) {
    if (o.tip === 'k15Ponpon' || o.tip === 'k15Yumak' || (o.tip === 'k15Dugme' && !o.oruldu)) ekle(o.x,o.y,o.tip);
  }
  if (window.KP15T) for (const v of KP15T.vadi) if (!v.tamam) ekle(v.yx,720,'k15Orgu');
  if (window.KUZU15) for (const k of KUZU15.liste()) if (k.durum === 'otla' || k.durum === 'uyu') ekle(k.x,k.y,'k15Kuzu');
  if (window.BO15 && ['bekle','kovala','sarma','dolanmis'].includes(BO15.D.asama)) for (const d of BO15.DUGUM) if (!d.cozuk) ekle(d.gx,d.gy+40,'k15Dugum');
  if (!V15.yelekRenk) ekle(958*T,720,'k15Yelek');
  if (window.CICEK15) for (const c of CICEK15.cicekler) if (!c.acik) ekle(c.x,760-c.boy,'k15Cicek');
  if (window.KAYDIRAK15) ekle(KAYDIRAK15.RS, KAYDIRAK15.kurY(KAYDIRAK15.RS),'k15Kaydirak');
  if (!V15.balon) ekle(nx(1505),720,'k15Balon');
  return yakin || BOLUM.final;
};

// ── Durak 1: Yumak Tepeleri ──
// Ponpon ağaçlar ve çalılar (yalnız süs; rüzgârda sallanır). renk: 0 lavanta, 1 nane, 2 somon, 3 hardal
[[3, 0, 1.0], [24, 2, 1.15], [47, 3, .9], [71, 0, 1.2], [96, 1, 1.0], [118, 2, 1.1], [136, 3, .95]].forEach(([c, r, b], i) => nesne('k15Agac', c, 720, {renk: r, boy: b, sira: i}));
[[12, 2], [33, 1], [58, 0], [84, 3], [104, 2], [128, 0], [220, 1], [238, 2], [252, 3]].forEach(([c, r], i) => nesne('k15Cali', c, 720, {renk: r, sira: i}));
// Üstüne basınca zıplatan iri ponponlar (yan taraftan geçilebilir: yolu kapatmaz)
[[30, 2], [52, 0], [76, 3], [92, 1], [112, 2]].forEach(([c, r], i) => nesne('k15Ponpon', c, 720, {renk: r, sira: i}));
// Ana yumak: Feza'nın önünde yuvarlanarak ilerler (durak 1–2; sonra Örgü Köprü'nün yumakları devralır)
nesne('k15Yumak', 18, 720, {});

// ── Durak 2: Düğme Deresi ──
nesne('k15Dere', 182, 720, {});
[[156, 0, 2], [166, 1, 4], [176, 2, 2], [187, 3, 4], [197, 4, 2], [207, 5, 4]].forEach(([c, r, d], i) => nesne('k15Dugme', c, 714, {renk: r, delik: d, sira: i, r: 70}));

// Pırıl'ın durak 1–2 talimatları (görünmez; dunya15.js k15Rehber)
nesne('k15Rehber', 2, 720, {ad: 'tepe'}); nesne('k15Rehber', 140, 720, {ad: 'dere'});

// ── Duraklar arası süsler (seyrek; durak sahiplerinin alanının kenarlarında) ──
[[262, 1, 1.05], [468, 2, 1.1], [722, 0, 1.0], [898, 3, 1.15], [1082, 1, .95], [1278, 2, 1.1], [1482, 0, 1.0], [1898, 3, 1.05]].forEach(([c, r, b], i) => nesne('k15Agac', c, 720, {renk: r, boy: b, sira: 10 + i}));
// Yol kenarı dev düğmeleri: iki uzun düz yürüyüşte (TEPKI ponponları c438, c1004, c1050'den ±3 sütun uzak)
[442, 450, 458, 466, 474, 482, 490, 998, 1009, 1020, 1031, 1042, 1053, 1064, 1075].forEach((c, i) => nesne('k15SiraDugme', c, 720, {renk: i % 6, delik: i % 2 ? 4 : 2, sira: i}));
[[480, 3], [735, 1], [910, 2], [1095, 0], [1290, 3], [1495, 1]].forEach(([c, r], i) => nesne('k15Cali', c, 720, {renk: r, sira: 10 + i}));

// Babaanne taşıyıcısı: dünya nesnelerinden sonra, durak modüllerinin nesnelerinden ÖNCE (çizim sırası için; bkz. BOLUM15.md).
nesne('k15Babaanne', B15_BAS, 720, {});
// Eşlikçi adımları + Bilbo (Feza'nın önünde, cizOn): her zaman NESNELER'in sonunda tutulur (YUN15.durak her kayıtta sona taşır).
nesne('k15Esler', B15_BAS + 2, 720, {});

const FLOWERS = [];
const TREE = null;
// Yükleme bitince eşlikçi taşıyıcısını listenin sonuna al (durak dosyaları kendi nesnelerini sonradan eklemiş olabilir)
if (typeof BOLUM_NO !== 'undefined' && BOLUM_NO === 15) addEventListener('DOMContentLoaded', () => { const i = NESNELER.findIndex(o => o.tip === 'k15Esler'); if (i >= 0 && i < NESNELER.length - 1) NESNELER.push(NESNELER.splice(i, 1)[0]); });
