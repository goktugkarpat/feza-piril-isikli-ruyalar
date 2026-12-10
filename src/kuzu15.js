/* kuzu15.js — Bölüm 15 (Babaannemin Yün Ülkesi), Durak 4: Kuzu Çayırı (sütun 470–720). Sahibi: b15-kuzu.
   Çayırda dört PAMUK kuzu var (ebeveynin isteği: "kuzular daha pamuk gibi görünsün"). Yünleri üst üste binen, farklı boylarda yumuşak
   pamuk öbeklerinden oluşur: her öbek içten aydınlık (sağ üstten yumuşak ışık), altı ılık gölgeli, kenarında yarı saydam lif hâlesi var;
   renkli kuzular pastel ama yine pamuk dokulu. Öbekler yürürken hafif zıplayıp esner, inişte yaylanır, okşarken titrer, dokununca "pof"
   diye kabarıp tüy saçar. Öbek resimleri renk başına önbellekte (3 boy × 2 ton × 2 biçim); karede yalnız drawImage. Yüz ve bacaklar net.
   Dört kuzu, hep aynı sırada; her birinin bir huyu var:
     0 gıdıkçı (somon)      okşanınca kıkırdar, sırt üstü yuvarlanıp bacaklarını havada sallar, sonra yuvarlanarak kalkar.
     1 uykucu (hardal)      uyur; horladıkça burnunda bir balon şişip söner (arada kendiliğinden "pıt" patlar). Dokununca balon patlar,
                            kuzu tek gözünü açar ve esner.
     2 hapşırıkçı (nane)    Feza yaklaşınca ve okşanırken hapşırır: yünü iki kat pofurlar, birkaç tüy 4 sn Feza'nın başında kalır.
     3 saklambaççı (lavanta) ponpon çalının arkasında saklanır (yalnız kulak uçları görünür); Feza 200 birim yaklaşınca fırlayıp meler.
                            Dokununca yine saklanmaya çalışır: büzülüp başını yününe gömer ama yünü taşar.
   KURAL 2 (sıra hiç değişmez: kuzular → Babaanne → Feza → Bilbo; "arkadan/derinlikten geçme" YOK): kuzu kimsenin içinden geçmez.
   Grup (en önde Bilbo) yaklaşınca öndeki kuzu, herkesin BAŞININ ÜSTÜNDEN kocaman bir pamuk sıçrayışıyla atlayıp Babaanne'nin
   arkasına konar (yay yüksekliği yoldaki her karakterin boyuna göre hesaplanır; ayakları başlarının üstünden geçer).
   Babaanne'nin solundaki bütün kuzular tek bir sıradır: birbirini geçmezler (gerekirse üstünden atlarlar); zıplama düğmesinin ekran
   aralığına konmazlar (sıra düğmenin solundan sürer, düğmenin altına kalan otlayan kuzu düğmenin üstünden sola hoplar).
   Okşama: parmakla sürt (tek dokunuş da küçük ilerleme). Yünden spiral bir iplik çekilir, kuzunun yanında dönen ve BÜYÜYEN yumağa sarılır
   (r 0 → 40, "vızz" sesi yükseldikçe incelir); kuzu topaç gibi dönerek incelir, yolda pofuduk bir yün yığını kalır (üstüne zıplayınca
   "pof", Feza yükselir). Kırpılan kuzu "brrr" titrer; Babaanne yay çizen minik örgü bere atar, bere "pof" oturur, kuzu hoplar.
   Yumak Babaanne'nin sepetine uçar (V15.sepet, BABAANNE15.sepetHop). Peşteki kuzular: Feza zıplayınca .12 sn arayla yerlerinde zıplar
   (her biri bir nota; çift zıplamada takla); dokununca tepki merdiveni (1 küçük hop … 3 koro … 5 hep birlikte takla; tepki15 çağırır).
   Balon: her kuzu minik bir ponpon balona tutunup sepetin SOLUNDA uçurtma kuyruğu gibi süzülür; inişte Babaanne'nin arkasına konar.
   Final ('yunFinalBasla'): peşteki kuzular Babaanne'nin solunda kıvrılıp uyur (KUZU15.finalde = true → final15 yedek kuzu çizmez).
   Çayır kapı değildir; hiç dokunulmazsa ~20 sn sonra Pırıl bir kuzuyu bir kez gösterir.
   Ortak çizim: window.kuzu15Ciz(c, x, y, olcek, t, o) — saf çizim; (x,y) = ayakların orta noktası (zemin); o:
     yun 0..1, renk 0..3, poz 'dur'|'yuru'|'uyu'|'zipla'|'mele', bak -1..1 (0 önden; kâğıt gibi ayna çevirme YOK), arka (sırtı dönük),
     yon (bak yoksa), keyif 0..1, ez -1..1 (ezilme + / uzama -), egik, gozKapa, agizAc, utangac, tekGoz, kulak, don (gövde dönüşü),
     ponpon 0..1 (tutunduğu ponpon balon), faz,
     cila: pof (öbekler kabarır), jig (öbek yayı: + öbekler aşağı ve yana), titre 0..1, yunDon (yalnız yün döner), sirt 0..2 (sırt üstü
     yuvarlanma: 1 sırt üstü, 2 tam tur), takla 0..1, bere (renk no 0..3 ya da '#rrggbb'), balon 0..1 (burunda horlama balonu),
     esne 0..1, sakla 0..1 (büzülüp başını yününe gömer).
   SES15 (yeni Pırıl cümleleri; ses.js'e b15-koord ekler, kayıt yoksa sessizce geçer):
     p_yn_kuzu_gidik  "Kuzu gıdıklanıyor! Ne komik!"
     p_yn_kuzu_saklan "Bir kuzu saklandı. Nerede acaba?"
     p_yn_kuzu_bere   "Babaanne kuzuya bere ördü!"
     p_yn_kuzu_zipla  "Sen zıplayınca kuzular da zıplıyor!"
     p_yn_kuzu_atla   "Hoppala! Kuzu hepimizin üstünden atladı!"
     p_yn_kuzu_yastik "Yün yığınına zıpla, pof pof!"
   Kalıp: kar.js karYavru (takip) ve kuzu.js; onlara dokunulmadı. */
'use strict';

// ══════════════ ORTAK ÇİZİM (saf işlev) ══════════════
// Yün renkleri: somon, hardal, nane, lavanta (dünyanın tepe renkleriyle aynı aile)
const KZ15_RENK = [
  { ad: 'somon',   koyu: '#d27f6c', orta: '#f4a995', acik: '#ffd9cc', yumak: '#f19580' },
  { ad: 'hardal',  koyu: '#c39a3f', orta: '#e9c56a', acik: '#fbebb8', yumak: '#e6b84f' },
  { ad: 'nane',    koyu: '#6fae94', orta: '#a3d9c0', acik: '#dcf4e8', yumak: '#86c9aa' },
  { ad: 'lavanta', koyu: '#9a84c4', orta: '#c4b0e2', acik: '#ece4f8', yumak: '#b39cdc' }
];
const KZ15_YUZ = '#fff1e2', KZ15_YUZ_G = '#e8cdb8', KZ15_BACAK = '#8a6f66', KZ15_TOYNAK = '#5e4943', KZ15_GOZ = '#3a2a2c';
const KZ15_TAU = Math.PI * 2, KZ15_ISIK = [.62, -.78], KZ15_ISIK_A = Math.atan2(-.78, .62);
const KZ15_BOS = {}, KZ15_YANX = [-1, -.45, .45, 1];

