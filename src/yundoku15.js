/* yundoku15.js — Yün Ülkesi'nin ortak yün doku kütüphanesi: window.YD15 (BOLUM15.md §C3).
   Yumak (iplik sarımı + lif hâlesi + gevşek uç), ponpon, pamuk, pamuk bulut, örgü karoları (stockinette V, ribana),
   bükümlü ip, lif tutamı ve 48'lik sabit parçacık havuzu.
   Her bölümde yüklenir (sahne15.js'ten ÖNCE); BOLUM_NO denetimi yok. TAMAMEN TEMBEL: yüklenince hiçbir şey üretmez ve
   çizmez; global olarak yalnız window.YD15 açılır. Pahalı her şey (gradyan, yüzlerce lif) yalnız bir kez önbellek tuvaline
   çizilir; karede yalnız drawImage, basit yol ve hazır pattern. Çağıran hep yedekli çağırır:
     window.YD15 ? YD15.yumak(...) : eskiCizim(...)
   SES15: yok (kütüphane konuşmaz; yeni Pırıl cümlesi yok).

   Kısa kullanım (c = çizim bağlamı; dünya dönüşümü kurulu olabilir, ölçüler çağıranın biriminde):
     YD15.yumak(c, x, y, r, '#c4b0e2', {don, ez, uc, ucFaz, hale, tohum, golgeY, lod})
         merkez (x,y), yarıçap r. don: sarım dönüşü (rad; yuvarlanan yumakta yalnız iplikler döner, ışık yerinde kalır).
         ez: + ezilme / − uzama (alttan). uc: gevşek uç boyu (0 = yok). ucFaz: rüzgâr evresi (yumaklar ayrı salınsın).
         hale: lif hâlesi alfası (0 = lifsiz, ışık yine var). golgeY: sayıysa o y'de yer gölgesi. lod: 'k'|'o'|'b' (verilmezse r·S'den).
     YD15.yumakResmi(renk, 'k'|'o'|'b', tohum) → {govde, sarim, hale, R0}
         Kare tuvaller; merkez = genişlik/2; her tuvalin .yR alanı topun o tuvaldeki yarıçapıdır (px). Bileşim (dunya15 tepeleri):
           govde → sarim (don ile döndürülebilir) → hale.   ÜÇ drawImage yeter: hale ışığı da taşır (sağ üst yumuşak tepe ışığı,
           alt-sol gölge + AO, alt-sol kenarda ılık sırt ışığı, sağ üst kenar ışığı) + siluet dışına taşan lifler + yüzey ışıltıları.
           govde yarım çözünürlüklüdür (yR = R0/2); iplik araları ondan görünür (koyu oyuk). Eski .isik alanı boş tuvaldir (çizmeye gerek yok).
         Yumak ve ponponda tonlar "pastel ama doygun" (yakın plan doygunluğu ×1.24). Sarım: 5–8 derin kuşak + 4 çapraz üst kuşak
         × 9–13 iplik (yelpazeli: kuşak uçlarında toplanır); her iplik koyu kenar + melanj orta ton + yuvarlak sırt + burgu
         (koyu/açık eğik çift çizgi) + ince açık orta çizgi; üst kuşak kenarlarında oyuk gölgesi.
     YD15.ponpon(c, x, y, r, renk, {sx, sy, don, hale})     ponponResmi(renk, lod) → tuval (.yR; .hale = dış lif tuvali, yarım çöz.)
         hale > 1: lifler dışa taşar (ezilen ponponda yanlara kabarma). Doku: yastık gibi yumuşak öbekler + sık kesik iplik
         uçları (ortada kısacık, kenara doğru uzar); diken/hilal/pul yok.
     YD15.pamuk(c, x, y, r, {renk, golge, tohum, cekik})    bulutResmi(tur 0..2, cekik 0|1) → 420×180 tuval
         pamuk: farklı boylarda, kenarı saydamlaşarak birbirine karışan yumuşak öbekler (kabarcık halkası yok) + genel ışık
         + öbek çevresince lif dokusu + dışta kısa kıvrık lif tüyleri (r ≈ dış yarıçap; lifler biraz taşar). Renkli pamuk
         (pastel kuzu yünü vb.) için renk + golge ver. cekik 0..1: iki önbellek arasında yumuşak geçiş (pofurdama anı).
     YD15.ilmekKaro(renk, {iw, ih, sutun, sira, olc, tohum}) · ribanaKaro(renk, {w, h, sutun, olc, tohum}) · ipKaro(renk)
         → tuval (.olc = tuval pikseli / birim; pattern'i 1/olc ile ölçekle). Bir kez al ve sakla; karede çağırma. Dört yönde dikişsiz.
     YD15.ipDesen(c, renk) → CanvasPattern (birim ölçekli, 45° bükümlü desen; bağlam başına önbellekli)
     YD15.ip(c, x0, y0, cx, cy, x1, y1, kalin, renk, {alfa, desen})   ikinci derece eğri, bükümlü ip. Ekranda ≥ 2,5 px kalınsa
         burgu eğri boyunca çizilir (her yönde doğru okunur), inceyse 45° desen; desen:false → düz.
     YD15.lifTutam(c, x, y, r, renk, a)
     YD15.pof(x, y, renk, n, guc) + her kare YD15.parcacikAdim(dt) ve YD15.parcacikCiz(c) (dünya koordinatı; bölüm işletir;
         aynı karede ikinci adım ya da aynı bağlama ikinci çizim yok sayılır → iki çağıran olsa da güvenli)
     YD15.isitIste([tur, renk, lod, tohum]) ya da isitIste([[…], […]]); karede bir kez YD15.isit() → kuyruk boşsa true.
         tur: 'yumak' | 'ponpon' | 'pamuk' | 'bulut' (renk yerine tur no 0..2) | 'lif'
     YD15.palet(renk) → {a açık, o orta, k koyu, g gölge, l lif ışığı, rgba: {a, o, k, g, l: 21'lik dizi, [i] → alfa i/20}}
     YD15.ruzgar(t) → −1..1 ortak rüzgâr (ağaç, ip ucu, lif, tüy hep bunu kullanır)
   LOD (r·S ekran pikseli): ≤ 22 'k' (R0 32), ≤ 70 'o' (R0 80), üstü 'b' (R0 160). LRU: yumak b 12 / o 32 / k 48, ponpon
   48/24/8, pamuk 48/24/6 + bütün sprite'larda toplam ≈ 14 MB; son 1,5 sn'de kullanılan atılmaz (yeniden üretme döngüsü yok).
   Ölçüm (masaüstü, 10 Aralık 2026): 4 temel renk × 'b' yumak ≈ 15 ms; kuyruk işi ≤ 2,5 ms ('b' yumak iki iş); karede
   10 yumak ('o', uçlu) ≈ .6 ms, 10 ponpon ≈ .23 ms, 10 pamuk ≈ .2 ms, 10 ip ≈ .28 ms, 48 parçacık ≈ .18 ms.
*/
'use strict';
(function () {
  if (window.YD15) return;   // iki kez yüklenirse ilki kalır

  const TAU = Math.PI * 2, ISIK = [.62, -.78];          // ışık hep sağ üstten (Feza'nın kenar ışığıyla aynı yön)
  const ISIK_A = Math.atan2(ISIK[1], ISIK[0]), TERS_A = ISIK_A + Math.PI;
  const LOD_I = { k: 0, o: 1, b: 2 }, LOD_R = [32, 80, 160], LRU = [48, 32, 12];
  const YEDEK_SIRA = [[0, 1, 2], [1, 0, 2], [2, 1, 0]];   // istenen LOD yoksa önbellekte bakılacak sıra
  const BOS = {};
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  const kenet = (v, a, b) => v < a ? a : v > b ? b : v;
  const simdi = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  const ruzgar = t => .5 * Math.sin(t * .37) + .5 * Math.sin(t * .13 + 1);
  const BOS_TUVAL = tuval(2, 2); BOS_TUVAL.yR = 1;   // eski .isik alanı için (çizilirse hiçbir şey görünmez)

  // ══════════ Renk ══════════
  const VARSAY = [196, 176, 226];   // geçersiz renkte lavanta
  const kis = v => v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
  function rgbAl(h) {
    if (typeof h !== 'string' || h[0] !== '#') return VARSAY.slice();
    if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
    const n = parseInt(h.slice(1, 7), 16);
    return n >= 0 ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : VARSAY.slice();
  }
  const hexYap = c => '#' + ((1 << 24) | (kis(c[0]) << 16) | (kis(c[1]) << 8) | kis(c[2])).toString(16).slice(1);
  const rgbaYap = (c, a) => 'rgba(' + kis(c[0]) + ',' + kis(c[1]) + ',' + kis(c[2]) + ',' + (+a).toFixed(3) + ')';
  const karis = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
  const carp = (A, r, g, b) => [A[0] * r, A[1] * g, A[2] * b];
  const ILIK = [255, 206, 158];   // ılık sırt ışığı (yerden yansıyan gün ışığı)

  // Palet: mat yün; açık ≈ +%18, gölge ≈ −%22 (gölge hafif lilaya kayar). Dizeler bir kez hazırlanır.
  const PAL = new Map(), RGB = new Map();
  function palet(renk) {
    let p = PAL.get(renk);
    if (p) return p;
    const o = rgbAl(renk);
    const t = { a: karis(o, [255, 250, 240], .26), o, k: carp(o, .86, .84, .9), g: carp(o, .76, .72, .84), l: karis(o, [255, 252, 246], .6) };
    const rgba = {};
    for (const ad in t) { const d = []; for (let i = 0; i <= 20; i++) d.push(rgbaYap(t[ad], i / 20)); rgba[ad] = d; }
    p = { a: hexYap(t.a), o: hexYap(t.o), k: hexYap(t.k), g: hexYap(t.g), l: hexYap(t.l), rgba };
    PAL.set(renk, p); RGB.set(renk, t);
    return p;
  }
  const rgbIc = renk => { palet(renk); return RGB.get(renk); };
  // Yakın plan tonları (yumak, ponpon): "pastel ama doygun" — doygunluk ×1.24, gölge biraz daha derin ve serin.
  const doy = (c, k) => { const m = (c[0] + c[1] + c[2]) / 3; return [m + (c[0] - m) * k, m + (c[1] - m) * k, m + (c[2] - m) * k]; };
  const CANLI = new Map();
  function canliIc(renk) {
    let t = CANLI.get(renk);
    if (t) return t;
    const b = rgbIc(renk), o = doy(b.o, 1.24);
    t = { o, a: doy(b.a, 1.1), k: carp(o, .84, .82, .9), g: carp(o, .72, .68, .82), l: karis(o, [255, 252, 246], .58) };
    CANLI.set(renk, t);
    return t;
  }
  const CANLI_P = new Map();   // aynı tonların hazır dizeleri (gevşek uç sarımla aynı renkte olsun)
  function canliPal(renk) {
    let p = CANLI_P.get(renk);
    if (!p) { const t = canliIc(renk); p = { a: hexYap(t.a), o: hexYap(t.o), k: hexYap(t.k), g: hexYap(t.g), l: hexYap(t.l) }; CANLI_P.set(renk, p); }
    return p;
  }

  // ══════════ Önbellek deposu: ad → yuva dizisi; LOD sınıfı başına LRU (karede dize birleştirme yok) ══════════
  // Sınırlar: sınıf başına adet (yumak b 12 / o 32 / k 48) + bütün depolarda toplam bayt (BAYT ≈ 14 MB). Son 1,5 sn'de
  // kullanılan önbellek atılmaz (aynı anda çok yumak görünürse her kare yeniden üretme döngüsü olmasın); o zaman sınır
  // geçici olarak aşılır (adette en çok 1,5 katı).
  let SAAT = 0, BAYT_TOP = 0, ANI = 0;   // ANI: son erişimin zaman damgası
  const BAYT = 14 * 1048576, KORU_MS = 1500, DEPOLAR = [];
  const depo = sinir => { const d = { m: new Map(), say: [0, 0, 0], sinir }; DEPOLAR.push(d); return d; };
  const alan = im => im ? im.width * im.height * 4 : 0;
  function depoAl(d, ad, i) { const a = d.m.get(ad), v = a && a[i]; if (v) { v.u = ++SAAT; v.t = ANI = simdi(); } return v || null; }
  function enEski(ds, l, haric, sinirT) {   // l < 0: her sınıf
    let ed = null, ea = null, ei = -1, eu = Infinity;
    for (const d of ds) d.m.forEach(arr => { for (let j = 0; j < arr.length; j++) { const w = arr[j]; if (w && w !== haric && (l < 0 || w.l === l) && w.t < sinirT && w.u < eu) { eu = w.u; ed = d; ea = arr; ei = j; } } });
    return ea ? { d: ed, a: ea, i: ei } : null;
  }
  function at(e) { const w = e.a[e.i]; e.a[e.i] = null; e.d.say[w.l]--; BAYT_TOP -= w.b || 0; }
  function depoKoy(d, ad, i, v, l) {
    let a = d.m.get(ad);
    if (!a) { a = []; d.m.set(ad, a); }
    if (a[i]) { BAYT_TOP -= a[i].b || 0; } else d.say[l]++;
    ANI = simdi();
    v.u = ++SAAT; v.t = ANI; v.l = l; a[i] = v;
    v.b = v.im ? alan(v.im) + alan(v.im.hale) : alan(v.govde) + alan(v.sarim) + alan(v.hale);
    BAYT_TOP += v.b;
    const koru = ANI - KORU_MS;
    while (d.say[l] > d.sinir[l]) {   // aynı sınıfın en eskisini at (yakında kullanılmadıysa; 1,5 katında kesin)
      const e = enEski([d], l, v, d.say[l] > d.sinir[l] * 1.5 ? Infinity : koru);
      if (!e) break;
      at(e);
    }
    while (BAYT_TOP > BAYT) {   // toplam bayt: bütün depolarda en eskisi
      const e = enEski(DEPOLAR, -1, v, koru);
      if (!e) break;
      at(e);
    }
    return v;
  }
  // İki dizeden kalıcı anahtar (birleştirme yalnız ilk seferde)
  const ANAH = new Map();
  function anah(a, b) {
    let m = ANAH.get(a);
    if (!m) { m = new Map(); ANAH.set(a, m); }
    let k = m.get(b);
    if (k === undefined) { k = a + '|' + b; m.set(b, k); }
    return k;
  }

  // LOD: r·S ekran pikseli ≤ 22 'k', ≤ 70 'o', üstü 'b'; S yoksa 'o'
  function lodSec(r, o) {
    if (o && o.lod && LOD_I[o.lod] !== undefined) return o.lod;
    const s = typeof S === 'number' && S > 0 ? S : 0;   // ortak.js'in ölçeği
    if (!s) return 'o';
    const p = r * s;
    return p <= 22 ? 'k' : p <= 70 ? 'o' : 'b';
  }

  // Karede anında üretim izni: isit() işletiliyorsa 'b' kuyruğa gider; işletilmiyorsa (başka bölüm) azar azar kendimiz üretiriz
  let sonUret = -1e9, sonIsit = -1e9, kPencere = -1e9, kSay = 0;
  function anindaUret(li) {
    const t = simdi();
    if (li === 0) {   // küçük 'k' ucuz: 16 ms'lik pencerede en çok 2 tane
      if (t - kPencere > 16) { kPencere = t; kSay = 0; }
      return kSay < 2 ? (kSay++, true) : false;
    }
    if (li === 2 && t - sonIsit < 600) return false;
    if (t - sonUret < (li === 2 ? 220 : 40)) return false;
    sonUret = t;
    return true;
  }

  // ══════════ 3B küre yardımcıları (yalnız üretimde; karede kullanılmaz) ══════════
  const nrm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const capr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nok = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function dondur(v, e, a) {   // Rodrigues: v'yi birim e ekseni çevresinde a kadar döndür
    const c = Math.cos(a), s = Math.sin(a), k = nok(e, v) * (1 - c), x = capr(e, v);
    return [v[0] * c + x[0] * s + e[0] * k, v[1] * c + x[1] * s + e[1] * k, v[2] * c + x[2] * s + e[2] * k];
  }
  // Küre (R0) üstünde, normali n, merkezi d·n olan çemberin GÖRÜNEN kısmı (z > 0 öndedir; ekran y aşağı).
  // En arkadaki noktadan başlayarak örneklenir → görünen kısım tek parça. Dönüş: [x0,y0,x1,y1,…] ya da null.
  function cemberYay(n, u, d, R0, N) {
    const rho = Math.sqrt(Math.max(0, R0 * R0 - d * d)), v = capr(n, u), out = [];
    const t0 = Math.atan2(v[2], u[2]) + Math.PI;
    for (let k = 0; k <= N; k++) {
      const t = t0 + k / N * TAU, ct = Math.cos(t), st = Math.sin(t);
      const z = d * n[2] + rho * (ct * u[2] + st * v[2]);
      if (z > -R0 * .04) out.push(d * n[0] + rho * (ct * u[0] + st * v[0]), d * n[1] + rho * (ct * u[1] + st * v[1]));
      else if (out.length) break;
    }
    return out.length >= 4 ? out : null;
  }
  function yolYap(k) { const p = new Path2D(); p.moveTo(k[0], k[1]); for (let i = 2; i < k.length; i += 2) p.lineTo(k[i], k[i + 1]); return p; }
  // Büküm izi: iplik boyunca düzenli aralıkla, ipliğe ~60° eğik kısa çizgiler (yuvarlak, bükümlü iplik okunur)
  const TIK_C = Math.cos(1.1), TIK_S = Math.sin(1.1);
  function bukumYolu(k, adim, yari, bas) {
    const p = new Path2D();
    let kalan = adim * (bas == null ? .5 : bas);
    for (let i = 2; i < k.length; i += 2) {
      const x0 = k[i - 2], y0 = k[i - 1], dx = k[i] - x0, dy = k[i + 1] - y0, L = Math.hypot(dx, dy);
      if (L < 1e-6) continue;
      const tx = dx / L, ty = dy / L, ex = (tx * TIK_C - ty * TIK_S) * yari, ey = (tx * TIK_S + ty * TIK_C) * yari;
      let s = kalan;
      while (s <= L) { const x = x0 + tx * s, y = y0 + ty * s; p.moveTo(x - ex, y - ey); p.lineTo(x + ex, y + ey); s += adim; }
      kalan = s - L;
    }
    return p;
  }

  // ══════════ Yumak ══════════
  // Üst kuşaklar: [görünen açı θ, eğiklik T (elips açıklığı cos T), enlem φ0]. Tohum açıları kaydırır (§C3: −.9/.35/1.25/2.1).
  const KUSAK = [[-.9, 1.12, -.34], [.35, 1.26, .2], [1.25, .98, -.06], [2.1, 1.36, .42]];
  // İplik tonları: ana ton + melanj (açık ve serin koyu iki yakın ton); alt katman bir kademe koyu (derinde)
  function iplikTonlari(t, derin) {
    const o = derin ? carp(t.o, .88, .87, .92) : t.o;
    return {
      kenar: rgbaYap(carp(t.g, .86, .84, .92), derin ? .66 : .56),
      // melanj: ana ton + açık ve serin koyu iki yakın ton (rastgele 2–3 iplik bunlara kayar)
      ton: [hexYap(o), hexYap(karis(o, t.a, .45)), hexYap(karis(o, carp(t.k, .95, .92, 1.05), .75))],
      yuv: rgbaYap(karis(o, t.a, .55), derin ? .22 : .34),      // ipliğin yuvarlak sırtı (kenardan ortaya açılan ton)
      acik: rgbaYap(t.l, derin ? .3 : .55),
      bukum: rgbaYap(carp(t.g, .84, .82, .9), derin ? .18 : .24),   // büküm izi: ince koyu eğik çizgi …
      bukumA: rgbaYap(t.l, derin ? .12 : .22),                     // … hemen yanında ince açık eğik çizgi (yumuşak burgu)
      golge: rgbaYap(carp(t.g, .78, .74, .86), .3)
    };
  }
  // Bir kuşak: n normalli büyük çembere paralel nS iplik. Yelpaze (fan): iplikler kuşağın iki ucunda birbirine yaklaşır,
  // ortada açılır (elle sarılmış yumak); aralıklar biraz düzensiz.
  function kusakCiz(c, n, f0, nS, dphi, fan, R0, N, T, w, toh, ust) {
    const u0 = nrm(Math.abs(n[2]) < .95 ? capr(n, [0, 0, 1]) : capr(n, [1, 0, 0]));
    const yollar = [], kos = [];
    for (let i = 0; i < nS; i++) {
      const m = i - (nS - 1) / 2, ni = fan ? nrm(dondur(n, u0, m * fan)) : n;
      const ui = nrm([u0[0] - nok(u0, ni) * ni[0], u0[1] - nok(u0, ni) * ni[1], u0[2] - nok(u0, ni) * ni[2]]);
      const phi = f0 + m * dphi * (1 + (hash(toh * 17 + i * 3.1 + nS) - .5) * .3);
      const k = cemberYay(ni, ui, R0 * Math.sin(phi), R0, N);
      if (k) { yollar.push(yolYap(k)); kos.push(k); }
    }
    if (!yollar.length) return;
    if (ust) {   // kuşak alttakilerin üstünde yatıyor: iki kenarında yumuşak oyuk gölgesi (alttaki sarımlara düşen)
      c.strokeStyle = T.golge;
      for (const L of [3.2, 2.2, 1.5]) { c.lineWidth = w[0] * L; c.stroke(yollar[0]); c.stroke(yollar[yollar.length - 1]); }
    }
    for (let i = 0; i < yollar.length; i++) {
      const p = yollar[i], hm = hash(toh * 97 + i * 13.7 + nS * 3.3);
      c.strokeStyle = T.kenar; c.lineWidth = w[0]; c.stroke(p);                                   // koyu kenar
      c.strokeStyle = T.ton[hm < .16 ? 1 : hm < .27 ? 2 : 0]; c.lineWidth = w[1]; c.stroke(p);    // orta ton (melanj)
      if (w[5]) { c.strokeStyle = T.yuv; c.lineWidth = w[5]; c.stroke(p); }                       // yuvarlak sırt
      if (w[3]) {                                                                                 // büküm izi (iki ince eğik çizgi)
        const bs = .3 + hash(toh * 5 + i * 1.7) * .4;
        c.lineWidth = w[4];
        c.strokeStyle = T.bukum; c.stroke(bukumYolu(kos[i], w[3], w[1] * .46, bs));
        c.strokeStyle = T.bukumA; c.stroke(bukumYolu(kos[i], w[3], w[1] * .4, bs + .3));
      }
      c.strokeStyle = T.acik; c.lineWidth = w[2]; c.stroke(p);                                    // ince açık orta çizgi
    }
  }
  function govdeUret(t, P, R0) {   // yarım çözünürlük: koyu yumuşak küre (iplik aralarındaki oyuklar buradan görünür)
    const k = .5, s = Math.ceil(R0 * 2 * k) + 4, im = tuval(s, s), c = im.getContext('2d'), m = s / 2;
    im.yR = R0 * k;
    c.translate(m, m); c.scale(k, k);
    const hx = ISIK[0] * R0 * .4, hy = ISIK[1] * R0 * .4;
    const q = c.createRadialGradient(hx, hy, R0 * .05, -hx * .2, -hy * .2, R0 * 1.02);
    q.addColorStop(0, hexYap(carp(t.o, .88, .87, .92))); q.addColorStop(.55, hexYap(t.k)); q.addColorStop(1, hexYap(carp(t.g, .9, .88, .94)));
    c.fillStyle = q; c.beginPath(); c.arc(0, 0, R0, 0, TAU); c.fill();
    c.lineCap = 'round'; c.strokeStyle = rgbaYap(carp(t.g, .8, .76, .88), .22); c.lineWidth = R0 * .12;   // alt-sol AO halkası
    c.beginPath(); c.arc(0, 0, R0 * .93, TERS_A - 1.25, TERS_A + 1.25); c.stroke();
    return im;
  }
  // Sarım: (1) küreyi tamamen örten derin kuşaklar, (2) üstte 4 belirgin kuşak × 9–13 iplik. Her iplik küre üstünde bir çemberin
  // görünen yayı (doğru izdüşüm: kenara doğru sıklaşır). Işık yönsüzdür (yalnız simetrik kenar karartma) → sarım dönünce
  // ışık tutarlı kalır; yönlü ışık hale'dedir.
  function sarimUret(t, P, R0, toh, li) {
    const s = Math.ceil(R0 * 2) + 4, im = tuval(s, s), c = im.getContext('2d'), m = s / 2;
    im.yR = R0;
    c.translate(m, m);
    c.save(); c.beginPath(); c.arc(0, 0, R0 * 1.005, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    const N = [48, 90, 150][li];
    // vuruş enleri: [koyu kenar, orta, açık çizgi, büküm aralığı, büküm kalınlığı, yuvarlak sırt]
    const w = [R0 * .07, R0 * .05, Math.max(.6, R0 * .018), li ? R0 * .062 : 0, Math.max(.5, R0 * .008), li ? R0 * .028 : 0];
    // (1) derin kuşaklar: yarım küreye yayılmış normaller (Fibonacci) → boş, pürüzsüz yer kalmaz
    const D = iplikTonlari(t, true), nAlt = [5, 7, 8][li], ga = 2.39996, don0 = toh * 1.3;
    const wd = [w[0], w[1], w[2], li === 2 ? w[3] : 0, w[4], w[5]];
    for (let b = 0; b < nAlt; b++) {
      const z = .9 * (b + .5) / nAlt, rr = Math.sqrt(1 - z * z), a = b * ga + don0;
      kusakCiz(c, [Math.cos(a) * rr, Math.sin(a) * rr, z], (hash(toh * 5 + b) - .5) * .3, 13, .066, .02, R0, N, D, wd, toh * 31 + b, false);
    }
    // (2) üst kuşaklar: 3–4 çapraz kuşak × 9–13 iplik; yelpazeli (uçlarda toplanır)
    const U = iplikTonlari(t, false);
    for (let b = 0; b < 4; b++) {
      const K = KUSAK[b];
      const th = K[0] + toh * .5 + (hash(toh * 13 + b) - .5) * .2, eg = K[1] + (hash(toh * 7 + b * 3) - .5) * .15;
      const n = [-Math.sin(th) * Math.sin(eg), Math.cos(th) * Math.sin(eg), Math.cos(eg)];
      const nS = 9 + Math.floor(hash(toh * 5 + b * 11) * 5);   // 9–13 paralel iplik
      const fan = (hash(toh * 3 + b) > .5 ? 1 : -1) * (.022 + hash(toh * 9 + b * 5) * .03);
      kusakCiz(c, n, K[2], nS, .05, fan, R0, N, U, w, toh * 7 + b * 101, true);
    }
    c.restore();
    // kenar karartma (dönmeye duyarsız, simetrik): küre kenarında iplikler gölgeye girer
    c.globalCompositeOperation = 'source-atop';
    const q = c.createRadialGradient(0, 0, R0 * .45, 0, 0, R0);
    q.addColorStop(0, rgbaYap(t.g, 0)); q.addColorStop(.72, rgbaYap(t.g, .1)); q.addColorStop(1, rgbaYap(t.g, .42));
    c.fillStyle = q; c.fillRect(-m, -m, s, s);
    c.globalCompositeOperation = 'source-over';
    return im;
  }
  // Işık katmanı (küre içine kırpılı, dönmez): sağ üst yumuşak tepe ışığı, alt-sol gölge + alt AO, alt-sol kenarda ılık sırt ışığı,
  // sağ üst kenarda ince açık kenar. Mat yün: parlak benek / specular yok; açık ≈ +%18, gölge ≈ −%22.
  function isikCiz(c, t, R0) {
    c.save(); c.beginPath(); c.arc(0, 0, R0, 0, TAU); c.clip();
    const hx = ISIK[0] * R0, hy = ISIK[1] * R0;
    let q = c.createRadialGradient(hx * .4, hy * .4, 0, hx * .4, hy * .4, R0 * 1.05);   // yumuşak tepe ışığı (benek değil)
    q.addColorStop(0, rgbaYap(t.l, .24)); q.addColorStop(.42, rgbaYap(t.l, .1)); q.addColorStop(1, rgbaYap(t.l, 0));
    c.fillStyle = q; c.fillRect(-R0, -R0, R0 * 2, R0 * 2);
    q = c.createRadialGradient(hx * .45, hy * .45, R0 * .42, hx * .25, hy * .25, R0 * 1.6);   // gölge tarafı (hacim)
    q.addColorStop(0, rgbaYap(t.g, 0)); q.addColorStop(.45, rgbaYap(t.g, .16)); q.addColorStop(1, rgbaYap(carp(t.g, .86, .82, .94), .56));
    c.fillStyle = q; c.fillRect(-R0, -R0, R0 * 2, R0 * 2);
    q = c.createLinearGradient(0, R0 * .3, 0, R0);   // alt kenarda ortam kapanması
    q.addColorStop(0, rgbaYap(t.g, 0)); q.addColorStop(1, rgbaYap(carp(t.g, .8, .76, .88), .26));
    c.fillStyle = q; c.fillRect(-R0, R0 * .3, R0 * 2, R0 * .7);
    c.lineCap = 'round';
    for (let i = 0; i < 3; i++) {   // ılık sırt ışığı (yerden yansıyan)
      c.strokeStyle = rgbaYap(ILIK, .05 + i * .035); c.lineWidth = R0 * (.07 - i * .02);
      c.beginPath(); c.arc(0, 0, R0 * (.985 - i * .006), TERS_A - .95 + i * .22, TERS_A + .95 - i * .22); c.stroke();
    }
    for (let i = 0; i < 2; i++) {   // sağ üst ince kenar ışığı
      c.strokeStyle = rgbaYap(t.l, .1 + i * .08); c.lineWidth = R0 * (.045 - i * .02);
      c.beginPath(); c.arc(0, 0, R0 * .99, ISIK_A - .8 + i * .25, ISIK_A + .8 - i * .25); c.stroke();
    }
    c.restore();
  }
  // Hale: ışık katmanı + siluetin dışına taşan kısa, kıvrık, yarı saydam lifler (ışık alan sağ üstte parlak) + 6–10 uzun başıboş lif
  // + yüzeyde kısa lif ışıltıları + α .12 dış tüy halkası.
  function haleUret(t, P, R0, toh, li) {
    const s = Math.ceil(R0 * 2.5) + 4, im = tuval(s, s), c = im.getContext('2d'), m = s / 2;
    im.yR = R0;
    c.translate(m, m);
    isikCiz(c, t, R0);
    let q = c.createRadialGradient(0, 0, R0 * .95, 0, 0, R0 * 1.13);   // dış tüy halkası
    q.addColorStop(0, rgbaYap(t.a, 0)); q.addColorStop(.25, rgbaYap(t.a, .12)); q.addColorStop(1, rgbaYap(t.a, 0));
    c.fillStyle = q; c.beginPath(); c.arc(0, 0, R0 * 1.13, 0, TAU); c.fill();
    c.lineCap = 'round';
    c.strokeStyle = rgbaYap(t.l, .1); c.lineWidth = R0 * .07;   // ışık alan yanda tüy daha parlak
    c.beginPath(); c.arc(0, 0, R0 * 1.02, ISIK_A - 1.2, ISIK_A + 1.2); c.stroke();
    const lw = Math.max(.6, R0 * .0065);
    const nK = [70, 150, 190][li] + Math.floor(hash(toh + 3) * 30);
    for (let j = 0; j < nK; j++) {   // kısa kıvrık lifler: yüzeye yatık çıkar (diken değil)
      const a = (j + hash(j * 3 + toh)) / nK * TAU, lam = Math.cos(a - ISIK_A);
      const r0 = R0 * (.93 + hash(j * 7 + toh) * .06), L = R0 * (.035 + Math.pow(hash(j * 11 + toh), 2) * .1) * (lam > 0 ? 1.1 : .9);
      const be = (hash(j * 13 + toh) > .5 ? 1 : -1) * (.4 + hash(j * 17 + toh) * .75), yon = a + be;
      const x0 = Math.cos(a) * r0, y0 = Math.sin(a) * r0, x1 = x0 + Math.cos(yon) * L, y1 = y0 + Math.sin(yon) * L;
      const kv = (hash(j * 19 + toh) - .5) * L * .7;
      // ışık alan yanda açık lif; gölge yanında orta/koyu lif (açık zeminde de siluet tüylü okunur)
      c.strokeStyle = lam > .15 ? rgbaYap(t.l, .28 + .4 * lam) : lam < -.35 && j % 2 ? rgbaYap(t.k, .3) : rgbaYap(j % 3 ? t.a : t.o, .3);
      c.lineWidth = lw * (.8 + hash(j * 23) * .5);
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 - Math.sin(yon) * kv, (y0 + y1) / 2 + Math.cos(yon) * kv, x1, y1); c.stroke();
    }
    const nU = (li ? 6 : 3) + Math.floor(hash(toh * 3 + 9) * 5);   // uzun başıboş lifler (S kıvrımlı)
    for (let j = 0; j < nU; j++) {
      const a = hash(j * 17 + toh * 5 + 2) * TAU, lam = Math.cos(a - ISIK_A), L = R0 * (1.13 + hash(j * 19 + toh) * .1), kv = (hash(j * 23 + toh) - .5) * .7;
      c.strokeStyle = rgbaYap(lam > 0 ? t.l : t.a, lam > 0 ? .46 : .32); c.lineWidth = lw * .9;
      c.beginPath(); c.moveTo(Math.cos(a) * R0 * .95, Math.sin(a) * R0 * .95);
      c.bezierCurveTo(Math.cos(a + kv * .4) * R0 * 1.04, Math.sin(a + kv * .4) * R0 * 1.04, Math.cos(a - kv * .5) * R0 * 1.09, Math.sin(a - kv * .5) * R0 * 1.09, Math.cos(a + kv * .3) * L, Math.sin(a + kv * .3) * L);
      c.stroke();
    }
    const nI = [18, 60, 96][li];   // yüzeyde kısa lif ışıltıları (ışık alan yarıda daha çok)
    for (let j = 0; j < nI; j++) {
      const a = ISIK_A + (hash(j * 29 + toh) - .5) * (j % 3 ? 3.4 : 6.28), d = Math.sqrt(hash(j * 31 + toh)) * R0 * .9;
      const x = Math.cos(a) * d, y = Math.sin(a) * d, yon = hash(j * 37 + toh) * TAU, L = R0 * (.025 + hash(j * 41) * .04);
      const lam = (x * ISIK[0] + y * ISIK[1]) / R0;
      c.strokeStyle = rgbaYap(t.l, lam > 0 ? .14 + .22 * lam : .07); c.lineWidth = lw * .85;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(yon + .7) * L * .6, y + Math.sin(yon + .7) * L * .6, x + Math.cos(yon) * L, y + Math.sin(yon) * L); c.stroke();
    }
    return im;
  }
  // Yalnız ışık (hale: 0 istendiğinde; tembel, yarım çözünürlük)
  function isikYalnizUret(t, R0) {
    const k = .5, s = Math.ceil(R0 * 2 * k) + 4, im = tuval(s, s), c = im.getContext('2d');
    im.yR = R0 * k;
    c.translate(s / 2, s / 2); c.scale(k, k);
    isikCiz(c, t, R0);
    return im;
  }

  const YUM = depo(LRU), YARIM = new Map();   // YARIM: 'b' işinin ilk yarısı hazır (hale bekliyor); anahtar renk → [toh]
  function yumakHazir(renk, li, toh) { return depoAl(YUM, renk, li * 3 + toh); }
  function yumakIlk(renk, li, toh) {
    const R0 = LOD_R[li], t = canliIc(renk), P = palet(renk);
    return { govde: govdeUret(t, P, R0), sarim: sarimUret(t, P, R0, toh, li), isik: BOS_TUVAL, hale: null, R0, li, toh, renk, _isik: null };
  }
  function yumakSon(Y, renk, toh) { Y.hale = haleUret(canliIc(renk), palet(renk), Y.R0, toh, Y.li); return Y; }
  function yumakResmi(renk, lod, tohum) {
    const li = LOD_I[lod] !== undefined ? LOD_I[lod] : 1, toh = (((tohum | 0) % 3) + 3) % 3;
    let Y = yumakHazir(renk, li, toh);
    if (Y) return Y;
    const yr = li === 2 ? YARIM.get(renk) : null;
    Y = yr && yr[toh] ? yr[toh] : yumakIlk(renk, li, toh);
    if (yr) yr[toh] = null;
    return depoKoy(YUM, renk, li * 3 + toh, yumakSon(Y, renk, toh), li);
  }
  // Önbellekte başka LOD/tohum varsa onu ver (kuyruk üretene kadar)
  function yumakYedek(renk, li) {
    const a = YUM.m.get(renk);
    if (!a) return null;
    for (const l of YEDEK_SIRA[li]) for (let t = 0; t < 3; t++) { const v = a[l * 3 + t]; if (v) return v; }
    return null;
  }
  function ciz(c, im, s) { const w = im.width * s, h = im.height * s; c.drawImage(im, -w / 2, -h / 2, w, h); }
  // Yer gölgesi (yumuşak oval; tek önbellek)
  let GOLGE = null;
  function golgeResmi() {
    if (GOLGE) return GOLGE;
    const im = tuval(64, 32), c = im.getContext('2d'), q = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(70,42,84,.5)'); q.addColorStop(.6, 'rgba(70,42,84,.2)'); q.addColorStop(1, 'rgba(70,42,84,0)');
    c.setTransform(1, 0, 0, .5, 0, 0); c.fillStyle = q; c.fillRect(0, 0, 64, 64);
    return (GOLGE = im);
  }
  function yumakBasit(c, r, P) {   // önbellek yokken (bir iki kare): daire + 3 yay
    c.fillStyle = P.o; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
    c.strokeStyle = P.k; c.lineWidth = Math.max(1, r * .08);
    for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(0, 0, r * .9, r * (.3 + i * .2), -.9 + i * 1.1, 0, Math.PI); c.stroke(); }
    c.strokeStyle = P.a; c.lineWidth = Math.max(.6, r * .03);
    c.beginPath(); c.ellipse(0, 0, r * .86, r * .5, .35, 0, Math.PI); c.stroke();
  }
  function yumak(c, x, y, r, renk, o) {
    if (!c || !(r > 0)) return;
    o = o || BOS;
    const lod = lodSec(r, o), li = LOD_I[lod], toh = (((o.tohum | 0) % 3) + 3) % 3;
    let Y = yumakHazir(renk, li, toh);
    if (!Y) {
      if (anindaUret(li)) Y = yumakResmi(renk, lod, toh);
      else {   // kuyruğa yaz; o arada önbellekteki başka LOD ya da anında üretilen küçük 'k' kullanılır
        isitEkle('yumak', renk, li, toh);
        Y = yumakYedek(renk, li) || (li > 0 && anindaUret(0) ? yumakResmi(renk, 'k', toh) : null);
      }
    }
    const ez = kenet(o.ez || 0, -.5, .6), sy = 1 - ez, sx = 1 + ez * .6, don = o.don || 0;
    const ga = c.globalAlpha;
    if (typeof o.golgeY === 'number') { const gw = r * 2.1 * sx; c.globalAlpha = ga * .8; c.drawImage(golgeResmi(), x - gw / 2, o.golgeY - r * .2, gw, r * .4); c.globalAlpha = ga; }
    c.save();
    c.translate(x, y + r); c.scale(sx, sy); c.translate(0, -r);
    if (Y) {
      ciz(c, Y.govde, r / Y.govde.yR);
      if (don) { c.rotate(don); ciz(c, Y.sarim, r / Y.sarim.yR); c.rotate(-don); } else ciz(c, Y.sarim, r / Y.sarim.yR);
      const hale = o.hale == null ? 1 : o.hale;
      if (hale > 0) {
        // hale ışığı da taşıdığı için dönmez; yuvarlanırken lifler yalnız hafifçe kıpırdar
        const k = don ? Math.sin(don) * .05 : 0;
        if (hale < 1) c.globalAlpha = ga * hale;
        if (k) { c.rotate(k); ciz(c, Y.hale, r / Y.hale.yR); c.rotate(-k); } else ciz(c, Y.hale, r / Y.hale.yR);
        c.globalAlpha = ga;
        if (hale < .999) { const I = Y._isik || (Y._isik = isikYalnizUret(canliIc(Y.renk), Y.R0)); c.globalAlpha = ga * (1 - hale); ciz(c, I, r / I.yR); c.globalAlpha = ga; }
      } else { const I = Y._isik || (Y._isik = isikYalnizUret(canliIc(Y.renk), Y.R0)); ciz(c, I, r / I.yR); }
    } else yumakBasit(c, r, palet(renk));
    const uc = o.uc == null ? 1 : o.uc;
    if (uc > 0 && r * (typeof S === 'number' && S > 0 ? S : 1) >= 7) ucCiz(c, r, renk, uc, o.ucFaz || 0);   // minicik yumakta uç görünmez
    c.restore();
  }
  // Gevşek uç: sağ altta bir sarımın altından çıkan, sarkıp ucu kıvrılan kısa bükümlü ip; ortak rüzgârla salınır (canlı).
  function ucCiz(c, r, renk, uc, faz) {
    const t = simdi() * .001, w = ruzgar(t + faz) * .65 + .35 * Math.sin(t * 1.7 + faz * 3);
    const a = .62, x0 = Math.cos(a) * r * .88, y0 = Math.sin(a) * r * .88, L = r * .78 * uc, k = Math.max(.8, r * .066);   // sarım ipliği kalınlığında
    const c1x = x0 + r * .3 * uc, c1y = y0 + L * .14, x1 = x0 + r * .2 * uc + w * r * .05, y1 = y0 + L * .55;   // sarkan kısım
    const c2x = x1 + r * .02 * uc + w * r * .08, c2y = y1 + L * .26, x2 = x1 + r * .06 * uc + w * r * .2, y2 = y1 + L * .32;   // kıvrılan uç (rüzgârla)
    const P = canliPal(renk), ga = c.globalAlpha, ekr = r * (typeof S === 'number' && S > 0 ? S : 1);
    // tek yol, az vuruş (çok yumak aynı karede ucuz kalsın): koyu alt + orta; büyükse burgu ve püskül
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(c1x, c1y, x1, y1); c.quadraticCurveTo(c2x, c2y, x2, y2);
    c.globalAlpha = ga * .6; c.strokeStyle = P.g; c.lineWidth = k; c.stroke();
    c.globalAlpha = ga; c.strokeStyle = P.o; c.lineWidth = k * .72; c.stroke();
    if (ekr > 24) {
      c.beginPath(); burguEkle(c, x0, y0, c1x, c1y, x1, y1, k, 0); burguEkle(c, x1, y1, c2x, c2y, x2, y2, k, 0);
      c.globalAlpha = ga * .5; c.strokeStyle = P.g; c.lineWidth = k * .14; c.stroke();
      c.beginPath(); burguEkle(c, x0, y0, c1x, c1y, x1, y1, k, k * .2); burguEkle(c, x1, y1, c2x, c2y, x2, y2, k, k * .2);
      c.globalAlpha = ga * .45; c.strokeStyle = P.a; c.lineWidth = k * .11; c.stroke();
      c.globalAlpha = ga * .7; c.strokeStyle = P.l; c.lineWidth = k * .22;   // püsküllenmiş uç: üç ince lif
      c.beginPath();
      c.moveTo(x2, y2); c.lineTo(x2 - k * .9, y2 + k * 1.3);
      c.moveTo(x2, y2); c.lineTo(x2 + k * .5 + w * k * .4, y2 + k * 1.5);
      c.moveTo(x2, y2); c.lineTo(x2 + k * 1.3, y2 + k * .8);
      c.stroke();
    } else if (ekr > 10) {   // orta boy: ince açık orta çizgi yeter
      c.globalAlpha = ga * .45; c.strokeStyle = P.l; c.lineWidth = k * .2; c.stroke();
    }
    c.globalAlpha = ga;
  }

  // ══════════ Ponpon ══════════
  // Siluetin içinde biten sık, kısa tutamlar + yumuşak pamuk tümsekleri; kenarda ince açık lifler; koyu radyal diken YOK.
  const PON = depo([48, 24, 8]);
  function ponHaleUret(t, R0, li) {   // dış lif tuvali (yumuşak; ölçek 1'den büyük çizilince yanlara kabarır)
    const k = li ? .5 : 1, s = Math.ceil(R0 * 2.5 * k) + 4, im = tuval(s, s), c = im.getContext('2d');
    im.yR = R0 * k;
    c.translate(s / 2, s / 2); c.scale(k, k);
    const q = c.createRadialGradient(0, 0, R0 * .85, 0, 0, R0 * 1.2);
    q.addColorStop(0, rgbaYap(t.l, 0)); q.addColorStop(.3, rgbaYap(t.l, .16)); q.addColorStop(1, rgbaYap(t.l, 0));
    c.fillStyle = q; c.beginPath(); c.arc(0, 0, R0 * 1.2, 0, TAU); c.fill();
    c.lineCap = 'round'; c.lineWidth = Math.max(.6, R0 * .014) / k * .7;
    for (let j = 0; j < 56; j++) {
      const a = (j + hash(j * 5.3)) / 56 * TAU, ca = Math.cos(a), sa = Math.sin(a), L = R0 * (1.07 + hash(j * 7.1) * .09), b = (hash(j * 3.9) - .5) * .5;
      c.strokeStyle = rgbaYap(j % 4 ? t.l : t.a, ca * ISIK[0] + sa * ISIK[1] > 0 ? .42 : .2);
      c.beginPath(); c.moveTo(ca * R0 * .95, sa * R0 * .95); c.quadraticCurveTo(Math.cos(a + b * .3) * R0, Math.sin(a + b * .3) * R0, Math.cos(a + b * .2) * L, Math.sin(a + b * .2) * L); c.stroke();
    }
    return im;
  }
  function ponponUret(renk, li) {
    const R0 = LOD_R[li], t = canliIc(renk);
    const s = Math.ceil(R0 * 2.12) + 4, im = tuval(s, s), c = im.getContext('2d'), m = s / 2;
    im.yR = R0;
    c.translate(m, m);
    // siluet: 36–48 küçük daire (tombul, tutam tutam yumuşak dalgalı kenar)
    const nS = 36 + Math.floor(hash(li + 1) * 12);
    c.fillStyle = hexYap(t.k); c.beginPath();
    for (let j = 0; j < nS; j++) {
      const a = (j + (hash(j * 3.3) - .5) * .5) / nS * TAU, rr = R0 * (.8 + hash(j * 5) * .06), rc = R0 * (.17 + hash(j * 9) * .05);
      c.moveTo(Math.cos(a) * rr + rc, Math.sin(a) * rr); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, rc, 0, TAU);
    }
    c.moveTo(R0 * .86, 0); c.arc(0, 0, R0 * .86, 0, TAU); c.fill();
    const hx = ISIK[0] * R0 * .4, hy = ISIK[1] * R0 * .4;
    c.globalCompositeOperation = 'source-atop';
    // gövde: radyal ışık sağ üstte (siluetin içinde)
    let q = c.createRadialGradient(hx, hy, R0 * .05, 0, 0, R0 * 1.05);
    q.addColorStop(0, hexYap(t.a)); q.addColorStop(.5, hexYap(t.o)); q.addColorStop(1, hexYap(t.k));
    c.fillStyle = q; c.fillRect(-m, -m, s, s);
    // tutam öbekleri: her öbeğin alt-solunda yumuşak gölge, sağ üstünde yumuşak ışık lekesi → yastık gibi kabarık yüzey
    // (çizgi/hilal yok: pul ya da tırtıl gibi okunmasın)
    const nT = [12, 24, 34][li];
    for (let j = 0; j < nT; j++) {
      const a = hash(j * 4.7 + 9) * TAU, d = Math.sqrt(hash(j * 6.1 + 4)) * R0 * .74, x = Math.cos(a) * d, y = Math.sin(a) * d;
      const rr = R0 * (.16 + hash(j * 8.3) * .12), lam = (x * ISIK[0] + y * ISIK[1]) / R0;
      const gx = x - ISIK[0] * rr * .38, gy = y - ISIK[1] * rr * .38;
      q = c.createRadialGradient(gx, gy, 0, gx, gy, rr * 1.05);
      q.addColorStop(0, rgbaYap(t.g, .2 + Math.max(0, -lam) * .12)); q.addColorStop(1, rgbaYap(t.g, 0));
      c.fillStyle = q; c.beginPath(); c.arc(gx, gy, rr * 1.05, 0, TAU); c.fill();
      const ix = x + ISIK[0] * rr * .3, iy = y + ISIK[1] * rr * .3;
      q = c.createRadialGradient(ix, iy, 0, ix, iy, rr * .95);
      q.addColorStop(0, rgbaYap(t.a, .3 + Math.max(0, lam) * .2)); q.addColorStop(1, rgbaYap(t.a, 0));
      c.fillStyle = q; c.beginPath(); c.arc(ix, iy, rr * .95, 0, TAU); c.fill();
    }
    c.globalCompositeOperation = 'source-over';
    // kesik iplik uçları: sık, kısa tutamlar (R0·1.02'yi aşmaz). Ortada bize baktıkları için kısacık, kenara doğru uzar
    // (ön kısaltma); üçerli minik demetler hemen hemen aynı yöne yatar. Renk kovalarına toplanır → kova başına tek vuruş
    // (üretim ucuz, yoğunluk yüksek: 'k' 240, 'o' 650, 'b' 1100).
    const nTu = [240, 650, 1100][li], lw = Math.max(.6, R0 * .012);
    const KOVA = [rgbaYap(t.l, .5), rgbaYap(t.l, .28), rgbaYap(t.a, .3), rgbaYap(t.o, .55), rgbaYap(t.g, .24), rgbaYap(t.g, .4)];
    const kova = KOVA.map(() => new Path2D());
    for (let j = 0; j < nTu; j++) {
      const dem = Math.floor(j / 3), a = hash(dem * 7.7 + 1) * TAU + (hash(j * 1.9) - .5) * .3;
      const d = Math.sqrt(hash(dem * 3.1 + 2)) * R0 * .97 + (hash(j * 2.3) - .5) * R0 * .03, x = Math.cos(a) * d, y = Math.sin(a) * d;
      const u = Math.min(1, d / R0), yon = a + (hash(dem * 1.3 + 3) - .5) * 1.2 + (hash(j * 5.1) - .5) * .25;
      const L = R0 * (.022 + hash(j * 2.9) * .045) * (.3 + .95 * u);
      let x2 = x + Math.cos(yon) * L, y2 = y + Math.sin(yon) * L;
      const dd = Math.hypot(x2, y2);
      if (dd > R0 * 1.02) { x2 *= R0 * 1.02 / dd; y2 *= R0 * 1.02 / dd; }
      const lam = (x * ISIK[0] + y * ISIK[1]) / R0 + (hash(dem * 9.1) - .5) * .55, hr = hash(j * 6.6);
      const k = hr < .22 ? 3 : lam > .45 ? 0 : lam > .05 ? 1 : lam < -.45 ? 5 : lam < -.1 ? 4 : 2;
      const yol = kova[k];
      yol.moveTo(x, y); yol.quadraticCurveTo((x + x2) / 2 + Math.cos(yon + 1.57) * L * .25, (y + y2) / 2 + Math.sin(yon + 1.57) * L * .25, x2, y2);
    }
    c.lineCap = 'round'; c.lineWidth = lw;
    for (const k of [3, 4, 5, 2, 1, 0]) { c.strokeStyle = KOVA[k]; c.stroke(kova[k]); }
    // alt iç gölge (yumuşak, alt-sol)
    c.globalCompositeOperation = 'source-atop';
    q = c.createRadialGradient(hx * .6, hy * .6, R0 * .42, hx * .3, hy * .3, R0 * 1.18);
    q.addColorStop(0, rgbaYap(t.g, 0)); q.addColorStop(1, rgbaYap(t.g, .4));
    c.fillStyle = q; c.fillRect(-m, -m, s, s);
    c.globalCompositeOperation = 'source-over';
    // ince açık kenar lifleri (kenarda tüylü siluet; düz ve kısa, kirpik gibi kıvrık değil)
    c.lineWidth = lw * .55;
    const kA = new Path2D(), kB = new Path2D(), nK = li ? 90 : 48;
    for (let j = 0; j < nK; j++) {
      const a = (j + hash(j * 4.1)) / nK * TAU, b = (hash(j * 3.3) - .5) * .12, L = R0 * (1 + hash(j * 6.7) * .05), r0 = R0 * (.86 + hash(j * 2.2) * .06);
      const yol = Math.cos(a) * ISIK[0] + Math.sin(a) * ISIK[1] > 0 ? kA : kB;
      yol.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); yol.lineTo(Math.cos(a + b) * L, Math.sin(a + b) * L);
    }
    c.strokeStyle = rgbaYap(t.l, .45); c.stroke(kA);
    c.strokeStyle = rgbaYap(t.a, .22); c.stroke(kB);
    im.hale = ponHaleUret(t, R0, li);
    return im;
  }
  function ponponResmi(renk, lod) {
    const li = LOD_I[lod] !== undefined ? LOD_I[lod] : 1;
    const v = depoAl(PON, renk, li) || depoKoy(PON, renk, li, { im: ponponUret(renk, li) }, li);
    return v.im;
  }
  function ponponHazir(renk, li) { const v = depoAl(PON, renk, li); return v ? v.im : null; }
  function ponponYedek(renk, li) {
    const a = PON.m.get(renk);
    if (!a) return null;
    for (const l of YEDEK_SIRA[li]) if (a[l]) return a[l].im;
    return null;
  }
  function ponpon(c, x, y, r, renk, o) {
    if (!c || !(r > 0)) return;
    o = o || BOS;
    const lod = lodSec(r, o), li = LOD_I[lod];
    let im = ponponHazir(renk, li);
    if (!im) {
      if (anindaUret(li)) im = ponponResmi(renk, lod);
      else {
        isitEkle('ponpon', renk, li, 0);
        im = ponponYedek(renk, li) || (li > 0 && anindaUret(0) ? ponponResmi(renk, 'k') : null);
      }
    }
    const sx = o.sx || 1, sy = o.sy || 1, don = o.don || 0, hale = o.hale == null ? 1 : o.hale, ga = c.globalAlpha;
    c.save();
    c.translate(x, y);
    if (don) c.rotate(don);
    if (sx !== 1 || sy !== 1) c.scale(sx, sy);
    if (im) {
      const s = r / im.yR;
      if (hale > 0 && im.hale) { c.globalAlpha = ga * Math.min(1, hale); ciz(c, im.hale, (r / im.hale.yR) * (1 + Math.max(0, hale - 1) * .15)); c.globalAlpha = ga; }
      ciz(c, im, s);
    } else {   // önbellek yokken (bir iki kare): yumuşak iki daire
      const P = palet(renk);
      c.fillStyle = P.k; c.beginPath(); c.arc(0, 0, r * .98, 0, TAU); c.fill();
      c.fillStyle = P.o; c.beginPath(); c.arc(r * .08, -r * .1, r * .82, 0, TAU); c.fill();
    }
    c.restore();
  }

  // ══════════ Pamuk ve pamuk bulut ══════════
  // Pamuk öbeği yolu: düzensiz, yumuşak dalgalı kenar (kusursuz daire köpük gibi durur). Kapanış da yumuşak.
  function tutamYol(c, x, y, r, toh) {
    const n = 30, f = hash(toh * 1.7) * TAU;
    let px = 0, py = 0;
    for (let k = 0; k <= n + 1; k++) {
      const kk = k % n, a = kk / n * TAU;
      const rr = r * (1 + (hash(toh * 3.7 + kk * 1.9) - .5) * .09 + Math.sin(a * 3 + f) * .035);
      const qx = x + Math.cos(a) * rr, qy = y + Math.sin(a) * rr;
      if (k === 1) c.moveTo((px + qx) / 2, (py + qy) / 2);
      else if (k > 1) c.quadraticCurveTo(px, py, (px + qx) / 2, (py + qy) / 2);
      px = qx; py = qy;
    }
    c.closePath();
  }
  // Pamuk: üst üste binen farklı boylarda yumuşak öbekler. (1) Opak öz: öbeklerin iç kısımlarının birleşimi düz tonla.
  // (2) Her öbek, kenarı saydamlaşan yumuşak bir dolguyla eklenir → iç sınırlar birbirine karışır, dış siluet tüylü
  // yumuşar (kabarcık/kartopu halkası yok). (3) Öbeklerin sağ üstünde yumuşak ışık lekesi, üst sınırlarında çok hafif oyuk
  // gölgesi. (4) Bütün kütleye tek genel ışık ve gölge (sağ üst aydınlık, alt-sol çok hafif şeftali). (5) Öbek çevresince
  // kıvrılan ince lif dokusu + çok hafif keçe benekleri (α .05). (6) Dış kenarda kısa, kıvrık, sık lif tüyleri (çekikte
  // 1,6 kat uzun; kıl gibi düz uzun teller değil). top: [x, y, r].
  function pamukTopla(c, top, AN, G, cx, cy, R, cekik, tohum, alt0, alt1, li) {
    const ac = karis(AN, [255, 255, 255], .75), og = carp(G, .92, .9, .97);
    const sirali = top.slice().sort((p, q) => p[1] - q[1]);   // arkadan (üstteki) öne (alttaki)
    const lw = Math.max(.6, R * .01), uz = cekik ? 1.6 : 1;
    let ext = R * .6;   // kütlenin dış yarıçapı (genel ışık bunun üstünden)
    for (const [x, y, r] of top) ext = Math.max(ext, Math.hypot(x - cx, y - cy) + r);
    c.lineCap = 'round';
    // şeftali alt gölge (yalnız kütlenin hemen altında, çok yumuşak)
    c.fillStyle = rgbaYap(G, .14);
    c.beginPath(); for (const [x, y, r] of top) tutamYol(c, x, y + R * .05, r * .92, x * .1 + y); c.fill();
    // (1) opak öz
    c.fillStyle = hexYap(AN);
    c.beginPath(); for (const [x, y, r] of top) tutamYol(c, x, y, r * .84, x * .1 + y + 2); c.fill();
    // (2) yumuşak öbekler arkadan öne
    const anA = rgbaYap(AN, 1), anS = rgbaYap(AN, 0), acA = hexYap(karis(ac, AN, .45));
    for (let i = 0; i < sirali.length; i++) {
      const [x, y, r] = sirali[i], th = x * .1 + y + i;
      if (i) {   // üst sınırda çok hafif oyuk gölgesi (yalnız var olan pamuğun üstüne)
        const q = c.createRadialGradient(x, y + r * .06, r * .9, x, y + r * .06, r * 1.16);
        q.addColorStop(0, rgbaYap(og, .1)); q.addColorStop(1, rgbaYap(og, 0));
        c.globalCompositeOperation = 'source-atop';
        c.fillStyle = q; c.beginPath(); c.arc(x, y, r * 1.2, 0, TAU); c.fill();
        c.globalCompositeOperation = 'source-over';
      }
      const q = c.createRadialGradient(x + ISIK[0] * r * .25, y + ISIK[1] * r * .25, r * .05, x, y, r * 1.04);
      q.addColorStop(0, acA); q.addColorStop(.62, anA); q.addColorStop(.8, anA); q.addColorStop(1, anS);   // kenar saydamlaşır
      c.fillStyle = q; c.beginPath(); tutamYol(c, x, y, r * 1.04, th); c.fill();
      const ix = x + ISIK[0] * r * .34, iy = y + ISIK[1] * r * .34, g1 = c.createRadialGradient(ix, iy, 0, ix, iy, r * .62);   // ışık lekesi
      g1.addColorStop(0, rgbaYap(ac, .75)); g1.addColorStop(1, rgbaYap(ac, 0));
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = g1; c.beginPath(); c.arc(ix, iy, r * .62, 0, TAU); c.fill();
      c.globalCompositeOperation = 'source-over';
    }
    // (4) genel ışık ve gölge (yalnız pamuğun üstüne)
    c.globalCompositeOperation = 'source-atop';
    const lx = cx + ISIK[0] * ext * .42, ly = cy + ISIK[1] * ext * .42;
    let q = c.createRadialGradient(lx, ly, 0, lx, ly, ext * 1.05);
    q.addColorStop(0, rgbaYap(ac, .5)); q.addColorStop(.5, rgbaYap(ac, .16)); q.addColorStop(1, rgbaYap(ac, 0));
    c.fillStyle = q; c.fillRect(cx - ext * 1.3, cy - ext * 1.3, ext * 2.6, ext * 2.6);
    q = c.createRadialGradient(lx, ly, ext * .55, lx, ly, ext * 1.8);
    q.addColorStop(0, rgbaYap(og, 0)); q.addColorStop(1, rgbaYap(og, .24));
    c.fillStyle = q; c.fillRect(cx - ext * 1.3, cy - ext * 1.3, ext * 2.6, ext * 2.6);
    q = c.createLinearGradient(0, alt0, 0, alt1);   // şeftali alt ton
    q.addColorStop(0, rgbaYap(G, 0)); q.addColorStop(1, rgbaYap(G, .15));
    c.fillStyle = q; c.fillRect(cx - R * 4, alt0, R * 8, alt1 - alt0 + R);
    // (5) iç doku: öbeğin çevresince kıvrılan ince lifler; altıda biri geniş, soluk yumuşak tel
    const nI = [40, 130, 220][li];
    for (let j = 0; j < nI; j++) {
      const p = top[Math.floor(hash(j * 2.7 + tohum) * top.length)], a = hash(j * 3.9 + tohum) * TAU, d = Math.sqrt(hash(j * 5.7 + tohum)) * p[2] * .9;
      const x = p[0] + Math.cos(a) * d, y = p[1] + Math.sin(a) * d, yon = a + Math.PI / 2 + (hash(j * 6.3) - .5) * .8, L = R * (.05 + hash(j * 8.9) * .08);
      const lam = Math.cos(a - ISIK_A) * d / p[2], gen = j % 6 === 0;
      c.lineWidth = gen ? lw * 2.4 : lw * .8;
      c.strokeStyle = gen ? rgbaYap(ac, .16) : j % 4 === 1 ? rgbaYap(og, .1) : rgbaYap(ac, .26 + Math.max(0, -lam) * .2);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(yon + .3) * L * .6, y + Math.sin(yon + .3) * L * .6, x + Math.cos(yon) * L, y + Math.sin(yon) * L); c.stroke();
    }
    c.fillStyle = rgbaYap(carp(G, .8, .78, .85), .05);   // keçe benekleri (α .05, minicik)
    const bk = Math.max(.7, R * .008);
    for (let j = 0; j < 140; j++) {
      const p = top[j % top.length], a = hash(j * 3.7 + tohum) * TAU, d = Math.sqrt(hash(j * 5.3 + tohum)) * p[2];
      c.fillRect(p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d, bk, bk);
    }
    c.globalCompositeOperation = 'source-over';
    // (6) dış kenarda kısa, kıvrık, sık lif tüyleri (öbeklerin örtmediği yerde); kovalara toplanıp tek vuruşla çizilir
    const nL = [30, 80, 130][li] + top.length * 4, kA = new Path2D(), kB = new Path2D();
    for (let j = 0; j < nL; j++) {
      const p = top[Math.floor(hash(j * 9.1 + tohum) * top.length)], a = hash(j * 4.3 + tohum) * TAU;
      const r0 = p[2] * (.9 + hash(j * 1.7) * .1), x0 = p[0] + Math.cos(a) * r0, y0 = p[1] + Math.sin(a) * r0;
      let ortu = false;
      for (const q2 of top) if (q2 !== p && Math.hypot(x0 - q2[0], y0 - q2[1]) < q2[2] * .9) { ortu = true; break; }
      if (ortu) continue;
      const kivrik = j % 6 === 2, L = R * (.03 + hash(j * 6.1) * .06) * uz * (kivrik ? 1.6 : 1), b = (hash(j * 2.2) - .5) * 1.6;
      const yon = a + (hash(j * 3.1) - .5) * .9, x1 = x0 + Math.cos(yon) * L, y1 = y0 + Math.sin(yon) * L;
      const yol = Math.cos(a - ISIK_A) > -.3 ? kA : kB;
      yol.moveTo(x0, y0);
      if (kivrik) yol.bezierCurveTo(x0 + Math.cos(yon + b) * L * .5, y0 + Math.sin(yon + b) * L * .5, x0 + Math.cos(yon - b) * L * .8, y0 + Math.sin(yon - b) * L * .8, x1, y1);
      else yol.quadraticCurveTo(x0 + Math.cos(yon + b) * L * .6, y0 + Math.sin(yon + b) * L * .6, x1, y1);
    }
    c.lineWidth = lw * .85;
    c.strokeStyle = rgbaYap(ac, .5); c.stroke(kA);
    c.strokeStyle = rgbaYap(AN, .36); c.stroke(kB);
    // dışta yumuşak tüy kenarı (arkaya çizilir: yalnız siluetin dışında görünür)
    c.globalCompositeOperation = 'destination-over';
    c.fillStyle = rgbaYap(AN, .12);
    c.beginPath(); for (const [x, y, r] of top) tutamYol(c, x, y, r * 1.08, x * .7 + y); c.fill();
    c.globalCompositeOperation = 'source-over';
  }
  const PAM = depo([48, 24, 6]);
  function pamukUret(renk, golge, li, toh, cekik) {
    const R0 = LOD_R[li], s = Math.ceil(R0 * 2.7) + 4, im = tuval(s, s), c = im.getContext('2d'), m = s / 2;
    im.yR = R0;
    c.translate(m, m);
    // farklı boylarda öbekler: ortada iri, kenara doğru küçülen (dış yarıçap ≈ R0, lifler biraz taşar)
    const n = 9 + Math.floor(hash(toh * 3 + 1) * 5), top = [];
    for (let j = 0; j < n; j++) {
      const a = (j + hash(j * 5 + toh * 17) * .8) / n * TAU * 1.618, u = j ? Math.sqrt(hash(j * 9 + toh * 3)) * .9 + .1 : 0, d = u * R0 * .5;
      top.push([Math.cos(a) * d * (cekik ? 1.18 : 1.06), Math.sin(a) * d * .84 - R0 * .03, R0 * (.54 - u * .26 + (hash(j * 13 + toh) - .5) * .14)]);
    }
    pamukTopla(c, top, rgbAl(renk), rgbAl(golge), 0, 0, R0, cekik, toh, -R0 * .1, R0 * .9, li);
    return im;
  }
  const PAMUK_VARS = { renk: '#fffaf2', golge: '#f3c9b8' };
  function pamukResmi(renk, golge, li, toh, cekik) {
    const ad = golge === PAMUK_VARS.golge ? renk : anah(renk, golge), i = li * 6 + toh * 2 + cekik;
    return depoAl(PAM, ad, i) || depoKoy(PAM, ad, i, { im: pamukUret(renk, golge, li, toh, cekik) }, li);
  }
  function pamuk(c, x, y, r, o) {
    if (!c || !(r > 0)) return;
    o = o || BOS;
    const renk = o.renk || PAMUK_VARS.renk, golge = o.golge || PAMUK_VARS.golge, toh = (((o.tohum | 0) % 3) + 3) % 3;
    const ck = kenet(o.cekik || 0, 0, 1), li = LOD_I[lodSec(r, o)], ga = c.globalAlpha;
    const ad = golge === PAMUK_VARS.golge ? renk : anah(renk, golge);
    for (let k = 0; k < 2; k++) {
      const a = k ? ck : 1 - ck;
      if (a <= .01) continue;
      let v = depoAl(PAM, ad, li * 6 + toh * 2 + k);
      if (!v && (anindaUret(li) || li === 0)) v = pamukResmi(renk, golge, li, toh, k);
      if (!v) {   // kuyruğa yaz (gölge rengi ve çekik hâliyle); o arada küçük 'k' kullanılır
        isitEkle('pamuk', renk, li, toh * 2 + k, golge);
        v = depoAl(PAM, ad, toh * 2 + k) || pamukResmi(renk, golge, 0, toh, k);
      }
      const im = v.im, sc = r / im.yR, w = im.width * sc, h = im.height * sc;
      c.globalAlpha = ga * a;
      c.drawImage(im, x - w / 2, y - h / 2, w, h);
    }
    c.globalAlpha = ga;
  }
  const BULUT = [];
  function bulutResmi(tur, cekik) {
    tur = kenet(tur | 0, 0, 2); cekik = cekik ? 1 : 0;
    const i = tur * 2 + cekik;
    if (BULUT[i]) return BULUT[i];
    // kümülüs pamuk: düz alt sıra küçük öbekler, ortada yükselen orta sıra, tepede 2–3 iri öbek (farklı boylar).
    // Bütün öbekler ve lifleri tuvalin içinde kalır (üst kenar ≥ 20 px boşluk). Çekikte öbekler biraz yana açılır.
    const im = tuval(420, 180), c = im.getContext('2d'), top = [], gx = cekik ? 1.05 : 1, X = x => 210 + (x - 210) * gx;
    const nA = 4 + (tur & 1), nO = 4 + (tur >> 1), nT = 2 + (tur === 1 ? 1 : 0);
    for (let j = 0; j < nA; j++) {   // düz alt
      const u = j / (nA - 1);
      top.push([X(76 + u * 268 + (hash(tur * 5 + j) - .5) * 16), 122 + hash(j * 7 + tur) * 4, 25 + hash(j * 3 + tur * 7) * 8 + Math.sin(u * Math.PI) * 4]);
    }
    for (let j = 0; j < nO; j++) {   // orta sıra: ortada yüksek, iki yana alçalan tepeler
      const u = j / (nO - 1), su = Math.sin(u * Math.PI);
      top.push([X(96 + u * 228 + (hash(tur * 9 + j) - .5) * 18), 112 - su * (18 + hash(tur * 9 + j * 2) * 10), 30 + su * 15 + hash(tur + j * 3) * 8]);
    }
    for (let j = 0; j < nT; j++) {   // tepe: iri öbekler
      const u = nT > 1 ? j / (nT - 1) : .5;
      top.push([X(158 + u * (nT > 2 ? 110 : 90) + (hash(tur * 3 + j) - .5) * 20), 84 + hash(j * 5 + tur) * 8 - (j === 1 && nT > 2 ? 6 : 0), 36 + hash(j + tur * 7) * 9]);
    }
    pamukTopla(c, top, [255, 251, 245], [244, 196, 178], 210, 100, 70, cekik, tur * 11 + 5, 70, 160, 2);
    return (BULUT[i] = im);
  }

  // ══════════ Örgü karoları (olc 2; bacaklarda gradyan yok; eni iw·sütun → dikişsiz) ══════════
  const KARO = new Map();
  // Stockinette V: her ilmek iki tombul eğik bacak (kapsül: uçları yuvarlak kalın vuruş; dikeyden ~27° eğik). Bacak başına
  // gölge (alt-sola kayık) + alt ton + ana ton (ışığa kayık) + ince ışık + iki ince büküm çizgisi; gradyan yok (ucuz).
  // Sıralar yukarıdan aşağı çizilir: alttaki V'nin bacak uçları üstteki V'nin sivri ucunu örter (iç içe geçmiş sütunlar).
  // Sütun araları koyu kanal. Her ilmekte ±%5 renk oynaması (benekli yün). Eni iw·sütun, boyu ih·sıra → dört yönde dikişsiz.
  function ilmekKaro(renk, o) {
    o = o || BOS;
    const iw = o.iw || 20, ih = o.ih || 16, su = o.sutun || 8, si = o.sira || 4, olc = o.olc || 2, toh = o.tohum | 0;
    const ad = anah(renk, 'i' + iw + ',' + ih + ',' + su + ',' + si + ',' + olc + ',' + toh);
    let im = KARO.get(ad);
    if (im) return im;
    // tuval tam piksel; içerik tuvali tam doldurur (kesirli ölçekte bile karo sınırında boş piksel sütunu = dikiş olmaz)
    const W = Math.max(1, Math.round(iw * su * olc)), H = Math.max(1, Math.round(ih * si * olc));
    im = tuval(W, H);
    const c = im.getContext('2d'), t = rgbIc(renk);
    c.scale(W / (iw * su), H / (ih * si));
    c.fillStyle = hexYap(carp(t.g, .8, .78, .88)); c.fillRect(0, 0, iw * su, ih * si);   // sütun araları koyu kanal
    c.lineCap = 'round';
    const bw = iw * .39, ux = iw * .33, uy = ih * .45, sx = -iw * .03, sy = ih * .06, eg = iw * .07;   // bacak eni; uç kayması; dış eğrilik
    const isik = rgbaYap(t.l, .55), bk = rgbaYap(carp(t.g, .8, .78, .86), .28), bl = rgbaYap(t.l, .18);
    const nk = (x0, y0, cx, cy, x1, y1, f) => { const u = 1 - f; return [u * u * x0 + 2 * u * f * cx + f * f * x1, u * u * y0 + 2 * u * f * cy + f * f * y1]; };
    for (let j = -1; j <= si; j++) for (let i = -1; i <= su; i++) {   // taşan sıra/sütunlar da çizilir → dört yönde dikişsiz
      const jj = ((j % si) + si) % si, ii = ((i % su) + su) % su, v = (hash(ii * 31 + jj * 17 + toh * 7) - .5) * .1;
      const col = carp(t.o, 1 + v, 1 + v, 1 + v), x = i * iw + iw / 2, y = j * ih + ih / 2;
      const koyu = hexYap(carp(col, .74, .72, .82)), alt = hexYap(carp(col, .88, .87, .92)), ana = hexYap(col);
      for (const yan of [-1, 1]) {
        // bacak: üst dış uçtan alt ortaya hafif dışa kavisli tombul iplik (düz hap gibi değil)
        const x0 = x + yan * ux, y0 = y - uy, x1 = x + yan * iw * .03, y1 = y + uy;
        const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), tx = dx / L, ty = dy / L, nx = -ty * yan, ny = tx * yan;
        const cx = (x0 + x1) / 2 - nx * eg, cy = (y0 + y1) / 2 - ny * eg;   // kavis dışa (V'nin dışına) doğru
        const vur = (ox, oy, renk, en) => { c.strokeStyle = renk; c.lineWidth = en; c.beginPath(); c.moveTo(x0 + ox, y0 + oy); c.quadraticCurveTo(cx + ox, cy + oy, x1 + ox, y1 + oy); c.stroke(); };
        vur(sx, sy, koyu, bw * 1.14);                               // gölge (alt-sola kayık)
        vur(0, 0, alt, bw);                                          // alt ton
        vur(iw * .025, -ih * .025, ana, bw * .66);                   // ana ton (ışığa doğru kayık)
        c.strokeStyle = bk; c.lineWidth = Math.max(.45, iw * .03);  // büküm: bacağı eğik kesen iki ince çizgi
        c.beginPath();
        for (const f of [.36, .68]) {
          const [px, py] = nk(x0, y0, cx, cy, x1, y1, f);
          c.moveTo(px - nx * bw * .4 - tx * bw * .22, py - ny * bw * .4 - ty * bw * .22); c.lineTo(px + nx * bw * .4 + tx * bw * .22, py + ny * bw * .4 + ty * bw * .22);
        }
        c.stroke();
        c.strokeStyle = bl; c.lineWidth = Math.max(.45, iw * .025);
        c.beginPath();
        for (const f of [.42, .74]) {
          const [px, py] = nk(x0, y0, cx, cy, x1, y1, f);
          c.moveTo(px - nx * bw * .34 - tx * bw * .2, py - ny * bw * .34 - ty * bw * .2); c.lineTo(px + nx * bw * .34 + tx * bw * .2, py + ny * bw * .34 + ty * bw * .2);
        }
        c.stroke();
        const hx = (yan > 0 ? 1 : .55) * iw * .06, hy = -ih * .05;   // sağ üst ışık (sağ bacakta daha çok), kavisi izler
        const [ax, ay] = nk(x0, y0, cx, cy, x1, y1, .14), [mx, my] = nk(x0, y0, cx, cy, x1, y1, .38), [bx, by] = nk(x0, y0, cx, cy, x1, y1, .62);
        c.strokeStyle = isik; c.lineWidth = Math.max(.5, bw * .24);
        c.beginPath(); c.moveTo(ax + hx, ay + hy); c.quadraticCurveTo(mx * 2 - (ax + bx) / 2 + hx, my * 2 - (ay + by) / 2 + hy, bx + hx, by + hy); c.stroke();
      }
    }
    im.olc = olc; im.iw = iw; im.ih = ih;
    KARO.set(ad, im);
    return im;
  }
  // Ribana: kabarık dikey sütunlar (içinde küçük V'ler, yuvarlanmış kenar: solda gölge sağda ışık) + aradaki ters ilmek oluğu
  function ribanaKaro(renk, o) {
    o = o || BOS;
    const w = o.w || 8, h = o.h || 24, su = o.sutun || 6, olc = o.olc || 2, toh = o.tohum | 0, p = w * 1.45;
    const ad = anah(renk, 'r' + w + ',' + h + ',' + su + ',' + olc + ',' + toh);
    let im = KARO.get(ad);
    if (im) return im;
    const W = Math.max(1, Math.round(p * su * olc)), H = Math.max(1, Math.round(h * olc));   // tam piksel, dikişsiz
    im = tuval(W, H);
    const c = im.getContext('2d'), t = rgbIc(renk);
    c.scale(W / (p * su), H / h);
    c.fillStyle = hexYap(carp(t.g, .86, .84, .92)); c.fillRect(0, 0, p * su, h);   // ters ilmek oluğu
    const adim = w * 1.1, n = Math.max(1, Math.round(h / adim)), dy = h / n, og = p - w;
    c.fillStyle = rgbaYap(t.k, .32);   // oluktaki küçük ters ilmek tümsekleri (hafif)
    for (let i = 0; i < su; i++) for (let k = 0; k < n; k++) { c.beginPath(); c.ellipse(i * p + og * .25, k * dy + dy * .5, og * .32, dy * .22, 0, 0, TAU); c.fill(); }
    c.lineCap = 'round';
    for (let i = 0; i < su; i++) {
      const v = (hash(i * 13 + toh * 5) - .5) * .1, col = carp(t.o, 1 + v, 1 + v, 1 + v), x = i * p + og / 2;
      c.fillStyle = hexYap(carp(col, .88, .86, .92)); c.fillRect(x, 0, w, h);                       // sütun (kenarı gölgede)
      c.fillStyle = hexYap(col); c.fillRect(x + w * .14, 0, w * .76, h);                             // tombul orta
      c.fillStyle = rgbaYap(karis(col, t.l, .5), .7); c.fillRect(x + w * .62, 0, w * .16, h);       // sağda ışık
      c.fillStyle = rgbaYap(t.g, .4); c.fillRect(x, 0, w * .1, h);                                   // solda gölge
      for (let k = 0; k < n; k++) {   // sütundaki küçük V'ler: iki kısa tombul bacak
        const y = k * dy, vv = (hash(i * 7 + k * 3 + toh) - .5) * .08, cc = hexYap(carp(col, 1.03 + vv, 1.03 + vv, 1.02 + vv));
        c.strokeStyle = rgbaYap(t.g, .4); c.lineWidth = w * .32;
        c.beginPath(); c.moveTo(x + w * .24, y + dy * .18); c.lineTo(x + w * .5, y + dy * .78); c.lineTo(x + w * .76, y + dy * .18); c.stroke();
        c.strokeStyle = cc; c.lineWidth = w * .22;
        c.beginPath(); c.moveTo(x + w * .26, y + dy * .14); c.lineTo(x + w * .5, y + dy * .7); c.lineTo(x + w * .74, y + dy * .14); c.stroke();
      }
    }
    im.olc = olc; im.pw = p;
    KARO.set(ad, im);
    return im;
  }
  function ipKaro(renk) {   // 6×6 birim: 45° iki tonlu bükümlü desen (her kat koyu kenar + orta + ince ışık)
    const ad = anah(renk, 'ip');
    let im = KARO.get(ad);
    if (im) return im;
    const B = 6, olc = 4;
    im = tuval(B * olc, B * olc);
    const c = im.getContext('2d'), t = rgbIc(renk);
    c.scale(olc, olc);
    c.fillStyle = hexYap(t.o); c.fillRect(0, 0, B, B);
    c.fillStyle = hexYap(carp(t.k, .97, .96, 1));
    for (let i = -2; i <= 2; i++) { const x = i * B; c.beginPath(); c.moveTo(x, B); c.lineTo(x + B * .5, B); c.lineTo(x + B * 1.5, 0); c.lineTo(x + B, 0); c.closePath(); c.fill(); }
    c.lineCap = 'butt';
    c.strokeStyle = rgbaYap(t.g, .35); c.lineWidth = .45;
    for (let i = -2; i <= 2; i++) { const x = i * B; c.beginPath(); c.moveTo(x, B); c.lineTo(x + B, 0); c.stroke(); }
    c.strokeStyle = rgbaYap(t.l, .5); c.lineWidth = .55;
    for (let i = -2; i <= 2; i++) { const x = i * B + B * .72; c.beginPath(); c.moveTo(x, B); c.lineTo(x + B, 0); c.stroke(); }
    im.olc = olc;
    KARO.set(ad, im);
    return im;
  }
  const DESEN = new WeakMap();   // bağlam → (renk → pattern)
  function ipDesen(c, renk) {
    let m = DESEN.get(c);
    if (!m) { m = new Map(); DESEN.set(c, m); }
    let p = m.get(renk);
    if (p !== undefined) return p;
    try {
      const im = ipKaro(renk);
      p = c.createPattern(im, 'repeat');
      if (p && p.setTransform && typeof DOMMatrix === 'function') p.setTransform(new DOMMatrix([1 / im.olc, 0, 0, 1 / im.olc, 0, 0]));
    } catch (e) { p = null; }
    m.set(renk, p);
    return p;
  }

  // ══════════ Bükümlü ip ve lif tutamı ══════════
  // Burgu: ikinci derece eğri boyunca ipe göre eğik kısa çizgiler (açık yola eklenir; beginPath/stroke çağırana ait).
  // Aralık ≈ ip kalınlığı; kay: çizgileri eğri boyunca öne kaydırır (açık eşi için).
  function burguEkle(c, x0, y0, cx, cy, x1, y1, k, kay) {
    const ax = cx - x0, ay = cy - y0, bx = x1 - cx, by = y1 - cy;
    const L = (2 * Math.hypot(x1 - x0, y1 - y0) + Math.hypot(ax, ay) + Math.hypot(bx, by)) / 3;
    const n = Math.min(400, Math.max(1, Math.round(L / (k * 1.05)))), h = k * .3, e = k * .3;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, u = 1 - t;
      let tx = u * ax + t * bx, ty = u * ay + t * by;
      const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const px = u * u * x0 + 2 * u * t * cx + t * t * x1 + tx * kay, py = u * u * y0 + 2 * u * t * cy + t * t * y1 + ty * kay;
      c.moveTo(px + ty * h - tx * e, py - tx * h - ty * e); c.lineTo(px - ty * h + tx * e, py + tx * h + ty * e);
    }
  }
  // Bükümlü ip: koyu alt vuruş + orta vuruş + burgu + ince açık çizgi (neon ray değil). Burgu: ip ekranda kalınsa
  // (≥ 2,5 px) eğri boyunca ipe göre eğik kısa koyu/açık çift çizgi (her yönde doğru okunur); inceyse 45° desen.
  // Karede nesne üretmez (yol doğrudan bağlama çizilir).
  function ip(c, x0, y0, cx, cy, x1, y1, kalin, renk, o) {
    if (!c) return;
    o = o || BOS;
    const P = palet(renk), ga = c.globalAlpha, al = o.alfa == null ? 1 : o.alfa, k = Math.max(.5, kalin || 2);
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1);
    c.globalAlpha = ga * al * .6; c.strokeStyle = P.g; c.lineWidth = k; c.stroke();            // koyu alt vuruş
    const ekr = k * (typeof S === 'number' && S > 0 ? S : 1), burgu = o.desen !== false && ekr >= 2.5;
    const d = o.desen === false || burgu ? null : ipDesen(c, renk);
    c.globalAlpha = ga * al; c.strokeStyle = d || P.o; c.lineWidth = k * .72; c.stroke();     // orta (ince ipte desenli)
    if (burgu) {   // önce koyu, sonra biraz ilerisinde açık eğik çizgiler
      c.beginPath(); burguEkle(c, x0, y0, cx, cy, x1, y1, k, 0);
      c.globalAlpha = ga * al * .5; c.strokeStyle = P.g; c.lineWidth = k * .14; c.stroke();
      c.beginPath(); burguEkle(c, x0, y0, cx, cy, x1, y1, k, k * .2);
      c.globalAlpha = ga * al * .42; c.strokeStyle = P.a; c.lineWidth = k * .11; c.stroke();
    }
    const ox = ISIK[0] * k * .14, oy = ISIK[1] * k * .14;
    c.beginPath(); c.moveTo(x0 + ox, y0 + oy); c.quadraticCurveTo(cx + ox, cy + oy, x1 + ox, y1 + oy);
    c.globalAlpha = ga * al * .6; c.strokeStyle = P.l; c.lineWidth = Math.max(.4, k * .2); c.stroke();   // ince açık çizgi
    c.globalAlpha = ga;
  }
  const LIF = new Map();
  // 48×48 lif tutamı (pamuk tüyü / lif pofu): yumuşak küçük öz + bir yana savrulmuş, kıvrık, farklı boyda ince lifler
  // (yıldız/ışıltı gibi simetrik değil; havada süzülen pamuk teli gibi).
  function lifResmi(renk) {
    let im = LIF.get(renk);
    if (im) return im;
    im = tuval(48, 48);
    const c = im.getContext('2d'), t = rgbIc(renk);
    c.translate(24, 24); c.lineCap = 'round';
    const q = c.createRadialGradient(-1, 1, 0, -1, 1, 6.5);
    q.addColorStop(0, rgbaYap(t.a, .55)); q.addColorStop(.6, rgbaYap(t.a, .22)); q.addColorStop(1, rgbaYap(t.a, 0));
    c.fillStyle = q; c.beginPath(); c.arc(-1, 1, 6.5, 0, TAU); c.fill();
    for (let j = 0; j < 16; j++) {
      const a = -2.4 + (j + hash(j * 3.3) * .7) / 16 * 4.2, L = 7 + hash(j * 5.9) * 14 * (j % 4 ? 1 : .55), b = (hash(j * 7.7) - .5) * 1.6;
      const x0 = -1 + Math.cos(a) * 1.5, y0 = 1 + Math.sin(a) * 1.5;
      c.strokeStyle = rgbaYap(j % 3 ? t.l : t.a, j % 3 ? .7 : .45); c.lineWidth = .6 + hash(j * 2.1) * .6;
      c.beginPath(); c.moveTo(x0, y0);
      c.bezierCurveTo(x0 + Math.cos(a + b) * L * .35, y0 + Math.sin(a + b) * L * .35, x0 + Math.cos(a - b * .6) * L * .7, y0 + Math.sin(a - b * .6) * L * .7, x0 + Math.cos(a + b * .25) * L, y0 + Math.sin(a + b * .25) * L);
      c.stroke();
    }
    im.yR = 20;
    LIF.set(renk, im);
    return im;
  }
  function lifTutam(c, x, y, r, renk, a) {
    if (!c || !(r > 0)) return;
    const im = lifResmi(renk), ga = c.globalAlpha, s = r / im.yR;
    c.globalAlpha = ga * (a == null ? 1 : a);
    c.drawImage(im, x - 24 * s, y - 24 * s, 48 * s, 48 * s);
    c.globalAlpha = ga;
  }

  // ══════════ Parçacık: 48'lik sabit havuz (dünya koordinatı; lif tutamı + minik pamuk) ══════════
  const HAVUZ = [];
  for (let i = 0; i < 48; i++) HAVUZ.push({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, omur: 1, r: 4, don: 0, vd: 0, renk: '#fffaf2', tur: 0 });
  const POF_T = [-1e9, -1e9, -1e9];   // son üç olayın zamanı (saniyede ≤ 3 olay)
  let pofSira = 0, sonAdim = -1e9, pSaat = 0;
  const PAMUK_O = { renk: '#fffaf2', golge: '#f3c9b8', tohum: 0, cekik: 0, lod: 'k' };
  function pof(x, y, renk, n, guc) {
    const t = simdi();
    n = kenet(n == null ? 6 : n | 0, 0, 12);
    if (t - POF_T[0] < 1000) n = Math.min(n, 3);   // saniyede üçten çok olayda küçült
    POF_T[0] = POF_T[1]; POF_T[1] = POF_T[2]; POF_T[2] = t;
    guc = guc == null ? 1 : guc;
    renk = typeof renk === 'string' ? renk : '#fffaf2';
    for (let k = 0; k < n; k++) {
      let p = null, en = null;
      for (const q of HAVUZ) { if (!q.on) { p = q; break; } if (!en || q.t / q.omur > en.t / en.omur) en = q; }
      p = p || en;   // havuz doluysa en yaşlısı
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = (60 + Math.random() * 90) * guc;
      p.on = true; p.x = x + (Math.random() - .5) * 8; p.y = y + (Math.random() - .5) * 8;
      p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; p.t = 0; p.omur = .7 + Math.random() * .6;
      p.r = 3.5 + Math.random() * 4; p.don = Math.random() * TAU; p.vd = (Math.random() - .5) * 4;
      p.renk = renk; p.tur = (pofSira++ + k) % 3 === 2 ? 1 : 0;   // üçte biri minik pamuk
    }
  }
  function parcacikAdim(dt) {
    const t = simdi();
    if (t - sonAdim < 3) return;   // aynı karede ikinci çağrı
    sonAdim = t;
    dt = kenet(+dt || 0, 0, .05);
    pSaat += dt;
    const sur = Math.max(0, 1 - 2.2 * dt), rz = ruzgar(pSaat) * 18;   // tüyler ortak rüzgârla sürüklenir
    for (const p of HAVUZ) {
      if (!p.on) continue;
      p.t += dt;
      if (p.t >= p.omur) { p.on = false; continue; }
      p.vx = p.vx * sur + (rz + Math.sin(p.t * 5 + p.don) * 14) * dt; p.vy = p.vy * sur + 36 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.don += p.vd * dt;
    }
  }
  let sonCiz = -1e9, sonCizC = null;
  function parcacikCiz(c) {
    if (!c) return;
    const tc = simdi();
    if (c === sonCizC && tc - sonCiz < 3) return;   // aynı karede aynı bağlama ikinci çizim (iki çağıran varsa çift görünmesin)
    sonCiz = tc; sonCizC = c;
    const ga = c.globalAlpha, kx = typeof cam === 'object' && cam ? cam.x : null, vw = typeof VW === 'number' ? VW : 2000;
    for (const p of HAVUZ) {
      if (!p.on) continue;
      if (kx !== null && (p.x < kx - 400 || p.x > kx + vw + 400)) continue;
      const u = p.t / p.omur, a = 1 - u * u, r = p.r * (1 + u * .5);
      if (p.tur === 1) { PAMUK_O.renk = p.renk; c.globalAlpha = ga * a; pamuk(c, p.x, p.y, r * .8, PAMUK_O); }
      else lifTutam(c, p.x, p.y, r, p.renk, a);
    }
    c.globalAlpha = ga;
  }

  // ══════════ Isıtma kuyruğu: karede ≤ 1 iş ('b' yumak iki işe bölünür) ══════════
  const KUYRUK = [];
  // pamuk işinde toh = tohum·2 + çekik (0..5) ve golge ayrıca taşınır
  const pamAd = (renk, golge) => !golge || golge === PAMUK_VARS.golge ? renk : anah(renk, golge);
  function hazirMi(tur, renk, li, toh, golge) {
    if (tur === 'yumak') return !!yumakHazir(renk, li, toh);
    if (tur === 'ponpon') return !!ponponHazir(renk, li);
    if (tur === 'pamuk') return !!depoAl(PAM, pamAd(renk, golge), li * 6 + toh);
    if (tur === 'bulut') return !!BULUT[kenet(renk | 0, 0, 2) * 2];
    if (tur === 'lif') return LIF.has(renk);
    return true;
  }
  function isitEkle(tur, renk, li, toh, golge) {
    golge = golge || null;
    if (hazirMi(tur, renk, li, toh, golge)) return;
    for (const q of KUYRUK) if (q.tur === tur && q.renk === renk && q.li === li && q.toh === toh && q.golge === golge) return;
    KUYRUK.push({ tur, renk, li, toh, golge, adim: 0 });
  }
  function isitIste(is) {
    if (!Array.isArray(is) || !is.length) return;
    if (Array.isArray(is[0])) { for (const j of is) isitIste(j); return; }
    const li = LOD_I[is[2]] !== undefined ? LOD_I[is[2]] : 1, toh = ((((is[3] | 0) % 3) + 3) % 3);
    if (is[0] === 'pamuk') isitEkle('pamuk', is[1] || PAMUK_VARS.renk, li, toh * 2);
    else isitEkle(is[0], is[0] === 'bulut' ? (is[1] | 0) : is[1], li, toh);
  }
  function isYap(q) {   // true → iş bitti
    if (hazirMi(q.tur, q.renk, q.li, q.toh, q.golge)) return true;
    if (q.tur === 'yumak') {
      if (q.li === 2 && q.adim === 0) {   // 1. yarı: govde + sarim
        let yr = YARIM.get(q.renk);
        if (!yr) { yr = []; YARIM.set(q.renk, yr); }
        if (!yr[q.toh]) yr[q.toh] = yumakIlk(q.renk, 2, q.toh);
        q.adim = 1;
        return false;
      }
      yumakResmi(q.renk, ['k', 'o', 'b'][q.li], q.toh);   // 2. yarı (hale) ya da küçük LOD tek seferde
      return true;
    }
    if (q.tur === 'ponpon') { ponponResmi(q.renk, ['k', 'o', 'b'][q.li]); return true; }
    if (q.tur === 'pamuk') { pamukResmi(q.renk, q.golge || PAMUK_VARS.golge, q.li, q.toh >> 1, q.toh & 1); return true; }
    if (q.tur === 'bulut') { bulutResmi(q.renk, 0); return true; }
    if (q.tur === 'lif') { lifResmi(q.renk); return true; }
    return true;
  }
  function isit() {
    sonIsit = simdi();
    while (KUYRUK.length && KUYRUK[0].adim === 0 && hazirMi(KUYRUK[0].tur, KUYRUK[0].renk, KUYRUK[0].li, KUYRUK[0].toh, KUYRUK[0].golge)) KUYRUK.shift();   // arada hazır olanlar iş sayılmaz
    const q = KUYRUK[0];
    if (!q) return true;
    try { if (isYap(q)) KUYRUK.shift(); } catch (e) { KUYRUK.shift(); }
    return KUYRUK.length === 0;
  }

  window.YD15 = {
    surum: 1, ISIK, ruzgar, palet,
    yumak, yumakResmi, ponpon, ponponResmi, pamuk, bulutResmi,
    ilmekKaro, ribanaKaro, ipKaro, ipDesen, ip, lifTutam,
    pof, parcacikAdim, parcacikCiz,
    isitIste, isit,
    // test/ölçüm için (oyun mantığı kullanmaz)
    _durum() {
      let p = 0, px = 0;
      for (const q of HAVUZ) if (q.on) p++;
      YUM.m.forEach(a => { for (const Y of a) if (Y) px += alan(Y.govde) + alan(Y.sarim) + alan(Y.hale) + alan(Y._isik); });
      PON.m.forEach(a => { for (const v of a) if (v) px += alan(v.im) + alan(v.im.hale); });
      PAM.m.forEach(a => { for (const v of a) if (v) px += alan(v.im); });
      KARO.forEach(im => { px += alan(im); });
      for (const im of BULUT) px += alan(im);
      return { yumak: YUM.say.slice(), ponpon: PON.say.slice(), pamuk: PAM.say.slice(), karo: KARO.size, kuyruk: KUYRUK.length, parcacik: p,
        mb: +(px / 1048576).toFixed(1), bayt_mb: +(BAYT_TOP / 1048576).toFixed(1), is: KUYRUK.slice(0, 6).map(q => q.tur + ' ' + q.renk + ' ' + q.li + ' ' + q.toh + ' ' + q.adim) };
    }
  };
})();
