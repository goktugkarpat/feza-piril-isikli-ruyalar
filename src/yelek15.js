/* yelek15.js — Bölüm 15 "Babaannemin Yün Ülkesi", Durak 6: Feza'nın yeleği (sütun 900–1080). Sahibi: YELEK.
   Akış: yol kenarında bir yumak-koltuk (arkalık = dev yumak, oturak = yün puf). Feza koltuğu geçince arkadan gelen Babaanne
   koltuğa varır, oturur, örgüsünü çıkarır (BABAANNE15.devral + poz 'otur_or'). Önünde, havada süzülen 3 iri renkli yumak belirir
   (V15.renkler'den; azsa kırmızı, hardal, gök mavisi, nane). Feza bir yumağa dokunur (ya da zıplayıp değer) → yumak Babaanne'nin
   kucağına süzülür, Babaanne o renkle örer: yelek şişlerin altında satır satır büyür (~7 sn; Babaanne'ye/yeleğe dokunmak hızlandırır,
   şart değil). Renk seçilince 3 küçük süs baloncuğu (yıldız, kalp, çizgi) belirir; seçilmezse yelek sade kalır.
   Bitince Babaanne yeleği kaldırıp gösterir, yelek süzülerek Feza'nın üstüne geçer; Feza sevinir, Babaanne alkışlar.
   V15.yelekRenk (+ V15.yelekSus) ayarlanır; Feza rüyanın geri kalanında yeleği GİYER.
   Hiç seçilmezse ~20 sn sonra Babaanne kendi rengini seçer (bir kez). Feza durmadan geçerse Babaanne kalkıp arkadan yürürken örer;
   yelek bitince Feza'ya uçarak gelir. Hiçbir şey yolu kapatmaz; kapı yok.

   YELEĞİN FEZA'NIN ÜSTÜNDE ÇİZİLMESİ (feza.js DEĞİŞMEDİ): feza.js'in genel işlevleri klasik betikte global adlardır ve çizim
   anında adlarıyla çağrılır. Yalnız BOLUM_NO === 15 iken üç işlev sarılır:
     fzTorso   (yandan görünüş: gövde çizildikten hemen sonra, aynı yerel çerçevede yelek; yakın kol sonra çizilir → kolsuz görünür)
     fzDrawFront + fzPrint (önden görünüş: gövde kırpması içinde, pijama deseninden sonra, gölgelendirmeden önce yelek)
   Koşul: V15.yelekRenk dolu, DURUM === 'oyun', yastıkta yatmıyor (fzQ.a_pil). Yürü/koş/zıpla/düş/otur/sarıl/kayma/uçuşta aynı
   gövde işlevleri kullanıldığı için yelek her pozda gövdeye oturur. Öteki bölümlerde hiçbir şey sarılmaz (bit düzeyinde aynı).

   Dışa açık:
     window.yelek15Ciz(c, x, y, olcek, renk, sus, o) — saf çizim: önden, düz duran yelek. (x, y) = omuz çizgisinin ortası; boy ≈ 30, en ≈ 28.
        o = { k: 0..1 (örülen kısım; varsayılan 1), askı: true (askıda: tepede küçük askı), sallan: radyan }
     window.YELEK15 = { giydir(renk, sus), renk, sus, durum }   (test / final için)
*/
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15) return;

  // ══════════════ renkler ══════════════
  const VARSAYILAN = ['#e0453a', '#e8ac2a', '#58a6e6', '#5fc79a'];   // kırmızı, hardal sarısı, gök mavisi, nane yeşili
  const TON = {};   // renk → { a: açık, g: koyu, k: kontur, r: ribana }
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

  // ══════════════ süs şekilleri (yıldız / kalp / çizgi) ══════════════
  const SUSLER = ['yildiz', 'kalp', 'cicek'];   // ('cizgi' eski kayıtlar için çizilmeye devam eder)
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
  // göğüsteki süs (x,y merkez, r boy); çizgi süsü ayrıca çizilir (yeleğin enine bant)
  function susCiz(c, sus, x, y, r, renk) {
    if (sus === 'yildiz') { yildizYol(c, x, y, r); c.fillStyle = renk; c.fill(); }
    else if (sus === 'kalp') { kalpYol(c, x, y, r); c.fillStyle = renk; c.fill(); }
    else if (sus === 'cicek') {   // beş yapraklı yün çiçek, ortası sarı
      c.fillStyle = renk;
      for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * P2 / 5; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.45, 0, P2); c.fill(); }
      c.fillStyle = '#f5c443'; c.beginPath(); c.arc(x, y, r * 0.36, 0, P2); c.fill();
    }
  }

  // ══════════════ iri örgü ilmekleri (V'ler) ══════════════
  // (x0..x1, y0..y1) bölgesinde sütun sütun küçük V'ler; kırpma çağıranın işi. w: ilmek eni, h: satır yüksekliği
  function ilmekler(c, x0, x1, y0, y1, w, h, renk, kal) {
    c.strokeStyle = renk; c.lineWidth = kal; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath();
    for (let y = y0; y < y1; y += h) for (let x = x0; x < x1; x += w) {
      c.moveTo(x + w * 0.1, y); c.quadraticCurveTo(x + w * 0.3, y + h * 0.75, x + w * 0.5, y + h * 0.85);
      c.quadraticCurveTo(x + w * 0.7, y + h * 0.75, x + w * 0.9, y);
    }
    c.stroke();
  }
  // ribana (dikine kısa çizgiler)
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

  // Yandan görünüş: fzTorso'nun yerel çerçevesi (kalçada, eğimle döndürülmüş; yüz +x yönünde). Gövde ölçeği fzTorso'daki gibi.
  function yelekYan(x, R, tm) {
    const t = tonlar(V15.yelekRenk), sus = V15.yelekSus || null;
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
    // iri ilmekler
    ilmekler(x, -7.2, 8.5, -15.6, hfv - 1.4, 2.25, 1.75, t.g, 0.36);
    // ışık (göğüs) ve gölge (sırt)
    x.fillStyle = 'rgba(255,248,232,0.16)'; x.beginPath(); x.ellipse(4.2, -7.5, 2.6, 4.6, 0.25, 0, P2); x.fill();
    x.fillStyle = 'rgba(40,20,40,0.13)'; x.beginPath(); x.ellipse(-6.0, -6.0, 2.4, 10, 0, 0, P2); x.fill();
    // çizgi süsü: göğüs hizasında enine krem bant
    if (sus === 'cizgi') { x.fillStyle = '#fff3dc'; x.fillRect(-8, -6.6, 17, 1.7); x.fillStyle = t.aa; x.fillRect(-8, -4.3, 17, 0.8); }
    // etek ribanası (koyu bant)
    x.fillStyle = t.r; x.beginPath(); x.moveTo(-8, hbv - 1.9); x.quadraticCurveTo(0.3 + cl * 0.8, (hbv + hfv) / 2 - 0.7, 9, hfv - 1.9); x.lineTo(9, 5); x.lineTo(-8, 5); x.closePath(); x.fill();
    ribana(x, -6.6, 8.2, hbv - 2.4, hbv + 1.6, 0.95, t.g, 0.3);
    x.restore();
    // V yaka ribanası (açık renkli kalın kenar)
    x.strokeStyle = t.r; x.lineWidth = 1.25; x.lineCap = 'round';
    x.beginPath(); x.moveTo(0.85, -15.6); x.quadraticCurveTo(3.0, -12.0, 5.7, -8.5); x.stroke();
    x.strokeStyle = t.a; x.lineWidth = 0.3;
    x.beginPath(); x.moveTo(1.15, -15.4); x.quadraticCurveTo(3.25, -12.1, 5.85, -8.8); x.stroke();
    // kol oyuğu: pijama görünür, çevresi ribana (yakın kol üstüne çizilir → kolsuz)
    x.fillStyle = FZ.pj; x.beginPath(); x.ellipse(1.05, -12.0, 2.35, 3.0, 0.15, 0, P2); x.fill();
    x.strokeStyle = t.r; x.lineWidth = 0.9; x.beginPath(); x.ellipse(1.05, -12.0, 2.55, 3.2, 0.15, 0, P2); x.stroke();
    // göğüste süs
    if (sus === 'yildiz' || sus === 'kalp' || sus === 'cicek') susCiz(x, sus, 4.6, -5.0, 1.6, '#fff3dc');
    // dış çizgi (yumuşak, koyu ton)
    x.strokeStyle = t.k; x.lineWidth = 0.32; x.globalAlpha *= 0.55;
    x.beginPath(); x.moveTo(-5.95 + ex, hbv); x.quadraticCurveTo(-6.75 + cl * 0.22, -5, -6.25, -9.4); x.quadraticCurveTo(-6.15, -14.3, -2.6, -15.55); x.stroke();
    x.restore();
  }

  // Önden görünüş: fzDrawFront'un gövde kırpması içinde (fzPrint'in çerçevesi geri alınır → gövde çerçevesi)
  function yelekOn(x) {
    const t = tonlar(V15.yelekRenk), sus = V15.yelekSus || null, ga = giyAlfa();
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
    ilmekler(x, -7.4, 7.4, -15.0, 0, 2.45, 1.8, t.g, 0.36);
    x.fillStyle = 'rgba(255,248,232,0.14)'; x.beginPath(); x.ellipse(-2.8, -7, 2.4, 4.5, 0, 0, P2); x.fill();
    if (sus === 'cizgi') { x.fillStyle = '#fff3dc'; x.fillRect(-8, -5.6, 16, 1.7); x.fillStyle = t.aa; x.fillRect(-8, -3.3, 16, 0.8); }
    x.fillStyle = t.r; x.fillRect(-8, -0.6, 16, 5);
    ribana(x, -7, 7, -0.9, 3.2, 1.0, t.g, 0.3);
    x.restore();
    // V yaka ve kol oyuğu ribanası
    x.strokeStyle = t.r; x.lineWidth = 1.2; x.lineCap = 'round'; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(-2.9, -14.6); x.lineTo(0, -6.9); x.lineTo(2.9, -14.6); x.stroke();
    x.strokeStyle = t.a; x.lineWidth = 0.3; x.beginPath(); x.moveTo(-2.4, -14.5); x.lineTo(0, -7.7); x.lineTo(2.4, -14.5); x.stroke();
    x.strokeStyle = t.r; x.lineWidth = 0.9;
    x.beginPath(); x.moveTo(-4.5, -14.6); x.quadraticCurveTo(-4.6, -9.8, -7.5, -8.4); x.moveTo(4.5, -14.6); x.quadraticCurveTo(4.6, -9.8, 7.5, -8.4); x.stroke();
    if (sus === 'yildiz' || sus === 'kalp' || sus === 'cicek') susCiz(x, sus, -3.1, -4.6, 1.6, '#fff3dc');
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
    const t = tonlar(renk || VARSAYILAN[0]);
    const k = o && Number.isFinite(o.k) ? sn(o.k, 0, 1) : 1;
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
    ilmekler(c, -14.5, 14.5, -1.5, 27, 3.2, 2.5, t.g, 0.6);
    c.fillStyle = 'rgba(255,248,232,0.16)'; c.beginPath(); c.ellipse(-6, 12, 4, 8, 0, 0, P2); c.fill();
    if (sus === 'cizgi') { c.fillStyle = '#fff3dc'; c.fillRect(-15, 15, 30, 2.6); c.fillStyle = t.aa; c.fillRect(-15, 19, 30, 1.2); }
    c.fillStyle = t.r; c.fillRect(-15, 24.2, 30, 7);
    ribana(c, -13, 13, 24.4, 29.5, 1.7, t.g, 0.5);
    c.restore();
    c.strokeStyle = t.r; c.lineWidth = 2; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-4.4, -1); c.lineTo(0, 12.8); c.lineTo(4.4, -1); c.stroke();
    c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8.5, -1.4); c.quadraticCurveTo(-9.2, 7, -14, 9.5); c.moveTo(8.5, -1.4); c.quadraticCurveTo(9.2, 7, 14, 9.5); c.stroke();
    if (sus === 'yildiz' || sus === 'kalp' || sus === 'cicek') susCiz(c, sus, o && o.susR ? 0 : -6.2, o && o.susR ? 17 : 17, o && o.susR ? o.susR : 2.6, '#fff3dc');
    // yumuşak dış çizgi
    c.strokeStyle = t.k; c.lineWidth = 0.8; c.globalAlpha = 0.6;
    c.beginPath(); c.moveTo(-14, 9.5); c.quadraticCurveTo(-14.6, 20, -13.6, 28.5); c.quadraticCurveTo(0, 30.2, 13.6, 28.5); c.quadraticCurveTo(14.6, 20, 14, 9.5); c.stroke();
    c.restore();
    // örülmekte olan satırın kenarı (şişin altında ilmek sırası)
    if (k < 1 && k > 0.02) {
      c.strokeStyle = t.a; c.lineWidth = 1.2; c.lineCap = 'round';
      c.beginPath(); for (let i = -13; i <= 13; i += 2.6) { c.moveTo(i, alt - 0.6); c.lineTo(i + 1.3, alt + 0.9); } c.stroke();
    }
    c.restore();
  }
  window.yelek15Ciz = yelek15Ciz;

  // ══════════════ 3) durak ══════════════
  // Koltuk durağın BAŞINDA: Feza onu geçince yumaklar Feza'nın ÖNÜNDE yere iner; Babaanne (arkada) Feza'yı geçmeden koltuğa varır.
  const SX = 958 * T, ZY = 720;   // koltuğun yeri (Babaanne'nin ayak noktası)
  const SEC_DX = [150, 222, 294], YR = 24, YY = ZY - 30;   // iri yumaklar: yerde, aralarında 72 birim, Feza'nın başı kadar
  const SUS_DX = SEC_DX, SUS_Y = ZY - 52;                  // süs örnekleri: aynı yerlerde, küçük yelek örnekleri
  const D = {
    evre: 'bekle',     // bekle → sec (yumaklar; Babaanne koltuğa yürür) → or (örüyor) → goster → uc → don (Feza döner) → bitti
    t: 0, evT: 0, bax: 0, baFaz: 0, sahip: false, oturdu: false, yuruyerek: false,
    renkler: VARSAYILAN.slice(0, 3), yum: [], susB: [], secilen: -1, kendi: false,
    k: 0, hiz: 0, susGos: false, orT: 0, renk: null, sus: null, yardim: false, sozT: -1, orSoz: false,
    ux: 0, uy: 0, ux0: 0, uy0: 0, donT: 9, donF: 1, donGec: 0, bilbo: false, susYok: [false, false, false], baYur: false, giydirdik: false, taDa: false, hav: false, ilm: []
  };
  for (let i = 0; i < 3; i++) {
    D.yum.push({ x: 0, y: 0, a: 0, s: 1, sx: 1, sy: 1, durum: 'yok', t: 0, x0: 0, y0: 0, ph: i * 1.9 });
    D.susB.push({ x: 0, y: 0, a: 0, durum: 'yok', t: 0, ph: i * 1.3 + 0.5 });
  }
  for (let i = 0; i < 10; i++) D.ilm.push({ x: 0, y: 0, vx: 0, vy: 0, t: 9 });   // örerken sıçrayan ilmekler (havuz; karede nesne üretilmez)
  const YURU_OPT = { orgu: { renk: null, boy: 0 } };
  const BA_O = { poz: 'otur_or', yon: 1, ifade: '', faz: 0, sepet: true, pozB: '', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0, orgu: { renk: null, boy: 0 } };
  let baPoz = 'yuru', baPozOnce = 'yuru', baGecis = 1;
  function baPozAyarla(ad) { if (ad !== baPoz) { baPozOnce = baPoz; baPoz = ad; baGecis = 0; } }
  const ba = () => (typeof BABAANNE15 !== 'undefined' && BABAANNE15 && BABAANNE15.st) ? BABAANNE15 : null;
  const bil = () => (typeof BILBO15 !== 'undefined' && BILBO15 && BILBO15.st) ? BILBO15 : null;
  const mz = (ad, o) => { if (window.MZ15 && typeof MZ15.cal === 'function') { try { MZ15.cal(ad, o); } catch (e) { /* yut */ } } };
  const soz = k => { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k] && typeof SES.soyle === 'function') { try { SES.soyle(k); } catch (e) { /* yut */ } } };
  function evre(ad) { D.evre = ad; D.evT = 0; }
  // Babaanne'nin kucağı (örgünün şişleri) — oturan pozda ellerin yaklaşık yeri
  function kucakX() { return D.bax + 19; }
  function kucakY() { return ZY - 52; }
  function ilmekSicrat(n) {
    for (let j = 0; j < n; j++) for (const p of D.ilm) if (p.t > 0.9) {
      p.x = kucakX() + (Math.random() - 0.5) * 16; p.y = kucakY() + 8 + Math.random() * 14 * D.k;
      p.vx = 30 + Math.random() * 70; p.vy = -110 - Math.random() * 70; p.t = 0; break;
    }
  }

  function sec(i, nasil) {
    if (D.secilen >= 0 || i < 0 || i > 2) return;
    D.secilen = i; D.renk = D.renkler[i]; D.kendi = nasil === 'kendi';
    const y = D.yum[i]; y.durum = 'git'; y.t = 0; y.x0 = y.x; y.y0 = y.y;
    for (let j = 0; j < 3; j++) if (j !== i && D.yum[j].durum !== 'yok') { D.yum[j].durum = 'uc'; D.yum[j].t = 0; }
    pirilti(y.x, y.y, 10, D.renk); mz('pof', { n: i * 2 });
    try { OLAY.emit('yunYelekRenk', { renk: D.renk, kendi: D.kendi }); } catch (e) { /* yut */ }
    evre('or');
  }
  function susSec(i) {
    if (D.sus || i < 0 || i > 2) return;
    D.sus = SUSLER[i];
    const b = D.susB[i]; pirilti(b.x, b.y, 8, '#fff3dc'); b.durum = 'git'; b.t = 0;
    for (let j = 0; j < 3; j++) if (j !== i && D.susB[j].durum === 'var') { D.susB[j].durum = 'uc'; D.susB[j].t = 0; }
    mz('yildiz', { n: 3 + i }); ilmekSicrat(3);
  }
  function giydir(renk, sus) {
    if (typeof V15 === 'undefined' || !V15) return;
    V15.yelekRenk = renk || VARSAYILAN[0]; V15.yelekSus = sus || null;
    Y.giy0 = performance.now();
    try { OLAY.emit('yunYelekGiydi', { renk: V15.yelekRenk, sus: V15.yelekSus }); } catch (e) { /* yut */ }
  }
  function yumaklariGoster() {
    D.renkler = uclu();
    for (let i = 0; i < 3; i++) { const y = D.yum[i]; y.durum = 'gel'; y.t = -0.18 * i; y.x = SX + SEC_DX[i]; y.y = YY; y.a = 0; }
    bilboAl();   // Bilbo yalnız Feza dururken ve Feza'nın en az 85 sağındaysa devralınır (sıra kuzular → Babaanne → Feza → Bilbo)
    soz('p_yn_yelek_sec'); D.sozT = D.t;
    try { OLAY.emit('yunYelekGoster', { x: SX + SEC_DX[1], y: YY }); } catch (e) { /* yut */ }
  }
  // Babaanne'yi koltuğa yürüt (Feza'nın en az 85 birim arkasında); varınca oturur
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
    else baPozAyarla(D.renk ? 'or' : 'dur');
    if (B) { B.st.x = D.bax; B.st.y = ZY; B.st.yon = 1; }
    if (D.renk) KXh = D.bax;   // puf Babaanne'ye gelir
    if (B) { B.st.x = D.bax; }
    if ((!D.renk && D.bax >= SX - 1.5 && Math.abs(KX - SX) < 2) || (D.renk && Math.abs(KX - D.bax) < 6 && px - D.bax < 360)) {
      D.bax = KX; KXh = KX; D.oturdu = true; D.oturT = 0; baPozAyarla('otur_or');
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
      D.evT += dt; baGecis = Math.min(1, baGecis + dt / 0.32);
      D.orT += dt * (1 + D.hiz * 1.6);   // şişlerin hızı (dokundukça hızlanır)
      for (const p of D.ilm) if (p.t < 0.9) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; }
      const B = ba(), px = P.x;
      // ── bekle: Feza durağa girince yumaklar HEMEN belirir; Babaanne arkadan koltuğa gelir
      if (D.evre === 'bekle') {
        if (typeof V15 !== 'undefined' && V15 && V15.yelekRenk) { evre('bitti'); return; }
        if (px > SX + 70 && px < SX + 1400) {
          if (B && B.st.hazir && B.st.x < SX + 10 && B.st.x > SX - 1200) { B.devral('yelek'); D.sahip = true; D.bax = B.st.x; D.baFaz = B.st.faz || 0; baPoz = baPozOnce = 'yuru'; baGecis = 1; }
          yumaklariGoster(); evre('sec');
        } else if (px > SX + 1400) {   // (b15x ile ileriden başlandı) yelek doğrudan gelir
          D.renkler = uclu(); D.renk = D.renkler[0]; D.kendi = true; D.k = 1; D.yuruyerek = true; evre('or');
        }
        return;
      }
      if (D.evre !== 'bitti' && D.evre !== 'don' && !D.giydirdik && typeof V15 !== 'undefined' && V15 && V15.yelekRenk) {   // başka yoldan giydirildi (test/final): durak sessizce kapanır
        for (const y of D.yum) if (y.durum !== 'yok') { y.durum = 'uc'; y.t = 0; }
        birakYuru(); evre('bitti'); return;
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
      // ── yumaklar (seçilen: Babaanne'ye üç hopta zıplayarak gider; ezilip uzar)
      for (let i = 0; i < 3; i++) {
        const y = D.yum[i]; y.t += dt; y.sx = y.sy = 1;
        if (y.durum === 'gel') { y.a = ym(y.t / 0.5); y.s = 0.4 + 0.6 * ym(y.t / 0.5); if (y.t > 0.5) y.durum = 'var'; }
        if (y.durum === 'gel' || y.durum === 'var') {   // "bana dokun": sırayla hoplar (ezilip uzar), hafif nabız
          const sira = (D.t * 0.8) % 3, hop = Math.floor(sira) === i ? Math.sin((sira % 1) * PI) : 0, ez = Math.floor(sira) === i ? Math.max(0, 1 - Math.min(sira % 1, 1 - sira % 1) * 8) : 0;
          y.x = SX + SEC_DX[i]; y.y = YY - hop * 22; y.sx = 1 + 0.16 * ez - 0.05 * hop; y.sy = 1 - 0.14 * ez + 0.08 * hop;
          y.s = (y.durum === 'var' ? 1 : y.s) * (1 + 0.04 * Math.sin(D.t * 4 + i));
        }
        else if (y.durum === 'git') {
          const SURE = 1.25, k = sn(y.t / SURE, 0, 1), hx = D.bax + 26;
          // herkes hoplayan yumağa bakar: Feza duruyorsa kendiliğinden döner (kontrol kilitlenmez), Bilbo da o yana döner
          if (Math.abs(P.vx || 0) < 20 && y.t < SURE) P.f = y.x < px ? -1 : 1;
          { const Bi = bil(); if (Bi && D.bilbo) Bi.st.yon = y.x < Bi.st.x ? -1 : 1; }
          // önce yere süzülür (ilk %25), sonra üç hop: her hopta yükseklik azalır, değince ezilir
          if (k < 0.25) { const a = ym(k / 0.25); y.x = kr(y.x0, y.x0 - 10, a); y.y = kr(y.y0, ZY - 9, a); y.s = kr(1, 0.62, a); }
          else {
            const q = (k - 0.25) / 0.75, h = Math.min(2.999, q * 3), n = Math.floor(h), f = h - n, H = [46, 30, 16][n];
            y.x = kr(y.x0 - 10, hx, ym(q)); y.y = ZY - 9 - Math.sin(f * PI) * H; y.s = kr(0.62, 0.47, q);
            const ez = Math.max(0, 1 - Math.min(f, 1 - f) * 7);   // yere değerken ezilir
            y.sx = 1 + 0.28 * ez; y.sy = 1 - 0.24 * ez + 0.1 * Math.sin(f * PI) * (1 - ez);
            if (f < 0.06 && !y['hop' + n]) { y['hop' + n] = 1; mz('zip', { g: 0.3 }); }
          }
          if (y.t > SURE) { y.durum = 'sepet'; mz('pit', { n: 2 }); if (D.oturdu) { soz('p_yn_yelek_or'); D.orSoz = true; } }
        }
        else if (y.durum === 'uc') { y.y -= 70 * dt; y.a = Math.max(0, 1 - y.t / 0.8); if (y.a <= 0) y.durum = 'yok'; }
      }
      for (let i = 0; i < 3; i++) {
        const b = D.susB[i]; b.t += dt;
        if (b.durum === 'gel') { b.a = ym(b.t / 0.5); if (b.t > 0.5) b.durum = 'var'; }
        if (b.durum === 'gel' || b.durum === 'var') { b.x = SX + SUS_DX[i]; b.y = SUS_Y - Math.abs(Math.sin(D.t * 2.2 + b.ph)) * 5; }
        else if (b.durum === 'git') { const k = ym(b.t / 0.6); b.x = kr(b.x, kucakX(), k * 0.25); b.y = kr(b.y, kucakY() + 14, k * 0.25); b.a = 1 - k; if (b.t > 0.6) b.durum = 'yok'; }
        else if (b.durum === 'uc') { b.y -= 60 * dt; b.a = Math.max(0, 1 - b.t / 0.7); if (b.a <= 0) b.durum = 'yok'; }
      }
      // Feza zıplayıp değerse de seçer (baloncuklar başının üstünde: yürürken değmez)
      if ((D.evre === 'sec' || D.evre === 'or') && P.fade <= 0 && !P.ucus) {
        // yürüyerek de alınır: Feza yumağa/örneğe değince (yerde, gövdesiyle)
        const sec_ = D.evre === 'sec', liste = sec_ ? D.yum : D.susB;
        for (let i = 0; i < 3; i++) {
          const o = liste[i]; if (o.durum !== 'var') continue;
          const deg = Math.abs(o.x - px) < (sec_ ? YR + 4 : 22) && P.y > (sec_ ? o.y : o.y + 20) - 30;
          if (!sec_ && D.susYok[i]) { if (!deg) D.susYok[i] = false; continue; }   // belirdiğinde zaten üstündeydi: önce çıkması gerekir
          if (deg) { if (sec_) sec(i, 'deg'); else susSec(i); break; }
        }
      }
      // ── sec: seçim bekleniyor (yardım: 20 sn'de Pırıl söyler, 30 sn'de Babaanne kendi seçer)
      if (D.evre === 'sec') {
        const uzak = px > SX + 700 || px < SX - 400;
        if (D.evT > 20 && !D.yardim) { D.yardim = true; soz('p_yn_yelek_yardim'); }
        if (D.evT > 30 || uzak) {
          sec(0, 'kendi');   // (uzaklaşsa da: puf Babaanne'ye yuvarlanır, Babaanne Feza'nın gerisinde ekranda oturup örer)
        }
        return;
      }
      // ── or: yelek satır satır büyür (Babaanne koltuğa varmadan seçildiyse yürürken örer)
      if (D.evre === 'or') {
        if (D.oturdu && !D.orSoz && D.yum[Math.max(0, D.secilen)].durum === 'sepet') { soz('p_yn_yelek_or'); D.orSoz = true; }
        if (D.evT > 0.6 && !D.susGos && !D.sus && D.k < 0.6 && !D.yuruyerek) {
          D.susGos = true;
          for (let i = 0; i < 3; i++) { const b = D.susB[i]; b.durum = 'gel'; b.t = -0.15 * i; b.a = 0; D.susYok[i] = Math.abs(SX + SUS_DX[i] - px) < 30; }
        }
        D.hiz = Math.max(0, D.hiz - dt * 0.9);
        if (D.oturdu || D.yuruyerek) D.k = Math.min(1, D.k + dt * (1 / 7.5) * (1 + D.hiz));   // Babaanne koltuğa oturunca örmeye başlar (oturup örme anı hep görünür)
        if (D.oturdu && Math.floor(D.orT * 2.2) !== Math.floor((D.orT - dt * (1 + D.hiz * 1.6)) * 2.2)) mz('tikir', { n: (Math.floor(D.orT * 2.2) % 4) + (D.hiz > 0.5 ? 3 : 0) });
        if (D.oturdu && D.sahip) D.oturT = (D.oturT || 0) + dt;
        if (D.yuruyerek && B && !B.st.sahip) { YURU_OPT.orgu.renk = D.renk; YURU_OPT.orgu.boy = D.k; B.poz('or', 0.5, YURU_OPT); }
        if (D.k >= 1) {
          bilboBirak();   // Bilbo yeniden serbest: yeleği koklamaya gelir
          for (let i = 0; i < 3; i++) if (D.susB[i].durum === 'var' || D.susB[i].durum === 'gel') { D.susB[i].durum = 'uc'; D.susB[i].t = 0; }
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
        if (u > 1.5 && !D.hav) { D.hav = true; const Bi = bil(); if (Bi && !Bi.st.sahip) Bi.poz('don', 1.0); mz('hav', { kez: 2 }); }   // Bilbo onaylar: döner, havlar
        if (u > 2.6) evre('bitti');
        if (D.sahip) baPozAyarla('alkis');
        return;
      }
      if (D.evre === 'bitti' && D.sahip) {   // alkış, sonra Babaanne kalkar ve yine arkadan gelir
        if (D.evT < 0.8) baPozAyarla('alkis');
        else { D.sahip = false; if (B) { B.st.x = D.bax; B.birak('yelek'); } }
      }
    },
    cizArka() {
      // yumak-koltuk (arkalık: dev yumak; oturak: yün puf — Babaanne oturunca kendi pufu tam üstüne gelir)
      const c = g, x = KX, yol = sn(Math.abs(KX - SX) / 80, 0, 1), ax = x - 26 + 16 * yol;   // yuvarlanınca arkalık Babaanne'nin altına toplanır (sola taşmaz)
      if (x < cam.x - 200 || x > cam.x + VW + 200) return;
      c.fillStyle = 'rgba(60,40,70,0.16)'; c.beginPath(); c.ellipse(x - 10 + 10 * yol, ZY, 40 - 8 * yol, 5, 0, 0, P2); c.fill();
      c.fillStyle = '#e88f7c'; c.beginPath(); c.arc(ax, ZY - 36, 33 - 5 * yol, 0, P2); c.fill();
      c.strokeStyle = '#c86f5f'; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath(); c.ellipse(ax, ZY - 36, 33 - 5 * yol, 13, -0.6 + kDon, 0, P2); c.stroke();
      c.beginPath(); c.ellipse(ax, ZY - 36, 13, 33 - 5 * yol, -0.6 + kDon, 0, P2); c.stroke();
      c.beginPath(); c.ellipse(ax, ZY - 36, 33 - 5 * yol, 23, 0.7 + kDon, -0.4, 2.6); c.stroke();
      c.fillStyle = 'rgba(255,240,225,0.3)'; c.beginPath(); c.ellipse(ax - 10, ZY - 52, 11, 7, -0.5, 0, P2); c.fill();
      c.strokeStyle = '#e88f7c'; c.lineWidth = 2;
      if (yol < 1) { c.globalAlpha = 1 - yol; c.beginPath(); c.moveTo(x - 52, ZY - 18); c.quadraticCurveTo(x - 64, ZY - 2, x - 78, ZY - 1); c.stroke(); c.globalAlpha = 1; }
      if (!(D.sahip && baPoz === 'otur_or')) {
        // Feza tam pufun önünde durursa puf solar (Feza yumurtanın içinde gibi görünmesin)
        if (typeof P !== 'undefined') c.globalAlpha = sn(Math.abs(P.x - (x - 3)) / 45, 0.3, 1);
        c.beginPath(); c.ellipse(x - 3, ZY - 15, 19, 15, 0, 0, P2); c.fillStyle = '#b9a3dc'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#3b2530'; c.stroke();
        c.strokeStyle = '#977fc0'; c.lineWidth = 1;
        c.beginPath(); c.ellipse(x - 3, ZY - 15, 13 * Math.abs(Math.cos(kDon)) + 2, 15, 0, -1.2, 1.2); c.stroke();
        c.beginPath(); c.ellipse(x - 3, ZY - 15, 6, 15, 0, -1.3, 1.3); c.stroke();
        c.globalAlpha = 1;
      }
      c.fillStyle = '#f5c95c'; c.beginPath(); c.arc(x + 40, ZY - 9, 9, 0, P2); c.fill();
      c.strokeStyle = '#d9a83c'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x + 40, ZY - 9, 9, 4, 0.5, 0, P2); c.stroke();
    },
    ciz() {
      const c = g, B = ba();
      const goruntude = D.bax + 400 > cam.x && Math.min(D.bax, KX) - 400 < cam.x + VW;   // (puf ve Babaanne yer değiştirir: şimdiki yerlerine göre)
      if (D.sahip && B && goruntude) {   // Babaanne (devraldığımızda biz çizeriz)
        const o = BA_O;
        o.poz = baPoz; o.yon = 1; o.faz = D.baFaz; o.pozB = baPozOnce; o.gecis = baGecis; o.yuruK = baPoz === 'or' && !D.oturdu && D.baYur ? 1 : 0; o.yuruKB = 0; o.sepet = true;
        o.ifade = baPoz === 'alkis' || baPoz === 'goster' ? 'mutlu' : D.evre === 'or' && D.k > 0.85 ? 'mutlu' : '';
        o.bak = D.evre === 'sec' ? 0.5 : 0;
        o.puf = true; o.orguRenk = D.renk || undefined; o.yelekRenk = D.renk || null;
        o.orguGizle = !!D.renk && D.oturdu;   // otururken büyüyen yeleği biz çizeriz; yürürken onun örgü parçası uzar
        o.orgu.renk = D.renk; o.orgu.boy = D.k;
        if (typeof babaanne15Ciz === 'function') babaanne15Ciz(c, D.bax, ZY, 1, D.orT || D.t, o);
      }
      if (!goruntude && D.evre !== 'uc') return;
      if (D.evre === 'or' && !D.yuruyerek && D.sahip && D.oturdu) {   // kucakta büyüyen yelek (şişlerin altında)
        const sal = Math.sin(D.orT * 7.5) * 0.04;
        yelek15Ciz(c, kucakX() + 1, kucakY() + 1, 0.95, D.renk, D.sus, { k: Math.max(0.06, D.k), sallan: sal });
        const tik = (Math.sin(D.orT * 15) + 1) * 0.5;   // şiş tıkırtısı: şişlerin ucunda minik ışık
        c.fillStyle = 'rgba(255,250,230,' + (0.35 + 0.5 * tik).toFixed(3) + ')'; c.beginPath(); c.arc(kucakX() + 3, kucakY() - 1, 1.6 + tik + D.hiz * 0.6, 0, P2); c.fill();
      }
      // sıçrayan ilmekler (küçük V'ler)
      if (D.renk) {
        const t = tonlar(D.renk); c.strokeStyle = t.ana; c.lineWidth = 2.2; c.lineCap = 'round'; c.lineJoin = 'round';
        for (const p of D.ilm) if (p.t < 0.9) {
          c.globalAlpha = 1 - p.t / 0.9; const r = 3.2;
          c.beginPath(); c.moveTo(p.x - r, p.y - r * 0.6); c.lineTo(p.x, p.y + r * 0.6); c.lineTo(p.x + r, p.y - r * 0.6); c.stroke();
        }
        c.globalAlpha = 1;
      }
      for (let i = 0; i < 3; i++) {   // yumaklar
        const y = D.yum[i]; if (y.durum === 'yok' || y.durum === 'sepet' || y.a <= 0.01) continue;
        c.save(); c.translate(y.x, y.y + YR * y.s); c.scale(y.sx, y.sy); c.translate(-y.x, -y.y - YR * y.s);   // ezilme-uzama tabandan
        yumakCiz(c, y.x, y.y, YR * y.s, D.renkler[i], y.a, D.t * (y.durum === 'git' ? 6 : 1) + y.ph, D.evre === 'sec' && D.evT > 8 ? 0.5 + 0.5 * Math.sin(D.t * 4 + i) : 0);
        c.restore();
      }
      if (D.secilen >= 0 && (D.evre === 'or' || D.evre === 'goster') && !D.yuruyerek && D.yum[D.secilen].durum === 'sepet') {   // yere inen yumak + ip
        yumakCiz(c, D.bax + 24, ZY - 9, 8, D.renk, 1, D.orT * 2, 0);
        const tt = tonlar(D.renk); c.strokeStyle = tt.ana; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(D.bax + 22, ZY - 15); c.quadraticCurveTo(D.bax + 30, ZY - 34, kucakX() + 3, kucakY() + 4); c.stroke();
      }
      if (D.evre === 'uc') {   // uçan yelek
        const k = ym(D.evT / 1.1);
        yelek15Ciz(c, D.ux, D.uy - 14 * (1 - k), kr(1.3, 0.62, k), D.renk, D.sus, { k: 1, sallan: Math.sin(D.t * 6) * 0.12 * (1 - k) });
        if (typeof glow === 'function') { c.globalAlpha = 0.35; c.drawImage(glow('#fff2c8'), D.ux - 30, D.uy - 20, 60, 60); c.globalAlpha = 1; }
      }
    },
    cizOn() {   // süs örnekleri (küçük yelekler; en önde: kimsenin arkasında kalmaz)
      const c = g;
      for (let i = 0; i < 3; i++) {
        const b = D.susB[i]; if (b.durum === 'yok' || b.a <= 0.01) continue;
        c.globalAlpha = b.a * (0.28 + 0.12 * Math.sin(D.t * 4 + i));
        if (typeof glow === 'function') c.drawImage(glow('#fff2c8'), b.x - 36, b.y - 18, 72, 72);
        c.globalAlpha = b.a;
        yelek15Ciz(c, b.x, b.y, 1.25, D.renk || VARSAYILAN[0], SUSLER[i], { k: 1, susR: 6.5, sallan: Math.sin(D.t * 2 + b.ph) * 0.06 });
        c.globalAlpha = 1;
      }
    },
    dokun(x, y) {
      if (D.evre === 'sec') {
        for (let i = 0; i < 3; i++) { const o = D.yum[i]; if ((o.durum === 'var' || o.durum === 'gel') && Math.hypot(x - o.x, y - o.y) < YR + 30) { sec(i, 'dokun'); return true; } }
        return false;
      }
      if (D.evre === 'or') {
        for (let i = 0; i < 3; i++) { const b = D.susB[i]; if ((b.durum === 'var' || b.durum === 'gel') && Math.hypot(x - b.x, y - (b.y + 18)) < 40) { susSec(i); return true; } }
        if (!D.yuruyerek && D.sahip && Math.abs(x - (D.bax + 8)) < 50 && y > ZY - 115 && y < ZY + 10) {   // Babaanne'ye / örgüye dokun: şişler hızlanır, ilmekler sıçrar
          D.hiz = Math.min(3, D.hiz + 0.9); ilmekSicrat(3); mz('tikir', { n: 5 + (Math.random() * 3 | 0) }); return true;
        }
      }
      return false;
    }
  });
  // Bilbo kuralı: devral altında da her karede Bilbo.x − Feza.x ≥ 80. Feza yürüyünce hemen bırakılır (kendi takibi öne kaçar).
  function fezaDuruyor() { return typeof P !== 'undefined' && Math.abs(P.vx || 0) < 20 && !P.ucus; }
  function bilboAl() {
    const Bi = bil(); if (!Bi || D.bilbo || Bi.st.sahip || !fezaDuruyor() || Bi.st.x - P.x < 85) return;
    Bi.devral('yelek'); Bi.git(Math.max(SX + SEC_DX[2] + 100, P.x + 90, Bi.st.x)); D.bilbo = true;
  }
  function bilboDenetle() {
    const Bi = bil(); if (!Bi || typeof P === 'undefined') return;
    if (D.bilbo && (!fezaDuruyor() || Bi.st.x - P.x < 85)) { bilboBirak(); D.bilboBekle = 0.6; return; }
    if (D.bilbo && Bi.st.mod === 'git' && Bi.st.gitX < P.x + 90) Bi.git(P.x + 90);
  }
  function bilboBirak() { const Bi = bil(); if (D.bilbo && Bi) { Bi.birak('yelek'); D.bilbo = false; } }
  function birakYuru() {   // Feza durmadan geçti: Babaanne kalkar, arkadan yürürken örer
    const B = ba(); bilboBirak();
    for (let i = 0; i < 3; i++) if (D.susB[i].durum === 'var' || D.susB[i].durum === 'gel') { D.susB[i].durum = 'uc'; D.susB[i].t = 0; }
    if (D.sahip && B) { B.st.x = D.bax; B.birak('yelek'); }
    D.sahip = false;
  }
  // dev yumak (önbelleksiz ama ucuz: daire + 3 sarım yayı + parlaklık)
  function yumakCiz(c, x, y, r, renk, a, tt, parla) {
    const t = tonlar(renk);
    c.globalAlpha = a;
    if (parla > 0 && typeof glow === 'function') { c.globalAlpha = a * 0.45 * parla; c.drawImage(glow(t.aa), x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4); c.globalAlpha = a; }
    c.fillStyle = t.ana; c.beginPath(); c.arc(x, y, r, 0, P2); c.fill();
    c.fillStyle = 'rgba(40,20,40,0.16)'; c.beginPath(); c.arc(x + r * 0.18, y + r * 0.2, r * 0.86, 0, P2); c.fill();   // tombul gölge
    c.fillStyle = t.ana; c.beginPath(); c.arc(x - r * 0.08, y - r * 0.1, r * 0.8, 0, P2); c.fill();
    c.strokeStyle = t.k; c.lineWidth = Math.max(1, r * 0.07); c.beginPath(); c.arc(x, y, r, 0, P2); c.stroke();   // net kenar
    c.strokeStyle = t.g; c.lineWidth = Math.max(1.2, r * 0.13); c.lineCap = 'round';
    const d = Math.sin(tt * 0.8) * 0.15;
    c.beginPath(); c.ellipse(x, y, r * 0.95, r * 0.38, -0.6 + d, 0, P2); c.stroke();
    c.beginPath(); c.ellipse(x, y, r * 0.38, r * 0.95, -0.6 + d, 0, P2); c.stroke();
    c.beginPath(); c.ellipse(x, y, r * 0.95, r * 0.66, 0.7 + d, -0.5, 2.5); c.stroke();
    c.fillStyle = 'rgba(255,248,236,0.38)'; c.beginPath(); c.ellipse(x - r * 0.35, y - r * 0.42, r * 0.32, r * 0.2, -0.5, 0, P2); c.fill();
    // sarkan ip ucu
    c.strokeStyle = t.ana; c.lineWidth = Math.max(1, r * 0.1);
    c.beginPath(); c.moveTo(x + r * 0.6, y + r * 0.75); c.quadraticCurveTo(x + r * 0.9, y + r * 1.3 + Math.sin(tt * 2) * 2, x + r * 0.5, y + r * 1.6); c.stroke();
    c.globalAlpha = 1;
  }

  window.YELEK15 = {
    giydir, get renk() { return typeof V15 !== 'undefined' && V15 ? V15.yelekRenk : null; }, get sus() { return typeof V15 !== 'undefined' && V15 ? V15.yelekSus : null; },
    get durum() { return D.evre; }, D
  };
})();