function kz15Hash(n) { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); }
function kz15Rgb(h) { const n = parseInt(h.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
// İki onaltılık rengi karıştır → '#rrggbb' (yalnız yüklemede ve önbellek üretiminde; karede renk dizesi kurulmaz)
function kz15Mix(a, b, t) {
  const A = kz15Rgb(a), B = kz15Rgb(b), k = Math.max(0, Math.min(1, t)), v = i => Math.round(A[i] + (B[i] - A[i]) * k);
  return '#' + ((1 << 24) | (v(0) << 16) | (v(1) << 8) | v(2)).toString(16).slice(1);
}
function kz15Rgba(h, a) { const c = kz15Rgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

// Pamuk paleti: renk başına iki ton (0 aydınlık öbek, 1 gölgeli öbek: alttakiler ve arkadakiler) + öbek araları (oyuk) dolgusu.
// "İçten aydınlık": orta beyaz-krem, kenara doğru ılık ve doygun (pamuk ışığı içinde dağıtır, kenar hafif renklenir).
const KZ15_PAMUK = KZ15_RENK.map(R => {
  const krem = '#fff8ee', an = kz15Mix(R.orta, krem, .5);
  return {
    t: [
      { ac: kz15Mix(R.acik, '#ffffff', .62), an, ke: kz15Mix(R.orta, R.koyu, .18), go: kz15Mix(R.koyu, R.orta, .3), lif: kz15Mix(R.acik, '#ffffff', .78) },
      { ac: kz15Mix(an, '#ffffff', .3), an: kz15Mix(kz15Mix(R.orta, R.koyu, .14), krem, .3), ke: kz15Mix(R.orta, R.koyu, .42), go: kz15Mix(R.koyu, '#5a4050', .2), lif: kz15Mix(R.acik, '#ffffff', .45) }
    ],
    alt: kz15Mix(R.koyu, R.orta, .45),     // öbeklerin arasından görünen gölgeli oyuk
    yedek: an,                             // önbellek o karede yetişmezse düz daire
    tuy: kz15Mix(R.acik, '#ffffff', .55)   // uçuşan tüy (lif tutamı) rengi
  };
});

// Tutam tutam kenarlı daire yolu (kusursuz daire köpük gibi durur; pamuk kenarı hafif dalgalı)
function kz15TutamYol(c, x, y, r, toh, n) {
  const X = [], Y = [];
  for (let k = 0; k < n; k++) {
    const a = k / n * KZ15_TAU, rr = r * (1 + (k % 2 ? -.03 : .03) + (kz15Hash(toh * 3.7 + k * 1.9) - .5) * .07);
    X.push(x + Math.cos(a) * rr); Y.push(y + Math.sin(a) * rr);
  }
  c.moveTo((X[n - 1] + X[0]) / 2, (Y[n - 1] + Y[0]) / 2);
  for (let k = 0; k < n; k++) { const j = (k + 1) % n; c.quadraticCurveTo(X[k], Y[k], (X[k] + X[j]) / 2, (Y[k] + Y[j]) / 2); }
  c.closePath();
}

// Tek pamuk öbeği önbelleği (bir kez çizilir): içten aydınlık gövde + alt-sol gölge + minik tümsekler (öbek içinde öbek) +
// iç lif dokusu + keçe benekleri + kenardan taşan kıvrık lifler + dışta yumuşak tüy hâlesi. Mat: parlak benek YOK.
const KZ15_OBEK_R = [13, 26, 46];   // öbeğin önbellekteki yarıçapı (px): küçük / orta / büyük
function kz15ObekUret(ri, li, ton, bic) {
  const R = KZ15_OBEK_R[li], s = Math.ceil(R * 2.9) + 2, m = s / 2, p = KZ15_PAMUK[ri].t[ton];
  const im = document.createElement('canvas'); im.width = im.height = s; im.yR = R;
  const c = im.getContext('2d'), toh = ri * 7.3 + li * 3.1 + ton * 13.7 + bic * 29.9 + 1, lw = Math.max(.6, R * .028);
  c.translate(m, m); c.lineCap = 'round';
  const lx = KZ15_ISIK[0] * R * .3, ly = KZ15_ISIK[1] * R * .3;
  let q = c.createRadialGradient(lx, ly, R * .04, lx * .25, ly * .25, R * 1.06);
  q.addColorStop(0, p.ac); q.addColorStop(.42, p.an); q.addColorStop(.8, p.ke); q.addColorStop(1, p.go);
  c.fillStyle = q; c.beginPath(); kz15TutamYol(c, 0, 0, R, toh, 18 + bic * 4); c.fill();
  c.globalCompositeOperation = 'source-atop';
  q = c.createLinearGradient(R * .3, -R * .3, -R * .4, R);   // alt-sol yumuşak gölge (siluetin içinde)
  q.addColorStop(0, kz15Rgba(p.go, 0)); q.addColorStop(1, kz15Rgba(p.go, .34));
  c.fillStyle = q; c.fillRect(-R * 1.5, -R * 1.5, R * 3, R * 3);
  const nT = 3 + bic + (li ? 1 : 0);   // minik tümsekler: üstünde yumuşak ışık, altında hafif oyuk
  for (let j = 0; j < nT; j++) {
    const a = -2.5 + kz15Hash(toh + j * 3.1) * 3.2, d = R * (.22 + kz15Hash(toh + j * 5.3) * .42), tr = R * (.26 + kz15Hash(toh + j * 7.7) * .2);
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    q = c.createRadialGradient(x - tr * .15, y + tr * .62, tr * .1, x, y + tr * .45, tr * 1.05);
    q.addColorStop(0, kz15Rgba(p.go, .2)); q.addColorStop(1, kz15Rgba(p.go, 0));
    c.fillStyle = q; c.beginPath(); c.arc(x, y + tr * .45, tr * 1.05, 0, KZ15_TAU); c.fill();
    q = c.createRadialGradient(x + KZ15_ISIK[0] * tr * .3, y + KZ15_ISIK[1] * tr * .3, 0, x, y, tr);
    q.addColorStop(0, kz15Rgba(p.ac, .8)); q.addColorStop(.55, kz15Rgba(p.ac, .28)); q.addColorStop(1, kz15Rgba(p.ac, 0));
    c.fillStyle = q; c.beginPath(); c.arc(x, y, tr, 0, KZ15_TAU); c.fill();
  }
  c.lineWidth = lw * .75;   // iç lif dokusu: öbeğin çevresince kıvrılan ince lifler
  const nI = Math.round(10 + R * 2);
  for (let j = 0; j < nI; j++) {
    const a = kz15Hash(toh * 2 + j * 3.9) * KZ15_TAU, d = Math.sqrt(kz15Hash(toh + j * 5.7)) * R * .9;
    const x = Math.cos(a) * d, y = Math.sin(a) * d, yon = a + Math.PI / 2 + (kz15Hash(j * 6.3 + toh) - .5) * .9, L = R * (.07 + kz15Hash(j * 8.9 + toh) * .12);
    c.strokeStyle = j % 4 ? kz15Rgba(p.ac, .24) : kz15Rgba(p.go, .1);
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(yon + .4) * L * .6, y + Math.sin(yon + .4) * L * .6, x + Math.cos(yon) * L, y + Math.sin(yon) * L); c.stroke();
  }
  c.fillStyle = kz15Rgba(p.go, .05);   // keçe benekleri (α .05)
  for (let j = 0; j < R * 3; j++) { const a = kz15Hash(j * 3.7 + toh) * KZ15_TAU, d = Math.sqrt(kz15Hash(j * 5.3 + toh)) * R; c.fillRect(Math.cos(a) * d, Math.sin(a) * d, .8 + R * .02, .8 + R * .02); }
  c.globalCompositeOperation = 'source-over';
  c.lineWidth = lw;   // kenardan dışa taşan kıvrık, yarı saydam lifler (ışık alan sağ üstte daha parlak ve uzun)
  const nL = Math.round(16 + R * 1.2);
  for (let j = 0; j < nL; j++) {
    const a = (j + kz15Hash(j * 3 + toh)) / nL * KZ15_TAU, lam = Math.cos(a - KZ15_ISIK_A);
    const r0 = R * (.84 + kz15Hash(j * 7 + toh) * .1), L = R * (.12 + Math.pow(kz15Hash(j * 11 + toh), 2) * .22) * (lam > 0 ? 1.15 : .85);
    const be = (kz15Hash(j * 13 + toh) - .5) * 1.4, x0 = Math.cos(a) * r0, y0 = Math.sin(a) * r0;
    c.strokeStyle = lam > -.2 ? kz15Rgba(p.lif, .55) : kz15Rgba(p.an, .38);
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + Math.cos(a + be) * L * .6, y0 + Math.sin(a + be) * L * .6, x0 + Math.cos(a + be * .4) * L, y0 + Math.sin(a + be * .4) * L); c.stroke();
  }
  c.globalCompositeOperation = 'destination-over';   // yumuşak tüy hâlesi: yalnız siluetin dışında görünür
  c.fillStyle = kz15Rgba(p.an, .3); c.beginPath(); kz15TutamYol(c, 0, 0, R * 1.05, toh + 2, 22); c.fill();
  c.fillStyle = kz15Rgba(p.an, .12); c.beginPath(); kz15TutamYol(c, 0, 0, R * 1.14, toh + 4, 26); c.fill();
  c.globalCompositeOperation = 'source-over';
  return im;
}
// Öbek resmi: önbellekte yoksa üretir (karede en çok 2 anında üretim; yetişmezse null → düz daire yedeği, sonraki karede gelir)
const KZ15_OBEK = new Map();
let kz15UretKare = -1, kz15UretN = 0;
function kz15Obek(ri, li, ton, bic) {
  const a = ((ri * 3 + li) * 2 + ton) * 2 + bic;
  let im = KZ15_OBEK.get(a);
  if (im) return im;
  const kare = typeof OYUN !== 'undefined' && OYUN && Number.isFinite(OYUN.kareSay) ? OYUN.kareSay : Math.floor(Date.now() / 16);
  if (kare !== kz15UretKare) { kz15UretKare = kare; kz15UretN = 0; }
  if (kz15UretN >= 2) return null;
  kz15UretN++;
  try { im = kz15ObekUret(ri, li, ton, bic); } catch (e) { im = null; }
  if (im) KZ15_OBEK.set(a, im);
  return im;
}
// Isıtma: bu renk ve boyda eksik bir öbek resmi varsa birini üretir (durak her kare en çok bir kez çağırır)
function kz15Isit(ri, li) {
  for (let ton = 0; ton < 2; ton++) for (let bic = 0; bic < 2; bic++) if (!KZ15_OBEK.has(((ri * 3 + li) * 2 + ton) * 2 + bic)) { kz15Obek(ri, li, ton, bic); return true; }
  return false;
}
const kz15Lod = px => px <= 15 ? 0 : px <= 30 ? 1 : 2;   // ekrandaki yarıçap (px) → öbek resmi boyu
function kz15ObekCiz(c, x, y, r, ri, li, ton, bic) {
  const im = kz15Obek(ri, li, ton, bic);
  if (!im) { c.fillStyle = KZ15_PAMUK[ri].yedek; c.beginPath(); c.arc(x, y, r, 0, KZ15_TAU); c.fill(); return; }
  const w = im.width * r / im.yR;
  c.drawImage(im, x - w / 2, y - w / 2, w, w);
}

// Gövde öbeklerinin yeri: küre üstünde Fibonacci dağılımı (alt kutup seyrek → bacaklar görünür). y −1 tepe … +.62 göbek.
const KZ15_NOK = (() => {
  const L = [], n = 22;
  for (let i = 0; i < n; i++) {
    const y = -.96 + (i + .5) / n * 1.58, r = Math.sqrt(Math.max(0, 1 - y * y)), f = i * 2.39996 + .4;
    L.push({ x: Math.cos(f) * r, y, z: Math.sin(f) * r, s: (.84 + kz15Hash(i * 3.3 + 1) * .34) * (y > .35 ? .82 : y < -.5 ? 1.1 : 1), b: i & 1, h: kz15Hash(i * 7.1 + 2) });
  }
  return L;
})();
const KZ15_X = new Float32Array(24), KZ15_Y = new Float32Array(24), KZ15_R = new Float32Array(24), KZ15_D = new Float32Array(24);
const KZ15_T = new Uint8Array(24), KZ15_B = new Uint8Array(24), KZ15_IX = new Uint8Array(24);
// Pamuk gövde: oyuk dolgu → öbekler arkadan öne (tepedekiler alttakilerin üstüne biner). İkincil hareket öbek başına:
// jig (iniş yayı: tepedekiler daha çok çöker, yana açılır), yürüyüş (adımla gecikmeli hafif zıplama), titre (okşama), pof (kabarma).
function kz15PamukGovde(c, cx, cy, rx, ry, br, ri, t, o, sc) {
  const N = KZ15_NOK.length, rot = o.yunDon || 0, cR = Math.cos(rot), sR = Math.sin(rot);
  const jig = Math.max(-1.5, Math.min(1.5, o.jig || 0)), tit = o.titre || 0, pof = Math.max(-.3, Math.min(2, o.pof || 0)), pp = Math.max(0, pof);
  const yuru = o.poz === 'yuru', wph = t * 9 + (o.faz || 0), ey = 1 + pof * .14;
  const li = kz15Lod(br * sc * (1 + pp * .3));
  c.fillStyle = KZ15_PAMUK[ri].alt; c.beginPath(); c.ellipse(cx, cy + ry * .05, rx * .8 * ey, ry * .74 * ey, 0, 0, KZ15_TAU); c.fill();
  let m = 0;
  for (let i = 0; i < N; i++) {
    const p = KZ15_NOK[i], x = p.x * cR - p.z * sR, z = p.x * sR + p.z * cR;
    if (z < -.32) continue;   // tamamen arkada: öndekiler örter
    const hu = 1 - p.y;       // 0 alt … ~2 tepe
    let dx = jig * x * 2.6, dy = jig * hu * 3.2;
    if (yuru) dy += Math.sin(wph * 2 - p.y * 1.6 + i * .6) * .75 * hu;
    if (tit > .01) { dx += Math.sin(t * 33 + i * 2.1) * 1.6 * tit; dy += Math.cos(t * 27 + i * 1.3) * 1.2 * tit; }
    KZ15_X[m] = cx + x * rx * .8 * ey + dx; KZ15_Y[m] = cy + p.y * ry * .78 * ey + dy;
    KZ15_R[m] = br * p.s * (.88 + .12 * z) * (1 + pp * (.2 + .12 * p.h));
    KZ15_T[m] = (p.y > .3 || z < -.08) ? 1 : 0; KZ15_B[m] = p.b; KZ15_D[m] = z - p.y * .15;
    m++;
  }
  for (let i = 0; i < m; i++) KZ15_IX[i] = i;   // arkadan öne yerinde sıralama (yeni dizi yok)
  for (let i = 1; i < m; i++) { const a = KZ15_IX[i], da = KZ15_D[a]; let j = i - 1; while (j >= 0 && KZ15_D[KZ15_IX[j]] > da) { KZ15_IX[j + 1] = KZ15_IX[j]; j--; } KZ15_IX[j + 1] = a; }
  for (let q = 0; q < m; q++) { const i = KZ15_IX[q]; kz15ObekCiz(c, KZ15_X[i], KZ15_Y[i], KZ15_R[i], ri, li, KZ15_T[i], KZ15_B[i]); }
}
function kz15Kuyruk(c, x, y, r, ri, t, sc, yn) {   // iki minik pamuk öbeği, hafifçe sallanır
  const sal = Math.sin(t * 6.3) * 1.2, li = kz15Lod(r * sc);
  kz15ObekCiz(c, x + sal, y, r, ri, li, 1, 0);
  kz15ObekCiz(c, x - yn * r * .45 + sal * 1.3, y - r * .5, r * .72, ri, li, 0, 1);
}

// Gövde ölçüleri (kuzu birimi, ölçekten önce): çizim ve dokunma aynı ölçüyü kullanır. Paylaşılan nesne: değerleri hemen oku.
const KZ15_OLCU = { rx: 0, ry: 0, bacakH: 0, cy: 0, br: 0 };
function kz15Olcu(yun) {
  const O = KZ15_OLCU;
  O.rx = 24 + yun * 36; O.ry = 15 + yun * 37; O.bacakH = 14 - yun * 2; O.cy = -O.bacakH - O.ry * .9; O.br = O.ry * .4 + 3;
  return O;
}
function kz15RenkI(r) { return typeof r === 'number' && Number.isFinite(r) ? ((Math.round(r) % 4) + 4) % 4 : (r && r.ad ? Math.max(0, KZ15_RENK.findIndex(q => q.ad === r.ad)) : 0); }

// Renkli yün yumağı (ortak YD15 yumağı; yoksa eski düz yumak)
const KZ15_YUM_O = { don: 0, ez: 0, uc: 1, ucFaz: 0, hale: 1, tohum: 0, golgeY: null };
function kz15YumakCiz(c, x, y, r, R, don, tohum, golgeY) {
  if (r < 1) return;
  if (window.YD15 && typeof YD15.yumak === 'function') {
    const o = KZ15_YUM_O; o.don = don; o.tohum = tohum | 0; o.ucFaz = (tohum || 0) * 1.7; o.golgeY = golgeY == null ? null : golgeY;
    try { YD15.yumak(c, x, y, r, R.yumak, o); return; } catch (e) { /* eski çizime düş */ }
  }
  c.fillStyle = R.koyu; c.beginPath(); c.arc(x, y + 1, r + 1.5, 0, KZ15_TAU); c.fill();
  c.fillStyle = R.yumak || R.orta; c.beginPath(); c.arc(x, y, r, 0, KZ15_TAU); c.fill();
  c.save(); c.beginPath(); c.arc(x, y, r, 0, KZ15_TAU); c.clip();
  c.strokeStyle = R.acik; c.lineWidth = Math.max(1.2, r * .13); c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x, y, r * 1.05, r * (.35 + i * .12), don + i * 1.05, Math.PI * .1, Math.PI * .9); c.stroke(); }
  c.restore();
}

// Minik ponpon balon (kuzunun tutunduğu): ip + YD15 ponpon (yoksa tombul daireler)
const KZ15_PON_O = { sx: 1, sy: 1, don: 0, hale: 1 };
function kz15PonponBalon(c, x, y, r, R, t, faz) {
  const sal = Math.sin(t * 2.3 + faz) * 4;
  c.strokeStyle = 'rgba(120,90,80,.7)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sal * .6, y - r * 2.2, x + sal, y - r * 3.4); c.stroke();
  const bx = x + sal, by = y - r * 3.4 - r;
  if (window.YD15 && typeof YD15.ponpon === 'function') { KZ15_PON_O.don = Math.sin(t * 1.3 + faz) * .2; try { YD15.ponpon(c, bx, by, r * 1.12, R.yumak, KZ15_PON_O); return; } catch (e) { /* eski çizim */ } }
  c.fillStyle = R.koyu; c.beginPath(); c.arc(bx, by + 1, r + 1.4, 0, KZ15_TAU); c.fill();
  c.fillStyle = R.orta;
  for (let i = 0; i < 7; i++) { const a = i / 7 * KZ15_TAU + faz; c.beginPath(); c.arc(bx + Math.cos(a) * r * .45, by + Math.sin(a) * r * .45, r * .6, 0, KZ15_TAU); c.fill(); }
  c.fillStyle = R.acik; c.beginPath(); c.arc(bx - r * .3, by - r * .35, r * .32, 0, KZ15_TAU); c.fill();
}

// Minik örgü bere (Babaanne'nin attığı): kubbe + iki sıra ilmek izi + ribana kenar + tepede ponpon. (x,y) baş tepesi, baş biriminde.
const KZ15_PON_B = { sx: 1, sy: 1, don: 0, hale: 1 };
function kz15Bere(c, x, y, renk, t, faz, bak) {
  const B = typeof renk === 'number' ? KZ15_RENK[((Math.round(renk) % 4) + 4) % 4] : null, ana = B ? B.yumak : (typeof renk === 'string' ? renk : '#f19580');
  c.save(); c.translate(x, y); c.rotate(-.16 * (bak >= 0 ? 1 : -1));
  c.fillStyle = ana; c.beginPath(); c.ellipse(0, -1, 11.6, 8.6, 0, Math.PI, KZ15_TAU); c.closePath(); c.fill();
  c.strokeStyle = B ? B.koyu : 'rgba(80,50,60,.35)'; c.globalAlpha = .4; c.lineWidth = .9; c.lineCap = 'round';
  c.beginPath();
  for (let i = -3; i <= 3; i++) { const vx = i * 3; c.moveTo(vx - 1.3, -6.4); c.lineTo(vx, -4.8); c.lineTo(vx + 1.3, -6.4); if (Math.abs(i) < 3) { c.moveTo(vx - 1.3, -3.4); c.lineTo(vx, -1.8); c.lineTo(vx + 1.3, -3.4); } }
  c.stroke(); c.globalAlpha = 1;
  c.fillStyle = B ? B.koyu : ana; c.beginPath(); c.ellipse(0, -.6, 12.4, 2.6, 0, 0, KZ15_TAU); c.fill();   // ribana kenar
  c.strokeStyle = B ? B.acik : 'rgba(255,255,255,.5)'; c.globalAlpha = .55; c.lineWidth = 1;
  c.beginPath(); for (let i = -5; i <= 5; i++) { c.moveTo(i * 2.2, -2.3); c.lineTo(i * 2.2, 1); } c.stroke(); c.globalAlpha = 1;
  const px = Math.sin(t * 2.6 + faz) * .8, py = -10.4;
  if (window.YD15 && typeof YD15.ponpon === 'function') { try { YD15.ponpon(c, px, py, 3.8, B ? B.acik : '#fff6ee', KZ15_PON_B); c.restore(); return; } catch (e) { /* düz */ } }
  c.fillStyle = B ? B.acik : '#fff6ee'; c.beginPath(); c.arc(px, py, 3.6, 0, KZ15_TAU); c.fill();
  c.restore();
}

