/* kuzu15.js — Bölüm 15 (Babaannemin Yün Ülkesi), Durak 4: Kuzu Çayırı (sütun 470–720). Sahibi: KUZU.
   Çayırda dört kuzu var; yünleri o kadar uzamış ki kocaman pofuduk toplara dönmüşler (yalnız yüzleri ve minik ayakları görünür).
   Feza bir kuzuyu parmağıyla OKŞAR (üstünde parmağını sürter; tek dokunuş da küçük ilerleme): kuzu gıdıklanır, kıkırdar, bir kez de
   hapşırır; yün yumuşakça sarılıp kuzunun yanında renkli bir YUMAK olur, kuzu kendi etrafında iki tur dönerek incelir, utangaç bir
   "mee" der, sevinçle hoplar ve Feza'nın peşine takılır. Yumak Babaanne'nin sepetine (yoksa Feza'ya) uçar; rengi V15.renkler'e eklenir,
   V15.kuzu artar. Peşteki kuzuya dokununca hoplar ve meler.
   Kuzular Babaanne'nin hemen ARKASINDA sıkı ama üst üste binmeyen bir sıra hâlinde hoplayarak gelir (kuzu–kuzu ≥ 50, kuzu–Babaanne ≥ 60).
   Balon kalkınca her kuzu minik bir ponpon balona tutunup balonun arkasından süzülür, inişte ponponu bırakıp hoplayarak iner.
   Final ('yunFinalBasla' {x,y}) gelince peşteki kuzular Feza'nın çevresinde kıvrılıp uyur (window.KUZU15.finalde = true → final15 yedek kuzu çizmez).
   Çayır kapı değildir: Feza yürüyüp geçerse yünlü kuzular yerinde kalır. Hiç dokunulmazsa ~20 sn sonra Pırıl bir kuzuyu bir kez gösterir.
   Ortak çizim: window.kuzu15Ciz(c, x, y, olcek, t, o) — saf çizim; (x,y) = ayakların orta noktası (zemin);
   o = { yun:0..1, renk:0..3, poz:'dur'|'yuru'|'uyu'|'zipla'|'mele', bak:-1..1 (yüzün yönü; 0 = tam önden, kâğıt gibi ayna çevirme YOK),
         arka:bool (sırtı dönük: yüz görünmez), yon (bak yoksa), keyif:0..1, ez:-1..1 (ezilme + / uzama -), egik (baş eğimi ekleme),
         gozKapa, utangac, ponpon:0..1 (tutunduğu ponpon balon), faz }.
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

// İki onaltılık rengi karıştır (t: 0 → a, 1 → b)
function kz15Karis(a, b, t) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), k = Math.max(0, Math.min(1, t));
  const r = Math.round((A >> 16) + ((B >> 16) - (A >> 16)) * k), gg = Math.round(((A >> 8) & 255) + (((B >> 8) & 255) - ((A >> 8) & 255)) * k), bb = Math.round((A & 255) + ((B & 255) - (A & 255)) * k);
  return 'rgb(' + r + ',' + gg + ',' + bb + ')';
}

// Bulut gibi tombul yün kümesi: elips çevresinde iri bukleler (dış koyu kenar → orta ton → üstte açık parıltı bukleleri).
// don: dönüş açısı — bukleler gövdenin etrafında akar (dönerken hacim okunur, kâğıt gibi değil)
function kz15YunKume(c, cx, cy, rx, ry, br, R, t, tohum, don) {
  const n = 12, d = don || 0;
  c.fillStyle = R.koyu;
  c.beginPath(); c.ellipse(cx, cy + 2, rx + 1.5, ry + 1.5, 0, 0, Math.PI * 2); c.fill();
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + tohum, sal = 1 + Math.sin(t * 1.6 + i * 1.7 + tohum) * .035;
    c.beginPath(); c.arc(cx + Math.cos(a) * rx * .86, cy + 2 + Math.sin(a) * ry * .84, (br + 2) * sal, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = R.orta;
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fill();
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + tohum, sal = 1 + Math.sin(t * 1.6 + i * 1.7 + tohum) * .035;
    c.beginPath(); c.arc(cx + Math.cos(a) * rx * .86, cy + Math.sin(a) * ry * .84, br * sal, 0, Math.PI * 2); c.fill();
  }
  // iç bukleler (hacim): dönüşte yatayda akar, kenara gelince küçülür (küre üstünde dolanıyormuş gibi)
  c.fillStyle = R.acik;
  for (let i = 0; i < 5; i++) {
    const u = (i / 5 + d / (Math.PI * 2)) % 1, cs = Math.cos(u * Math.PI * 2 - Math.PI / 2);   // -1..1 önde
    const sx = Math.sin(u * Math.PI * 2 - Math.PI / 2 + Math.PI / 2);
    if (cs < -.2 && d) continue;
    c.globalAlpha = .5 * (d ? (cs + .2) / 1.2 : 1);
    const px = d ? cx + sx * rx * .55 : cx + Math.cos(-Math.PI * .85 + i * .42) * rx * .5;
    const py = cy + (d ? -ry * (.25 + (i % 2) * .2) : Math.sin(-Math.PI * .85 + i * .42) * ry * .5);
    c.beginPath(); c.arc(px, py, br * .8 * (d ? .6 + .4 * Math.max(0, cs) : 1), 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = .9;
  c.beginPath(); c.arc(cx - rx * .38, cy - ry * .55, br * .55, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(cx - rx * .05, cy - ry * .72, br * .42, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;
}

// Renkli yün yumağı (sarım çizgileri döndükçe akar)
function kz15YumakCiz(c, x, y, r, R, don) {
  if (r < 1) return;
  c.fillStyle = R.koyu; c.beginPath(); c.arc(x, y + 1, r + 1.5, 0, Math.PI * 2); c.fill();
  c.fillStyle = R.yumak || R.orta; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  c.strokeStyle = R.acik; c.lineWidth = Math.max(1.2, r * .13); c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const a = don + i * 1.05;
    c.beginPath(); c.ellipse(x, y, r * 1.05, r * (.35 + i * .12), a, Math.PI * .1, Math.PI * .9); c.stroke();
  }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(x - r * .38, y - r * .4, r * .22, 0, Math.PI * 2); c.fill();
}

// Minik ponpon balon (kuzunun tutunduğu): ip + tombul ponpon
function kz15PonponBalon(c, x, y, r, R, t, faz) {
  const sal = Math.sin(t * 2.3 + faz) * 4;
  c.strokeStyle = 'rgba(120,90,80,.7)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sal * .6, y - r * 2.2, x + sal, y - r * 3.4); c.stroke();
  const bx = x + sal, by = y - r * 3.4 - r;
  c.fillStyle = R.koyu; c.beginPath(); c.arc(bx, by + 1, r + 1.4, 0, Math.PI * 2); c.fill();
  c.fillStyle = R.orta;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + faz; c.beginPath(); c.arc(bx + Math.cos(a) * r * .45, by + Math.sin(a) * r * .45, r * .6, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = R.acik; c.beginPath(); c.arc(bx - r * .3, by - r * .35, r * .32, 0, Math.PI * 2); c.fill();
}

function kz15Renk(r) { return typeof r === 'number' ? KZ15_RENK[((r % 4) + 4) % 4] : (r && r.orta ? r : KZ15_RENK[0]); }

// Kuzu: yün doluluğu (yun) ile şekil sürekli değişir — 1: kocaman yün topu, 0: ince, kısa yünlü sevimli kuzu
window.kuzu15Ciz = function (c, x, y, olcek, t, o) {
  o = o || {};
  const R = kz15Renk(o.renk), yun = Math.max(0, Math.min(1, o.yun == null ? 1 : o.yun)), poz = o.poz || 'dur';
  const bak = Math.max(-1, Math.min(1, o.bak == null ? (o.yon === -1 ? -1 : 1) : o.bak)), arka = !!o.arka;
  const faz = o.faz || 0, keyif = o.keyif || 0, uyu = poz === 'uyu', mele = poz === 'mele', zipla = poz === 'zipla';
  const ez = Math.max(-.4, Math.min(.4, o.ez || 0));
  // kırpılmış (kısa yünlü) kuzu daha soluk, kremsi tonda; yün uzadıkça renk doygunlaşır
  const sol = 1 - yun, Rg = sol > .02 ? {
    koyu: kz15Karis(R.koyu, R.orta, sol * .75), orta: kz15Karis(R.orta, R.acik, sol * .8),
    acik: kz15Karis(R.acik, '#fffaf2', sol * .7) } : R;
  c.save(); c.translate(x, y); c.scale(olcek * (1 + ez * .6), olcek * (1 - ez * .6));   // ezilme-uzama ayaktan
  const nefes = Math.sin(t * (uyu ? 1.4 : 2.2) + faz) * (uyu ? .035 : .02);
  const rx = (24 + yun * 36) * (1 + nefes), ry = (15 + yun * 37) * (1 - nefes * .6), bacakH = 14 - yun * 4;
  const cy = -bacakH - ry * .92 + (uyu ? 5 : 0), br = 5 + yun * 12;
  // gölge
  c.fillStyle = 'rgba(90,60,50,.16)'; c.beginPath(); c.ellipse(0, 1, rx * .9, 4 + yun * 2, 0, 0, Math.PI * 2); c.fill();
  // bacaklar: yandan bakarken önde-arkada, önden bakarken yan yana (bak ile sürekli)
  const yuru = poz === 'yuru' ? Math.sin(t * 9 + faz) : 0, ab = Math.abs(bak);
  c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const arkaB = i % 2 === 0, yanX = [-1, -.45, .45, 1][i];
    const bx = yanX * rx * (.5 * ab + .3 * (1 - ab)), s = (i < 2 ? 1 : -1) * yuru * 5 * (arkaB ? -1 : 1) * bak;
    const ayakY = uyu ? -1 : zipla ? -bacakH * .45 + Math.sin(t * 14 + i) * 2 : -1.5;
    c.strokeStyle = arkaB ? KZ15_TOYNAK : KZ15_BACAK; c.lineWidth = 5.5;
    c.beginPath(); c.moveTo(bx, cy + ry * .5); c.lineTo(bx + s, ayakY); c.stroke();
    c.fillStyle = KZ15_TOYNAK; c.beginPath(); c.ellipse(bx + s, ayakY, 3.6, 2.4, 0, 0, Math.PI * 2); c.fill();
  }
  // kuyruk: yüzün tersinde; önden bakınca gövdenin arkasında kalır, sırtı dönükken önde görünür
  const kuyX = -bak * rx * .98, kuyCiz = () => kz15YunKume(c, kuyX, cy - ry * .15, 5 + yun * 3, 5 + yun * 3, 3 + yun * 2, Rg, t, 2.1);
  if (!arka) kuyCiz();
  kz15YunKume(c, 0, cy, rx, ry, br, Rg, t, faz, o.don || 0);
  if (arka) { if (ab > .25) kuyCiz(); else kz15YunKume(c, kuyX * .3, cy - ry * .05, 6 + yun * 3, 6 + yun * 3, 3.5 + yun * 2, Rg, t, 2.1); }
  if (!arka) {
    // baş: yüzün baktığı yanda; bak=0'da tam önde (yünün ortasında)
    const egik = ((mele ? -.3 : uyu ? .25 : keyif * .14 + Math.sin(t * 1.1 + faz) * .03) + (o.egik || 0)) * (bak >= 0 ? 1 : -1) * Math.min(1, ab * 3 + .2);
    const hb = 1.22 + yun * .18;
    const hx = bak * (rx * .78 + 2 - yun * 6), hy = cy + ry * .1 - (1 - yun) * 9 + (uyu ? 7 : 0) + (1 - ab) * ry * .18 + (o.utangac ? 3 : 0);
    c.save(); c.translate(hx, hy); c.rotate(egik); c.scale(hb, hb);
    const kul = Math.sin(t * 2 + faz) * .08 + (o.kulak || 0), mx = 3 + bak * 2;   // yüz ortası (bakış yönüne kayar)
    // iki kulak (simetrik, sarkık, içi pembe) — her açıdan aynı kalıp, ayna çevirme yok
    for (const sy of [-1, 1]) {
      const ex = mx + sy * (13 - bak * sy * 1.5), a = sy * (.45 + kul);
      c.fillStyle = KZ15_YUZ_G; c.beginPath(); c.ellipse(ex, -1.5, 8.4, 4.1, a, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f5b2ae'; c.beginPath(); c.ellipse(ex + sy * .5, -1.1, 5, 2, a, 0, Math.PI * 2); c.fill();
    }
    // yüz
    c.fillStyle = KZ15_YUZ_G; c.beginPath(); c.ellipse(mx, 1.2, 13.4, 12.4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = KZ15_YUZ; c.beginPath(); c.ellipse(mx, 0, 12.6, 11.6, 0, 0, Math.PI * 2); c.fill();
    // alında yün perçemi
    c.fillStyle = Rg.orta;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(mx - 7.5 + i * 5, -10 + Math.abs(i - 1.5) * 1.2, 4 + yun, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = Rg.acik; c.beginPath(); c.arc(mx - 4, -12, 2, 0, Math.PI * 2); c.fill();
    // gözler: iri, parlak; uykuda, okşanırken, hapşırırken mutlu/sıkı kapalı yay
    const kirp = (Math.sin(t * .9 + faz * 3) > .985) ? 1 : 0, ex0 = mx + bak * 1.2;
    for (const sy of [-1, 1]) {
      const gx = ex0 + sy * 5, gb = 1 - Math.max(0, -sy * bak) * .14, gy = o.utangac ? 2 : 1;
      if ((uyu && !(o.tekGoz && sy > 0)) || (!uyu && (keyif > .35 || kirp || o.gozKapa))) {
        c.strokeStyle = KZ15_GOZ; c.lineWidth = 1.7; c.lineCap = 'round'; c.beginPath();
        if (o.gozKapa) { c.moveTo(gx + 2.2 * sy, gy - 2); c.lineTo(gx - 2.2 * sy, gy); c.lineTo(gx + 2.2 * sy, gy + 2); }   // sıkıca yumulmuş > <
        else c.arc(gx, gy - (uyu ? 1.5 : 0), 2.8 * gb, uyu ? .2 : Math.PI + .2, uyu ? Math.PI - .2 : Math.PI * 2 - .2);
        c.stroke();
      } else {
        c.fillStyle = KZ15_GOZ; c.beginPath(); c.ellipse(gx, gy, 2.9 * gb, 3.6 * gb, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(gx + 1 + bak * .3, gy - 1.4 + (o.utangac ? .8 : 0), 1.2 * gb, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(gx - .9, gy + 1.2, .55 * gb, 0, Math.PI * 2); c.fill();
      }
    }
    // yanaklar (utangaçken daha pembe)
    c.fillStyle = o.utangac ? 'rgba(246,120,130,.62)' : 'rgba(246,140,140,.42)';
    for (const sy of [-1, 1]) { c.beginPath(); c.ellipse(ex0 + sy * 8.5, 6, 2.9 + (o.utangac ? .8 : 0), 2 + (o.utangac ? .4 : 0), 0, 0, Math.PI * 2); c.fill(); }
    // burun ve ağız
    const nx = mx + bak * 2.2;
    c.fillStyle = '#d99a98'; c.beginPath(); c.ellipse(nx, 5.4, 2, 1.4, 0, 0, Math.PI * 2); c.fill();
    if (mele || o.agizAc) {
      const ah = o.agizAc ? 1.25 : 1;
      c.fillStyle = '#9c4f57'; c.beginPath(); c.ellipse(nx, 9.4, 2.6 * ah, 2.9 * ah, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f19aa2'; c.beginPath(); c.ellipse(nx, 10.6, 1.6 * ah, 1.2 * ah, 0, 0, Math.PI * 2); c.fill();
    } else {
      c.strokeStyle = '#9c6a66'; c.lineWidth = 1.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(nx, 6.6); c.quadraticCurveTo(nx - 1.4, 8.8, nx - 2.8, 7.6); c.moveTo(nx, 6.6); c.quadraticCurveTo(nx + 1.4, 8.8, nx + 2.8, 7.6); c.stroke();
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
  if (typeof V15 !== 'undefined') { V15.renkler = V15.renkler || []; V15.kuzu = V15.kuzu || 0; }

  const X0 = 470, X1 = 720, ZEMIN = 720, OLCEK = .95;   // OLCEK: kuzuların boyu (yünlüyken Feza boyunda, kırpılınca küçük)
  const KZ15_EV = [505, 562, 622, 684];          // kuzuların otladığı sütunlar
  const KZ15_UYUR = [false, true, false, false];  // ikinci kuzu baştan uyukluyor
  const KZ15_SURU_DUR = 1498;                    // balona (sepet sütun 1505) gelince kuzular bunun solunda sıra olup bekler
  // Kuyrukta her kuzunun yeri ayrı ve sabit: Babaanne'nin 65, 115, 165, 215 gerisi (TASARIM3: kuzu–kuzu ≥45, kuzu–Babaanne ≥60)
  const ARA = 52, BA_ARA = 64, MIN_KK = 50, MIN_BA = 68;   // hedef: Babaanne'nin 70, 122, 174 gerisi; en az 68 / 50 (bir karelik gecikmeye pay)
  const sut = c => c * T + T / 2;
  const zeminY = x => { try { const v = yuzey(Math.floor(x / T)); return Number.isFinite(v) && v > 300 ? v : ZEMIN; } catch (e) { return ZEMIN; } };
  const DURAK_SES = { gec: X1 * T, bitti: false };   // ses: Feza çayırı geçtiyse eski talimat söylenmez
  const say = k => { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, { o: DURAK_SES }); } catch (e) {} };
  const ses = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} };

  // ── kuzular ──
  const KUZULAR = KZ15_EV.map((c, i) => ({
    i, renk: i, evX: sut(c), x: sut(c), y: ZEMIN, yon: i % 2 ? -1 : 1, bak: i % 2 ? -1 : 1, faz: i * 1.9,
    yunGos: 1, ok: 0, durum: KZ15_UYUR[i] ? 'uyu' : 'otla',   // otla | uyu | bitti | takip | bekle | balon | in | final
    hedefX: sut(c), molaT: 1 + i, ovus: 0, keyif: 0, meleT: 0, utanT: 0,
    sic: null, z: 0, hopT: 0, k: -1, tuyT: 0, ez: 0, ezV: 0,
    gidik: 0, hapsT: -1, hapsDone: false, donT: -1, don: 0,
    ponpon: 0, bvx: 0, bvy: 0, itT: 0, finalX: NaN, uyudu: false, arka: 0, arkaH: 0, yakinCd: 0, tekGozT: 0,
    yumak: null                                   // {x, y, r, ucus:{u, x0,y0}, bitti}
  }));
  let takipN = 0, yardimT = 0, yardimVerildi = false, girisDendi = false, ilkDendi = false, sevincDendi = false, t = 0;
  let balonUcus = false;
  const parmak = {};                              // parmak id → { k, x, y }
  let koroBekle = 0;
  // Okşarken rozetin beş yaprağı açılır. Sürüye katılan kuzular aynı renkleri sesle yankılar.
  function rozetCiz(k, x, y, kucuk) {
    const R = KZ15_RENK[k.renk], oran = kucuk ? .64 : 1;
    const dolu = Math.min(5, Math.floor(k.ok * 5 + .001));
    g.save(); g.translate(x,y); g.scale(oran,oran);
    g.lineWidth = 1.65;
    for (let j = 0; j < 5; j++) {
      g.save(); g.rotate(j * Math.PI * .4);
      g.fillStyle = j < dolu ? R.yumak : '#fff4e9';
      g.strokeStyle = j < dolu ? R.koyu : '#b59b85';
      g.beginPath(); g.ellipse(0,-8,4.2,6,0,0,Math.PI*2); g.fill(); g.stroke(); g.restore();
    }
    g.fillStyle = '#ffe293'; g.beginPath(); g.arc(0,0,3.8,0,Math.PI*2); g.fill(); g.restore();
  }
  function kuzuKorosu(ilk) {
    if (t < koroBekle) return;
    const yakin = KUZULAR.filter(k => k!==ilk && (k.durum==='takip'||k.durum==='bekle') && Math.abs(k.x-ilk.x)<420);
    const sira = [ilk,...yakin];
    koroBekle = t + .65 + .25*sira.length;
    sira.forEach((k,j) => {
      const cevap = () => {
        if (k.durum!=='takip' && k.durum!=='bekle') return;
        if (!k.sic) kz15Sicra(k,k.x,k.y,32+j*3,.4);
        k.meleT=.75; k.notaT=.85;
        ses('mee',{n:k.i%3,x:k.x}); ses('nota',{n:[0,2,4,6][k.i],x:k.x});
      };
      if(j===0) cevap(); else zaman(j*.28,cevap);
    });
  }

  // Kuzu yün topunun merkezi ve dokunma yarıçapı (dünya)
  function topMerkez(k) {
    const rx = (24 + k.yunGos * 36) * OLCEK, ry = (15 + k.yunGos * 37) * OLCEK, bacakH = (14 - k.yunGos * 4) * OLCEK;
    const ar = k.arka || 0, sk = 1 - ar * .2;   // arka şeritte çizim yukarıda ve küçük
    return { x: k.x, y: k.y - k.z - ar * 22 - (bacakH + ry * .92) * sk, r: Math.max(56, Math.max(rx, ry) * sk + 18) };
  }
  function isabet(x, y, peste) {
    let en = null, ed = 1e9;
    for (const k of KUZULAR) {
      const p = k.durum === 'takip' || k.durum === 'bekle';
      if (peste ? !p : (k.durum !== 'otla' && k.durum !== 'uyu')) continue;
      const m = topMerkez(k), r = peste ? 46 : m.r, d = Math.hypot(x - m.x, y - m.y);
      if (d < r && d < ed) { ed = d; en = k; }
    }
    return en;
  }
  function ezil(k, v) { k.ezV += v; }   // yaylı ezilme dürtüsü (+ ezilir, - uzar)

  // Okşama ilerlemesi: gıdıklanır (kıkırdar), yarıda bir kez hapşırır
  function oksa(k, miktar, x, y) {
    if (k.ok >= 1) return;
    if (k.durum === 'uyu') { k.durum = 'otla'; k.molaT = 2; ezil(k, -1.2); }   // uyanır: gerinir gibi uzar
    k.ok = Math.min(1, k.ok + miktar); k.ovus = 1; k.keyif = Math.min(1, k.keyif + .5);
    k.gidik = Math.min(1, k.gidik + miktar * 3);
    k.hedefX = k.x;
    if (Math.random() < miktar * 2.2 && k.hapsT < 0) { ezil(k, .9); }   // kıkırdama: küçük titreme
    if (!k.hapsDone && k.ok > .45 && k.hapsT < 0) { k.hapsT = 0; k.hapsDone = true; }   // hapşırma (bir kez, tam ortada)
    k.tuyT -= miktar;
    if (k.tuyT <= 0 && typeof burst === 'function') {
      const R = KZ15_RENK[k.renk]; k.tuyT = .06;
      burst(x, y, 3, [R.orta, R.acik, '#fff6ec'], 60, .7, 5);
    }
    if (!k.yumak) k.yumak = { x: k.x, y: k.y - 10, r: 0, ucus: null, bitti: false };
    if (k.ok >= 1) sarildi(k);
  }

  // Yün tamamen sarıldı: kuzu kendi etrafında iki tur döner (yün akarak incelir), utangaç "mee", sevinç hopu, yumak uçar
  function sarildi(k) {
    k.durum = 'bitti'; k.donT = 0; k.keyif = 0; k.hapsT = -1;
    if (typeof V15 !== 'undefined') V15.kuzu = (V15.kuzu || 0) + 1;
    if (typeof OLAY !== 'undefined') OLAY.emit('yunKuzu', { renk: KZ15_RENK[k.renk].ad, sayi: typeof V15 !== 'undefined' ? V15.kuzu : 0 });
  }
  function donBitti(k) {
    k.donT = -1; k.don = 0; k.utanT = 1.1; k.meleT = 1.1;
    ses('mee', { n: k.i % 3 });
    const R = KZ15_RENK[k.renk], m = topMerkez(k);
    if (typeof burst === 'function') burst(m.x, m.y, 10, [R.orta, R.acik, '#ffffff'], 110, .9, 6);
    yumakUcur(k);
    zaman(1.15, () => { kz15Sicra(k, k.x, k.y, 40, .42); zaman(.5, () => kz15Sicra(k, k.x, k.y, 26, .34)); });
  }

  // Oyun zamanıyla zamanlayıcı
  const ZAMAN = [];
  function zaman(sn, fn) { ZAMAN.push({ sn, fn }); }

  // Yumak Babaanne'nin sepetine (yoksa Feza'ya) uçar
  function yumakHedef() {
    const B = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
    if (B && Math.abs(B.x - P.x) < 700) return { x: B.x + (B.yon || 1) * 18, y: B.y - 62, kim: 'babaanne' };
    return { x: P.x, y: P.y - 46, kim: 'feza' };
  }
  function yumakUcur(k) { const y = k.yumak; if (y) y.ucus = { u: 0, x0: y.x, y0: y.y }; }
  function yumakVardi(k, hedef) {
    const R = KZ15_RENK[k.renk];
    k.yumak.bitti = true;
    if (typeof V15 !== 'undefined' && V15.renkler.indexOf(R.yumak) < 0 && V15.renkler.length < 6) V15.renkler.push(R.yumak);
    if (typeof burst === 'function') burst(hedef.x, hedef.y, 10, [R.orta, R.acik, '#fff'], 90, .8, 6);
    ses('pof', { x: hedef.x });
    const n = typeof V15 !== 'undefined' ? V15.kuzu : 0;
    if (window.BABAANNE15 && (n === 1 || n === 4)) { try { BABAANNE15.poz('alkis', 1.3); } catch (e) {} }
    if (!ilkDendi) { ilkDendi = true; say('p_yn_kuzu_yumak'); }
    else if (n >= 3 && !sevincDendi) { sevincDendi = true; say('p_yn_kuzu_sevinc'); }
    // sıraya katılma: kuzu önce yolun GERİSİNDE (arka katman) sevinçle hoplar; Babaanne onu ≥ 70 geçince yola inip kuyruğa katılır
    k.durum = 'katil'; k.k = takipN++; k.hopT = .3; k.katT = 0;
    // Bilbo yeni arkadaşı koklar, kuyruğunu sallar
    if (window.BILBO15 && BILBO15.st && BILBO15.st.hazir && Math.abs(BILBO15.st.x - k.x) < 600) {
      zaman(.6, () => { try { BILBO15.poz('kokla', 1.4); } catch (e) {} });   // yerinden koklar (kuzunun üstüne yürümez)
    }
  }

  // Yay biçiminde sıçrayış: önce küçük çömelme (hazırlık), havada uzama, inişte ezilip yaylanma
  function kz15Sicra(k, x1, y1, h, sure) {
    k.sic = { u: 0, T: Math.max(.15, sure), x0: k.x, y0: k.y, x1, y1, h, haz: .08 };
    if (Math.abs(x1 - k.x) > 3) k.yon = x1 > k.x ? 1 : -1;
  }

  // Takipte kuzunun yeri: Babaanne'nin olduğu tarafta, onun hemen ARKASINDA sıkı sıra
  const babaanne = () => window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir && Number.isFinite(BABAANNE15.st.x) ? BABAANNE15.st : null;
  function takipYan() { return -1; }   // ORTAK KURAL: soldan sağa kuzular → Babaanne → Feza → Bilbo (istisnasız)
  function takipYeri(k) {
    const B = babaanne(), yan = takipYan();
    if (B) return B.x + yan * (BA_ARA + 6 + Math.max(0, k.k) * ARA);
    return P.x + yan * (150 + Math.max(0, k.k) * ARA);
  }
  // Balonda: balonun arkasından süzülen yer (BALON15.st.bx = sepet ortası, fy = sepet tabanı)
  function balonYeri(k) {
    const st = window.BALON15 && BALON15.st;
    if (!st || !Number.isFinite(st.bx)) return null;
    // Balonun ÖNÜNDE-altında, yol gösterir gibi sıra hâlinde süzülürler (arkada kalınca kamera dışında kalıyorlardı).
    // Sepet tabanının altı hizasında kalırlar (sepetteki Babaanne/Feza/Bilbo'yu kapatmazlar); inişte yukarı-öne açılırlar.
    // Sepetin SAĞ-ARKASINDA, sepet tabanından aşağıda, sepet kenarından (bx+142) ≥ 60 sağda başlayan, aralıkları 74 olan hafif basamaklı kuyruk.
    // Her kuzunun ipi ve ponponu kendi tepesinde; ponponlar sepetin dışında kalır (Bilbo/Feza/Babaanne'nin yüzüne binmez). Farklı fazlarda salınırlar.
    // inişte kuyruk biraz daha sağa açılır: sepetten Feza (bx+200) ve Bilbo inecek, kuzular onların üstüne konmasın
    // İnişte kuyruk sepetin ARKASINDAN (kuzular Babaanne'nin arkasında çizilir) SOL tarafa geçer: sıra kuzular → Babaanne → Feza → Bilbo.
    const sal = Math.sin(t * 1.5 + k.k * 1.4) * 8;
    const ox = k.inis ? st.bx - 142 - 95 - k.k * 64 : st.bx + 142 + 84 + 34 + k.k * 74;
    // sepet tabanı hizasında ya da biraz üstünde; ekranın alt kenarından ≥ ~30 px yukarıda kalır
    const altSinir = cam.y + (typeof H === 'number' && S > 0 ? H / S : VH) - 34 / Math.max(.3, S / (typeof DPR === 'number' ? DPR : 1));
    return { x: ox, y: Math.min(st.fy - 6 + k.k * 6 + sal, altSinir) };
  }

  function kuzuAdim(k, dt) {
    k.notaT = Math.max(0,(k.notaT || 0)-dt);
    k.itT = Math.max(0, k.itT - dt);
    k.ovus = Math.max(0, k.ovus - dt * 3); k.keyif = Math.max(0, k.keyif - dt * .9); k.meleT = Math.max(0, k.meleT - dt);
    k.gidik = Math.max(0, k.gidik - dt * 1.6); k.utanT = Math.max(0, k.utanT - dt);
    k.tekGozT = Math.max(0, k.tekGozT - dt); k.yakinCd = Math.max(0, k.yakinCd - dt);
    // çayırdaki kuzu: Babaanne yaklaşınca yolun gerisine (arka şeride) çekilir → üst üste binmez
    if (k.durum === 'otla' || k.durum === 'uyu' || k.durum === 'bitti') {
      const B = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
      const yakinKim = (B && Math.abs(B.x - k.x) < 70 + 40 * OLCEK * (k.yunGos + .6)) || Math.abs(P.x - k.x) < 60 + 40 * OLCEK * (k.yunGos + .6);
      k.arkaH = yakinKim ? 1 : .72;   // yolun gerisinde (taban ~16 birim yukarıda); Feza/Babaanne yanındayken biraz daha geride
      // okşanırken Feza'nın üstüne binmesin: Feza çok yakınsa kuzu yavaşça yana çekilir (≥ 60 + yün yarıçapı)
      const yari = (24 + k.yunGos * 36) * OLCEK, en = 60 + yari * .6;
      if (k.durum !== 'bitti' && Math.abs(P.x - k.x) < en && !k.sic) { const yn = k.x >= P.x ? 1 : -1; k.x += yn * Math.min(en - Math.abs(P.x - k.x), 70 * dt); k.y = zeminY(k.x); k.hedefX = k.x; }
      // Feza yaklaşınca (dokunmasa da) kuzu başını kaldırıp meler ve hoplar; uyuyan kuzu bir gözünü açıp kapar
      if (k.yakinCd <= 0 && k.ovus <= 0 && k.ok < 1 && Math.abs(P.x - k.x) < 160 && typeof DURUM !== 'undefined' && DURUM === 'oyun') {
        k.yakinCd = 7;
        if (k.durum === 'uyu') { k.tekGozT = 1.3; ezil(k, .5); }
        else if (k.durum === 'otla' && !k.sic) { k.yon = P.x > k.x ? 1 : -1; k.meleT = .8; ses('mee', { n: k.i % 3 }); kz15Sicra(k, k.x, k.y, 20, .32); }
      }
      // yarıda bırakılan kuzu: Feza uzaklaşınca yünü kendiliğinden sarılır, kuzu yine peşe takılır
      if ((k.durum === 'otla' || k.durum === 'uyu') && k.ok > .25 && k.ok < 1 && Math.abs(P.x - k.x) > 620) { k.ok = 1; sarildi(k); }
    }
    if (k.durum !== 'otla' && k.durum !== 'uyu' && k.durum !== 'bitti' && k.durum !== 'takip' && k.durum !== 'bekle' && k.durum !== 'katil') { k.arkaH = 0; k.kos = false; }
    k.arka += ((k.arkaH || 0) - k.arka) * Math.min(1, dt * 6);
    // ezilme-uzama yayı (sönümlü)
    k.ezV += (-k.ez * 260 - k.ezV * 16) * dt; k.ez += k.ezV * dt; if (!Number.isFinite(k.ez)) { k.ez = 0; k.ezV = 0; }
    // yön: bakış yumuşakça döner (0'dan, yani önden görünüşten geçer; kâğıt gibi ayna çevirme yok)
    const bh = k.yon; k.bak += (bh - k.bak) * Math.min(1, dt * 11);
    // hapşırma: .55 sn hazırlık (baş geri, burun kırışır) → hapşu (baş öne, yün tüyleri uçuşur)
    if (k.hapsT >= 0) {
      const once = k.hapsT; k.hapsT += dt;
      if (once < .55 && k.hapsT >= .55) {
        ezil(k, 2.2); ses('mee', { n: 2 });
        const m = topMerkez(k), R = KZ15_RENK[k.renk];
        if (typeof burst === 'function') burst(m.x + k.yon * m.r * .7, m.y + 10, 12, [R.orta, R.acik, '#ffffff'], 150, .9, 7);
      }
      if (k.hapsT > 1.05) k.hapsT = -1;
    }
    // dönüş (yün sarılırken): iki tur, yumuşak hızlanıp yavaşlayarak
    if (k.donT >= 0) {
      k.donT += dt; const u = Math.min(1, k.donT / 1.3), e = u * u * (3 - 2 * u);
      k.don = e * Math.PI * 4;
      if (Math.random() < dt * 14 && typeof burst === 'function') { const m = topMerkez(k), R = KZ15_RENK[k.renk]; burst(m.x, m.y, 2, [R.orta, R.acik], 90, .6, 5); }
      if (u >= 1) donBitti(k);
    }
    // görünen yün, okşama ilerlemesine yumuşakça yetişir; dönüşte sıfıra iner
    const yunHedef = k.durum === 'otla' || k.durum === 'uyu' ? 1 - k.ok * .7 : 0;
    k.yunGos += (yunHedef - k.yunGos) * Math.min(1, dt * (k.donT >= 0 ? 3.2 : 6));
    // yumak: okşadıkça (ve dönüşte) kuzunun yanında büyür, sonra uçar
    const y = k.yumak;
    if (y && !y.bitti) {
      if (y.ucus) {
        const h = yumakHedef(); y.ucus.u += dt / .9; const u = Math.min(1, y.ucus.u), e = u * u * (3 - 2 * u);
        y.x = y.ucus.x0 + (h.x - y.ucus.x0) * e; y.y = y.ucus.y0 + (h.y - y.ucus.y0) * e - Math.sin(u * Math.PI) * 120;
        y.r = 20 * (1 - u * .45);
        if (u >= 1) yumakVardi(k, h);
      } else {
        const yanX = k.x + (P.x > k.x ? 1 : -1) * ((34 + k.yunGos * 34) * OLCEK + 18);
        y.x += (yanX - y.x) * Math.min(1, dt * 5);
        const hr = k.donT >= 0 ? 6 + 14 + (1 - k.yunGos) * 2 : 6 + k.ok * 12;
        y.r += (hr - y.r) * Math.min(1, dt * 6);
        y.y = zeminY(y.x) - y.r;
      }
    }
    // balonda süzülme (yaylı takip: balonun hareketine gecikmeli, sallanarak eşlik eder)
    if (k.durum === 'balon') {
      k.ponpon = Math.min(1, k.ponpon + dt * 2.5);
      const h = balonYeri(k);
      if (h && k.ponpon > .6) {
        h.y = Math.min(h.y, zeminY(k.x));   // yerin altına inmez (kalkışta sepetin altından yer hizasında geçer)
        k.bvx += ((h.x - k.x) * 26 - k.bvx * 8) * dt; k.bvy += ((h.y - k.y) * 26 - k.bvy * 8) * dt;   // yaylı, hafif gecikmeli
        k.x += k.bvx * dt; k.y += k.bvy * dt; k.z = 0;
        if (Math.abs(k.bvx) > 8) k.yon = k.bvx > 0 ? 1 : -1;
      }
      return;
    }
    if (k.durum !== 'balon') k.ponpon = Math.max(0, k.ponpon - dt * 2.5);   // bırakılan ponpon söner
    if (k.durum === 'in') {   // ponponu bırakıp yere hop
      if (!k.sic) { k.durum = 'takip'; k.hopT = .45 + Math.max(0, k.k) * .3; }   // inişten sonra sırayla yola çıkarlar (havada üst üste binmesin)
    }
    // kurdele kaydırağı: tepeye hop → kurdele boyunca kayış → ponpon yığınına düşüş (KAYDIRAK15 kalıbı)
    if (k.durum === 'kay' && !k.sic) {
      const KY = window.KAYDIRAK15;
      if (!KY) { k.durum = 'takip'; return; }
      if (k.kf === 'cik') { k.kf = 'kay'; k.yon = 1; }
      if (k.kf === 'kay') {
        // Feza'dan ≥ 70 (+ sıraya göre 60) geride, önündeki kuzudan ≥ 60 geride kayar: kimsenin üstüne binmez
        let lim = P.x > k.x ? P.x - 70 - Math.max(0, k.k) * 60 : Infinity;
        for (const o of KUZULAR) if (o !== k && o.durum === 'kay' && o.k < k.k && o.x > k.x - 1) lim = Math.min(lim, o.x - 60);
        k.x = Math.max(k.x, Math.min(k.x + 450 * dt, lim)); k.y = KY.kurY(Math.min(k.x, KY.RE)); k.z = 0; k.yon = 1;
        k.ez += (-.08 - k.ez) * Math.min(1, dt * 8);   // rüzgârla hafif uzar
        if (k.x >= KY.RE) { k.kf = 'dus'; k.sic = { u: 0, T: .65, x0: k.x, y0: k.y, x1: KY.HX - 60 + k.k * 45, y1: 680, h: 70, haz: 0 }; }
        return;
      }
      if (k.kf === 'dus') {
        k.kf = 'yigin'; k.meleT = .8; k.hopT = .7;
        try { KY.kuzuPof(k.x, k.y); } catch (e) {}
        return;
      }
      if ((k.hopT -= dt) <= 0) { k.durum = 'takip'; k.kf = null; k.hopT = .1; }
      return;
    }
    // sıçrayış (hazırlık → yay → iniş)
    if (k.sic) {
      const s = k.sic;
      if (s.haz > 0) { s.haz -= dt; k.ez += (.16 - k.ez) * Math.min(1, dt * 30); if (s.haz <= 0) ezil(k, -1.6); return; }
      s.u += dt / s.T; const u = Math.min(1, s.u);
      const e = u < .5 ? u * (1.1 - .2 * u) : u;   // kalkışta biraz çabuk, sonra doğrusal yatay
      k.x = s.x0 + (s.x1 - s.x0) * e; k.y = s.y0 + (s.y1 - s.y0) * u; k.z = Math.sin(u * Math.PI) * s.h;
      if (u >= 1) { k.x = s.x1; k.y = s.y1; k.z = 0; k.sic = null; ezil(k, 1.2 + s.h / 40); }
      return;
    }
    if (k.durum === 'uyu') return;
    if (k.durum === 'otla') {
      if (k.ovus > 0 || k.hapsT >= 0) return;
      const dx = k.hedefX - k.x;
      if (Math.abs(dx) > 2) { k.yon = dx > 0 ? 1 : -1; if (Math.abs(k.bak - k.yon) < .3) { k.x += Math.sign(dx) * Math.min(Math.abs(dx), 16 * dt); k.y = zeminY(k.x); } }
      else if ((k.molaT -= dt) <= 0) { k.molaT = 3 + ((k.faz * 7.3 + t) % 4); k.hedefX = k.evX + (((t * 13.7 + k.i * 31) % 100) - 50); }
      return;
    }
    if (k.durum === 'bitti') return;
    if (k.durum === 'katil') { katilAdim(k, dt); return; }
    if (k.durum === 'final') {
      if ((k.hopT -= dt) > 0) return;
      const hx = k.finalX, hdx = hx - k.x;
      if (Math.abs(hdx) > 14) { const st = Math.max(-140, Math.min(140, hdx)); kz15Sicra(k, k.x + st, zeminY(k.x + st), 18 + Math.abs(st) * .12, .26 + Math.abs(st) / 650); k.hopT = .06; return; }
      if (!k.uyudu) { k.uyudu = true; k.yon = P.x > k.x ? 1 : -1; ezil(k, .8); }   // kıvrılıp uyur
      return;
    }
    // takip (Feza balona gelince 'bekle': balonun dibinde sıra olup kalkışı bekler)
    if (typeof DURUM !== 'undefined' && DURUM !== 'oyun') return;
    if (k.durum === 'takip' && !balonUcus && !k.ucti && (P.x > sut(KZ15_SURU_DUR) || (P.ucus && P.x > sut(KZ15_SURU_DUR - 20)))) { k.durum = 'bekle'; k.hopT = .2; }
    const bekle = k.durum === 'bekle';
    if (P.ucus && !bekle) return;                         // kaydırak vb.: yerinde bekler, sonra yetişir
    const hx = bekle ? Math.min(sut(KZ15_SURU_DUR) - 70 - k.k * ARA, takipYeri(k) + 1e4 * (takipYan() > 0 ? 1 : 0)) : takipYeri(k), hdx = hx - k.x, ad = Math.abs(hdx);
    // yolda Feza/Babaanne/Bilbo ya da öteki kuzu varsa: atlamadan, yolun gerisinden (arka şerit) kısa bir koşuyla geçer
    if (ad > 18 && gecisVar(k, hx)) {
      k.arkaH = 1; k.kos = true;
      if (k.arka > .6) {
        let v = Math.min(ad, 300 * dt); const yn = Math.sign(hdx);
        // arka şeritte koşan kuzular da birbirinin içine girmez (önündeki koşan kuzuya 48'den yakınsa yavaşlar)
        for (const o of KUZULAR) if (o !== k && o.kos && (o.x - k.x) * yn > 0) v = Math.min(v, Math.max(0, (o.x - k.x) * yn - MIN_KK - 2));
        k.x += yn * v; k.y = zeminY(k.x); k.yon = yn;
      }
      return;
    }
    k.arkaH = 0; k.kos = false;
    if (k.arka > .3) return;                              // arka şeritten yola yumuşakça iner
    if (ad > 40) k.hopT = Math.min(k.hopT, .12);          // hedef uzaklaştıysa (Babaanne yürüdü) dinlenmeyi bırakıp hemen yola çıkar
    if ((k.hopT -= dt) > 0) return;
    // çok gerideyse ve hem kendisi hem hedefi ekran dışındaysa: görünmeden ekranın hemen dışına gelir (görünür ışınlanma yok)
    const solK = cam.x - 140, sagK = cam.x + VW + 140, disarda = v => v < solK || v > sagK;
    if (ad > VW && disarda(k.x) && disarda(hx)) { k.x = hdx > 0 ? Math.max(k.x, Math.min(hx - 260, solK)) : Math.min(k.x, Math.max(hx + 260, sagK)); k.y = zeminY(k.x); }
    if (ad > 18) {   // hedefe hop hop; uzaksa iri ve sık adımlar
      const uzak = ad > 220;
      k.hopT = uzak ? .02 + Math.random() * .04 : .06 + Math.random() * .1;
      let st = Math.max(uzak ? -170 : -110, Math.min(uzak ? 170 : 110, hx - k.x));
      // yetişirken sırada önündeki kuzulara ARA'dan çok yaklaşmaz (hep birlikte aynı noktada hoplamasınlar)
      const yn = Math.sign(st);
      for (const o of KUZULAR) if (o !== k && (o.durum === 'takip' || o.durum === 'bekle') && !o.kos && (o.x - k.x) * yn > 0) {
        const izin = (o.x - k.x) * yn - MIN_KK - 2; if (izin < Math.abs(st)) st = yn * Math.max(0, izin);
      }
      { const B = babaanne(); if (B && (B.x - k.x) * yn > 0) { const izin = (B.x - k.x) * yn - MIN_BA - 3; if (izin < Math.abs(st)) st = yn * Math.max(0, izin); } }
      if (Math.abs(st) < 4) { k.hopT = .12; return; }
      const nx = k.x + st, h = 16 + Math.abs(st) * .13 + Math.random() * 6;
      kz15Sicra(k, nx, zeminY(nx), h, .24 + Math.abs(st) / 650);
      return;
    }
    // vardı: Feza'ya döner, ara sıra yerinde sevinç hopu ya da meleme
    k.hopT = .9 + Math.random() * 1.4;
    if (Math.abs(P.x - k.x) > 20) k.yon = P.x > k.x ? 1 : -1;
    const r = Math.random();
    if (r < .35) kz15Sicra(k, k.x, k.y, 14 + Math.random() * 16, .36);
    else if (r < .42) k.meleT = .7;
  }

  // Kuzu k, x'ten hx'e giderken birinin (Feza, Babaanne, Bilbo, öteki kuzular) hizasından geçecek mi? (önbellekli dizi; kare başı yeni dizi yok)
  // Sıraya katılan kuzu (yolun gerisinde, küçük ve yukarıda; karakterlerin arkasında çizilir).
  //  - Babaanne onu ≥ 70 geçince (kuzu.x ≤ Babaanne − 70) yola iner ve kuyruktaki sabit yerine gider.
  //  - ~2 sn Babaanne gelmezse arka katmanda sola yürüyüp Babaanne'nin gerisine geçer (yol hizasında kimsenin içinden geçmez).
  function katilAdim(k, dt) {
    const B = babaanne();
    if (!B) { k.durum = 'takip'; return; }
    k.arkaH = 1; k.katT += dt;
    let sinir = B.x - 70;                      // kuyruğun SONUNA katılır (yoldaki kuzuların ≥ 52 gerisi)
    for (const o of KUZULAR) if ((o.durum === 'takip' || o.durum === 'bekle') && !o.kos) sinir = Math.min(sinir, o.x - ARA);
    if (k.x <= sinir && k.arka > .6) {       // Babaanne geçti: yola in, kuyruğa katıl
      k.durum = 'takip'; k.kos = false; k.hopT = .15; return;
    }
    if (k.katT < 2 || k.arka < .6) {        // önce yerinde sevinçle hoplar, Feza'ya bakar
      k.kos = false;
      if ((k.hopT -= dt) <= 0) { k.hopT = .55 + Math.random() * .3; k.yon = P.x > k.x ? 1 : -1; kz15Sicra(k, k.x, k.y, 16 + Math.random() * 10, .32); }
      return;
    }
    // arka katmanda sola yürür (gerçek dönüş: bakış önden geçer, sonra adım atar)
    k.yon = -1; k.kos = true;
    if (Math.abs(k.bak + 1) < .35) { k.x -= Math.min(k.x - sinir + 2, 130 * dt); k.y = zeminY(k.x); }
  }
  // Peşteki kuzu Babaanne'nin sağına (Babaanne − 60'ın ötesine) düşerse sıraya yeniden arkadan katılır
  function sagaDusen(B) {
    for (const k of KUZULAR) if ((k.durum === 'takip' || k.durum === 'bekle') && k.x > B.x - 40) {
      k.durum = 'katil'; k.katT = 2; k.sic = null; k.z = 0; k.kos = false;
    }
  }
  const ENGEL = [];
  function gecisVar(k, hx) {
    ENGEL.length = 0; ENGEL.push(P.x);
    if (window.BABAANNE15 && BABAANNE15.st) ENGEL.push(BABAANNE15.st.x);
    if (window.BILBO15 && BILBO15.st) ENGEL.push(BILBO15.st.x);
    // öteki kuzular engel sayılmaz: kuzular birbirini GEÇMEZ (sıra sabit), arkadaki bekleyip yavaşlar
    for (let i = 0; i < ENGEL.length; i++) { const ex = ENGEL[i]; if (Number.isFinite(ex) && (k.x - ex) * (hx - ex) < 0 && Math.abs(k.x - ex) > 20) return true; }
    return false;
  }
  // SIRA HİÇ DEĞİŞMEZ (kuzular → Babaanne → Feza → Bilbo). Her kare:
  //  1) peşteki kuzular Babaanne'den uzaklığa göre dizilir; kuyruk yerleri (k) bu sıraya verilir → kimse kimseyi geçmez;
  //  2) Babaanne'ye en yakın kuzu ≥ 62, ardındakiler birbirinden ≥ 48: daha yakınsa kuzu Babaanne'den UZAĞA doğru döner ve koşar
  //     (Babaanne geri çekilince kuzular da önünden aynı yöne çekilir). Önbellekli diziler; kare başı yeni dizi yok.
  const ARL = [], ARK = [];
  function aralikKoru(dt) {
    const B = babaanne(); if (!B) return;
    if (balonUcus === false) sagaDusen(B);
    const yan = takipYan(), L = ARL; L.length = 0; ARK.length = 0;
    for (const k of KUZULAR) {
      if (k.durum !== 'takip' && k.durum !== 'bekle') { if (pesteMi(k)) return; continue; }   // biri balonda/kayıyorsa sıra elleşmez
      L.push(k); ARK.push(k.k);
    }
    if (!L.length) return;
    const uz = k => (k.kos || (k.x - B.x) * yan < 0) ? 1e5 + Math.abs(k.x - B.x) : (k.x - B.x) * yan;   // arka şeritte karşıya geçen en sona
    for (let i = 1; i < L.length; i++) { const a = L[i]; let j = i - 1; while (j >= 0 && uz(L[j]) > uz(a)) { L[j + 1] = L[j]; j--; } L[j + 1] = a; }
    for (let i = 1; i < ARK.length; i++) { const a = ARK[i]; let j = i - 1; while (j >= 0 && ARK[j] > a) { ARK[j + 1] = ARK[j]; j--; } ARK[j + 1] = a; }
    let onceki = -1e9, ilk = true;
    for (let i = 0; i < L.length; i++) {
      const k = L[i]; k.k = ARK[i];
      if (k.kos || (k.x - B.x) * yan < 0) continue;
      const d = (k.x - B.x) * yan, gerek = ilk ? MIN_BA : onceki + MIN_KK;
      if (d < gerek) {
        const it = Math.min(gerek - d, 600 * dt), dx = yan * it;
        k.x += dx;
        if (k.sic) { const s = k.sic; s.x0 += dx; s.x1 += dx; if ((s.x1 - k.x) * yan < 0) { s.x0 = k.x; s.x1 = k.x; } }   // içeri doğru sıçrıyorsa yerinde iner
        else k.y = zeminY(k.x);
        if (gerek - d > 3) { k.itT = .3; k.yon = yan; }   // gerçek dönüş (bak 0'dan geçer) + koşu
        onceki = d + it;
      } else onceki = d;
      ilk = false;
    }
  }

  // ── olaylar: balon ve final ──
  if (typeof OLAY !== 'undefined') {
    // Kurdele kaydırağı: peşteki kuzular da sırayla kayar (her kayışta; çok sevimli tekrar)
    OLAY.on('yunKaydirakBasla', () => {
      const KY = window.KAYDIRAK15; if (!KY || !Number.isFinite(KY.RS)) return;
      for (const k of KUZULAR) if (k.durum === 'takip' || k.durum === 'bekle') {
        zaman(.8 + k.k * .7, () => {
          if (k.durum !== 'takip' && k.durum !== 'bekle') return;
          k.durum = 'kay'; k.kf = 'cik'; k.meleT = .5;
          kz15Sicra(k, KY.RS + 10, KY.kurY(KY.RS + 10), 80, .6);
        });
      }
    });
    OLAY.on('yunBalonKalkis', () => {
      if (!window.BALON15) return;
      balonUcus = true;
      for (const k of KUZULAR) if (k.durum === 'takip' || k.durum === 'bekle' || k.durum === 'katil') {
        zaman(.25 + k.k * .3, () => {
          if (k.durum !== 'takip' && k.durum !== 'bekle' && k.durum !== 'katil') return;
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
    OLAY.on('yunFinalBasla', v => {
      const fx = v && Number.isFinite(v.x) ? v.x : P.x;
      const yer = [fx - 180, fx + 200, fx + 250, fx - 235];
      let j = 0;
      for (const k of KUZULAR) if (['takip', 'bekle', 'balon', 'in', 'katil'].indexOf(k.durum) >= 0) {
        if (k.durum === 'balon') kuzuIn(k);
        k.finalX = yer[j++ % yer.length]; k.durum = 'final'; k.hopT = .4 + j * .25; k.uyudu = false;
      }
    });
  }
  // Ponponu bırakıp zemine hop (ponpon yukarı süzülür)
  function kuzuIn(k) {
    if (k.durum !== 'balon') return;
    k.durum = 'in'; k.ucti = true;
    // Feza ve Bilbo'nun ilerisine, sırayla (74 arayla) iner
    // Babaanne'nin ARKASINA (Feza'nın gerisine), sırayla iner; sonra sıraya dönmek için kimsenin üstünden geçmez
    const B = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
    const bx = B && Math.abs(B.x - P.x) < 400 ? Math.min(B.x, P.x - 85) : P.x - 90;
    const zx = Math.min(k.x, bx - BA_ARA - 6 - Math.max(0, k.k) * ARA), zy = zeminY(zx);
    k.sic = { u: 0, T: .55, x0: k.x, y0: k.y, x1: zx, y1: zy, h: Math.max(10, 40 - (zy - k.y) * .1), haz: 0 };
    ses('mee', { n: k.i % 3 });
  }

  // ── süs: ponpon çiçekler (çayırda seyrek) ──
  const CICEKLER = [[476, 1, .9], [492, 3, 1.1], [533, 0, .8], [548, 2, 1], [590, 3, .9], [606, 1, 1.15], [650, 0, 1], [668, 2, .85], [700, 3, 1.05], [714, 1, .9]]
    .map(([c, r, b], i) => ({ x: c * T + ((i * 17) % 23), r, b, f: i * 1.3 }));
  function cicekCiz(cc, tm) {
    const R = KZ15_RENK[cc.r], sal = Math.sin(tm * 1.3 + cc.f) * 2.4 * cc.b, h = 30 * cc.b, x = cc.x, y = ZEMIN + 2;
    g.strokeStyle = '#7fbf8e'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + sal * .2, y - h * .5, x + sal, y - h); g.stroke();
    g.fillStyle = '#8fcf98'; g.beginPath(); g.ellipse(x + 5, y - h * .35, 6, 2.6, -.5, 0, Math.PI * 2); g.fill();
    const px = x + sal, py = y - h - 7 * cc.b, r = 8 * cc.b;
    g.fillStyle = R.koyu; g.beginPath(); g.arc(px, py + 1, r + 1.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = R.orta;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.beginPath(); g.arc(px + Math.cos(a) * r * .45, py + Math.sin(a) * r * .45, r * .62, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = R.acik; g.beginPath(); g.arc(px - r * .3, py - r * .35, r * .35, 0, Math.PI * 2); g.fill();
  }

  // Kuzu çizimi (dünya katmanı)
  function kuzuCiz(k, tm) {
    if (k.x < cam.x - 200 || k.x > cam.x + VW + 200) return;
    let poz = 'dur';
    if (k.durum === 'uyu' || (k.durum === 'final' && k.uyudu)) poz = 'uyu';
    else if (k.meleT > 0) poz = 'mele';
    else if ((k.sic && k.z > 4) || k.durum === 'balon') poz = 'zipla';
    else if (k.durum === 'otla' && Math.abs(k.hedefX - k.x) > 2 && k.ovus <= 0) poz = 'yuru';
    else if (k.itT > 0 || (k.kos && k.arka > .6)) poz = 'yuru';
    let ez = k.ez + Math.sin(tm * 26) * .07 * k.gidik, egik = 0, gozKapa = false, agizAc = false, keyif = k.keyif;
    if (k.hapsT >= 0) {   // hapşırma: hazırlıkta baş geri + gözler sıkı; anında baş öne, ağız açık
      if (k.hapsT < .55) { egik = -.35 * (k.hapsT / .55); gozKapa = true; ez -= .08 * (k.hapsT / .55); }
      else { const u = (k.hapsT - .55) / .5; egik = .3 * (1 - u); gozKapa = u < .4; agizAc = true; keyif = 0; }
    }
    if (k.gidik > .2 && k.hapsT < 0) egik += Math.sin(tm * 19) * .1 * k.gidik;   // kıkırdama: baş titrer
    const bak = k.donT >= 0 ? Math.cos(k.don) * (k.yon || 1) : k.bak;
    const arka = k.donT >= 0 && Math.sin(k.don) < -.05;
    const ucan = k.durum === 'balon' && k.ponpon > .02;
    if (ucan) {   // ipte sarkaç: ponponun altından hafifçe salınır (hız yönüne geride kalır), biraz küçük (×0.85)
      const ax = k.x, ay = k.y - 120 * OLCEK * .85, a = Math.sin(tm * 1.5 + k.k * 1.4 + .9) * .09 - Math.max(-.15, Math.min(.15, k.bvx * .0006));
      g.save(); g.translate(ax, ay); g.rotate(a); g.translate(-ax, -ay);
    }
    const ar = k.arka || 0;   // arka şerit: yolun gerisinde, biraz yukarıda ve küçük (karakterlerin arkasından geçer)
    window.kuzu15Ciz(g, k.x, k.y - k.z - ar * 22, OLCEK * (ucan ? .85 : 1) * (1 - ar * .2), tm, {
      yun: k.yunGos, renk: k.renk, poz, bak, arka, keyif, faz: k.faz, ez, egik, gozKapa, agizAc,
      utangac: k.utanT > 0, tekGoz: k.tekGozT > 0, don: k.donT >= 0 ? k.don : 0, ponpon: k.ponpon, kulak: k.gidik * Math.sin(tm * 21) * .25
    });
    if (ucan) g.restore();
    if (k.ok>=1 && !ucan && !k.uyudu && k.donT<0) {
      const merkez = topMerkez(k);
      rozetCiz(k,merkez.x-k.bak*7,merkez.y+4,true);
      if(k.notaT>0){
        const u=1-k.notaT/.85;
        g.save();g.translate(merkez.x+18+8*u,merkez.y-35-24*u);g.rotate(-.18);
        g.globalAlpha=Math.min(1,k.notaT*4);g.fillStyle=KZ15_RENK[k.renk].koyu;
        g.beginPath();g.ellipse(0,0,5,3.3,-.32,0,Math.PI*2);g.fill();
        g.strokeStyle=g.fillStyle;g.lineWidth=2.5;g.beginPath();g.moveTo(4,0);g.lineTo(4,-14);g.quadraticCurveTo(10,-14,12,-9);g.stroke();g.restore();
      }
    }
    if (k.durum === 'uyu' || (k.durum === 'final' && k.uyudu)) {   // uyuyan kuzu: başının üstünde yavaşça yükselen minik yün tüyü
      const m = topMerkez(k), u = (tm * .35 + k.faz) % 1, R = KZ15_RENK[k.renk];
      g.globalAlpha = Math.sin(u * Math.PI) * .8; g.fillStyle = R.acik;
      g.beginPath(); g.arc(m.x + k.yon * 30 + Math.sin(u * 6) * 5, m.y - 26 - u * 40, 4 + u * 3, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    }
  }
  function ipVeYumakCiz(k) {
    const y = k.yumak; if (!y || y.bitti || y.r < 1) return;
    const R = KZ15_RENK[k.renk];
    if (!y.ucus) {   // yünden yumağa uzanan ip
      const m = topMerkez(k), sx = m.x + Math.sign(y.x - m.x) * m.r * .5, sy = m.y + 8;
      g.strokeStyle = R.yumak; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + y.x) / 2, Math.max(sy, y.y) + 14, y.x, y.y - y.r * .2); g.stroke();
    }
    kz15YumakCiz(g, y.x, y.y, y.r, R, (y.ucus ? y.ucus.u * 9 : 0) + k.ok * 6 + (k.donT >= 0 ? k.don * 1.5 : 0));
  }
  function davetCiz(k, tm) {
    if (k.durum !== 'otla' && k.durum !== 'uyu') return;
    const d = Math.abs(P.x - k.x); if (d > 360) return;
    const a = (1 - d / 360) * .7, m = topMerkez(k), yy = m.y - m.r * .7 - 18 - Math.abs(Math.sin(tm * 2.2 + k.faz)) * 8;
    g.save(); g.globalAlpha = Math.min(1,a*1.4+.12); rozetCiz(k,m.x,yy,false); g.restore();
  }
  const pesteMi = k => ['takip', 'bekle', 'balon', 'in', 'final', 'kay'].indexOf(k.durum) >= 0;
  function suruCiz(tm) { for (const k of KUZULAR) if (pesteMi(k) || k.durum === 'katil' || KATMAN) { kuzuCiz(k, tm); ipVeYumakCiz(k); } }   // katman varsa çayırdaki kuzular da burada (Babaanne'nin arkasında)

  // Peşteki kuzular: karakter katmanında (Babaanne'den sonra, Bilbo'dan önce). Katman yoksa kameraya yapışık taşıyıcı nesneyle.
  const KATMAN = typeof YUN15.karakter === 'function';
  if (KATMAN) YUN15.karakter(suruCiz);
  TUR.kaydet('k15KuzuSuru', {
    guncelle(o) { o.x = cam.x + (typeof VW === 'number' ? VW : 1000) / 2; },
    ciz(o, tm) { if (!KATMAN) suruCiz(tm); }
  });
  nesne('k15KuzuSuru', 600, ZEMIN, {});

  const DURAK = YUN15.durak({
    ad: 'kuzu', x0: X0, x1: X1,
    adim(dt) {
      if (!(dt > 0) || !Number.isFinite(dt)) return;
      dt = Math.min(dt, .05); t += dt;
      for (let i = ZAMAN.length - 1; i >= 0; i--) { ZAMAN[i].sn -= dt; if (ZAMAN[i].sn <= 0) { const f = ZAMAN[i].fn; ZAMAN.splice(i, 1); try { f(); } catch (e) {} } }
      for (const k of KUZULAR) kuzuAdim(k, dt);
      aralikKoru(dt);
      if (typeof DURUM !== 'undefined' && DURUM !== 'oyun') return;
      const cayirda = P.x > X0 * T - 40 && P.x < X1 * T + 40;
      if (!girisDendi && P.x > sut(KZ15_EV[0]) - 380) { girisDendi = true; say('p_yn_kuzu_oksa'); }
      if (!sevincDendi && P.x > X1 * T && typeof V15 !== 'undefined' && V15.kuzu >= 2) { sevincDendi = true; say('p_yn_kuzu_sevinc'); }
      if (typeof V15 !== 'undefined' && V15.kuzu >= 4) DURAK_SES.bitti = true;
      // Hiç okşanmadıysa ~20 sn sonra Pırıl en yakın yünlü kuzuyu bir kez gösterir
      const herhangi = KUZULAR.some(k => k.ok > 0);
      if (!yardimVerildi && !herhangi && cayirda && !P.ucus) {
        yardimT += dt;
        if (yardimT > 20) {
          let en = null, ed = 1e9;
          for (const k of KUZULAR) { const d = Math.abs(k.x - P.x); if ((k.durum === 'otla' || k.durum === 'uyu') && d < ed) { ed = d; en = k; } }
          if (en && typeof drGuide === 'function') {
            yardimVerildi = true;
            const m = topMerkez(en);
            try {
              dragonInit();
              if (typeof drFree === 'function' && !drFree() && D.mode !== 'ilgi' && D.mode !== 'otur') { yardimVerildi = false; yardimT = 18; }
              else { drGuide({ x: m.x, y: m.y - m.r * .55, tip: 'k15Kuzu' }); say('p_yn_kuzu_yardim'); }
            } catch (e) {}
          }
        }
      } else if (herhangi) yardimVerildi = true;
    },
    ciz(tm) {
      for (const cc of CICEKLER) if (cc.x > cam.x - 40 && cc.x < cam.x + VW + 40) cicekCiz(cc, tm);
      for (const k of KUZULAR) if (!pesteMi(k)) { if (!KATMAN) { kuzuCiz(k, tm); ipVeYumakCiz(k); } davetCiz(k, tm); }
    },
    cizOn() {
      // uçan yumak Feza'nın önünden geçebilir (net görünsün)
      for (const k of KUZULAR) if (k.yumak && k.yumak.ucus && !k.yumak.bitti) kz15YumakCiz(g, k.yumak.x, k.yumak.y, k.yumak.r, KZ15_RENK[k.renk], k.yumak.ucus.u * 9);
    },
    dokun(x, y, id) {
      const k = isabet(x, y, false);
      if (k) { parmak[id] = { k, x, y }; oksa(k, .2, x, y); if (!k.sic && k.durum === 'otla') kz15Sicra(k, k.x, k.y, 10, .24); return true; }   // tek dokunuş da ilerleme; kuzu kabarıp hoplar
      const p = isabet(x, y, true);                 // peşteki kuzuya dokununca hoplar ve meler
      if (p) { kuzuKorosu(p); return true; }
      return false;                                 // boş yere dokunuş: hiçbir şey ilerlemez, Feza yürür
    },
    surukle(x, y, id) {
      const p = parmak[id]; if (!p) return false;
      const d = Math.hypot(x - p.x, y - p.y); p.x = x; p.y = y;
      const k = p.k, m = topMerkez(k);
      if (k.ok < 1 && Math.hypot(x - m.x, y - m.y) < m.r * 1.35 && d > .5) oksa(k, Math.min(d, 80) / 330, x, y);
      return true;
    },
    birak(x, y, id) { const v = !!parmak[id]; delete parmak[id]; return v; }
  });
  addEventListener('keydown', e => {
    if(e.repeat || (e.code!=='Enter' && e.code!=='Space') || DURUM!=='oyun' || P.ucus || P.kilit>0 || P.fade>0 ||
      P.x<X0*T || P.x>X1*T || (e.target && /^(BUTTON|INPUT|SELECT|A|TEXTAREA)$/.test(e.target.tagName))) return;
    let en=null,mesafe=142;
    for(const k of KUZULAR){
      if(k.durum!=='otla' && k.durum!=='uyu' && k.durum!=='takip' && k.durum!=='bekle')continue;
      const d=Math.hypot(k.x-P.x,k.y-P.y);
      if(d<mesafe){en=k;mesafe=d;}
    }
    if(!en)return;
    if(en.durum==='takip'||en.durum==='bekle'){kuzuKorosu(en);return;}
    const m=topMerkez(en);oksa(en,.2,m.x,m.y);
  });

  // Ortak okuma kancası (BILBO, YERLESIM, FINAL): kuzuların yeri; finalde kıvrılıp uyuyan kuzuları bu dosya çizer
  const LISTE = KUZULAR.map(k => ({ x: 0, y: 0, durum: '', peste: false, renk: KZ15_RENK[k.renk].yumak, yun: 1 }));
  const liste = () => { for (let i = 0; i < KUZULAR.length; i++) { const k = KUZULAR[i], o = LISTE[i]; o.x = k.x; o.y = k.y - k.z - (k.arka || 0) * 22; o.durum = k.durum; o.peste = pesteMi(k); o.yun = k.yunGos; } return LISTE; };   // aynı dizi, alanlar yerinde güncellenir
  window.KUZU15 = { liste, finalde: true };
  // Test kancası
  window.KZ15 = {
    get kuzular() { return KUZULAR; }, liste,
    tepki(i) { const p = KUZULAR[i]; if (!p || p.sic || !pesteMi(p) || p.durum === 'balon' || p.durum === 'kay') return false; kz15Sicra(p, p.x, p.y, 34 + Math.random() * 14, .4); p.meleT = .7; ses('mee', { n: p.i % 3 }); return true; }, get yardim() { return [yardimVerildi, +yardimT.toFixed(1)]; }, topMerkez,
    oksa: (i, m) => { const k = KUZULAR[i]; if (k) oksa(k, m == null ? 1 : m, k.x, k.y - 40); }
  };
})();