// Kuzu: yün doluluğu (yun) ile şekil sürekli değişir — 1: kocaman pamuk topu, 0: ince, kısa yünlü sevimli kuzu
window.kuzu15Ciz = function (c, x, y, olcek, t, o) {
  o = o || KZ15_BOS;
  const ri = kz15RenkI(o.renk), R = KZ15_RENK[ri], yun = Math.max(0, Math.min(1, o.yun == null ? 1 : o.yun)), poz = o.poz || 'dur';
  const bak = Math.max(-1, Math.min(1, o.bak == null ? (o.yon === -1 ? -1 : 1) : o.bak)), arka = !!o.arka, ab = Math.abs(bak);
  const faz = o.faz || 0, keyif = o.keyif || 0, uyu = poz === 'uyu', mele = poz === 'mele', zipla = poz === 'zipla';
  const ez = Math.max(-.4, Math.min(.4, o.ez || 0)), sakla = Math.max(0, Math.min(1, o.sakla || 0)), esne = Math.max(0, Math.min(1, o.esne || 0));
  const sirt = o.sirt || 0, takla = o.takla || 0, yonI = bak >= 0 ? 1 : -1;
  const sc = olcek * (typeof S === 'number' && S > 0 ? S : 1);
  c.save(); c.translate(x, y); c.scale(olcek * (1 + ez * .6), olcek * (1 - ez * .6));   // ezilme-uzama ayaktan
  const nefes = Math.sin(t * (uyu ? 1.4 : 2.2) + faz) * (uyu ? .035 : .02);
  const O = kz15Olcu(yun), rx = O.rx * (1 + nefes), ry = O.ry * (1 - nefes * .6), bacakH = O.bacakH * (1 - sakla * .6), br = O.br;
  const cy = -bacakH - ry * .9 + (uyu ? 5 : 0);
  c.fillStyle = 'rgba(90,60,50,.16)'; c.beginPath(); c.ellipse(0, 1, rx * .9, 4 + yun * 2, 0, 0, KZ15_TAU); c.fill();   // yer gölgesi
  // sırt üstü yuvarlanma ve takla: gövde merkezinde gerçek dönüş (ters dönünce yünün altı yere oturur)
  const aci = (sirt * Math.PI + takla * KZ15_TAU) * yonI, sirtA = (1 - Math.cos(Math.min(1, sirt) * Math.PI)) / 2 * (sirt > 1 ? (1 + Math.cos((sirt - 1) * Math.PI)) / 2 : 1);
  if (aci) {
    const alt = Math.max(0, -bacakH - ry * .15 + br * 1.25) * sirtA;
    c.translate(0, cy - alt); c.rotate(aci); c.translate(0, -cy);
  }
  // bacaklar: yandan bakarken önde-arkada, önden bakarken yan yana (bak ile sürekli); sırt üstündeyken havada tepinir
  const yuru = poz === 'yuru' ? Math.sin(t * 9 + faz) : 0, tekme = sirtA > .3 ? sirtA : 0;
  c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const arkaB = i % 2 === 0, bx = KZ15_YANX[i] * rx * (.5 * ab + .3 * (1 - ab)) * (1 - sakla * .25);
    let s = (i < 2 ? 1 : -1) * yuru * 5 * (arkaB ? -1 : 1) * bak;
    if (tekme) s += Math.sin(t * 17 + i * 1.9) * 5 * tekme;
    const ayakY = uyu ? -1 : zipla ? -bacakH * .45 + Math.sin(t * 14 + i) * 2 : -1.5 + (tekme ? Math.cos(t * 15 + i * 2.3) * 3 * tekme : 0);
    c.strokeStyle = arkaB ? KZ15_TOYNAK : KZ15_BACAK; c.lineWidth = 5.5;
    c.beginPath(); c.moveTo(bx, cy + ry * .45); c.lineTo(bx + s, ayakY); c.stroke();
    c.fillStyle = KZ15_TOYNAK; c.beginPath(); c.ellipse(bx + s, ayakY, 3.6, 2.4, 0, 0, KZ15_TAU); c.fill();
  }
  // kuyruk: yüzün tersinde; önden bakınca gövdenin arkasında kalır, sırtı dönükken önde görünür
  const kuyX = -bak * rx * .95, kuyY = cy - ry * .12, kuyR = 6 + yun * 3;
  if (!arka) kz15Kuyruk(c, kuyX, kuyY, kuyR, ri, t, sc, -yonI);
  kz15PamukGovde(c, 0, cy, rx, ry, br, ri, t, o, sc);
  if (arka) kz15Kuyruk(c, ab > .25 ? kuyX : kuyX * .3, kuyY, kuyR * 1.08, ri, t, sc, -yonI);
  if (!arka) {
    // baş: yüzün baktığı yanda; bak=0'da tam önde (yünün ortasında). Saklanırken yününe gömülür.
    const egik = ((mele ? -.3 : uyu ? .25 : keyif * .14 + Math.sin(t * 1.1 + faz) * .03) + (o.egik || 0) - esne * .24 + sakla * .35) * yonI * Math.min(1, ab * 3 + .2);
    const hb = (1.22 + yun * .18) * (1 - sakla * .22);
    const hx = bak * (rx * .78 + 2 - yun * 6) * (1 - sakla * .35), hy = cy + ry * .1 - (1 - yun) * 9 + (uyu ? 7 : 0) + (1 - ab) * ry * .18 + (o.utangac ? 3 : 0) + sakla * 12;
    c.save(); c.translate(hx, hy); c.rotate(egik); c.scale(hb, hb);
    const kul = Math.sin(t * 2 + faz) * .08 + (o.kulak || 0), mx = 3 + bak * 2;   // yüz ortası (bakış yönüne kayar)
    for (const sy of [-1, 1]) {   // iki kulak (simetrik, sarkık, içi pembe) — her açıdan aynı kalıp, ayna çevirme yok
      const ex = mx + sy * (13 - bak * sy * 1.5), a = sy * (.45 + kul);
      c.fillStyle = KZ15_YUZ_G; c.beginPath(); c.ellipse(ex, -1.5, 8.4, 4.1, a, 0, KZ15_TAU); c.fill();
      c.fillStyle = '#f5b2ae'; c.beginPath(); c.ellipse(ex + sy * .5, -1.1, 5, 2, a, 0, KZ15_TAU); c.fill();
    }
    c.fillStyle = KZ15_YUZ_G; c.beginPath(); c.ellipse(mx, 1.2, 13.4, 12.4, 0, 0, KZ15_TAU); c.fill();
    c.fillStyle = KZ15_YUZ; c.beginPath(); c.ellipse(mx, 0, 12.6, 11.6, 0, 0, KZ15_TAU); c.fill();
    // alında pamuk perçem: üç minik öbek
    const pr = 4.3 + yun * 1.2, pl = kz15Lod(pr * hb * sc);
    kz15ObekCiz(c, mx - 6.6, -10, pr, ri, pl, 0, 0);
    kz15ObekCiz(c, mx + 6.1, -10.4, pr * .94, ri, pl, 0, 1);
    kz15ObekCiz(c, mx - .3, -12.7, pr * 1.12, ri, pl, 0, 0);
    // gözler: iri, parlak; uykuda, okşanırken, esnerken mutlu/kapalı yay; hapşırırken ve saklanırken sıkı kapalı > <
    const kirp = (Math.sin(t * .9 + faz * 3) > .985) ? 1 : 0, ex0 = mx + bak * 1.2, sikiKapa = o.gozKapa || sakla > .4;
    for (const sy of [-1, 1]) {
      const gx = ex0 + sy * 5, gb = 1 - Math.max(0, -sy * bak) * .14, gy = o.utangac ? 2 : 1;
      if ((uyu && !(o.tekGoz && sy > 0)) || (!uyu && (keyif > .35 || kirp || sikiKapa || esne > .35))) {
        c.strokeStyle = KZ15_GOZ; c.lineWidth = 1.7; c.lineCap = 'round'; c.beginPath();
        if (sikiKapa) { c.moveTo(gx + 2.2 * sy, gy - 2); c.lineTo(gx - 2.2 * sy, gy); c.lineTo(gx + 2.2 * sy, gy + 2); }
        else c.arc(gx, gy - (uyu ? 1.5 : 0), 2.8 * gb, uyu ? .2 : Math.PI + .2, uyu ? Math.PI - .2 : KZ15_TAU - .2);
        c.stroke();
      } else {
        c.fillStyle = KZ15_GOZ; c.beginPath(); c.ellipse(gx, gy, 2.9 * gb, 3.6 * gb, 0, 0, KZ15_TAU); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(gx + 1 + bak * .3, gy - 1.4 + (o.utangac ? .8 : 0), 1.2 * gb, 0, KZ15_TAU); c.fill();
        c.beginPath(); c.arc(gx - .9, gy + 1.2, .55 * gb, 0, KZ15_TAU); c.fill();
      }
    }
    c.fillStyle = o.utangac ? 'rgba(246,120,130,.62)' : 'rgba(246,140,140,.42)';   // yanaklar (utangaçken daha pembe)
    for (const sy of [-1, 1]) { c.beginPath(); c.ellipse(ex0 + sy * 8.5, 6, 2.9 + (o.utangac ? .8 : 0), 2 + (o.utangac ? .4 : 0), 0, 0, KZ15_TAU); c.fill(); }
    const nx = mx + bak * 2.2;   // burun ve ağız
    c.fillStyle = '#d99a98'; c.beginPath(); c.ellipse(nx, 5.4, 2, 1.4, 0, 0, KZ15_TAU); c.fill();
    if (mele || o.agizAc || esne > .08) {
      const ah = o.agizAc ? 1.25 : 1, eh = 1 + esne * 1.1;   // esneme: ağız uzunca açılır
      c.fillStyle = '#9c4f57'; c.beginPath(); c.ellipse(nx, 9.4 + esne * 1.4, 2.6 * ah, 2.9 * ah * eh, 0, 0, KZ15_TAU); c.fill();
      c.fillStyle = '#f19aa2'; c.beginPath(); c.ellipse(nx, 10.6 + esne * 2.2, 1.6 * ah, 1.2 * ah, 0, 0, KZ15_TAU); c.fill();
    } else {
      c.strokeStyle = '#9c6a66'; c.lineWidth = 1.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(nx, 6.6); c.quadraticCurveTo(nx - 1.4, 8.8, nx - 2.8, 7.6); c.moveTo(nx, 6.6); c.quadraticCurveTo(nx + 1.4, 8.8, nx + 2.8, 7.6); c.stroke();
    }
    if (o.bere != null && o.bere !== false) kz15Bere(c, mx + bak * .8, -12.6, o.bere, t, faz, bak);
    if (o.balon > .02) {   // horlama balonu: burundan şişen yarı saydam balon
      const br2 = 1.8 + o.balon * 6.8, bx2 = nx + (bak >= 0 ? 1 : -1) * (2 + br2 * .8), by2 = 6 + br2 * .15;
      c.fillStyle = 'rgba(255,255,255,.38)'; c.beginPath(); c.arc(bx2, by2, br2, 0, KZ15_TAU); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = .8; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(bx2 + br2 * .35, by2 - br2 * .4, br2 * .22, 0, KZ15_TAU); c.fill();
    }
    c.restore();
  }
  c.restore();
  // tutunduğu ponpon balon (ölçekten bağımsız olarak üstte; ağızla ipi tutar gibi başın üstünden)
  if (o.ponpon > .01) kz15PonponBalon(c, x, y - (yun * 70 + 34) * olcek, 19 * olcek * o.ponpon, R, t, faz);
};

// ══════════════ DURAK (yalnız Bölüm 15) ══════════════
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;
  if (typeof V15 !== 'undefined') { V15.renkler = V15.renkler || []; V15.kuzu = V15.kuzu || 0; V15.sepet = V15.sepet || 0; }

  const X0 = 470, X1 = 720, ZEMIN = 720, OLCEK = .95;   // OLCEK: kuzuların boyu (yünlüyken Feza boyunda, kırpılınca küçük)
  const KZ15_EV = [505, 562, 622, 684];                 // kuzuların otladığı sütunlar
  const HUY = ['gidik', 'uyku', 'hapsu', 'sakla'];      // her kuzunun huyu (sıra sabit)
  const KZ15_SURU_DUR = 1498;                           // balona (sepet sütun 1505) gelince kuzular bunun solunda sıra olup bekler
  // Sıra aralıkları: Babaanne'nin 70, 122, 174 … gerisi; en az kuzu–Babaanne 68, kuzu–kuzu 50 (yünlü kuzuda yün yarıçapına göre daha çok)
  const ARA = 52, BA_ARA = 64, MIN_KK = 50, MIN_BA = 68;
  const ATLA_PAY = 120;   // grubun en önündekine (Bilbo) yün yarıçapı + bu kadar kalınca öndeki kuzu herkesin üstünden atlar
  const sut = c => c * T + T / 2;
  const zeminY = x => { try { const v = yuzey(Math.floor(x / T)); return Number.isFinite(v) && v > 300 ? v : ZEMIN; } catch (e) { return ZEMIN; } };
  const DURAK_SES = { gec: X1 * T, bitti: false };   // ses: Feza çayırı geçtiyse eski talimat söylenmez
  const say = k => { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, { o: DURAK_SES }); } catch (e) {} };
  const soyleSerbest = k => { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k); } catch (e) {} };   // şaka/sevinç: "bitti" ile susturulmaz
  const ses = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} };
  const oyunda = () => typeof DURUM === 'undefined' || DURUM === 'oyun';

  // ── kuzular ──
  const KUZULAR = KZ15_EV.map((c, i) => ({
    i, renk: i, huy: HUY[i], evX: sut(c), x: sut(c), y: ZEMIN, yon: i % 2 ? -1 : 1, bak: i % 2 ? -1 : 1, faz: i * 1.9,
    yunGos: 1, ok: 0, durum: HUY[i] === 'uyku' ? 'uyu' : 'otla',   // otla | uyu | bitti | katil | takip | bekle | balon | in | kay | final
    hedefX: sut(c), molaT: 1 + i, ovus: 0, keyif: 0, meleT: 0, utanT: 0,
    sic: null, z: 0, hopT: 0, k: -1, ez: 0, ezV: 0, jig: 0, jigV: 0, pof: 0, pofV: 0, pofH: 0, pofTut: 0,
    gidik: 0, hapsT: -1, hapsN: 0, hapsYakin: -99, donT: -1, don: 0, yunDon: 0, ipFaz: i * 1.3,
    sirtT: -1, sirtCd: 0, horT: i * .7, horFaz: 0, balonYokT: 0, esneT: 0, esneBek: -1, saklaT: 0, sakli: HUY[i] === 'sakla', saklanDendi: false,
    brrT: 0, bere: null, bereUc: null, yakinOldu: false, katT: 0, hx: NaN, genis: false,
    ponpon: 0, bvx: 0, bvy: 0, itT: 0, finalX: NaN, uyudu: false, arka: HUY[i] === 'sakla' ? 1 : 0, arkaH: HUY[i] === 'sakla' ? 1 : 0, tekGozT: 0, notaT: 0,
    yumak: null                                   // {x, y, r, ucus:{u, x0,y0}, bitti}
  }));
  const CALI_X = sut(KZ15_EV[3]);                 // saklambaççının ponpon çalısı (yolun gerisinde)
  let takipN = 0, yardimT = 0, yardimVerildi = false, girisDendi = false, ilkDendi = false, sevincDendi = false, t = 0;
  let gidikDendi = false, bereDendi = false, ziplaDendi = false, atlaDendi = false, yastikDendi = false;
  let balonUcus = false, isitI = 0;
  const parmak = {};                              // parmak id → { k, x, y }
  let koroBekle = 0, merd = 0, merdT = -9;

  // Oyun zamanıyla zamanlayıcı (setTimeout yok)
  const ZAMAN = [];
  function zaman(sn, fn) { ZAMAN.push({ sn, fn }); }

  const babaanne = () => window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir && Number.isFinite(BABAANNE15.st.x) ? BABAANNE15.st : null;
  const bilbo = () => window.BILBO15 && BILBO15.st && BILBO15.st.hazir && Number.isFinite(BILBO15.st.x) ? BILBO15.st : null;
  const peste = k => k.durum === 'takip' || k.durum === 'bekle';
  const pesteMi = k => k.durum === 'takip' || k.durum === 'bekle' || k.durum === 'balon' || k.durum === 'in' || k.durum === 'final' || k.durum === 'kay';
  const cayirMi = k => k.durum === 'otla' || k.durum === 'uyu' || k.durum === 'katil' || (k.durum === 'bitti' && k.donT < 0);
  function onUc() {   // grubun sağ ucu (en önde Bilbo)
    const b = bilbo(); let x = P.x + 75;
    if (b && !b.sahip && Math.abs(b.x - P.x) < 500) x = Math.max(x, b.x);
    return x;
  }
  function kuzuYari(k) { const O = kz15Olcu(k.yunGos); return (O.rx * .8 + O.br) * OLCEK; }   // yatay yarı genişlik (dünya)

  // Zıplama düğmesinin ekran aralığı (dünya x'i): kuzu buraya konmaz
  const DA = { var: false, a: 0, b: 0 };
  function dugmeAraligi() {
    DA.var = false;
    try {
      if (typeof GIRDI === 'undefined' || !GIRDI.dugme || !(S > 0) || P.ucus) return;
      const d = GIRDI.dugme, k = (typeof DPR === 'number' ? DPR : 1) / S;
      if (!(d.r > 0)) return;
      DA.a = cam.x + (d.x - d.r - 10) * k; DA.b = cam.x + (d.x + d.r + 10) * k; DA.var = true;
    } catch (e) { DA.var = false; }
  }
  const dugmeAltinda = (x, yari) => DA.var && x + yari > DA.a && x - yari < DA.b;
  const dugmeSolu = (x, yari) => dugmeAltinda(x, yari) ? DA.a - yari - 6 : x;

  // Kuzu yün topunun merkezi ve dokunma yarıçapı (dünya)
  const TM = { x: 0, y: 0, r: 0 };
  function topMerkez(k, ortak) {
    const O = kz15Olcu(k.yunGos), ar = k.arka || 0, sk = (1 - ar * .2) * OLCEK;
    const m = ortak ? { x: 0, y: 0, r: 0 } : TM;
    m.x = k.x; m.y = k.y - k.z - ar * 22 - (O.bacakH + O.ry * .9) * sk; m.r = Math.max(56, Math.max(O.rx * .8 + O.br, O.ry) * sk + 18);
    return m;
  }
  function isabet(x, y) {
    let en = null, ed = 1e9;
    for (const k of KUZULAR) {
      if (k.durum !== 'otla' && k.durum !== 'uyu') continue;
      if (k.sic && k.sic.atla) continue;
      if (k.sakli) { if (Math.abs(x - CALI_X) < 80 && y > ZEMIN - 130 && y < ZEMIN) return k; continue; }
      const m = topMerkez(k), d = Math.hypot(x - m.x, y - m.y);
      if (d < m.r && d < ed) { ed = d; en = k; }
    }
    return en;
  }
  function ezil(k, v) { k.ezV += v; k.jigV += v * 2.2; }   // yaylı ezilme dürtüsü (+ ezilir, - uzar); öbekler de yaylanır
  function pofla(k, g) { k.pofV += g; }

  // ── uçuşan pamuk tüyleri: 28'lik sabit havuz (lif tutamı + minik pamuk öbeği) ──
  const TUY = [];
  for (let i = 0; i < 28; i++) TUY.push({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, om: 1, r: 4, ri: 0, tur: 0 });
  let tuySira = 0;
  function tuySac(x, y, ri, n, guc) {
    for (let j = 0; j < n; j++) {
      let p = null, en = null;
      for (const q of TUY) { if (!q.on) { p = q; break; } if (!en || q.t / q.om > en.t / en.om) en = q; }
      p = p || en;
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.8, v = (50 + Math.random() * 80) * (guc || 1);
      p.on = true; p.x = x + (Math.random() - .5) * 12; p.y = y + (Math.random() - .5) * 10; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v;
      p.t = 0; p.om = .8 + Math.random() * .7; p.r = 3.5 + Math.random() * 3.5; p.ri = ri; p.tur = (tuySira++) % 3 === 2 ? 1 : 0;
    }
  }
  function tuyAdim(dt) {
    const rz = window.YD15 && YD15.ruzgar ? YD15.ruzgar(t) * 16 : 0, sur = Math.max(0, 1 - 2.4 * dt);
    for (const p of TUY) {
      if (!p.on) continue;
      p.t += dt; if (p.t >= p.om) { p.on = false; continue; }
      p.vx = p.vx * sur + (rz + Math.sin(p.t * 5 + p.r) * 12) * dt; p.vy = p.vy * sur + 34 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
  }
  function tuyCiz() {
    const ga = g.globalAlpha, lt = window.YD15 && typeof YD15.lifTutam === 'function';
    for (const p of TUY) {
      if (!p.on || p.x < cam.x - 60 || p.x > cam.x + VW + 60) continue;
      const u = p.t / p.om, a = 1 - u * u, r = p.r * (1 + u * .4);
      if (p.tur === 1 || !lt) { g.globalAlpha = ga * a; kz15ObekCiz(g, p.x, p.y, r * .7, p.ri, 0, 0, p.r > 5 ? 1 : 0); g.globalAlpha = ga; }
      else { try { YD15.lifTutam(g, p.x, p.y, r, KZ15_PAMUK[p.ri].tuy, a); } catch (e) { p.on = false; } }
    }
    g.globalAlpha = ga;
  }
  // Hapşırıkçının tüyleri Feza'nın başında 4 sn kalır (Feza'nın üstünde, kendi cizOn katmanımızda; feza.js'e dokunulmaz)
  const FZ_TUY = { t: 0, ri: 2 }, FZ_TUY_YER = [[-9, -4, 4.2], [-2, -9, 5], [6, -6, 4.4], [12, -1, 3.6]];
  function fezaTuyCiz() {
    if (FZ_TUY.t <= 0 || P.ucus) return;
    const f = P.f || 1, bx = P.x + f * 2, by = P.y - 66, ga = g.globalAlpha;
    g.globalAlpha = ga * Math.min(1, FZ_TUY.t / .6);
    for (let i = 0; i < FZ_TUY_YER.length; i++) { const q = FZ_TUY_YER[i]; kz15ObekCiz(g, bx + q[0] * f, by + q[1] + Math.sin(t * 3 + i) * .6, q[2], FZ_TUY.ri, 0, i & 1, i & 1); }
    g.globalAlpha = ga;
  }

  // ── kuzu davranışları ──
  // Okşama ilerlemesi: kuzu kıkırdar, yün titrer, iplik çekilir, yumak büyür. Huy: gıdıkçı yuvarlanır, uykucu uyanır, hapşırıkçı hapşırır.
  function oksa(k, miktar, x, y) {
    if (k.ok >= 1) return;
    if (k.sakli) { cikar(k); return; }
    if (k.durum === 'uyu') {
      if (k.balonYokT <= 0) balonPatla(k, true);
      else if (k.tekGozT <= 0) { k.tekGozT = 1.2; k.esneBek = .35; }
      if (k.ok + miktar > .3) { k.durum = 'otla'; k.molaT = 2; ezil(k, -1.2); }   // uyanır: gerinir gibi uzar
    }
    const once = k.ok;
    k.ok = Math.min(1, k.ok + miktar); k.ovus = 1; k.keyif = Math.min(1, k.keyif + .5);
    k.gidik = Math.min(1, k.gidik + miktar * 3);
    k.hedefX = k.x; k.ipFaz += miktar * 9; k.yunDon += miktar * 4.5;
    if (Math.random() < miktar * 2.2 && k.hapsT < 0) ezil(k, .9);   // kıkırdama: küçük titreme
    if (k.huy === 'gidik' && k.gidik > .55 && k.sirtT < 0 && t > k.sirtCd && k.ok < .97) {   // sırt üstü yuvarlanır
      k.sirtT = 0; ses('kikir', { n: 2, x: k.x });
      if (!gidikDendi) { gidikDendi = true; soyleSerbest('p_yn_kuzu_gidik'); }
    } else if (k.huy === 'gidik' && k.sirtT > .5 && k.sirtT < 1.7) { k.sirtT = Math.max(.5, k.sirtT - miktar * 1.6); ses('kikir', { n: 1, x: k.x }); }
    if (k.huy === 'hapsu' && ((once < .3 && k.ok >= .3) || (once < .72 && k.ok >= .72))) hapsur(k);
    if (k.huy === 'sakla' && k.saklaT <= 0 && once < .6 && (miktar >= .19 || once === 0)) { k.saklaT = 1.6; k.utanT = 1.8; }   // yine saklanmaya çalışır
    if (!k.yumak) k.yumak = { x: k.x, y: k.y - 10, r: 0, ucus: null, bitti: false };
    if (k.ok >= 1) sarildi(k);
  }
  function hapsur(k) {
    if (k.hapsT >= 0) return;
    k.hapsT = 0; k.hapsN++;
    ses('hapsu', { n: .3, al: true, x: k.x });
  }
  function balonPatla(k, uyan) {   // uykucunun horlama balonu "pıt"
    k.balonYokT = uyan ? 2.6 : .9;
    const m = topMerkez(k);
    ses('pit', { n: 5, x: k.x });
    tuySac(m.x + k.bak * m.r * .7, m.y + 6, k.renk, 2, .6);
    if (uyan) { k.tekGozT = 1.3; k.esneBek = .4; ezil(k, .5); }
    else ezil(k, .35);
  }
  function cikar(k) {   // saklambaççı çalının arkasından fırlar (grup uzaktayken dokunulunca: yerinde)
    k.sakli = false; k.arkaH = 0; k.meleT = .9; k.utanT = .6;
    ses('mee', { n: k.i % 3, x: k.x }); pofla(k, 5);
    tuySac(CALI_X, ZEMIN - 60, 3, 4, .8);
    if (!k.sic) kz15Sicra(k, k.x, k.y, 62, .5);
  }

  // Yün tamamen sarıldı: kuzu kendi etrafında iki tur döner (yün akarak incelir); yolda yün yığını kalır
  function sarildi(k) {
    k.durum = 'bitti'; k.donT = 0; k.keyif = 0; k.hapsT = -1; k.sirtT = -1; k.saklaT = 0;
    if (typeof V15 !== 'undefined') V15.kuzu = (V15.kuzu || 0) + 1;
    if (typeof OLAY !== 'undefined') OLAY.emit('yunKuzu', { renk: KZ15_RENK[k.renk].ad, sayi: typeof V15 !== 'undefined' ? V15.kuzu : 0 });
    yastikKur(k);
  }
  function donBitti(k) {
    k.donT = -1; k.don = 0; k.utanT = 1.1; k.meleT = 1.1; k.brrT = .65;
    ses('mee', { n: k.i % 3, x: k.x }); ses('tirr', { x: k.x });
    const m = topMerkez(k);
    tuySac(m.x, m.y, k.renk, 8, 1.3);
    yumakUcur(k);
    zaman(.75, () => bereAt(k));
    zaman(1.3, () => { if (!k.sic && k.durum !== 'balon') kz15Sicra(k, k.x, k.y, 36, .42); });
  }

  // Yumak Babaanne'nin sepetine (yoksa Feza'ya) uçar
  function yumakHedef() {
    const B = babaanne();
    if (B && Math.abs(B.x - P.x) < 700) return { x: B.x + (B.yon || 1) * 18, y: B.y - 62, kim: 'babaanne' };
    return { x: P.x, y: P.y - 46, kim: 'feza' };
  }
  function yumakUcur(k) { const y = k.yumak; if (y) y.ucus = { u: 0, x0: y.x, y0: y.y }; }
  function yumakVardi(k, hedef) {
    const R = KZ15_RENK[k.renk];
    k.yumak.bitti = true;
    if (typeof V15 !== 'undefined' && V15.renkler.indexOf(R.yumak) < 0 && V15.renkler.length < 6) V15.renkler.push(R.yumak);
    if (hedef.kim === 'babaanne') {
      if (typeof V15 !== 'undefined') V15.sepet = (V15.sepet || 0) + 1;
      try { if (window.BABAANNE15 && typeof BABAANNE15.sepetHop === 'function') BABAANNE15.sepetHop(R.yumak); } catch (e) {}
    }
    tuySac(hedef.x, hedef.y, k.renk, 6, 1);
    ses('pof', { x: hedef.x });
    const n = typeof V15 !== 'undefined' ? V15.kuzu : 0;
    if (window.BABAANNE15 && (n === 1 || n === 4) && typeof BABAANNE15.sepetHop !== 'function') { try { BABAANNE15.poz('alkis', 1.3); } catch (e) {} }
    if (!ilkDendi) { ilkDendi = true; say('p_yn_kuzu_yumak'); }
    else if (n >= 3 && !sevincDendi) { sevincDendi = true; say('p_yn_kuzu_sevinc'); }
    try { if (typeof window.YN15ovgu === 'function') window.YN15ovgu(); } catch (e) {}
    // sıraya katılma: Babaanne'nin solundaysa hemen, öndeyse grubun üstünden atlayarak
    k.durum = 'katil'; k.k = takipN++; k.hopT = .3; k.katT = 0;
    const b = bilbo();   // Bilbo yeni arkadaşı yerinden koklar, kuyruğunu sallar (kuzunun üstüne yürümez)
    if (b && !b.sahip && Math.abs(b.x - k.x) < 600) zaman(.6, () => { try { BILBO15.poz('kokla', 1.4); } catch (e) {} });
  }

  // Kırpılan kuzuya Babaanne'den yay çizen minik örgü bere
  function bereAt(k) {
    if (k.bere != null || k.bereUc || k.durum === 'balon') return;
    const B = babaanne();
    let x0, y0;
    if (B && !B.sahip && Math.abs(B.x - k.x) < 900) { x0 = B.x + (B.yon || 1) * 16; y0 = B.y - 92; try { BABAANNE15.poz('el_salla', .7); } catch (e) {} }
    else { x0 = k.x - 260; y0 = k.y - 260; }
    k.bereUc = { u: 0, x0, y0, x: x0, y: y0 };
    ses('vuu', { g: .3, x: k.x });
  }
  const BAS = { x: 0, y: 0 };
  function basNokta(k) {   // kuzunun baş tepesi (bere yeri; dünya)
    const O = kz15Olcu(k.yunGos), bak = k.bak, ab = Math.abs(bak), hb = 1.22 + k.yunGos * .18;
    const hx = bak * (O.rx * .78 + 2 - k.yunGos * 6), hy = O.cy + O.ry * .1 - (1 - k.yunGos) * 9 + (1 - ab) * O.ry * .18;
    BAS.x = k.x + (hx + (3 + bak * 2.8) * hb) * OLCEK; BAS.y = k.y - k.z + (hy - 12.6 * hb) * OLCEK;
    return BAS;
  }

  // Yay biçiminde sıçrayış: önce küçük çömelme (hazırlık), havada uzama, inişte ezilip yaylanma
  function kz15Sicra(k, x1, y1, h, sure) {
    k.sic = { u: 0, T: Math.max(.15, sure), x0: k.x, y0: k.y, x1, y1, h, haz: .08, atla: false, takla: false, tU: 0 };
    if (Math.abs(x1 - k.x) > 3) k.yon = x1 > k.x ? 1 : -1;
  }
  // Herkesin başının üstünden pamuk sıçrayışı: yay, yoldaki her karakterin (Bilbo, Feza, Pırıl, Babaanne, öteki kuzular) tepesinin
  // en az 18 birim üstünden geçecek kadar yüksek (gerekirse iniş biraz daha uzağa kayar). Yay çizerek üstten geçmek içinden geçmek değildir.
  const EN_X = new Float32Array(12), EN_H = new Float32Array(12);
  let enN = 0;
  function engelEkle(x, h) { if (enN < 12 && Number.isFinite(x)) { EN_X[enN] = x; EN_H[enN] = h; enN++; } }
  function atlaYuk(x0, x1) {
    let h = 110;
    for (let i = 0; i < enN; i++) { const u = (x0 - EN_X[i]) / (x0 - x1); if (u > .03 && u < .97) h = Math.max(h, (EN_H[i] + 18) / Math.sin(Math.PI * u)); }
    return h;
  }
  function atla(k, hedefX, takla, y1) {
    enN = 0;
    const b = bilbo(), B = babaanne();
    if (b) engelEkle(b.x, 68);
    engelEkle(P.x, 98);
    if (typeof D !== 'undefined' && D && Number.isFinite(D.x) && Number.isFinite(D.y)) engelEkle(D.x, Math.max(60, (P.y || ZEMIN) - D.y + 32));
    if (B) engelEkle(B.x, 142);
    for (const o of KUZULAR) if (o !== k && !(o.sic && o.sic.atla) && o.durum !== 'balon') { const O = kz15Olcu(o.yunGos); engelEkle(o.x, (O.bacakH + O.ry * 1.8 + O.br) * OLCEK); }
    let x1 = hedefX, h = atlaYuk(k.x, x1);
    for (let d = 0; d < 5 && h > 300; d++) { x1 += x1 < k.x ? -45 : 45; h = atlaYuk(k.x, x1); }
    h = Math.min(330, h);
    const T = .78 + Math.abs(x1 - k.x) / 1100;
    k.sic = { u: 0, T, x0: k.x, y0: k.y, x1, y1: y1 == null ? zeminY(x1) : y1, h, haz: .12, atla: true, takla: !!takla, tU: .1 };
    if (k.durum !== 'uyu') { k.yon = x1 > k.x ? 1 : -1; k.meleT = .6; ses('mee', { n: k.i % 3, x: k.x }); }
    ses('boing', { g: .6, x: k.x });
    pofla(k, 3);
    if (!atlaDendi && k.durum !== 'kay') { atlaDendi = true; zaman(.45, () => soyleSerbest('p_yn_kuzu_atla')); }
  }
  // Grubun arkasında (Babaanne'nin solunda) kuzunun konacağı ilk boş yer; düğmenin ekran aralığı atlanır
  function inisYeri(k) {
    const B = babaanne(), yk = kuzuYari(k);
    if (!B) return P.x - 160 - yk;
    let px = B.x, py = 26, ilk = true;
    for (const o of SIRA) {
      if (o === k) continue;
      const yo = kuzuYari(o), ara = ilk ? Math.max(MIN_BA, yk + 34) : Math.max(MIN_KK, yk + py - 6);
      const cx = dugmeSolu(px - ara, yk);
      if (cx - yk >= o.x + yo + 4) return cx;
      px = o.x; py = yo; ilk = false;
    }
    return dugmeSolu(px - (ilk ? Math.max(MIN_BA, yk + 34) : Math.max(MIN_KK, yk + py - 6)), yk);
  }
  // Çayırdaki (ya da öndeki) kuzu: grup yaklaşınca üstünden atlar; Babaanne'nin solundaysa düğmenin altında kalmaz
  function atlamaDenetle(k) {
    const B = babaanne(); if (!B || P.ucus || balonUcus) return false;
    const yari = kuzuYari(k);
    if (k.x <= B.x - 20) {
      if (k.sakli) return false;
      if (k.durum !== 'katil' && dugmeAltinda(k.x, yari)) { const hx = DA.a - yari - 6; kz15Sicra(k, hx, zeminY(hx), 95, .44); return true; }   // düğmenin üstünden sola
      if ((k.durum === 'otla' || k.durum === 'uyu') && k.x < X0 * T - 160 && P.vx < -40) { atla(k, onUc() + yari + ATLA_PAY + 40, false); return true; }   // Feza geri yürüyor: çayıra döner
      return false;
    }
    const d = k.x - onUc();
    if (k.sakli) {   // Feza 200 birim yaklaşınca çalının arkasından fırlayıp herkesin üstünden atlar
      if (!k.saklanDendi && Math.abs(P.x - k.x) < 460) { k.saklanDendi = true; say('p_yn_kuzu_saklan'); }
      if (Math.abs(P.x - k.x) < 200 || d < 30) { k.sakli = false; k.arkaH = 0; tuySac(CALI_X, ZEMIN - 60, 3, 4, .8); atla(k, inisYeri(k), false); return true; }
      return false;
    }
    if (d < yari + ATLA_PAY + (k.durum === 'katil' ? 30 : 0)) { atla(k, inisYeri(k), k.durum === 'katil'); return true; }
    if (!k.yakinOldu && d < yari + 330) { k.yakinOldu = true; yakinTepki(k); }
    return false;
  }
  function yakinTepki(k) {   // grup yaklaşırken (bir kez): huyuna göre
    if (k.huy === 'hapsu') { hapsur(k); return; }
    if (k.durum === 'uyu') { if (k.balonYokT <= 0) balonPatla(k, false); return; }
    k.yon = P.x > k.x ? 1 : -1; k.meleT = .8; ses('mee', { n: k.i % 3, x: k.x });
    if (!k.sic) kz15Sicra(k, k.x, k.y, 20, .32);
  }

  // ── SIRA: Babaanne'nin solundaki bütün kuzular (peştekiler + otlayanlar) tek sıra; birbirini geçmez ──
  const SIRA = [], ARK = [];
  function siraKur() {
    SIRA.length = 0; ARK.length = 0;
    const B = babaanne(); if (!B) return;
    for (const k of KUZULAR) {
      if (k.sic && k.sic.atla) continue;
      if ((peste(k) || cayirMi(k) || k.durum === 'bitti') && k.x < B.x - 20) SIRA.push(k);
    }
    const uz = k => B.x - k.x;
    for (let i = 1; i < SIRA.length; i++) { const a = SIRA[i]; let j = i - 1; while (j >= 0 && uz(SIRA[j]) > uz(a)) { SIRA[j + 1] = SIRA[j]; j--; } SIRA[j + 1] = a; }
    // peştekilerin kuyruk numaraları bu sıraya göre (kimse kimseyi geçmez)
    for (const k of SIRA) if (peste(k)) ARK.push(k.k);
    for (let i = 1; i < ARK.length; i++) { const a = ARK[i]; let j = i - 1; while (j >= 0 && ARK[j] > a) { ARK[j + 1] = ARK[j]; j--; } ARK[j + 1] = a; }
    let ai = 0; for (const k of SIRA) if (peste(k)) k.k = ARK[ai++];
    // hedefler: Babaanne'den geriye zincir; peşteki öndekinin hemen arkasına, otlayan yerinde (gerekirse itilir); düğme aralığı atlanır
    let onX = B.x, onY = 26, ilk = true, dx = B.x, dIlk = true, ilkOtlayan = null;
    for (const k of SIRA) {
      const yari = kuzuYari(k), ara = ilk ? Math.max(MIN_BA, yari + 34) : Math.max(MIN_KK, yari + onY - 6);
      const hx = dugmeSolu(onX - ara, yari);
      if (peste(k)) {
        k.hx = hx;
        // doğal yeri (otlayanlar yokmuş gibi) önündeki otlayanın önündeyse: otlayanın üstünden atlar
        const nx = dugmeSolu(dx - (dIlk ? BA_ARA + 6 : ARA), yari); dx = nx; dIlk = false;
        if (ilkOtlayan && !k.sic && oyunda() && !P.ucus && nx > ilkOtlayan.x + kuzuYari(ilkOtlayan) + yari + 4) { atla(k, Math.min(nx, B.x - MIN_BA), true); continue; }
        onX = hx;
      } else { if (!ilkOtlayan) ilkOtlayan = k; k.hx = Math.min(k.x, hx); onX = k.hx; }
      onY = yari; ilk = false;
    }
  }
  // Aralık koruma: sırada öndekine (ya da Babaanne'ye) fazla yakın kuzu Babaanne'den UZAĞA doğru yürür (Babaanne geri çekilince
  // kuzular da önünden aynı yöne çekilir). Görsel ölçek: iki yanında bol yer varsa ×1,07 (binme olursa 1).
  function aralikKoru(dt) {
    const B = babaanne(); if (!B) return;
    let onX = B.x, onY = 26, ilk = true, onK = null;
    for (const k of SIRA) {
      const yari = kuzuYari(k), ara = ilk ? Math.max(MIN_BA, yari + 34) : Math.max(MIN_KK, yari + onY - 6), sinir = onX - ara;
      if (k.x > sinir && !(k.sic && k.sic.atla)) {
        const it = Math.min(k.x - sinir, 600 * dt);
        k.x -= it;
        if (k.sic) { k.sic.x0 -= it; k.sic.x1 -= it; } else k.y = zeminY(k.x);
        if (!peste(k)) { k.evX = k.hedefX = k.x; if (k.sakli) { k.sakli = false; k.arkaH = 0; } }
        if (k.x - sinir > 3 || it > .5) { k.itT = .3; if (k.durum !== 'uyu') k.yon = -1; }
      }
      k.genis = (onX - k.x) > ara + 8;
      if (onK) onK.genis = onK.genis && (onX - k.x) > ara + 8;
      onX = k.x; onY = yari; ilk = false; onK = k;
    }
  }
  // Peşteki kuzu Babaanne'nin sağına düşerse (Babaanne'nin yanından geçemez) onun üstünden atlayıp sıranın sonuna konar
  function sagaDusen(B) {
    for (const k of KUZULAR) if (peste(k) && !k.sic && k.x > B.x - 20 && oyunda() && !P.ucus) atla(k, inisYeri(k), true);
  }
  // Kuzu k, x'ten hx'e giderken Feza, Babaanne ya da Bilbo'nun hizasından geçecek mi? (geçecekse yürümez, üstünden atlar)
  const ENGEL = [];
  function gecisVar(k, hx) {
    ENGEL.length = 0; ENGEL.push(P.x);
    const B = babaanne(), b = bilbo();
    if (B) ENGEL.push(B.x); if (b) ENGEL.push(b.x);
    for (let i = 0; i < ENGEL.length; i++) { const ex = ENGEL[i]; if (Number.isFinite(ex) && (k.x - ex) * (hx - ex) < 0 && Math.abs(k.x - ex) > 20) return true; }
    return false;
  }

  // Balonda: sepetin SOLUNDA uçurtma kuyruğu gibi (geriye doğru hafifçe yükselen basamaklar). Sıra kuzular → sepet (Babaanne, Feza, Bilbo).
  // Ponponları sepetin dışında kalır; inişte doğrudan Babaanne'nin arkasına konarlar (kimsenin arkasından geçmezler).
  function balonYeri(k) {
    const st = window.BALON15 && BALON15.st;
    if (!st || !Number.isFinite(st.bx)) return null;
    const sal = Math.sin(t * 1.5 + k.k * 1.4) * 8, kk = Math.max(0, k.k);
    const ox = st.bx - 142 - 70 - kk * 56, oy = st.fy - 8 - kk * 24 + sal;
    const altSinir = cam.y + (typeof H === 'number' && S > 0 ? H / S : VH) - 34 / Math.max(.3, S / (typeof DPR === 'number' ? DPR : 1));
    return { x: ox, y: Math.min(oy, altSinir) };
  }

  function kuzuAdim(k, dt) {
    k.notaT = Math.max(0, k.notaT - dt); k.itT = Math.max(0, k.itT - dt);
    k.ovus = Math.max(0, k.ovus - dt * 3); k.keyif = Math.max(0, k.keyif - dt * .9); k.meleT = Math.max(0, k.meleT - dt);
    k.gidik = Math.max(0, k.gidik - dt * 1.6); k.utanT = Math.max(0, k.utanT - dt); k.tekGozT = Math.max(0, k.tekGozT - dt);
    k.brrT = Math.max(0, k.brrT - dt); k.saklaT = Math.max(0, k.saklaT - dt); k.esneT = Math.max(0, k.esneT - dt); k.balonYokT = Math.max(0, k.balonYokT - dt);
    if (k.esneBek > 0 && (k.esneBek -= dt) <= 0) { k.esneT = 1.1; k.esneBek = -1; }
    if (k.durum !== 'otla' && k.durum !== 'uyu' && k.durum !== 'bitti' && k.durum !== 'katil' && k.durum !== 'takip' && k.durum !== 'bekle') k.arkaH = 0;
    if (!k.sakli && k.durum !== 'uyu') k.arkaH = 0;
    k.arka += ((k.sakli ? 1 : k.arkaH || 0) - k.arka) * Math.min(1, dt * 6);
    // yaylar (k 180–300, d 12–18): gövde ezilme-uzama, öbek sallantısı (jig), kabarma (pof)
    k.ezV += (-k.ez * 260 - k.ezV * 16) * dt; k.ez += k.ezV * dt;
    k.jigV += (-k.jig * 190 - k.jigV * 12) * dt; k.jig += k.jigV * dt;
    if (k.pofTut > 0 && (k.pofTut -= dt) <= 0) k.pofH = 0;
    k.pofV += (-(k.pof - k.pofH) * 200 - k.pofV * 12) * dt; k.pof += k.pofV * dt;
    if (k.brrT > 0) { k.ez += Math.sin(t * 46) * .9 * dt * 6; }   // brrr: tir tir titreme
    if (!Number.isFinite(k.ez) || !Number.isFinite(k.jig) || !Number.isFinite(k.pof)) { k.ez = k.ezV = k.jig = k.jigV = k.pof = k.pofV = 0; }
    // yön: bakış yumuşakça döner (0'dan, yani önden görünüşten geçer; kâğıt gibi ayna çevirme yok)
    k.bak += (k.yon - k.bak) * Math.min(1, dt * 11);
    // hapşırma: .55 sn hazırlık (baş geri, burun kırışır) → hapşu (baş öne, yün iki kat pofurlar, tüyler uçuşur)
    if (k.hapsT >= 0) {
      const once = k.hapsT; k.hapsT += dt;
      if (once < .55 && k.hapsT >= .55) {
        ezil(k, 2.2); k.pofH = 1.35; k.pofTut = .5; pofla(k, 9);
        const m = topMerkez(k);
        tuySac(m.x + k.yon * m.r * .6, m.y + 6, k.renk, 9, 1.6);
        if (Math.abs(P.x - k.x) < 320 && !P.ucus) { FZ_TUY.t = 4; FZ_TUY.ri = k.renk; }
      }
      if (k.hapsT > 1.05) k.hapsT = -1;
    }
    // gıdıkçı: sırt üstü yuvarlanma (0–.5 yuvarlanır, .5–1.7 sırt üstü tepinir, 1.7–2.2 yuvarlanarak kalkar)
    if (k.sirtT >= 0) { k.sirtT += dt; if (k.sirtT >= 2.2) { k.sirtT = -1; k.sirtCd = t + 1.3; ezil(k, .8); } }
    // uykucu: horladıkça burnunda balon şişip söner, her üçüncü nefeste büyüyüp kendiliğinden "pıt" patlar
    if (k.durum === 'uyu') {
      k.horT += dt; const ph = (k.horT * 2.2) % KZ15_TAU, dev = Math.floor(k.horT * 2.2 / KZ15_TAU) % 3 === 2;
      if (dev && k.horFaz < 3.0 && ph >= 3.0 && k.balonYokT <= 0) balonPatla(k, false);
      k.horFaz = ph;
    }
    // dönüş (yün sarılırken): iki tur, yumuşak hızlanıp yavaşlayarak
    if (k.donT >= 0) {
      k.donT += dt; const u = Math.min(1, k.donT / 1.3), e = u * u * (3 - 2 * u);
      k.don = e * Math.PI * 4; k.yunDon += dt * 3;
      if (Math.random() < dt * 9) { const m = topMerkez(k); tuySac(m.x, m.y, k.renk, 1, .9); }
      if (u >= 1) donBitti(k);
    }
    // okşanırken: iplik çekildikçe yün topaç gibi döner, "vızz" sesi ilerlemeyle yükselir
    if (k.ovus > .4 && k.ok > 0 && k.ok < 1) { k.yunDon += dt * 2.2; ses('vizz', { h: k.ok, x: k.x }); }
    // görünen yün, okşama ilerlemesine yumuşakça yetişir; dönüşte sıfıra iner
    const yunHedef = k.durum === 'otla' || k.durum === 'uyu' ? 1 - k.ok * .7 : 0;
    k.yunGos += (yunHedef - k.yunGos) * Math.min(1, dt * (k.donT >= 0 ? 3.2 : 6));
    // yumak: okşadıkça kuzunun yanında (Feza'dan uzak yanda) büyür (r → 40), sonra sepete uçar
    const y = k.yumak;
    if (y && !y.bitti) {
      if (y.ucus) {
        const h = yumakHedef(); y.ucus.u += dt / .9; const u = Math.min(1, y.ucus.u), e = u * u * (3 - 2 * u);
        y.x = y.ucus.x0 + (h.x - y.ucus.x0) * e; y.y = y.ucus.y0 + (h.y - y.ucus.y0) * e - Math.sin(u * Math.PI) * 120;
        y.r = 40 * (1 - u * .5);
        if (u >= 1) yumakVardi(k, h);
      } else {
        const yan = P.x > k.x ? -1 : 1, hr = k.donT >= 0 ? 40 : 4 + 36 * Math.pow(k.ok, .85);
        y.r += (hr - y.r) * Math.min(1, dt * 6);
        const yanX = k.x + yan * (kuzuYari(k) + 8 + y.r);
        y.x += (yanX - y.x) * Math.min(1, dt * 5);
        y.y = zeminY(y.x) - y.r;
      }
    }
    // bere: Babaanne'den yay çizerek uçar, kuzunun başına "pof" oturur
    if (k.bereUc) {
      const b = k.bereUc, hp = basNokta(k); b.u += dt / .85; const u = Math.min(1, b.u);
      b.x = b.x0 + (hp.x - b.x0) * u; b.y = b.y0 + (hp.y - b.y0) * u - Math.sin(u * Math.PI) * 140;
      if (u >= 1) {
        k.bereUc = null; k.bere = (k.i + 2) % 4;
        ses('pof', { x: k.x }); tuySac(hp.x, hp.y, k.bere, 4, .8); ezil(k, 1.1); pofla(k, 3);
        if (!k.sic && !P.ucus && k.durum !== 'balon' && k.durum !== 'kay') kz15Sicra(k, k.x, k.y, 26, .34);
        if (typeof OLAY !== 'undefined') OLAY.emit('yunKuzuBere', { renk: KZ15_RENK[k.bere].yumak });
        if (!bereDendi) { bereDendi = true; soyleSerbest('p_yn_kuzu_bere'); }
      }
    }
    // balonda süzülme (yaylı takip: balonun hareketine gecikmeli, sallanarak eşlik eder)
    if (k.durum === 'balon') {
      k.ponpon = Math.min(1, k.ponpon + dt * 2.5);
      const h = balonYeri(k);
      if (h && k.ponpon > .6) {
        h.y = Math.min(h.y, zeminY(k.x));
        k.bvx += ((h.x - k.x) * 26 - k.bvx * 8) * dt; k.bvy += ((h.y - k.y) * 26 - k.bvy * 8) * dt;
        k.x += k.bvx * dt; k.y += k.bvy * dt; k.z = 0;
        if (Math.abs(k.bvx) > 8) k.yon = k.bvx > 0 ? 1 : -1;
      }
      return;
    }
    k.ponpon = Math.max(0, k.ponpon - dt * 2.5);   // bırakılan ponpon söner
    if (k.durum === 'in' && !k.sic) { k.durum = 'takip'; k.hopT = .45 + Math.max(0, k.k) * .3; }   // inişten sonra sırayla yola çıkarlar
    // kurdele kaydırağı: tepeye atlayış → kurdele boyunca kayış → ponpon yığınına düşüş (KAYDIRAK15 kalıbı). Babaanne'nin önüne geçmez.
    if (k.durum === 'kay' && !k.sic) {
      const KY = window.KAYDIRAK15, B = babaanne();
      if (!KY) { k.durum = 'takip'; return; }
      const baSiniri = B ? B.x - MIN_BA - Math.max(0, k.k) * ARA : Infinity;
      if (k.kf === 'cik') { k.kf = 'kay'; k.yon = 1; }
      if (k.kf === 'kay') {
        let lim = Math.min(P.x > k.x ? P.x - 70 - Math.max(0, k.k) * 60 : Infinity, baSiniri);
        for (const o of KUZULAR) if (o !== k && o.durum === 'kay' && o.k < k.k && o.x > k.x - 1) lim = Math.min(lim, o.x - 60);
        k.x = Math.max(k.x, Math.min(k.x + 450 * dt, lim)); k.y = KY.kurY(Math.min(k.x, KY.RE)); k.z = 0; k.yon = 1;
        k.ez += (-.08 - k.ez) * Math.min(1, dt * 8);   // rüzgârla hafif uzar
        if (k.x >= KY.RE) { k.kf = 'dus'; const x1 = Math.min(KY.HX - 60 + k.k * 45, baSiniri); k.sic = { u: 0, T: .65, x0: k.x, y0: k.y, x1, y1: 680, h: 70, haz: 0, atla: false, takla: false, tU: 0 }; }
        return;
      }
      if (k.kf === 'dus') { k.kf = 'yigin'; k.meleT = .8; k.hopT = .7; try { KY.kuzuPof(k.x, k.y); } catch (e) {} return; }
      if ((k.hopT -= dt) <= 0) { k.durum = 'takip'; k.kf = null; k.hopT = .1; }
      return;
    }
    // sıçrayış (hazırlık → yay → iniş); büyük atlayışta takla ya da uykucuysa uykusunda
    if (k.sic) {
      const s = k.sic;
      if (s.haz > 0) { s.haz -= dt; k.ez += (.16 - k.ez) * Math.min(1, dt * 30); if (s.haz <= 0) ezil(k, -1.6); return; }
      s.u += dt / s.T; const u = Math.min(1, s.u);
      const e = u < .5 ? u * (1.1 - .2 * u) : u;
      k.x = s.x0 + (s.x1 - s.x0) * e; k.y = s.y0 + (s.y1 - s.y0) * u; k.z = Math.sin(u * Math.PI) * s.h;
      if (u >= 1) {
        k.x = s.x1; k.y = s.y1; k.z = 0; k.sic = null; ezil(k, 1.2 + Math.min(s.h, 140) / 40);
        if (s.atla) {   // büyük atlayış bitti: pof; katılan kuzu sıraya girer, otlayan yeni yerinde otlar
          pofla(k, 4); ses('pof', { x: k.x }); tuySac(k.x, k.y - 20, k.renk, 4, .9);
          if (k.durum === 'katil') { k.durum = 'takip'; k.hopT = .25; }
          else if (k.durum === 'otla' || k.durum === 'uyu') { k.evX = k.hedefX = k.x; k.molaT = 2.5; }
        }
      }
      return;
    }
    if (k.durum === 'final') {
      if ((k.hopT -= dt) > 0) return;
      const hdx = k.finalX - k.x;
      if (Math.abs(hdx) > 14) { const st = Math.max(-140, Math.min(140, hdx)); kz15Sicra(k, k.x + st, zeminY(k.x + st), 18 + Math.abs(st) * .12, .26 + Math.abs(st) / 650); k.hopT = .06; return; }
      if (!k.uyudu) { k.uyudu = true; k.yon = P.x > k.x ? 1 : -1; ezil(k, .8); }   // kıvrılıp uyur
      return;
    }
    if (!oyunda()) return;
    if (cayirMi(k) && atlamaDenetle(k)) return;
    if (k.durum === 'uyu' || k.sakli) return;
    if (k.durum === 'otla') {
      if (k.ovus > 0 || k.hapsT >= 0 || k.sirtT >= 0) return;
      const B = babaanne(), solda = B && k.x < B.x - 20;
      if (solda) { if (k.saklaT <= 0 && Math.abs(P.x - k.x) > 20) k.yon = P.x > k.x ? 1 : -1; return; }   // sıradaki otlayan: yerinde kalır, Feza'ya bakar
      const dx = k.hedefX - k.x;
      if (Math.abs(dx) > 2) { k.yon = dx > 0 ? 1 : -1; if (Math.abs(k.bak - k.yon) < .3) { k.x += Math.sign(dx) * Math.min(Math.abs(dx), 16 * dt); k.y = zeminY(k.x); } }
      else if ((k.molaT -= dt) <= 0) { k.molaT = 3 + ((k.faz * 7.3 + t) % 4); k.hedefX = k.evX + (((t * 13.7 + k.i * 31) % 100) - 50); }
      // yarıda bırakılan kuzu: Feza uzaklaşınca yünü kendiliğinden sarılır, kuzu yine peşe takılır
      if (k.ok > .25 && k.ok < 1 && Math.abs(P.x - k.x) > 620) { k.ok = 1; sarildi(k); }
      return;
    }
    if (k.durum === 'bitti') return;
    if (k.durum === 'katil') { katilAdim(k, dt); return; }
    // takip (Feza balona gelince 'bekle': balonun dibinde sıra olup kalkışı bekler)
    if (k.durum === 'takip' && !balonUcus && (P.x > sut(KZ15_SURU_DUR) || (P.ucus && P.x > sut(KZ15_SURU_DUR - 20)))) { k.durum = 'bekle'; k.hopT = .2; }
    const bekle = k.durum === 'bekle';
    if (P.ucus && !bekle) return;                         // kaydırak vb.: yerinde bekler, sonra yetişir
    const B = babaanne();
    let hx = Number.isFinite(k.hx) && B ? k.hx : (B ? B.x - (BA_ARA + 6) - Math.max(0, k.k) * ARA : P.x - 150 - Math.max(0, k.k) * ARA);
    if (bekle) hx = Math.min(sut(KZ15_SURU_DUR) - 70 - Math.max(0, k.k) * ARA, hx);
    const hdx = hx - k.x, ad = Math.abs(hdx);
    // yolda Feza/Babaanne/Bilbo varsa: içinden geçmez, üstünden atlar
    if (ad > 18 && gecisVar(k, hx)) { atla(k, hx, true); return; }
    if (ad > 40) k.hopT = Math.min(k.hopT, .12);          // hedef uzaklaştıysa (Babaanne yürüdü) dinlenmeyi bırakıp hemen yola çıkar
    if ((k.hopT -= dt) > 0) return;
    // çok gerideyse ve hem kendisi hem hedefi ekran dışındaysa: görünmeden ekranın hemen dışına gelir (görünür ışınlanma yok)
    const solK = cam.x - 140, sagK = cam.x + VW + 140, disarda = v => v < solK || v > sagK;
    if (ad > VW && disarda(k.x) && disarda(hx)) { k.x = hdx > 0 ? Math.max(k.x, Math.min(hx - 260, solK)) : Math.min(k.x, Math.max(hx + 260, sagK)); k.y = zeminY(k.x); }
    if (ad > 18) {   // hedefe hop hop; uzaksa iri ve sık adımlar
      const uzak = ad > 220, yari = kuzuYari(k);
      k.hopT = uzak ? .02 + Math.random() * .04 : .06 + Math.random() * .1;
      let st = Math.max(uzak ? -170 : -110, Math.min(uzak ? 170 : 110, hdx));
      const yn = Math.sign(st);
      // sırada önündekine (kuzu ya da Babaanne) aradan çok yaklaşmaz (hep birlikte aynı noktada hoplamasınlar)
      for (const o of SIRA) if (o !== k && (o.x - k.x) * yn > 0) { const izin = (o.x - k.x) * yn - MIN_KK - 2; if (izin < Math.abs(st)) st = yn * Math.max(0, izin); }
      if (B && (B.x - k.x) * yn > 0) { const izin = (B.x - k.x) * yn - MIN_BA - 3; if (izin < Math.abs(st)) st = yn * Math.max(0, izin); }
      if (Math.abs(st) < 4) { k.hopT = .12; return; }
      let nx = k.x + st;
      // düğmenin altında durmaz: konacağı yer düğme aralığındaysa aralığın öbür yanına, düğmenin üstünden yüksek bir hopla geçer
      const gecer = DA.var && ((k.x - DA.b) * (nx - DA.a) < 0 || dugmeAltinda(nx, yari));
      if (gecer && dugmeAltinda(nx, yari)) nx = yn < 0 ? DA.a - yari - 6 : Math.min(DA.b + yari + 6, B ? B.x - MIN_BA : nx);
      const h = gecer ? 95 : 16 + Math.abs(nx - k.x) * .13 + Math.random() * 6;
      kz15Sicra(k, nx, zeminY(nx), h, (gecer ? .4 : .24) + Math.abs(nx - k.x) / 650);
      return;
    }
    // vardı: Feza'ya döner, ara sıra yerinde sevinç hopu ya da meleme
    k.hopT = .9 + Math.random() * 1.4;
    if (Math.abs(P.x - k.x) > 20) k.yon = P.x > k.x ? 1 : -1;
    const r = Math.random();
    if (r < .35) kz15Sicra(k, k.x, k.y, 14 + Math.random() * 16, .36);
    else if (r < .42) k.meleT = .7;
  }
  // Sıraya katılan kuzu: Babaanne'nin solundaysa hemen sıraya girer; öndeyse önce yerinde sevinçle hoplar, sonra gruba doğru
  // hoplar ve (atlamaDenetle) herkesin üstünden atlayıp sıranın sonuna konar.
  function katilAdim(k, dt) {
    const B = babaanne();
    if (!B) { k.durum = 'takip'; return; }
    k.katT += dt;
    if (k.x < B.x - 20) { k.durum = 'takip'; k.hopT = .15; return; }
    if (k.katT < 1.4) {
      if ((k.hopT -= dt) <= 0) { k.hopT = .55 + Math.random() * .3; k.yon = P.x > k.x ? 1 : -1; kz15Sicra(k, k.x, k.y, 16 + Math.random() * 10, .32); }
      return;
    }
    const d = k.x - onUc(), yari = kuzuYari(k);
    if ((k.hopT -= dt) <= 0 && d > yari + ATLA_PAY + 30) {
      const st = -Math.min(110, d - (yari + ATLA_PAY + 20));
      kz15Sicra(k, k.x + st, zeminY(k.x + st), 16 + Math.abs(st) * .12, .26 + Math.abs(st) / 650); k.hopT = .08;
    }
  }

  // ── lideri izle: Feza zıplayınca peşteki kuzular .12 sn arayla yerlerinde zıplar (her biri bir nota; çift zıplamada takla) ──
  const LIDER_NOTA = [2, 4, 5, 7];
  function liderZipla(cift) {
    if (!oyunda() || P.ucus) return;
    let j = 0;
    for (let kk = 0; kk < 4; kk++) for (const k of KUZULAR) {
      if (k.k !== kk || !peste(k) || k.arka > .2) continue;
      if (cift && k.sic && !k.sic.atla && k.sic.u < .7) { k.sic.takla = true; k.sic.tU = k.sic.u; continue; }   // havadaysa takla atar
      const jj = j++;
      zaman(.12 * (jj + 1), () => {
        if (k.sic || !peste(k)) return;
        kz15Sicra(k, k.x, k.y, cift ? 48 : 28, cift ? .52 : .36);
        if (cift) { k.sic.takla = true; k.sic.tU = .1; }
        ses('nota', { n: LIDER_NOTA[jj % 4], x: k.x });
      });
    }
    if (j && !ziplaDendi) { ziplaDendi = true; zaman(.5, () => soyleSerbest('p_yn_kuzu_zipla')); }
  }

  // ── peşteki kuzuya dokunma: tepki merdiveni (4 sn içinde arka arkaya: 1 küçük hop, 2 büyük hop + nota, 3 koro, 4 pof, 5 hep birlikte takla) ──
  function kuzuKorosu(ilk) {
    if (t < koroBekle) return;
    const yakin = KUZULAR.filter(k => k !== ilk && peste(k) && Math.abs(k.x - ilk.x) < 420);
    const sira = [ilk, ...yakin];
    koroBekle = t + .65 + .25 * sira.length;
    sira.forEach((k, j) => {
      const cevap = () => {
        if (!peste(k)) return;
        if (!k.sic) kz15Sicra(k, k.x, k.y, 32 + j * 3, .4);
        k.meleT = .75; k.notaT = .85;
        ses('mee', { n: k.i % 3, x: k.x }); ses('nota', { n: [0, 2, 4, 6][k.i], x: k.x });
      };
      if (j === 0) cevap(); else zaman(j * .28, cevap);
    });
  }
  function takipTepki(k) {
    if (!k || k.sic || !pesteMi(k) || k.durum === 'balon' || k.durum === 'kay' || k.durum === 'final') return false;
    merd = t - merdT < 4 ? merd + 1 : 1; merdT = t;
    const n = ((merd - 1) % 5) + 1, m = topMerkez(k);
    if (n === 1) { kz15Sicra(k, k.x, k.y, 22, .34); k.meleT = .7; ses('mee', { n: k.i % 3, x: k.x }); pofla(k, 4); }
    else if (n === 2) { kz15Sicra(k, k.x, k.y, 38, .42); k.meleT = .7; k.notaT = .85; ses('mee', { n: k.i % 3, x: k.x }); ses('nota', { n: 4, x: k.x }); pofla(k, 5); }
    else if (n === 3) kuzuKorosu(k);
    else if (n === 4) { pofla(k, 12); k.keyif = 1; tuySac(m.x, m.y, k.renk, 6, 1.2); ses('kikir', { n: 1, x: k.x }); kz15Sicra(k, k.x, k.y, 26, .36); }
    else {   // gizli sürpriz: bütün peşteki kuzular aynı anda takla atar, notalar zincirle yükselir, tüy saçılır
      for (const o of KUZULAR) if (peste(o) && !o.sic) { kz15Sicra(o, o.x, o.y, 56, .58); o.sic.takla = true; o.sic.tU = .1; o.meleT = .5; const mo = topMerkez(o); tuySac(mo.x, mo.y, o.renk, 3, 1); }
      ses('zincir', { n: 4, x: k.x });
    }
    return true;
  }

  // ── yün yastıkları: kırpılan yün yolda pofuduk yığın olarak kalır ('ustten', h 14: yürüyerek geçilir, üstüne zıplayınca "pof") ──
  const YASTIK = [];
  TUR.kaydet('k15KuzuYastik', {
    kur(o) { o.cisim = { w: 76, h: 14, tip: 'ustten', aktif: false, dx: 0, dy: 0 }; o.ez = 0; o.ezV = 0; o.on = 0; o.sonT = -9; o.seri = 0; o.icinde = false; YASTIK.push(o); },
    guncelle(o, dt) {
      if (!(dt > 0) || !o.cisim.aktif) return;
      o.ezV += (-o.ez * 240 - o.ezV * 13) * dt; o.ez += o.ezV * dt; o.on = Math.min(1, o.on + dt * 2.5);
      const ic = Math.abs(P.x - o.x) < 36 && P.ground && !P.ucus && Math.abs(P.y - ZEMIN) < 3;   // yürüyerek içinden geçerken ayak altında lif pofu
      if (ic && !o.icinde) {
        o.ezV += 3; tuySac(P.x, o.y - 8, o.ri, 2, .6); ses('pof', { n: 1, x: o.x });
        if (!yastikDendi) { yastikDendi = true; soyleSerbest('p_yn_kuzu_yastik'); }
      }
      o.icinde = ic;
    },
    ustune(o, vy) {
      if (!o.cisim.aktif || !(vy > 260)) return;
      o.seri = t - o.sonT < 1.6 ? o.seri + 1 : 0;
      o.ezV += 7; tuySac(o.x, o.y - 12, o.ri, 5, 1.1); ses('pof', { n: 3 + Math.min(o.seri, 3), x: o.x });
      if (o.seri < 2) { P.vy = -700 * (o.seri ? .72 : 1); P.ground = false; P.dj = true; P.buf = 0; o.sonT = t; }   // art arda üçüncüde yumuşakça durur
    },
    ciz(o, tm) {
      if (!o.cisim.aktif || o.x < cam.x - 120 || o.x > cam.x + VW + 120) return;
      const s = (.4 + .6 * o.on) * OLCEK, ez = Math.max(-.3, Math.min(.45, o.ez)), sx = 1 + ez * .5, sy = 1 - ez, li = kz15Lod(16 * s * (typeof S === 'number' ? S : 1));
      g.fillStyle = 'rgba(90,60,50,.14)'; g.beginPath(); g.ellipse(o.x, o.y + 1, 40 * s * sx, 5, 0, 0, KZ15_TAU); g.fill();
      for (let i = 0; i < YAS_OBEK.length; i++) {
        const q = YAS_OBEK[i];
        kz15ObekCiz(g, o.x + q[0] * s * sx, o.y + (q[1] - 2) * s * sy + Math.sin(tm * 2 + i) * .4, q[2] * s * (1 + Math.max(0, ez) * .2), o.ri, li, q[1] < -10 ? 0 : 1, i & 1);
      }
    }
  });
  const YAS_OBEK = [[-26, -8, 12], [24, -8, 12], [-12, -11, 14], [12, -12, 14], [0, -16, 15], [-4, -24, 11], [9, -22, 9]];
  for (let i = 0; i < 4; i++) nesne('k15KuzuYastik', X0 + i, ZEMIN, { ri: i });
  function yastikKur(k) {
    const o = YASTIK[k.i]; if (!o || o.cisim.aktif) return;
    let x = k.x;
    for (const q of YASTIK) if (q !== o && q.cisim.aktif && Math.abs(q.x - x) < 90) x = q.x + (x >= q.x ? 90 : -90);
    o.x = x; o.y = ZEMIN; o.ri = k.renk; o.on = 0; o.ez = .3; o.ezV = 0; o.cisim.aktif = true;
  }

  // ── olaylar: zıplama, kaydırak, balon, final ──
  if (typeof OLAY !== 'undefined') {
    OLAY.on('ziplama', () => liderZipla(false));
    OLAY.on('ciftZiplama', () => liderZipla(true));
    // Kurdele kaydırağı: peşteki kuzular da sırayla kayar (her kayışta). Babaanne kurdelenin başını geçmeden çıkmazlar (onun önüne geçmezler).
    const kayBasla = (k, deneme) => {
      const KY = window.KAYDIRAK15, B = babaanne();
      if (!KY || !peste(k) || k.sic) return;
      if (B && KY.RS + 10 > B.x - MIN_BA) { if (deneme < 20) zaman(.3, () => kayBasla(k, deneme + 1)); return; }
      k.durum = 'kay'; k.kf = 'cik'; k.meleT = .5;
      atla(k, KY.RS + 10, false, KY.kurY(KY.RS + 10));
    };
    OLAY.on('yunKaydirakBasla', () => {
      const KY = window.KAYDIRAK15; if (!KY || !Number.isFinite(KY.RS)) return;
      for (const k of KUZULAR) if (peste(k)) zaman(.8 + k.k * .7, () => kayBasla(k, 0));
    });
    OLAY.on('yunBalonKalkis', () => {
      if (!window.BALON15) return;
      balonUcus = true;
      for (const k of KUZULAR) if (peste(k) || k.durum === 'katil') {
        zaman(.25 + k.k * .3, () => {
          if (!peste(k) && k.durum !== 'katil') return;
          k.durum = 'balon'; k.sic = null; k.z = 0; k.bvx = 0; k.bvy = 0; k.ponpon = 0; k.meleT = .6;
          ezil(k, -1.4); ses('pof', { x: k.x });
        });
      }
    });
    OLAY.on('yunBalonInis', () => { balonUcus = false; for (const k of KUZULAR) k.inis = true; });
    OLAY.on('yunBalonBitti', () => {
      balonUcus = false;
      for (const k of KUZULAR) if (k.durum === 'balon') zaman(.2 + k.k * .25, () => kuzuIn(k));
    });
    // Final: peşteki kuzular Babaanne'nin SOLUNDA (sıra korunur) kıvrılıp uyur
    OLAY.on('yunFinalBasla', v => {
      const fx = v && Number.isFinite(v.x) ? v.x : P.x, B = babaanne();
      const bas = Math.min(B ? B.x : fx - 100, fx - 100);
      let j = 0;
      for (let kk = 0; kk < 4; kk++) for (const k of KUZULAR) if (k.k === kk && ['takip', 'bekle', 'balon', 'in', 'katil', 'kay'].indexOf(k.durum) >= 0) {
        if (k.durum === 'balon') kuzuIn(k);
        k.finalX = bas - 80 - j * 56; k.durum = 'final'; k.hopT = .4 + j * .25; k.uyudu = false; j++;
      }
    });
  }
  // Ponponu bırakıp zemine hop (ponpon yukarı süzülür): Babaanne'nin ARKASINA (Feza'nın gerisine), sırayla iner
  function kuzuIn(k) {
    if (k.durum !== 'balon') return;
    k.durum = 'in';
    const B = babaanne();
    const bx = B && Math.abs(B.x - P.x) < 400 ? Math.min(B.x, P.x - 85) : P.x - 90;
    const zx = Math.min(k.x, bx - BA_ARA - 6 - Math.max(0, k.k) * ARA), zy = zeminY(zx);
    k.sic = { u: 0, T: .55, x0: k.x, y0: k.y, x1: zx, y1: zy, h: Math.max(10, 40 - (zy - k.y) * .1), haz: 0, atla: false, takla: false, tU: 0 };
    ses('mee', { n: k.i % 3, x: k.x });
  }

  // ── süs: ponpon çiçekler (çayırda seyrek): Feza geçerken eğilip tüy salar, dokununca nota çalar ──
  const CICEKLER = [[476, 1, .9], [492, 3, 1.1], [533, 0, .8], [548, 2, 1], [590, 3, .9], [606, 1, 1.15], [650, 0, 1], [668, 2, .85], [700, 3, 1.05], [714, 1, .9]]
    .map(([c, r, b], i) => ({ x: c * T + ((i * 17) % 23), r, b, f: i * 1.3, e: 0, eV: 0, ic: false, n: i % 8 }));
  const CIC_PON = { sx: 1, sy: 1, don: 0, hale: 1 };
  function cicekAdim(dt) {
    for (const cc of CICEKLER) {
      cc.eV += (-cc.e * 200 - cc.eV * 9) * dt; cc.e += cc.eV * dt;
      if (Math.abs(cc.x - P.x) > 400) { cc.ic = false; continue; }
      const ic = Math.abs(P.x - cc.x) < 24 && !P.ucus;
      if (ic && !cc.ic) { cc.eV += Math.max(-4, Math.min(4, P.vx * .016)) || 2; tuySac(cc.x, ZEMIN - 30 * cc.b - 6, cc.r, 2, .5); }
      cc.ic = ic;
    }
  }
  function cicekCiz(cc, tm) {
    const R = KZ15_RENK[cc.r], egim = Math.max(-1, Math.min(1, cc.e)), sal = Math.sin(tm * 1.3 + cc.f) * 2.4 * cc.b + egim * 12, h = 30 * cc.b, x = cc.x, y = ZEMIN + 2;
    g.strokeStyle = '#7fbf8e'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + sal * .2, y - h * .5, x + sal, y - h); g.stroke();
    g.fillStyle = '#8fcf98'; g.beginPath(); g.ellipse(x + 5, y - h * .35, 6, 2.6, -.5, 0, KZ15_TAU); g.fill();
    const px = x + sal, py = y - h - 7 * cc.b, r = 8 * cc.b;
    if (window.YD15 && typeof YD15.ponpon === 'function') { CIC_PON.don = egim * .4; try { YD15.ponpon(g, px, py, r * 1.05, R.yumak, CIC_PON); return; } catch (e) { /* düz */ } }
    g.fillStyle = R.koyu; g.beginPath(); g.arc(px, py + 1, r + 1.2, 0, KZ15_TAU); g.fill();
    g.fillStyle = R.orta;
    for (let i = 0; i < 6; i++) { const a = i / 6 * KZ15_TAU; g.beginPath(); g.arc(px + Math.cos(a) * r * .45, py + Math.sin(a) * r * .45, r * .62, 0, KZ15_TAU); g.fill(); }
  }
  function cicekDokun(x, y) {
    for (const cc of CICEKLER) {
      const hx = cc.x + Math.sin(t * 1.3 + cc.f) * 2.4 * cc.b, hy = ZEMIN + 2 - 30 * cc.b - 7 * cc.b;
      if (Math.hypot(x - hx, y - hy) > 24) continue;
      cc.eV += 6; ses('nota', { n: cc.n, x: cc.x }); tuySac(hx, hy, cc.r, 2, .6);
      return true;
    }
    return false;
  }
  // Saklambaççının ponpon çalısı (yolun gerisinde) ve saklıyken çalının üstünden görünen kulak uçları
  const CALI_PON = [[-44, -26, 30, '#8fcf98'], [42, -24, 29, '#86c9a0'], [-16, -46, 34, '#9ad8a6'], [20, -50, 33, '#8fcf98'], [0, -26, 36, '#a3dcb0']];
  const CALI_O = { sx: 1, sy: 1, don: 0, hale: 1 };
  function caliCiz(tm, k) {
    if (CALI_X < cam.x - 200 || CALI_X > cam.x + VW + 200) return;
    const y0 = ZEMIN - 18, rz = window.YD15 && YD15.ruzgar ? YD15.ruzgar(tm) : 0;
    if (k && k.sakli) {   // kulak uçları: çalının tepesinin arkasından kıpır kıpır
      const kp = Math.sin(tm * 3.1) * .18 + (Math.sin(tm * .7) > .8 ? Math.sin(tm * 18) * .25 : 0);
      for (const sy of [-1, 1]) {
        g.save(); g.translate(CALI_X + sy * 16, y0 - 82); g.rotate(sy * (.5 + kp));
        g.fillStyle = KZ15_YUZ_G; g.beginPath(); g.ellipse(0, 0, 5.4, 11, 0, 0, KZ15_TAU); g.fill();
        g.fillStyle = '#f5b2ae'; g.beginPath(); g.ellipse(0, 1, 2.8, 7, 0, 0, KZ15_TAU); g.fill();
        g.restore();
      }
    }
    for (let i = 0; i < CALI_PON.length; i++) {
      const q = CALI_PON[i], x = CALI_X + q[0] + rz * 1.2 * (q[1] < -40 ? 1 : .4), y = y0 + q[1] * .95;
      if (window.YD15 && typeof YD15.ponpon === 'function') { CALI_O.don = rz * .05; try { YD15.ponpon(g, x, y, q[2], q[3], CALI_O); continue; } catch (e) { /* düz */ } }
      g.fillStyle = q[3]; g.beginPath(); g.arc(x, y, q[2], 0, KZ15_TAU); g.fill();
    }
  }

  // ── kuzu çizimi (dünya katmanı) ──
  const KO = { yun: 1, renk: 0, poz: 'dur', bak: 1, arka: false, keyif: 0, faz: 0, ez: 0, egik: 0, gozKapa: false, agizAc: false, utangac: false, tekGoz: false,
    don: 0, ponpon: 0, kulak: 0, pof: 0, jig: 0, titre: 0, yunDon: 0, sirt: 0, takla: 0, bere: null, balon: 0, esne: 0, sakla: 0 };
  const ez3 = u => u * u * (3 - 2 * u);
  function kuzuCizAsil(c, k, tm) {
    let poz = 'dur';
    if (k.durum === 'uyu' || (k.durum === 'final' && k.uyudu)) poz = 'uyu';
    else if (k.meleT > 0) poz = 'mele';
    else if ((k.sic && k.z > 4) || k.durum === 'balon') poz = 'zipla';
    else if (k.durum === 'otla' && Math.abs(k.hedefX - k.x) > 2 && k.ovus <= 0) poz = 'yuru';
    else if (k.itT > 0) poz = 'yuru';
    let ez = k.ez + Math.sin(tm * 26) * .07 * k.gidik, egik = 0, gozKapa = false, agizAc = false, keyif = k.keyif;
    if (k.hapsT >= 0) {   // hapşırma: hazırlıkta baş geri + gözler sıkı; anında baş öne, ağız açık
      if (k.hapsT < .55) { egik = -.35 * (k.hapsT / .55); gozKapa = true; ez -= .08 * (k.hapsT / .55); }
      else { const u = (k.hapsT - .55) / .5; egik = .3 * (1 - u); gozKapa = u < .4; agizAc = true; keyif = 0; }
    }
    if (k.gidik > .2 && k.hapsT < 0) egik += Math.sin(tm * 19) * .1 * k.gidik;   // kıkırdama: baş titrer
    let sirt = 0;
    if (k.sirtT >= 0) { const u = k.sirtT; sirt = u < .5 ? ez3(u / .5) : u < 1.7 ? 1 : 1 + ez3(Math.min(1, (u - 1.7) / .5)); agizAc = sirt > .6 && sirt < 1.4; keyif = 1; }
    let takla = 0;
    if (k.sic && k.sic.takla && k.sic.haz <= 0) takla = ez3(Math.max(0, Math.min(1, (k.sic.u - k.sic.tU) / Math.max(.2, .92 - k.sic.tU))));
    const esne = k.esneT > 0 ? Math.sin(Math.PI * (1 - k.esneT / 1.1)) : 0;
    const sakla = k.saklaT > 0 ? Math.sin(Math.PI * Math.min(1, (1.6 - k.saklaT) / 1.6)) : 0;
    const bak = k.donT >= 0 ? Math.cos(k.don) * (k.yon || 1) : k.bak;
    const arka = k.donT >= 0 && Math.sin(k.don) < -.05;
    const ucan = k.durum === 'balon' && k.ponpon > .02;
    const ar = k.arka || 0;   // yalnız saklambaççı: yolun gerisinde, biraz yukarıda ve küçük
    let horlama = 0;
    if (k.durum === 'uyu' && k.balonYokT <= 0) { const ph = k.horT * 2.2, dev = Math.floor(ph / KZ15_TAU) % 3 === 2; horlama = (.5 - .5 * Math.cos(ph)) * (dev ? 1.25 : .7); }
    const o = KO;
    o.yun = k.yunGos; o.renk = k.renk; o.poz = poz; o.bak = bak; o.arka = arka; o.keyif = keyif; o.faz = k.faz; o.ez = ez; o.egik = egik;
    o.gozKapa = gozKapa; o.agizAc = agizAc; o.utangac = k.utanT > 0; o.tekGoz = k.tekGozT > 0; o.don = k.donT >= 0 ? k.don : 0; o.ponpon = k.ponpon;
    o.kulak = k.gidik * Math.sin(tm * 21) * .25; o.pof = k.pof + sakla * .7; o.jig = k.jig; o.titre = Math.max(k.gidik, k.ovus * .6, k.brrT > 0 ? 1 : 0);
    o.yunDon = k.yunDon; o.sirt = sirt; o.takla = takla; o.bere = k.bere; o.balon = horlama; o.esne = esne; o.sakla = sakla;
    const viz = OLCEK * (ucan ? .85 : 1) * (1 - ar * .2) * (k.genis && peste(k) && !k.sic ? 1.07 : 1);
    if (ucan) {   // ipte sarkaç: ponponun altından hafifçe salınır (hız yönüne geride kalır)
      const ax = k.x, ay = k.y - 120 * OLCEK * .85, a = Math.sin(tm * 1.5 + k.k * 1.4 + .9) * .09 - Math.max(-.15, Math.min(.15, k.bvx * .0006));
      c.save(); c.translate(ax, ay); c.rotate(a); c.translate(-ax, -ay);
    }
    window.kuzu15Ciz(c, k.x, k.y - k.z - ar * 22, viz, tm, o);
    if (ucan) c.restore();
  }
  // Akşam ve gecede dünyanın karakter tonu varsa (dn15KarakterCiz) kuzu da onunla çizilir (çıkartma gibi durmasın)
  const CIZ_A = { k: null, tm: 0 };
  function kuzuCizTonlu(c) { kuzuCizAsil(c, CIZ_A.k, CIZ_A.tm); }
  function kuzuCiz(k, tm) {
    if (k.x < cam.x - 220 || k.x > cam.x + VW + 220) return;
    if (k.sakli) return;   // saklı: yalnız kulak uçları (caliCiz)
    const dk = window.dn15KarakterCiz, gun = typeof window.dn15Gun === 'function' ? window.dn15Gun(k.x) : 0;
    if (typeof dk === 'function' && gun >= .3 && k.durum !== 'balon') {
      CIZ_A.k = k; CIZ_A.tm = tm;
      try { dk(kuzuCizTonlu, k.x, k.y - k.z); } catch (e) { kuzuCizAsil(g, k, tm); }
      g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    } else kuzuCizAsil(g, k, tm);
    if (k.notaT > 0 && k.donT < 0) {   // koroda havada süzülen nota
      const m = topMerkez(k), u = 1 - k.notaT / .85;
      g.save(); g.translate(m.x + 18 + 8 * u, m.y - 35 - 24 * u); g.rotate(-.18);
      g.globalAlpha = Math.min(1, k.notaT * 4); g.fillStyle = KZ15_RENK[k.renk].koyu;
      g.beginPath(); g.ellipse(0, 0, 5, 3.3, -.32, 0, KZ15_TAU); g.fill();
      g.strokeStyle = g.fillStyle; g.lineWidth = 2.5; g.beginPath(); g.moveTo(4, 0); g.lineTo(4, -14); g.quadraticCurveTo(10, -14, 12, -9); g.stroke(); g.restore();
    }
    if (k.durum === 'final' && k.uyudu) {   // finalde uyuyan kuzu: başının üstünde yavaşça yükselen minik yün tüyü
      const m = topMerkez(k), u = (tm * .35 + k.faz) % 1, R = KZ15_RENK[k.renk];
      g.globalAlpha = Math.sin(u * Math.PI) * .8; g.fillStyle = R.acik;
      g.beginPath(); g.arc(m.x + k.yon * 30 + Math.sin(u * 6) * 5, m.y - 26 - u * 40, 4 + u * 3, 0, KZ15_TAU); g.fill(); g.globalAlpha = 1;
    }
  }
  // Yünden yumağa uzanan bükümlü iplik (çekilme noktası yünün çevresinde spiral çizer) + büyüyen yumak
  function ipVeYumakCiz(k) {
    const y = k.yumak; if (!y || y.bitti || y.r < 1 || y.ucus) return;
    const R = KZ15_RENK[k.renk], m = topMerkez(k), O = kz15Olcu(k.yunGos), a = k.ipFaz;
    const sx = m.x + Math.cos(a) * O.rx * .55 * OLCEK, sy = m.y + Math.sin(a) * O.ry * .42 * OLCEK;
    const ex = y.x - Math.sign(y.x - k.x) * y.r * .25, ey = y.y - y.r * .85, cx = (sx + ex) / 2, cy = Math.max(sy, ey) + 14;
    if (window.YD15 && typeof YD15.ip === 'function') { try { YD15.ip(g, sx, sy, cx, cy, ex, ey, 2.4, R.yumak); } catch (e) { /* düz */ } }
    else { g.strokeStyle = R.yumak; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke(); }
    kz15YumakCiz(g, y.x, y.y, y.r, R, k.ipFaz * 1.3 + (k.donT >= 0 ? k.don * 1.5 : 0), k.i, zeminY(y.x));
  }
  // Davet: henüz okşanmamış kuzunun yününden gevşek bir ip ucu sarkar, Feza yaklaştıkça belirginleşip kıpırdar ("çek beni")
  function davetCiz(k, tm) {
    if ((k.durum !== 'otla' && k.durum !== 'uyu') || k.ok > 0 || k.sakli || (k.sic && k.sic.atla)) return;
    const d = Math.abs(P.x - k.x); if (d > 420) return;
    const R = KZ15_RENK[k.renk], m = topMerkez(k), O = kz15Olcu(k.yunGos), yan = P.x > k.x ? -1 : 1;
    const x0 = m.x - yan * O.rx * .5 * OLCEK, y0 = m.y + O.ry * .45 * OLCEK, rz = window.YD15 && YD15.ruzgar ? YD15.ruzgar(tm) : 0;
    const w = Math.sin(tm * 3.2 + k.faz) * 5 + rz * 4, x1 = x0 - yan * 10 + w, y1 = y0 + 20;
    g.globalAlpha = Math.min(1, (1 - d / 420) * 1.6);
    if (window.YD15 && typeof YD15.ip === 'function') { try { YD15.ip(g, x0, y0, x0 - yan * 4 - w * .4, y0 + 12, x1, y1, 2.2, R.yumak); } catch (e) { /* düz */ } }
    else { g.strokeStyle = R.yumak; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 - yan * 4 - w * .4, y0 + 12, x1, y1); g.stroke(); }
    g.globalAlpha = 1;
  }
  function suruCiz(tm) {
    for (const k of KUZULAR) {
      if (k.huy === 'sakla') { if (k.sakli || Math.abs(k.x - CALI_X) > 140) { caliCiz(tm, k); kuzuCiz(k, tm); } else { kuzuCiz(k, tm); caliCiz(tm, k); } }
      else kuzuCiz(k, tm);
      ipVeYumakCiz(k); davetCiz(k, tm);
    }
  }

  // Kuzular karakter katmanında (Babaanne'den ÖNCE). Katman yoksa kameraya yapışık taşıyıcı nesneyle.
  const KATMAN = typeof YUN15.karakter === 'function';
  if (KATMAN) YUN15.karakter(suruCiz);
  TUR.kaydet('k15KuzuSuru', {
    guncelle(o) { o.x = cam.x + (typeof VW === 'number' ? VW : 1000) / 2; },
    ciz(o, tm) { if (!KATMAN) suruCiz(tm); }
  });
  nesne('k15KuzuSuru', 600, ZEMIN, {});

  // Öbek resimlerini önceden ısıt (karede en çok bir): o anki ölçekte yünlü ve kırpılmış boy, dört renk
  function isitAdim() {
    if (t < 1.2) return;
    const s = (typeof S === 'number' && S > 0 ? S : 1) * OLCEK;
    const ihtiyac = [kz15Lod(kz15Olcu(1).br * s), kz15Lod(kz15Olcu(0).br * s), 0];
    for (let n = 0; n < 12; n++) {
      const i = (isitI + n) % 12, ri = i % 4, li = ihtiyac[Math.floor(i / 4)];
      if (kz15Isit(ri, li)) { isitI = i; return; }
    }
  }

  const DURAK = YUN15.durak({
    ad: 'kuzu', x0: X0, x1: X1,
    adim(dt) {
      if (!(dt > 0) || !Number.isFinite(dt)) return;
      dt = Math.min(dt, .05); t += dt;
      for (let i = ZAMAN.length - 1; i >= 0; i--) { ZAMAN[i].sn -= dt; if (ZAMAN[i].sn <= 0) { const f = ZAMAN[i].fn; ZAMAN.splice(i, 1); try { f(); } catch (e) {} } }
      dugmeAraligi();
      siraKur();
      const B = babaanne(); if (B && !balonUcus) sagaDusen(B);
      for (const k of KUZULAR) kuzuAdim(k, dt);
      aralikKoru(dt);
      tuyAdim(dt); cicekAdim(dt);
      FZ_TUY.t = Math.max(0, FZ_TUY.t - dt);
      isitAdim();
      if (!oyunda()) return;
      const cayirda = P.x > X0 * T - 40 && P.x < X1 * T + 40;
      if (!girisDendi && P.x > sut(KZ15_EV[0]) - 380) { girisDendi = true; say('p_yn_kuzu_oksa'); }
      if (!sevincDendi && P.x > X1 * T && typeof V15 !== 'undefined' && V15.kuzu >= 2) { sevincDendi = true; say('p_yn_kuzu_sevinc'); }
      if (typeof V15 !== 'undefined' && V15.kuzu >= 4) DURAK_SES.bitti = true;
      // Hiç okşanmadıysa ~20 sn sonra Pırıl en yakın yünlü kuzuyu bir kez gösterir
      let herhangi = false; for (const k of KUZULAR) if (k.ok > 0) { herhangi = true; break; }
      if (!yardimVerildi && !herhangi && cayirda && !P.ucus) {
        yardimT += dt;
        if (yardimT > 20) {
          let en = null, ed = 1e9;
          for (const k of KUZULAR) { const d = Math.abs(k.x - P.x); if ((k.durum === 'otla' || k.durum === 'uyu') && !k.sakli && d < ed) { ed = d; en = k; } }
          if (en && typeof drGuide === 'function') {
            yardimVerildi = true;
            const m = topMerkez(en, true);
            try {
              dragonInit();
              if (typeof drFree === 'function' && !drFree() && D.mode !== 'ilgi' && D.mode !== 'otur') { yardimVerildi = false; yardimT = 18; }
              else { drGuide({ x: m.x, y: m.y - m.r * .55, tip: 'k15Kuzu' }); say('p_yn_kuzu_yardim'); }
            } catch (e) {}
          }
        }
      } else if (herhangi) yardimVerildi = true;
    },
    cizArka(tm) {
      for (const cc of CICEKLER) if (cc.x > cam.x - 40 && cc.x < cam.x + VW + 40) cicekCiz(cc, tm);
    },
    ciz() {
      tuyCiz();
      if (!KATMAN) for (const k of KUZULAR) if (!pesteMi(k)) { kuzuCiz(k, t); ipVeYumakCiz(k); }
    },
    cizOn(tm) {
      // uçan yumak ve bere Feza'nın önünden geçebilir (nesneler yay çizerek karakterlerin üstünden uçar)
      for (const k of KUZULAR) {
        if (k.yumak && k.yumak.ucus && !k.yumak.bitti) kz15YumakCiz(g, k.yumak.x, k.yumak.y, k.yumak.r, KZ15_RENK[k.renk], k.yumak.ucus.u * 9, k.i, null);
        if (k.bereUc) { g.save(); g.translate(k.bereUc.x, k.bereUc.y); g.rotate(k.bereUc.u * 7); g.scale(OLCEK * 1.25, OLCEK * 1.25); kz15Bere(g, 0, 4, (k.i + 2) % 4, tm, k.faz, 1); g.restore(); }
      }
      fezaTuyCiz();
    },
    dokun(x, y, id) {
      const k = isabet(x, y);
      if (k) {   // yünlü kuzu: sürterek okşanır (parmak izlenir); dokununca "pof" kabarır, tüy saçar
        parmak[id] = { k, x, y };
        const ilk = k.ok === 0;
        oksa(k, .2, x, y); pofla(k, 4.5); tuySac(x, y, k.renk, 3, .8); ses('pof', { n: 2, x: k.x });
        if (!k.sic && k.durum === 'otla' && ilk && k.huy !== 'sakla') kz15Sicra(k, k.x, k.y, 10, .24);
        return true;
      }
      cicekDokun(x, y);   // çiçek nota çalar ama dokunuşu yutmaz (Feza yürür)
      return false;       // peşteki kuzulara dokunuşu tepki15 yönlendirir (KZ15.tepki); boş yere dokunuş hiçbir şey ilerletmez
    },
    surukle(x, y, id) {
      const p = parmak[id]; if (!p) return false;
      const d = Math.hypot(x - p.x, y - p.y); p.x = x; p.y = y;
      const k = p.k, m = topMerkez(k);
      if (k.ok < 1 && Math.hypot(x - m.x, y - m.y) < m.r * 1.35 && d > .5) {
        oksa(k, Math.min(d, 80) / 330, x, y);
        if ((k.tuyS = (k.tuyS || 0) + d) > 60) { k.tuyS = 0; tuySac(x, y, k.renk, 1, .6); }
      }
      return true;
    },
    birak(x, y, id) { const v = !!parmak[id]; delete parmak[id]; return v; }
  });
  addEventListener('keydown', e => {
    if (e.repeat || (e.code !== 'Enter' && e.code !== 'Space') || DURUM !== 'oyun' || P.ucus || P.kilit > 0 || P.fade > 0 ||
      P.x < X0 * T || P.x > X1 * T || (e.target && /^(BUTTON|INPUT|SELECT|A|TEXTAREA)$/.test(e.target.tagName))) return;
    let en = null, mesafe = 142;
    for (const k of KUZULAR) {
      if (k.durum !== 'otla' && k.durum !== 'uyu' && !peste(k)) continue;
      const d = Math.hypot(k.x - P.x, k.y - P.y);
      if (d < mesafe) { en = k; mesafe = d; }
    }
    if (!en) return;
    if (peste(en)) { takipTepki(en); return; }
    const m = topMerkez(en); oksa(en, .2, m.x, m.y); pofla(en, 4.5);
  });

  // Ortak okuma kancası (BILBO, YERLESIM, FINAL, Pırıl'ın ışığı): kuzuların yeri. Büyük atlayıştaki kuzu havada (x yok sayılır).
  const LISTE = KUZULAR.map(k => ({ x: 0, y: 0, durum: '', peste: false, renk: KZ15_RENK[k.renk].yumak, yun: 1 }));
  const liste = () => {
    for (let i = 0; i < KUZULAR.length; i++) {
      const k = KUZULAR[i], o = LISTE[i], havada = !!(k.sic && k.sic.atla);
      o.x = havada ? NaN : k.x; o.y = k.y - k.z - (k.arka || 0) * 22; o.durum = havada ? 'atla' : k.durum; o.peste = pesteMi(k); o.yun = k.yunGos;
    }
    return LISTE;
  };   // aynı dizi, alanlar yerinde güncellenir
  window.KUZU15 = { liste, finalde: true };
  // Test ve ortak kanca (tepki15 peşteki kuzuya dokununca KZ15.tepki(i) çağırır)
  window.KZ15 = {
    get kuzular() { return KUZULAR; }, liste, get sira() { return SIRA; }, get dugme() { return DA; },
    tepki(i) { return takipTepki(KUZULAR[i]); },
    get yardim() { return [yardimVerildi, +yardimT.toFixed(1)]; }, topMerkez: k => topMerkez(k, true),
    oksa: (i, m) => { const k = KUZULAR[i]; if (k) oksa(k, m == null ? 1 : m, k.x, k.y - 40); },
    zipla: cift => liderZipla(!!cift), obekSay: () => KZ15_OBEK.size
  };
})();
