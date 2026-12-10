/* cicek15.js — Bölüm 15 (Babaannemin Yün Ülkesi), Durak 7: "Yün çiçek bahçesi" (sütun 1080–1280; altın saat).
   Cila turu (BOLUM15.md §C2.2 çiçek satırı ve §C4 D7):
   - Yol boyunca 12 yün tomurcuk (yanlarında 12 küçük eş; arkada 16 minik tomurcuk ve 5 ponpon çalı). Tomurcuk küçük bir YD15
     yumağıdır; kapalıyken gevşek ip ucu rüzgârla kıpırdar. Feza yürüyüp geçerse tomurcuk yalnız YARIM açılır (utangaç "pıt" ve
     Babaanne'nin temasından bir nota: yürüyen çocuk temayı çiçeklerden dinler). Zıplayıp inince 140 birim içindekiler patlamış
     mısır gibi .07 sn arayla TAM açılır (yükselen nota, pamuk pofu); dokununca da açılır. Açılış "yumak çözülür": tomurcuk döner,
     .4 sn spiral ip çözülür, pamuk pofu, yapraklar yaylanarak açılır. Tam açılan çiçek .25 sn sonra komşusunu açar (domino, zincir
     en çok 3, yunCicekZincir). Yarım ya da kapalı kalanlar ekrandan çıkınca kendiliğinden açılır.
   - Şiş ritmi (gerçek çal-tekrar): iki gerçek ahşap şiş, aralarında bükümlü ip ve 4 kalın bükümlü ilmek; solda yarım örülmüş atkı,
     sağ şişin dibinde yumak. Pırıl önce 2, sonra 3, sonra 4 ilmeği sırayla yakar; çocuk dokunur (ya da zıplayıp içinden geçer).
     Her dokunuş o ilmeğin notası; yanlış yok (sıradaki olmayan ilmek yalnız sallanır). Sıra tutunca şişler "tık-tık" vurur, atkı
     bir sıra uzar, dev tomurcuk bir kat büyür. 3 kaçamaktan sonra Pırıl yeniden gösterir; 20 sn dokunulmazsa Pırıl kendisi çalar;
     ilmekler ekrandan çıkarsa (çocuk yürüyüp geçti) kalan turlar kendiliğinden örülür. Üç tur bitince ilmekler örgü şeridine
     dönüşür, ışık dev çiçeğe akar, dev çiçek açar: trambolin (başı ışıldar, her inişte nota bir basamak yükselir, 8. inişte
     tepedeki pamuk bulut tüy konfeti yağdırır).
   - Bilbo kendi önündeki "hapşu çiçeğine" varınca hapşırır (Feza'nın hızı iptal etmez; Bilbo devralınmaz, sırası ve aralığı
     bilbo15'in kendi takibinde kalır): pembe polen tüyü onu kaplar (BILBO15.st.sapka = 'pembeTuy'), silkelenince tüyler yay
     çizerek Feza'nın saçına uçar, 6 sn minik pembe ponpon olur. İkinci hapşu çiçeği fırıldak gibi döner.
   - Minik yün kuş (örme kelebeğin yerine, aynı polen taşıma): çiçekten çiçeğe polen götürür, vardığı tomurcuk açar; dokununca
     "cin" ve takla. Babaanne yürürken bir tomurcuğu koklar, çiçek yay çizerek saçına uçar (BABAANNE15.st.sacCicek; rüyanın
     sonuna kadar kalır).
   - Tepki merdiveni (§C1.7): açık çiçeğe 4 sn içinde arka arkaya dokununca tepki büyür (1 hop, 3 fırıldak + pof, 5 ponpon fırlar).
   Bütün bahçe durağın ARKA katmanında (cizArka) çizilir: hiçbir çiçek bir karakterin önüne geçmez. Kuşlar ve tüyler `ciz`,
   saça uçan tüy/çiçek ve saçtaki ponpon `cizOn` katmanında. Karede gradyan, yeni tuval ya da renk dizesi yok: yapraklar, yeşil
   yapraklar, şiş, hale, örgü desenleri bir kez üretilen önbellektir (karede en çok BİR üretim); yumak, ponpon, pamuk ve bükümlü
   ip YD15'ten (yoksa basit yedek çizim). Zamanlama oyun saatiyle (PLAN kuyruğu; setTimeout yok). Parçacıklar 48'lik sabit havuz.
   Hiçbir dokunuş YUTULMAZ (bahçede sürüklenen nesne yok): yürümek için basılı tutan parmak çiçeğe denk gelse de Feza yürür.
   Sesler MZ15.cal (pit, pof, nota{m|n}, tikir, tak, hapsu, cin, senlik; zincir olaydan); MZ15 yoksa AU.sfx. ?sessiz iken ses yok.
   SES15 (yeni Pırıl cümleleri; istek/B15_b15-cicek.md):
     p_yn_cicek_zipla      "Zıpla! Çiçekler patlayarak açılsın!"
     p_yn_cicek_dinle      "Önce dinle, sonra sen çal!"
     p_yn_cicek_trambolin  "Kocaman çiçeğin üstüne zıpla!"
     p_yn_cicek_kus        "Minik kuş çiçeğe polen götürüyor."
     p_yn_cicek_hapsu      "Çok yaşa, Bilbo!"
   Yalnız BOLUM_NO === 15 iken iş yapar. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const TAU = Math.PI * 2, ZEMIN = 720;
  const nxc = c => c * T + T / 2;     // sütun → dünya x (sütun ortası)
  const kenet = (v, a, b) => v < a ? a : v > b ? b : v;
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  const yd = () => window.YD15 || null;   // ortak yün kütüphanesi: varlığı çağrı anında denetlenir (yükleme sırasına güvenilmez)
  const ruz = t => { const Y = yd(); return Y ? Y.ruzgar(t) : .5 * Math.sin(t * .37) + .5 * Math.sin(t * .13 + 1); };
  // geri yay: hafif taşıp yerine oturur (yaprak açılışı)
  const geriYay = u => { if (u <= 0) return 0; if (u >= 1) return 1; const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };

  // ── Renkler (bütün dizeler yüklemede bir kez hazırlanır; karede renk dizesi kurulmaz) ──
  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function karis(a, b, k) { const p = rgb(a), q = rgb(b); let s = '#'; for (let i = 0; i < 3; i++) s += Math.round(p[i] + (q[i] - p[i]) * k).toString(16).padStart(2, '0'); return s; }
  function rgba(h, a) { const p = rgb(h); return 'rgba(' + p[0] + ',' + p[1] + ',' + p[2] + ',' + a + ')'; }
  const acik = (h, k) => karis(h, '#fff8f0', k == null ? .45 : k);
  const koyu = (h, k) => karis(h, '#5a2a4a', k == null ? .3 : k);
  const tonYap = h => ({ o: h, a: acik(h, .3), aa: acik(h, .55), k: koyu(h, .2), kk: koyu(h, .34), c0: acik(h, .12), l: rgba(acik(h, .6), .55) });
  const CICEK_RENK = ['#ff8fb1', '#ffad5c', '#b48cf0', '#ff7474', '#6cc3ef', '#ffd45e', '#8fd68a'];
  const TON = CICEK_RENK.map(tonYap);
  const YESIL_T = tonYap('#76bf7e');
  const SAP_K = '#3f8a5c', SAP_HALE = '#bfe8b8';                 // şönil sap: koyu öz + geniş, düşük alfalı açık hâle
  const ILMEK_RENK = ['#ff8fb1', '#7fd3b4', '#b48cf0', '#ffc25e'];
  const ILMEK_T = ILMEK_RENK.map(tonYap);
  const ILMEK_M = [65, 69, 72, 77];                               // fa – la – do – fa (Babaanne temasının tonunda, MIDI)
  const IP_RENK = '#e8ae52', YUMAK_RENK = '#ff8fb1', DEV_T = tonYap('#ff8fb1'), DEV_ORTA = '#ffb3cc', PEMBE = '#ff9ec4';
  const KUS_RENK = ['#8fc8f0', '#ffb3c7', '#ffd37a'], KUS_T = KUS_RENK.map(tonYap);
  const CALI_RENK = ['#8fcf98', '#a6dba0', '#7fc49a'];
  const KONFETI = ['#ff8fb1', '#ffd45e', '#8fc8f0', '#b48cf0', '#8fd68a', '#ffad5c'];

  // ── Önbellek tuvalleri: yoksa üretilir, ama karede en çok BİR üretim (fazlası sonraki kareye kalır → null; çağıran basit çizer) ──
  let kare = 0, uretKare = -1;
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function uret(depo, i, yap) {
    const v = depo[i];
    if (v !== undefined) return v;
    if (uretKare === kare) return null;
    uretKare = kare;
    let r = false;
    try { r = yap() || false; } catch (e) { r = false; }
    return (depo[i] = r);
  }
  function desen(c, im) {   // YD15 örgü karosu → bu bağlamda döşenen desen (karonun kendi ölçeğinde)
    if (!im) return null;
    const p = c.createPattern(im, 'repeat');
    if (p && p.setTransform && typeof DOMMatrix === 'function' && im.olc) p.setTransform(new DOMMatrix([1 / im.olc, 0, 0, 1 / im.olc, 0, 0]));
    return p;
  }
  // Kenarda ince, yarı saydam lifler (elips çevresinde dışa kıvrılır)
  function kenarLif(c, cx, cy, rx, ry, renk, n, a) {
    c.strokeStyle = rgba(renk, a == null ? .42 : a); c.lineWidth = .8; c.lineCap = 'round';
    c.beginPath();
    for (let j = 0; j < n; j++) {
      const t = (j + hash(j * 3.1 + rx) * .7) / n * TAU, ct = Math.cos(t), st = Math.sin(t);
      const x = cx + ct * rx * .97, y = cy + st * ry * .97, L = 2.5 + hash(j * 5.3 + ry) * 3.5, b = (hash(j * 7.9) - .5) * 1.2;
      c.moveTo(x, y); c.quadraticCurveTo(x + ct * L * .6 + b, y + st * L * .6 - b, x + ct * L, y + st * L);
    }
    c.stroke();
  }
  // Yumuşak hacim (mat yün): orta açık, kenar ve taban koyu; parlak benek yok
  function hacim(c, t, w, h) {
    c.globalCompositeOperation = 'source-atop';
    let q = c.createLinearGradient(0, 4, 0, h - 4);
    q.addColorStop(0, rgba(t.kk, .3)); q.addColorStop(.45, rgba(t.aa, .16)); q.addColorStop(.58, rgba(t.aa, .1)); q.addColorStop(1, rgba(t.kk, .36));
    c.fillStyle = q; c.fillRect(0, 0, w, h);
    q = c.createLinearGradient(4, 0, w - 4, 0);
    q.addColorStop(0, rgba(t.kk, .34)); q.addColorStop(.35, rgba(t.kk, 0)); q.addColorStop(1, rgba(t.aa, .1));
    c.fillStyle = q; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
  }

  // Taç yaprağı tuvali (PW×PH px; tabanı solda x=4, ucu sağda x=92, en 40). Türler: 0 ponpon çiçeğin tombul kulak yaprağı (ilmek
  // dokulu) · 1 örgü lale yaprağı (ilmek dokulu, ribana kenar) · 2 püskül (tabanda toplanan üç bükümlü iplik, ucu lif lif) ·
  // 3 ilmek yaprak (içi yumuşak keçe, kenarı kalın bükümlü halka). s: ölçek (dev çiçek 2).
  const PW = 96, PH = 48;
  function yaprakYap(tur, t, s) {
    const Y = yd(), im = tuval(PW * s, PH * s), c = im.getContext('2d');
    c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
    if (tur === 0 || tur === 1) {
      c.beginPath();
      if (tur === 0) c.ellipse(48, 24, 43, 17, 0, 0, TAU);
      else { c.moveTo(4, 24); c.bezierCurveTo(20, 3, 66, 1, 92, 15); c.quadraticCurveTo(82, 24, 92, 33); c.bezierCurveTo(66, 47, 20, 45, 4, 24); }
      const p = Y ? desen(c, Y.ilmekKaro(t.o, { iw: tur ? 8 : 9, ih: tur ? 6.5 : 7, sutun: 6, sira: 6, olc: 2, tohum: tur })) : null;
      c.fillStyle = p || t.o; c.fill();
      hacim(c, t, PW, PH);
      c.strokeStyle = rgba(t.kk, .5); c.lineWidth = 2.6; c.stroke();   // tombul, yuvarlanmış kenar
      c.strokeStyle = rgba(t.a, .3); c.lineWidth = 1; c.stroke();
      kenarLif(c, 48, 24, 43, tur ? 20 : 17, t.aa, 28);
    } else if (tur === 2) {
      for (const d of [-8, 0, 8]) {
        const x1 = 89 - Math.abs(d) * .3, y1 = 24 + d;
        if (Y) Y.ip(c, 5, 24 + d * .2, 46, 24 + d * .62, x1, y1, 7, t.aa, null);
        else { c.strokeStyle = t.aa; c.lineWidth = 7; c.beginPath(); c.moveTo(5, 24 + d * .2); c.quadraticCurveTo(46, 24 + d * .62, x1, y1); c.stroke(); }
        c.strokeStyle = rgba(t.aa, .55); c.lineWidth = .9; c.beginPath();
        for (let j = 0; j < 4; j++) { const a = (j - 1.5) * .35 + d * .02; c.moveTo(x1 - 1, y1); c.quadraticCurveTo(x1 + 3, y1 + a * 3, x1 + 6 + hash(j + d) * 2, y1 + a * 7); }
        c.stroke();
      }
    } else {
      c.fillStyle = rgba(t.aa, .92); c.beginPath(); c.ellipse(47, 24, 39, 14, 0, 0, TAU); c.fill();
      c.strokeStyle = rgba(t.a, .5); c.lineWidth = .7; c.beginPath();
      for (let j = 0; j < 40; j++) { const x = 16 + hash(j * 2.3) * 62, y = 17 + hash(j * 4.1) * 14, a = hash(j * 6.7) * TAU; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 3, y + Math.sin(a) * 3); }
      c.stroke();
      c.beginPath(); c.ellipse(47, 24, 40, 15, 0, 0, TAU);
      c.strokeStyle = rgba(t.kk, .6); c.lineWidth = 8.5; c.stroke();
      c.strokeStyle = (Y && Y.ipDesen(c, t.o)) || t.o; c.lineWidth = 6.2; c.stroke();
      c.beginPath(); c.ellipse(46.6, 23.2, 40, 15, 0, 0, TAU);
      c.strokeStyle = rgba(t.aa, .5); c.lineWidth = 1.4; c.stroke();
    }
    return im;
  }
  // İlmek dokulu yeşil yaprak (72×36 px, tabanı solda)
  function yesilYap() {
    const Y = yd(), t = YESIL_T, im = tuval(72, 36), c = im.getContext('2d');
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(3, 18); c.quadraticCurveTo(30, -1, 69, 18); c.quadraticCurveTo(30, 37, 3, 18);
    const p = Y ? desen(c, Y.ilmekKaro(t.o, { iw: 7, ih: 5.5, sutun: 6, sira: 6, olc: 2, tohum: 2 })) : null;
    c.fillStyle = p || t.o; c.fill();
    hacim(c, t, 72, 36);
    c.strokeStyle = rgba(t.kk, .55); c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = rgba(t.kk, .3); c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, 18); c.quadraticCurveTo(34, 15, 64, 18); c.stroke();   // orta damar
    kenarLif(c, 36, 18, 33, 11, t.aa, 18, .35);
    return im;
  }
  // Şönil (tüylü tel) sap dokusu: 24×24 px dikişsiz döşenen kısa lif karosu
  function sonilYap() {
    const im = tuval(24, 24), c = im.getContext('2d');
    c.fillStyle = '#62ad78'; c.fillRect(0, 0, 24, 24);
    c.lineCap = 'round';
    for (let j = 0; j < 46; j++) {
      const x = hash(j * 1.7) * 24, y = hash(j * 2.9) * 24, a = hash(j * 4.3) * TAU, L = 2 + hash(j * 6.1) * 3.5;
      c.strokeStyle = j % 3 === 0 ? 'rgba(52,120,78,.6)' : j % 3 === 1 ? 'rgba(178,230,176,.55)' : 'rgba(120,196,140,.6)';
      c.lineWidth = .9 + hash(j * 8.3) * .6;
      c.beginPath();
      for (let ox = -24; ox <= 24; ox += 24) for (let oy = -24; oy <= 24; oy += 24) { c.moveTo(x + ox, y + oy); c.lineTo(x + ox + Math.cos(a) * L, y + oy + Math.sin(a) * L); }
      c.stroke();
    }
    return im;
  }
  // Gerçek ahşap örgü şişi: sivri uçlu çubuk, damarlı ahşap, boyun halkası, yuvarlak topuz (40×360 birim, 2 px/birim; taban y 356)
  function sisYap() {
    const K = 2, im = tuval(40 * K, 360 * K), c = im.getContext('2d'), cx = 20;
    c.scale(K, K); c.lineCap = 'round';
    let q = c.createLinearGradient(cx - 6, 0, cx + 6, 0);
    q.addColorStop(0, '#9c6436'); q.addColorStop(.45, '#d49a62'); q.addColorStop(.78, '#e0aa72'); q.addColorStop(1, '#b07642');
    c.fillStyle = q;
    c.beginPath(); c.moveTo(cx - 6, 30); c.lineTo(cx + 6, 30); c.lineTo(cx + 6, 318); c.lineTo(cx + 1.2, 356); c.lineTo(cx - 1.2, 356); c.lineTo(cx - 6, 318); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,62,28,.24)'; c.lineWidth = .7;
    for (let j = 0; j < 5; j++) {
      const ox = -4 + j * 2 + hash(j) * .8;
      c.beginPath(); c.moveTo(cx + ox, 34);
      for (let y = 46; y <= 316; y += 12) c.lineTo(cx + ox + Math.sin(y * .05 + j * 1.7) * .8, y);
      c.stroke();
    }
    c.fillStyle = '#8a5530'; c.fillRect(cx - 6.6, 29, 13.2, 4);
    q = c.createRadialGradient(cx + 5, 12, 2, cx, 18, 17);
    q.addColorStop(0, '#d98a5e'); q.addColorStop(.7, '#b5653c'); q.addColorStop(1, '#8a4a2c');
    c.fillStyle = q; c.beginPath(); c.arc(cx, 18, 15, 0, TAU); c.fill();
    return im;
  }
  // Işık halesi (ilmek parlaması, dev çiçek ışığı)
  function haleYap() {
    const im = tuval(128, 128), c = im.getContext('2d'), q = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    q.addColorStop(0, 'rgba(255,250,215,.95)'); q.addColorStop(.35, 'rgba(255,232,160,.55)'); q.addColorStop(1, 'rgba(255,215,140,0)');
    c.fillStyle = q; c.fillRect(0, 0, 128, 128); return im;
  }
  // Örülen ilmeğin şeridi (136×56): stockinette V doku, yuvarlanmış kenar, lif kenarı
  function seritYap(i) {
    const Y = yd(), t = ILMEK_T[i], w = 136, h = 56, im = tuval(w, h), c = im.getContext('2d');
    c.beginPath(); if (c.roundRect) c.roundRect(3, 3, w - 6, h - 6, 12); else c.rect(3, 3, w - 6, h - 6);
    const p = Y ? desen(c, Y.ilmekKaro(t.o, { iw: 12, ih: 10, sutun: 6, sira: 4, olc: 2, tohum: i })) : null;
    c.fillStyle = p || t.o; c.fill();
    hacim(c, t, w, h);
    c.strokeStyle = rgba(t.kk, .5); c.lineWidth = 3; c.stroke();
    kenarLif(c, w / 2, h / 2, w / 2 - 3, h / 2 - 3, t.aa, 30, .35);
    return im;
  }
  // Atkı gölgesi: yanları koyu, ortası açık yumuşak dikey bant (atkının üstüne gerilerek çizilir)
  function atkiGolgeYap() {
    const im = tuval(64, 8), c = im.getContext('2d'), q = c.createLinearGradient(0, 0, 64, 0);
    q.addColorStop(0, 'rgba(70,30,60,.3)'); q.addColorStop(.25, 'rgba(70,30,60,0)'); q.addColorStop(.7, 'rgba(255,245,230,.06)'); q.addColorStop(1, 'rgba(70,30,60,.26)');
    c.fillStyle = q; c.fillRect(0, 0, 64, 8); return im;
  }
  // Önbellek erişicileri (dizi yuvaları; karede dize anahtarı kurulmaz)
  const YAP = [[], [], [], []], YAP_DEV = [], YESIL = [], SONIL = [], SIS_IM = [], HALE = [], SERIT = [], ATKI = [], RIB = [], ATKI_G = [];
  const yaprakResmi = (tur, rk) => uret(YAP[tur], rk, () => yaprakYap(tur, TON[rk], 1));
  const devYaprak = () => uret(YAP_DEV, 0, () => yaprakYap(2, DEV_T, 2));
  const yesilResmi = () => uret(YESIL, 0, yesilYap);
  const sonilDesen = () => uret(SONIL, 0, () => { const p = g.createPattern(sonilYap(), 'repeat'); if (p && p.setTransform && typeof DOMMatrix === 'function') p.setTransform(new DOMMatrix([.5, 0, 0, .5, 0, 0])); return p; });
  const sisResmi = () => uret(SIS_IM, 0, sisYap);
  const haleResmi = () => uret(HALE, 0, haleYap);
  const seritResmi = i => uret(SERIT, i, () => seritYap(i));
  const atkiDesen = k => uret(ATKI, k, () => { const Y = yd(); return Y ? desen(g, Y.ilmekKaro(ILMEK_RENK[k], { iw: 8, ih: 6.5, sutun: 8, sira: 6, olc: 2, tohum: k })) : false; });
  const ribDesen = () => uret(RIB, 0, () => { const Y = yd(); return Y ? desen(g, Y.ribanaKaro(ILMEK_RENK[0], { w: 5, h: 8, sutun: 8, olc: 2 })) : false; });
  const atkiGolge = () => uret(ATKI_G, 0, atkiGolgeYap);

  // ── Yerleşim ──
  // Ön sıra tomurcuklar: [sütun, tür, renk, sap boyu]; ritim alanı (1160–1200) boş kalır. 2 ve 9: Bilbo'nun "hapşu çiçekleri"
  // (pembe ponpon çiçek), 5: Babaanne'nin kokladığı tomurcuk.
  const TOM = [
    [1089, 1, 3, 64], [1098, 2, 5, 92], [1108, 0, 0, 58], [1117, 3, 4, 100], [1127, 0, 2, 72], [1137, 2, 0, 58], [1148, 1, 1, 96],
    [1209, 3, 5, 66], [1219, 0, 4, 98], [1230, 0, 0, 60], [1242, 1, 0, 86], [1254, 3, 1, 70]
  ];
  const cicekKur = o => Object.assign({ durum: 0, acik: false, a0: 0, hedefA: 0, ta: 9, spT: 9, sal: 0, salV: 0, it: 0, yk: 0, hy: 0, hv: 0,
    dz: 0, dzT: -9, cevT: 0, cevS: 1, utan: 0, utanY: 1, popSon: false, y0: ZEMIN, olc: 1, arka: false, es: false, surpriz: null }, o);
  const CICEKLER = TOM.map(([col, tur, rk, boy], i) => cicekKur({ i, x: nxc(col) + (hash(i * 13) - .5) * 14, tur, rk, boy, faz: hash(i * 7) * TAU,
    surpriz: ({ 4: 'ponpon', 7: 'ponpon', 10: 'ponpon', 2: 'hapsu', 9: 'hapsu', 5: 'koku', 8: 'koku' })[i] || null }));
  // Her tomurcuğun yanında daha kısa bir eş (bahçe dolgun görünsün); kuş ikisi arasında polen taşır
  TOM.forEach(([col, tur, rk, boy], i) => {
    const yan = i % 2 ? 1 : -1;
    CICEKLER.push(cicekKur({ i: 20 + i, x: CICEKLER[i].x + yan * (34 + hash(i * 3) * 10), tur: (tur + 2) % 4, rk: (rk + 3) % CICEK_RENK.length,
      boy: Math.max(34, Math.round(boy * .55)), es: true, faz: hash(i * 17) * TAU }));
  });
  const esi = c => { const k = c.es ? c.i - 20 : c.i + 20; for (const d of CICEKLER) if (d.i === k) return d; return null; };
  const HAPSU = [CICEKLER[2], CICEKLER[9]], KOKU = [CICEKLER[5], CICEKLER[8]];
  // Arka sıra: yolun gerisinde minik tomurcuklar (×0,7; yalnız süs, ön sıra açılınca onlar da açılır)
  const ARKA = [1084, 1094, 1103, 1113, 1122, 1132, 1142, 1153, 1204, 1214, 1225, 1236, 1247, 1259, 1270, 1277].map((col, j) => cicekKur({
    i: 60 + j, x: nxc(col) + (hash(j * 5.1) - .5) * 20, tur: j % 4, rk: (j * 3 + 1) % CICEK_RENK.length, boy: Math.round(44 + hash(j * 2.3) * 30),
    faz: hash(j * 9.7) * TAU, y0: ZEMIN - 13, olc: .7, arka: true }));
  // Ponpon çalılar (yolun gerisinde; üç yeşil ponpon + tepede küçük renkli bir ponpon)
  const CALI = [1112, 1144, 1203, 1238, 1268].map((col, j) => ({ x: nxc(col) + (hash(j * 3.3) - .5) * 16, rk: (j * 2 + 2) % CICEK_RENK.length, faz: hash(j * 4.4) * TAU, sal: 0, salV: 0 }));
  const CALI_TOP = [[-17, -2, 15, 0], [0, -9, 19, 1], [16, -1, 14, 2]];

  // Ritim: iki şiş, aralarında ip ve dört ilmek; solda atkı, sağ şişin dibinde yumak
  const SIS_A = nxc(1166), SIS_B = nxc(1180), SIS_TABAN = ZEMIN + 6, SIS_EGIM = Math.atan2(18, 336);
  const IP_Y0 = ZEMIN - 330 + 34, IP_SARK = 46;
  const SIRA = [[0, 2], [3, 1, 2], [0, 1, 2, 3]];   // Pırıl önce 2, sonra 3, sonra 4 ilmek yakar (her oynayışta aynı sıra)
  const ILMEKLER = [0, 1, 2, 3].map(i => {
    const u = (i + 1) / 5, x = SIS_A + (SIS_B - SIS_A) * u, iy = IP_Y0 + 4 * u * (1 - u) * IP_SARK;
    return { i, x, iy, cy: iy + 74, parla: 0, vur: 0, dogru: 0, orgulu: false, orgu: 0, orguT: 0, sal: 0, salV: 0, icinde: false };
  });
  const UC = { ax: SIS_A - 14, ay: IP_Y0, bx: SIS_B + 14, by: IP_Y0 };   // ipin şiş üstündeki uçları (şişler tıkırdarken oynar)
  const DEV = { x: nxc(1188), boy: 250, acik: false, ta: 0, sal: 0, salV: 0, isik: 0, ez: 0, ezV: 0, yapEz: 0, kat: 0, katG: 0, katV: 0,
    zip: 0, bulutPf: 0, cisimler: [] };   // bahçenin ortasındaki dev ponpon çiçek (açılınca trambolin)
  const R = { faz: 'uyku', t: 0, tur: 0, j: 0, gi: -1, kacak: 0, bosT: 0, oto: false, atki: 0, atkiG: 0, atkiV: 0, sisA: 0, sisV: 0,
    yumakDon: 0, yumakV: 0, hop: 0, hopV: 0, isikU: -1, notaSira: [], notaT: 0, dinleSoz: false, ilmekSoz: false };
  const BIL = { durum: 'bekle', t: 0, c: null, hi: 0, oncX: NaN, tuyT: 0 };          // Bilbo'nun hapşu şakası
  const BA = { yapti: false, oncX: NaN, deneme: 0, bekleT: 0 };                     // Babaanne'nin saç çiçeği
  const IN = { oncYer: true, hava: 0 };                                              // Feza'nın inişi (zıpla, patlasın)
  const SAC = { t: 0, ez: 0, ezV: 0 };                                               // Feza'nın saçındaki minik pembe ponpon (6 sn)
  let saat = 0, acilanSay = 0, temaI = 0, popN = 0, cicekBosT = 0, cicekYardim = false, zipSoz = false, kusSoz = false, otoKus = 0;

  // ── Sabit havuzlar (karede yeni nesne yok) ──
  // Parçacık: 0 lif tutamı (süzülür) · 1 pamuk pofu (büyüyüp söner) · 2 mini ponpon konfeti (düşer)
  const PAR = [];
  for (let i = 0; i < 48; i++) PAR.push({ on: false, tur: 0, x: 0, y: 0, vx: 0, vy: 0, t: 0, omur: 1, r: 4, renk: '#fffaf2', ph: 0, gr: 0 });
  // Zamanlayıcı (oyun saati): tür sabitleri
  const P_POP = 1, P_DOMINO = 2, P_PONPON = 3, P_TAK = 4, P_SOZ = 5, P_SAC = 6, P_ARKA = 7, P_TIKIR = 8;
  const PLAN = [];
  for (let i = 0; i < 40; i++) PLAN.push({ on: false, t: 0, tur: 0, a: null, n: 0 });
  // Yün kuşlar (en çok 3) ve havada uçan küçük şeyler (saça giden pembe tüy, Babaanne'nin çiçeği)
  const KUS = KUS_RENK.map((renk, i) => ({ on: false, i, durum: 0, t: 0, T: 1.35, kaynak: null, hedef: null, x0: 0, y0: 0, x: 0, y: 0, yon: 1, h: 70, kanat: 0, takla: 0, polen: true }));
  const UCAN = [0, 1, 2, 3].map(() => ({ on: false, tur: 0, t: 0, T: .75, gec: 0, x0: 0, y0: 0, x: 0, y: 0, renk: PEMBE, rk: 0 }));
  const PONPON = [];   // çiçeklerden fırlayan küçük ponponlar (en çok 6; olay anında eklenir)
  // YD15 seçenek nesneleri (yeniden kullanılır)
  const YUM_O = { don: 0, uc: 0, ucFaz: 0, tohum: 0, lod: 'k', hale: 1, golgeY: null, ez: 0 };
  const PON_O = { lod: 'o', hale: 1, sx: 1, sy: 1, don: 0 };
  const PAM_O = { renk: '#fffaf2', golge: '#f3c9b8', tohum: 0, lod: 'k', cekik: 0 };
  const SES_O = { x: 0, m: undefined, n: undefined, g: undefined, al: undefined };

  // ── Yardımcılar ──
  const gorunur = (x, pay) => x > cam.x - pay && x < cam.x + VW + pay;
  const pan = x => kenet(((x - cam.x) / VW) * 1.4 - .7, -.7, .7);
  const temaNota = () => (window.MZ15 && typeof MZ15.tema === 'function') ? MZ15.tema(temaI++) : [65, 67, 69, 72, 74, 72, 69, 67][temaI++ % 8];
  // Ses: MZ15.cal varsa ondan (m: MIDI, n: pentatonik basamak); yoksa oyunun kendi efektleri (AU.sfx). ?sessiz iken ikisi de çalmaz.
  function au(ad, v) { if (typeof AU !== 'undefined' && AU && typeof AU.sfx === 'function') { try { AU.sfx(ad, v); } catch (e) {} } }
  function ses(ad, x, m, n, g2) {
    if (window.MZ15 && typeof MZ15.cal === 'function') {
      try { SES_O.x = x; SES_O.m = m; SES_O.n = n; SES_O.g = g2; SES_O.al = undefined; MZ15.cal(ad, SES_O); return; } catch (e) {}
    }
    if (m != null) au('sarki', { n: m + 12, g: g2 || 1, x: pan(x) });
    else if (n != null) au('sarki', { n: [77, 79, 81, 84, 86, 89, 91, 93][n & 7], g: g2 || 1, x: pan(x) });
    else if (ad === 'hapsu') au('hapsu'); else au('puf');
  }
  // Pırıl'ın cümleleri (önek p_yn_). Kayıt yoksa sessiz geçer. Seçenek nesneleri: durak bitince/geçilince eski talimat söylenmez.
  const SOZO = { gec: 1280 * T, bitti: false }, SOZ_ILMEK = { gec: SIS_B + 260, bitti: false }, SOZ_SAKA = { gec: 1280 * T + 200 }, SOZ_DEV = { gec: DEV.x + 420 };
  function soz(k, o) { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, { o: o || SOZO }); } catch (e) {} }
  function ovgu() { try { if (typeof window.YN15ovgu === 'function') window.YN15ovgu(); } catch (e) {} }
  const OLAYLAR = [];   // test için son olaylar
  function olay(ad, e) { OLAYLAR.push(ad); if (OLAYLAR.length > 24) OLAYLAR.shift(); try { OLAY.emit(ad, e); } catch (x) {} }
  // Pırıl'ı bir noktaya getir (piril.js 'git9' süzülme modu; Pırıl başka işteyse karışma)
  function pirilGit(x, y) {
    if (typeof D === 'undefined' || typeof drMode !== 'function') return false;
    const m = D.mode, serbest = m === 'follow' || m === 'orbit' || m === 'yol' || m === 'ilgi' || m === 'merak' || m === 'oyna' || m === 'happy' || m === 'otur' || m === 'sevin' || (m === 'git9' && D.g9 && D.g9.cicek15);
    if (!serbest) return false;
    if (D.g9 && D.g9.cicek15) { D.g9.x = x; D.g9.y = y; }
    else D.g9 = { x, y, yon: 0, sure: 0, expr: 'happy', cicek15: true };
    if (D.mode !== 'git9') drMode('git9');
    return true;
  }
  function pirilBirak() { if (typeof D !== 'undefined' && D.mode === 'git9' && D.g9 && D.g9.cicek15 && typeof drMode === 'function') { D.g9 = null; drMode('follow'); } }
  // Zamanlayıcı
  function plan(sn, tur, a, n) { for (const p of PLAN) if (!p.on) { p.on = true; p.t = sn; p.tur = tur; p.a = a; p.n = n || 0; return true; } return false; }
  // Parçacıklar
  function par(tur, x, y, vx, vy, omur, r, renk, gr) {
    let p = null, en = null;
    for (const q of PAR) { if (!q.on) { p = q; break; } if (!en || q.t / q.omur > en.t / en.omur) en = q; }
    p = p || en;   // havuz doluysa en yaşlısı
    p.on = true; p.tur = tur; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.t = 0; p.omur = omur; p.r = r; p.renk = renk; p.gr = gr || 0; p.ph = Math.random() * TAU;
  }
  function parLif(x, y, n, renk) {
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 30 + Math.random() * 60; par(0, x, y, Math.cos(a) * v, Math.sin(a) * v - 10, 2 + Math.random() * 1.4, 5 + Math.random() * 3, renk || '#fffaf2', -6); }
  }
  function parPamuk(x, y, n, renk) {
    for (let k = 0; k < n; k++) { const a = Math.random() * TAU, v = 40 + Math.random() * 50; par(1, x + Math.cos(a) * 6, y + Math.sin(a) * 6, Math.cos(a) * v, Math.sin(a) * v - 20, .7 + Math.random() * .4, 6 + Math.random() * 4, renk || '#fffaf2', 0); }
  }
  function parKonfeti(x, y, n) {
    for (let k = 0; k < n; k++) par(k % 2 ? 0 : 2, x + (Math.random() - .5) * 90, y + Math.random() * 16, (Math.random() - .5) * 60, 30 + Math.random() * 50, 2.2 + Math.random() * .8, k % 2 ? 6 : 3.5 + Math.random() * 1.5, KONFETI[k % KONFETI.length], 70);
  }

  // ── Çiçek açma ──
  // Açıklık: a0'dan hedefA'ya geri yayla (yaprak sırası gecikmesiyle); 0 kapalı · .5 yarım (utangaç) · 1 tam
  const acDeger = (c, gecik) => c.a0 + (c.hedefA - c.a0) * geriYay((c.ta - .16 - (gecik || 0)) / .5);
  function hedefle(c, h) { c.a0 = kenet(acDeger(c, 0), 0, 1); c.hedefA = h; c.ta = 0; }
  const basY = c => c.y0 - c.boy * c.olc;
  function yarimAc(c) {   // yürüyerek geçince: yalnız yarım açılır, utangaç "pıt"
    if (c.durum !== 0) return;
    c.durum = 1; hedefle(c, .5); c.spT = 0; c.utan = 1.2; c.utanY = Math.sign(c.x - P.x) || 1; c.hv = -110;
    if (c.arka) return;
    ses('pit', c.x, temaNota());
    parLif(c.x, basY(c) - 6, 1, '#fffaf2');
    if (!zipSoz) { zipSoz = true; soz('p_yn_cicek_zipla', SOZO); }
  }
  // Tam açılış. zincir: domino ile açılacak komşu sayısı; sesTur: 0 sessiz · 1 tema notası · 2 patlamış mısır (n basamak) · 3 domino
  function tamAc(c, zincir, sesTur, n) {
    if (c.durum === 2) return false;
    const ilk = c.durum === 0;
    c.durum = 2; c.acik = true; hedefle(c, 1); if (c.spT > .3) c.spT = ilk ? 0 : .25; c.hv = -200; c.utan = 0;
    if (c.arka) return true;
    cicekBosT = 0; acilanSay++;
    const hx = c.x, hy = basY(c);
    if (sesTur === 1) ses('pof', hx, temaNota());
    else if (sesTur === 2) ses('pof', hx, undefined, Math.min(7, n | 0));
    if (sesTur) parPamuk(hx, hy, c.es ? 2 : 3);
    parLif(hx, hy - 8, c.es ? 2 : 3, '#fffaf2');
    if (c.surpriz === 'ponpon') plan(.38, P_PONPON, c, 0);
    if (zincir > 0) plan(.25, P_DOMINO, c, zincir);
    for (const b of ARKA) if (b.durum < 2 && Math.abs(b.x - hx) < 70) plan(.08 + Math.abs(b.x - hx) * .002, P_ARKA, b, 0);
    for (const d of CICEKLER) if (d !== c && Math.abs(d.x - hx) < 200) d.salV += (d.x > hx ? 1 : -1) * 1.2;
    olay('yunCicekAcildi', { x: hx, y: hy, say: acilanSay });
    return true;
  }
  // Domino komşusu: en yakın açılmamış (önce sağda, sonra solda), 120 birim içinde
  function komsu(c) {
    let en = null, ed = 1e9;
    for (const d of CICEKLER) if (d !== c && d.durum < 2) { const dx = d.x - c.x, s = dx > 0 ? dx : -dx * 1.3; if (Math.abs(dx) < 120 && s < ed) { ed = s; en = d; } }
    return en;
  }
  // Zıplayıp inince: 140 birim içindeki kapalı/yarım tomurcuklar .07 sn arayla patlamış mısır gibi açılır (en uzaktaki domino başlatır)
  const POP_L = [];
  function patlat(x) {
    POP_L.length = 0;
    for (const c of CICEKLER) if (c.durum < 2 && Math.abs(c.x - x) < 140) POP_L.push(c);
    for (const b of ARKA) if (b.durum < 2 && Math.abs(b.x - x) < 170) plan(.05 + Math.abs(b.x - x) * .0015, P_ARKA, b, 0);
    if (!POP_L.length) return;
    POP_L.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x));
    const n = Math.min(POP_L.length, 8);
    for (let k = 0; k < n; k++) { POP_L[k].popSon = k === n - 1; plan(k * .07, P_POP, POP_L[k], popN + k); }
    popN = (popN + n) % 3;
    olay('yunCicekPatlat', { x, n });
  }
  function ponponFirlat(c) {
    if (PONPON.length >= 6) return;
    const yon = P.x < c.x ? 1 : -1;
    PONPON.push({ x: c.x, y: basY(c) - 10, vx: yon * (90 + Math.random() * 60), vy: -560, r: 15, rk: (c.rk + 2) % CICEK_RENK.length, ez: 0, don: 0 });
    ses('pof', c.x, undefined, 6); c.hv = -320;
  }
  // Çiçeğe dokunuş: kapalıysa açılır (domino iki komşu daha); açıksa tepki merdiveni (4 sn içinde arka arkaya büyür)
  function cicekDokun(c, x) {
    if (c.durum < 2) { tamAc(c, 2, 1); kusUcur(c, esi(c)); return; }
    c.dz = saat - c.dzT < 4 ? c.dz + 1 : 1; c.dzT = saat;
    const yon = x > c.x ? -1 : 1, k = Math.min(5, c.dz);
    c.salV += yon * (1.3 + k * .3); c.hv = -200 - k * 36;
    ses('nota', c.x, temaNota(), undefined, .85);
    if (c.dz === 1 || c.dz === 2) kusUcur(c, esi(c));
    if (c.dz === 2 || c.dz === 4) parLif(c.x, basY(c), 2, acik(TON[c.rk].o, .5));
    if (c.dz === 3) { c.cevT = c.cevS = .8; parPamuk(c.x, basY(c), 3); ses('pof', c.x, undefined, 5); }   // büyük: fırıldak + pof
    if (c.dz === 5) ponponFirlat(c);                                                                        // gizli sürpriz
  }

  // ── Yün kuş: çiçekten çiçeğe polen taşır (örme kelebeğin yerine) ──
  function kusUcur(kaynak, hedef) {
    if (!kaynak || !hedef) return false;
    let k = null;
    for (const q of KUS) { if (q.on && q.hedef === hedef) return false; if (!q.on && !k) k = q; }
    if (!k) return false;
    const d = Math.abs(hedef.x - kaynak.x);
    k.on = true; k.durum = 0; k.t = 0; k.T = kenet(d / 200, .9, 1.8); k.h = 50 + d * .18; k.kaynak = kaynak; k.hedef = hedef; k.polen = true; k.takla = 0;
    k.x0 = kaynak.x; k.y0 = basY(kaynak) - 10; k.x = k.x0; k.y = k.y0; k.yon = Math.sign(hedef.x - kaynak.x) || 1;
    if (!kusSoz) { kusSoz = true; soz('p_yn_cicek_kus', SOZ_SAKA); }
    olay('yunCicekKus', { x: k.x0 });
    return true;
  }
  function kusAdim(dt) {
    for (const k of KUS) {
      if (!k.on) continue;
      k.t += dt; k.kanat += dt * (k.durum === 1 ? 2 : 17);
      if (k.takla > 0) k.takla = Math.max(0, k.takla - dt * 1.9);
      const h = k.hedef;
      if (k.durum === 0) {   // uçuş: yay çizerek hedef çiçeğe
        const u = Math.min(1, k.t / k.T), hx = h.x, hy = basY(h) - 12;
        k.x = k.x0 + (hx - k.x0) * u; k.y = k.y0 + (hy - k.y0) * u - Math.sin(Math.PI * u) * k.h;
        if (u >= 1) {   // polen teslim: kapalı tomurcuk açar, açık çiçek kendi notasıyla karşılık verir
          k.durum = 1; k.t = 0; k.polen = false;
          if (h.durum < 2) tamAc(h, 1, 1); else { h.hv = -165; h.salV += k.yon * 1.25; ses('nota', h.x, temaNota(), undefined, .52); }
          parLif(h.x, basY(h) - 5, 3, PEMBE);
          olay('yunKelebekKondu', { kaynak: k.kaynak.i, hedef: h.i });   // eski olay adı korunur (kelebek yerine kuş)
        }
      } else if (k.durum === 1) {   // çiçeğin başına konar, sekerek bakınır
        k.x = h.x; k.y = basY(h) - 12 - Math.abs(Math.sin(k.t * 7)) * 3;
        if (k.t > .9) { k.durum = 2; k.t = 0; k.x0 = k.x; k.y0 = k.y; }
      } else {   // yukarı süzülüp gider
        k.x = k.x0 + k.yon * 130 * k.t; k.y = k.y0 - 95 * k.t - Math.sin(k.t * 9) * 4;
        if (k.t > 1.4) k.on = false;
      }
    }
  }
  function kusDokun(k) {   // "cin" + takla
    k.takla = 1; ses('cin', k.x, undefined, (k.i * 2 + 3) & 7); parLif(k.x, k.y, 2, KUS_T[k.i].aa);
  }
  // Yürüyen çocuk da kuşu görsün: bahçenin iki yerinde bir kuş kendiliğinden ileri, kapalı bir tomurcuğa polen götürür
  const OTO_KUS_X = [nxc(1094), nxc(1203)];
  function otoKusBak(px) {
    if (otoKus >= 2 || !(px > OTO_KUS_X[otoKus])) return;
    otoKus++;
    let kaynak = null, hedef = null;
    for (const c of CICEKLER) {
      const dx = c.x - px;
      if (dx > -260 && dx < 60 && (!kaynak || Math.abs(dx) < Math.abs(kaynak.x - px))) kaynak = c;
      if (c.durum === 0 && dx > 150 && dx < 300 && (!hedef || dx < hedef.x - px)) hedef = c;
    }
    if (kaynak && hedef) kusUcur(kaynak, hedef);
  }

  // ── Uçan küçük şeyler: saça giden pembe tüyler, Babaanne'nin çiçeği (yay çizerek karakterlerin üstünden) ──
  function fezaBas(o) { const f = P.f === -1 ? -1 : 1; o.x = (P.rx !== undefined ? P.rx : P.x) + f * 2; o.y = (P.ry !== undefined ? P.ry : P.y) - 66; return o; }
  function babaanneBas(o) { const s = window.BABAANNE15 && BABAANNE15.st; if (s) { o.x = s.x - (s.yon || 1) * 3; o.y = s.y - 116; } return o; }
  const NOK = { x: 0, y: 0 };
  function ucur(tur, x0, y0, gec, renk, rk) {
    for (const u of UCAN) if (!u.on) { u.on = true; u.tur = tur; u.t = 0; u.T = tur ? .7 : .75; u.gec = gec || 0; u.x0 = u.x = x0; u.y0 = u.y = y0; u.renk = renk; u.rk = rk || 0; return; }
  }
  function ucanAdim(dt) {
    for (const u of UCAN) {
      if (!u.on) continue;
      if (u.gec > 0) { u.gec -= dt; continue; }
      u.t += dt;
      const k = Math.min(1, u.t / u.T), h = u.tur ? babaanneBas(NOK) : fezaBas(NOK);
      const tx = h.x + (u.tur ? 0 : -(P.f === -1 ? -1 : 1) * 5), ty = h.y - (u.tur ? 2 : 12);
      u.x = u.x0 + (tx - u.x0) * k; u.y = u.y0 + (ty - u.y0) * k - Math.sin(Math.PI * k) * (u.tur ? 50 : 70);
      if (k < 1) continue;
      u.on = false;
      if (u.tur === 0) {   // pembe tüy saça kondu → minik pembe ponpon (6 sn)
        if (SAC.t <= 0) ses('pit', tx, undefined, 5);
        SAC.t = 6; SAC.ezV -= 4;
      } else {             // Babaanne'nin saçına çiçek
        try { if (window.BABAANNE15 && BABAANNE15.st) BABAANNE15.st.sacCicek = u.renk; } catch (e) {}
        ses('pit', tx, undefined, 6); parLif(tx, ty, 2, u.renk);
        olay('yunCicekSac', { renk: u.renk });
      }
    }
  }

  // ── Bilbo'nun hapşu şakası (Bilbo devralınmaz: yalnız kısa poz; Feza yaklaşırsa bilbo15 pozu keser, hapşırık yine olur) ──
  function bilboBas(o) {
    const n = window.BILBO15_NOKTA, b = window.BILBO15 && BILBO15.st;
    if (n && Number.isFinite(n.basX)) { o.x = n.basX; o.y = n.basY; } else if (b) { o.x = b.x + (b.yon || 1) * 24; o.y = b.y - 40; }
    return o;
  }
  function bilboAdim(dt, oyun, px) {
    const B = window.BILBO15;
    if (!B || !B.st || !B.st.hazir) return;
    const b = B.st;
    BIL.t += dt;
    if (BIL.durum === 'bekle') {
      const H = HAPSU[BIL.hi];
      if (H && oyun && !b.sahip) {
        const burun = H.x - 24;   // Bilbo'nun burnu çiçeğe değdiği yer (Bilbo çiçeğin solunda, Feza'nın sağında)
        if (Number.isFinite(BIL.oncX) && BIL.oncX < burun && b.x >= burun && b.x > px + 60) {
          BIL.durum = 'ha'; BIL.t = 0; BIL.c = H;
          B.poz('hapsir', 1.0);
          if (window.MZ15 && typeof MZ15.cal === 'function') { try { SES_O.x = b.x; SES_O.m = undefined; SES_O.n = .7; SES_O.g = undefined; SES_O.al = true; MZ15.cal('hapsu', SES_O); } catch (e) {} }
          H.salV += .8; olay('yunCicekHapsuHa', { x: b.x });
        } else if (b.x > H.x + 120) BIL.hi++;   // çiçeği çoktan geçmiş (ör. test ışınlaması)
      }
    } else if (BIL.durum === 'ha') {
      if (BIL.t > .62) hapsuSU(B, b);
    } else if (BIL.durum === 'pembe') {
      BIL.tuyT -= dt;
      if (BIL.tuyT <= 0) { BIL.tuyT = .22; par(0, b.x + (Math.random() - .5) * 44, b.y - 18 - Math.random() * 26, (Math.random() - .5) * 20, -18 - Math.random() * 14, 1.1, 4 + Math.random() * 2, PEMBE, -4); }
      if (BIL.t > 2.2 && !b.sahip && (b.x - px > 115 || BIL.t > 4.5)) silkelen(B, b);
    } else if (BIL.durum === 'silk') {
      if (BIL.t > 1) BIL.durum = 'bekle';
    }
    BIL.oncX = b.x;
  }
  function hapsuSU(B, b) {   // hapşırığın "ŞU" anı
    const H = BIL.c, n = bilboBas(NOK);
    if (!(window.MZ15 && typeof MZ15.cal === 'function')) au('hapsu');
    H.salV += 6; H.hv = -300; if (H.durum < 2) tamAc(H, 0, 1);
    parPamuk(n.x + 10, n.y, 3, '#ffe3ef');
    if (BIL.hi === 0) {   // ilk: pembe polen tüyü Bilbo'yu kaplar
      for (let k = 0; k < 8; k++) par(0, n.x + (Math.random() - .5) * 30, n.y + (Math.random() - .5) * 20, (Math.random() - .5) * 90, -30 - Math.random() * 50, 1.4 + Math.random() * .6, 5 + Math.random() * 3, PEMBE, 10);
      if (!b.sapka) b.sapka = 'pembeTuy';
      BIL.durum = 'pembe'; BIL.t = 0; BIL.tuyT = 0;
      soz('p_yn_cicek_hapsu', SOZ_SAKA);
    } else {              // ikinci: çiçek fırıldak gibi döner
      H.cevT = H.cevS = 1.1; parLif(H.x, basY(H), 4, acik(TON[H.rk].o, .5));
      BIL.durum = 'bekle';
    }
    BIL.hi++;
    olay('yunCicekHapsu', { x: H.x, n: BIL.hi });
  }
  function silkelen(B, b) {   // silkelenince pembe tüyler saçılır; üçü yay çizerek Feza'nın saçına uçar
    try { B.poz('silkelen', .9); } catch (e) {}
    if (b.sapka === 'pembeTuy') b.sapka = null;
    const n = bilboBas(NOK);
    for (let k = 0; k < 6; k++) par(0, b.x + (Math.random() - .5) * 40, b.y - 30, (Math.random() - .5) * 140, -40 - Math.random() * 60, 1.2, 5, PEMBE, 30);
    for (let k = 0; k < 3; k++) ucur(0, n.x - 10 + k * 6, n.y - 4, k * .09, PEMBE, 0);
    BIL.durum = 'silk'; BIL.t = 0;
    olay('yunCicekSilkelen', { x: b.x });
  }

  // ── Babaanne bir tomurcuğu koklar, çiçek saçına uçar ──
  function babaanneAdim(dt, oyun, px) {
    const B = window.BABAANNE15;
    if (BA.bekleT > 0) BA.bekleT -= dt;
    if (!B || !B.st || !B.st.hazir || BA.yapti) return;
    const s = B.st, K = KOKU[BA.deneme];
    if (!K) return;
    if (oyun && !s.sahip && Number.isFinite(BA.oncX) && BA.oncX < K.x - 26 && s.x >= K.x - 26 && px - s.x < 280) {
      BA.yapti = true; BA.bekleT = 1.6;
      try { B.poz('isaret', 1.1, { ifade: 'sevgi' }); } catch (e) {}
      try { if (typeof B.bak === 'function') B.bak(K.x, basY(K), 1.2); } catch (e) {}
      plan(.45, P_SAC, K, 0);
    } else if (s.x > K.x + 60) BA.deneme++;
    BA.oncX = s.x;
  }

  // ── Şiş ritmi: gerçek çal-tekrar ──
  function ilmekSes(m, guc) { ses('nota', m.x, ILMEK_M[m.i], undefined, guc); ses('tikir', m.x, undefined, m.i); }
  function gosterBasla() {
    R.faz = 'goster'; R.t = 0; R.gi = -1; R.j = 0; R.kacak = 0; R.bosT = 0;
    for (const m of ILMEKLER) m.dogru = 0;
    if (!R.dinleSoz) { R.dinleSoz = true; soz('p_yn_cicek_dinle', SOZ_ILMEK); }
  }
  function ilmekDokun(m) {
    m.vur = 1; m.salV += 2.2; m.parla = Math.max(m.parla, .7);
    ilmekSes(m, 1);
    R.bosT = 0;
    if (R.faz === 'uyku') { gosterBasla(); return; }
    if (R.faz !== 'sira') return;
    const seq = SIRA[R.tur];
    if (m.i === seq[R.j]) { m.dogru = 1; R.j++; if (R.j >= seq.length) turBasari(false); }
    else if (++R.kacak >= 3) gosterBasla();   // yanlış yok: yalnız sallanır; 3 kaçamaktan sonra Pırıl yeniden gösterir
  }
  function turBasari(pirilYapti) {
    R.faz = 'basari'; R.t = 0;
    R.atki = Math.min(3, R.atki + 1); R.atkiV += 2;                // atkı bir sıra uzar
    DEV.kat = Math.min(3, DEV.kat + 1); DEV.ezV -= 3;              // dev tomurcuk bir kat büyür (önce uzar, sonra oturur)
    R.sisV += 2.2; plan(0, P_TAK, null, 0); plan(.16, P_TAK, null, 1);   // şişler "tık-tık"
    R.yumakV += 10; R.hopV -= 5;                                   // ip çekilir: yumak hoplayıp döner
    for (const m of ILMEKLER) { m.parla = 1; m.vur = .6; }
    if (gorunur(DEV.x, 0)) parPamuk(DEV.x, ZEMIN - DEV.boy, 3);
    try { const s = window.BABAANNE15 && BABAANNE15.st; if (s && !s.sahip) BABAANNE15.poz('or', 1.4); } catch (e) {}
    if (!pirilYapti) ovgu();
    olay('yunIlmekOrul', { i: R.tur });
  }
  function orguBasla() {
    R.faz = 'orgu'; R.t = 0; SOZ_ILMEK.bitti = true; pirilBirak();
    for (const m of ILMEKLER) if (!m.orgulu) { m.orgulu = true; m.orguT = 0; if (!R.oto) plan(.12 * m.i, P_TIKIR, m, 0); }
  }
  function otoTamamla() {   // ilmekler ekrandan çıktı (çocuk yürüyüp geçti): kalan turlar kendiliğinden örülür
    R.oto = true; R.tur = 2; R.atki = 3; DEV.kat = 3;
    for (const m of ILMEKLER) m.dogru = 1;
    orguBasla();
    olay('yunIlmekOto', {});
  }
  function devAc() {
    if (DEV.acik) return;
    DEV.acik = true; DEV.ta = 0; DEV.isik = 1;
    const hy = ZEMIN - DEV.boy;
    ses('pof', DEV.x, undefined, 7);
    parPamuk(DEV.x, hy, 5); parLif(DEV.x, hy, 6, '#fffaf2'); parLif(DEV.x, hy, 3, '#ffe3ef');
    for (const d of CICEKLER) d.salV += (d.x > DEV.x ? 1 : -1) * 2;
    // Babaanne sevinir: Feza yürüyorsa yürürken el sallar (durup alkışlarsa çok geride kalıp zıplama düğmesinin altına girer)
    try { const s = window.BABAANNE15 && BABAANNE15.st; if (s && !s.sahip && Math.abs(s.x - DEV.x) < 1400) { if (Math.abs(P.vx) > 40) BABAANNE15.poz('el_salla', 1.2, { ifade: 'mutlu' }); else BABAANNE15.poz('alkis', 1.8); } } catch (e) {}
    try { const b = window.BILBO15 && BILBO15.st; if (b && !b.sahip) BILBO15.poz('zipla', .7); } catch (e) {}
    olay('yunDevCicek', { x: DEV.x, y: hy });
    // bütün açık çiçekler (dev çiçek dahil) birlikte kısa bir ezgi: soldan sağa, sonunda parlak bir dalga
    R.notaSira = CICEKLER.filter(c => c.acik && !c.es && gorunur(c.x, 300)).sort((a, b) => a.x - b.x).slice(0, 8).map((c, j) => ({ c, t: .55 + j * .17, calindi: false }));
    R.notaSira.push({ c: DEV, t: .6 + R.notaSira.length * .17, son: true, calindi: false });
    R.notaT = 0;
  }
  function ritimAdim(dt, oyun, px, py) {
    const orta = (SIS_A + SIS_B) / 2, seq = SIRA[R.tur];
    R.t += dt;
    const bitmedi = R.faz !== 'orgu' && R.faz !== 'bitis' && R.faz !== 'bitti';
    if (bitmedi && cam.x > ILMEKLER[3].x + 44) otoTamamla();   // kamera ölçütü (eski SIS_B+330 yerine)
    else if (R.faz === 'uyku') {
      if (oyun && px > SIS_A + 20 && px < SIS_B + 200) gosterBasla();
    } else if (R.faz === 'goster' || R.faz === 'pirilCal') {
      // Pırıl ilmeklerin üstüne gelir, sıradakileri yakar (her biri kendi notası); 'pirilCal': 20 sn dokunulmadı, Pırıl kendisi çalar
      const adimSn = .62, bas = R.faz === 'goster' ? .9 : .6;
      if (R.t < bas) pirilGit(ILMEKLER[seq[0]].x, ILMEKLER[seq[0]].iy - 70);
      const gi = Math.floor((R.t - bas) / adimSn);
      if (R.t >= bas && gi >= 0 && gi < seq.length && gi !== R.gi) {
        R.gi = gi; const m = ILMEKLER[seq[gi]];
        m.parla = 1; m.vur = 1; m.salV += 1.5; ilmekSes(m, .8); pirilGit(m.x, m.iy - 66);
        if (R.faz === 'pirilCal') m.dogru = 1;
      }
      if (R.t > bas + adimSn * seq.length + .4) {
        pirilBirak();
        if (R.faz === 'pirilCal') turBasari(true);
        else { R.faz = 'sira'; R.t = 0; R.j = 0; R.bosT = 0; R.kacak = 0; if (!R.ilmekSoz) { R.ilmekSoz = true; soz('p_yn_cicek_ilmek', SOZ_ILMEK); } }
      }
    } else if (R.faz === 'sira') {
      if (Math.abs(px - orta) < 900) R.bosT += dt;
      if (oyun && R.bosT > 20) { R.faz = 'pirilCal'; R.t = 0; R.gi = -1; R.j = 0; for (const m of ILMEKLER) m.dogru = 0; }
    } else if (R.faz === 'basari') {
      if (R.t > 1.4) { if (R.tur < 2) { R.tur++; gosterBasla(); } else orguBasla(); }
    } else if (R.faz === 'orgu') {
      if (R.t > (R.oto ? .5 : 1)) { R.faz = 'bitis'; R.t = 0; R.isikU = 0; }
    } else if (R.faz === 'bitis') {
      // örgü şeridinden dev çiçeğe ışık akar; dev tomurcuk ekrandaysa hemen açar, değilse Pırıl yanında bekler, Feza yaklaşınca açar
      if (R.isikU >= 0 && R.isikU < 1) R.isikU = Math.min(1, R.isikU + dt * (R.oto ? 2.2 : 1.1));
      if (R.isikU >= 1 && !DEV.acik) {
        const gor = DEV.x > cam.x + (R.oto ? 40 : 120) && DEV.x < cam.x + VW - 110;
        DEV.isik = Math.max(DEV.isik, .55 + Math.sin(saat * 3) * .2);
        if (gor || px > DEV.x - 200) { R.isikU = -1; pirilBirak(); devAc(); }
        else pirilGit(DEV.x - 70, ZEMIN - DEV.boy - 40);
      }
      if (R.isikU < 0 && DEV.acik) {
        R.notaT += dt;
        for (const n of R.notaSira) if (!n.calindi && R.notaT >= n.t) {
          n.calindi = true;
          if (n.son) {
            if (!(window.MZ15 && typeof MZ15.cal === 'function')) au('sarkiBitti', { k: 1 }); else ses('senlik', DEV.x);
            DEV.ezV -= 4; DEV.isik = 1; soz('p_yn_cicek_sevinc', SOZO); SOZO.bitti = true; ovgu();
            plan(2.6, P_SOZ, 'p_yn_cicek_trambolin', 0);
          } else { ses('nota', n.c.x, temaNota(), undefined, .75); n.c.hv = -240; }
        }
        let kalan = 0; for (const n of R.notaSira) if (!n.calindi) kalan++;
        if (!kalan) { R.faz = 'bitti'; olay('yunCicekTamam', {}); }
      }
    }
    // zıplayıp ilmeğin içinden geçmek de dokunuştur (girişte bir kez)
    if (R.faz !== 'orgu' && R.faz !== 'bitis' && R.faz !== 'bitti') for (const m of ILMEKLER) {
      const ic = oyun && Math.abs(px - m.x) < 40 && py - 95 < m.cy + 30 && py > m.cy - 30;
      if (ic && !m.icinde) ilmekDokun(m);
      m.icinde = ic;
    }
  }
  // Dev çiçek trambolini: her inişte nota bir basamak yükselir; 8. inişte tepedeki pamuk bulut tüy konfeti yağdırır
  function devZipla() {
    DEV.zip++; DEV.ezV -= 6; DEV.isik = Math.max(DEV.isik, .7);
    ses('nota', DEV.x, undefined, (DEV.zip - 1) % 8, .8); parLif(P.x, P.y, 2, '#fffaf2');
    if (DEV.zip % 8 === 0) { DEV.bulutPf = 1; ses('senlik', DEV.x); parKonfeti(DEV.x + 120, ZEMIN - DEV.boy - 92, 14); olay('yunCicekKonfeti', {}); }
  }

  // ── Zamanlayıcı işleri ──
  function planCalis(tur, a, n) {
    if (tur === P_POP) { tamAc(a, a.popSon ? 2 : 0, 2, n); a.popSon = false; }
    else if (tur === P_DOMINO) {   // domino: komşusu da açılır (zincir en çok 3)
      const d = komsu(a);
      if (d && tamAc(d, n - 1, 3)) olay('yunCicekZincir', { n: 4 - n, x: d.x });
    }
    else if (tur === P_PONPON) ponponFirlat(a);
    else if (tur === P_TAK) ses('tak', SIS_A + (SIS_B - SIS_A) * (n ? .8 : .2), undefined, n ? 5 : 3);
    else if (tur === P_SOZ) { if (P.x < DEV.x + 420) soz(a, SOZ_DEV); }
    else if (tur === P_SAC) {   // Babaanne kokladı: tomurcuk açar, küçük bir çiçek yay çizerek saçına uçar
      if (a.durum < 2) tamAc(a, 0, 1);
      ucur(1, a.x, basY(a) - 4, 0, TON[a.rk].o, a.rk);
    }
    else if (tur === P_ARKA) tamAc(a, 0, 0);
    else if (tur === P_TIKIR) ses('tikir', a.x, undefined, a.i);
  }

  // ── Kayıt ──
  // YD15 ısıtma listesi (bahçeye 50 sütun kala bir kez istenir; YD15 kendi kuyruğunda karede bir iş yapar)
  const YD_LISTE = [['yumak', DEV_T.o, 'b', 0], ['ponpon', DEV_ORTA, 'b'], ['yumak', YUMAK_RENK, 'o', 1], ['pamuk', '#fffaf2', 'k', 0], ['pamuk', '#fffaf2', 'o', 1]];
  for (const c of CICEKLER.concat(ARKA)) { YD_LISTE.push(['yumak', TON[c.rk].o, 'k', c.i % 3]); if (c.tur === 0) YD_LISTE.push(['ponpon', TON[c.rk].c0, 'o']); }
  YD_LISTE.push(['ponpon', '#ffcf4a', 'o'], ['ponpon', '#fff1b8', 'o']);
  for (const h of CALI_RENK) YD_LISTE.push(['ponpon', h, 'o']);
  for (const h of KUS_RENK) YD_LISTE.push(['yumak', h, 'k', 0]);
  // Kendi önbelleklerimiz: karede en çok bir üretim (uret null dönerse o karenin hakkı doldu)
  const ISIT = [haleResmi, sonilDesen, yesilResmi, sisResmi, atkiGolge, ribDesen, devYaprak];
  for (let k = 0; k < 4; k++) { ISIT.push(() => atkiDesen(k)); ISIT.push(() => seritResmi(k)); }
  { const gor = {}; for (const c of CICEKLER.concat(ARKA)) { const a = c.tur * 10 + c.rk; if (!gor[a]) { gor[a] = 1; ISIT.push(() => yaprakResmi(c.tur, c.rk)); } } }
  let isitI = 0, ydIstendi = false;
  function isit() {
    if (!ydIstendi && yd()) { ydIstendi = true; try { YD15.isitIste(YD_LISTE); } catch (e) {} }
    while (isitI < ISIT.length) { if (ISIT[isitI]() === null) return; isitI++; }
  }

  YUN15.durak({
    ad: 'cicek', x0: 1080, x1: 1280,

    adim(dt) {
      if (!(dt > 0)) return;
      dt = Math.min(dt, .05);
      saat += dt; kare++;
      const px = P.x, py = P.y;
      if (px < 1030 * T || px > 1420 * T) return;   // bahçeden uzak: hiçbir iş yok (durum korunur)
      isit();
      const oyun = DURUM === 'oyun', alanda = px > 1080 * T - 200 && px < 1280 * T + 200;
      for (const p of PLAN) if (p.on && (p.t -= dt) <= 0) { p.on = false; try { planCalis(p.tur, p.a, p.n); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('cicek15.plan', e); } }

      // Zıpla, patlasın: zıplayıp inince yakındaki tomurcuklar patlamış mısır gibi açılır
      const yerde = !!P.ground;
      if (oyun && alanda && yerde && !IN.oncYer && IN.hava > .16) patlat(px);
      IN.hava = yerde ? 0 : IN.hava + dt; IN.oncYer = yerde;

      // Tomurcuklar
      const ba = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
      const bi = window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null;
      for (const c of CICEKLER) {
        cicekAdim(c, dt, oyun, px);
        // karakterler geçerken çiçek kenara eğilir ve küçülür (gövdelerinin önüne/arkasına karışmasın)
        YAK.it = 0; YAK.yk = 0;
        yakinlik(c, px, 84); if (ba) yakinlik(c, ba.x, 62); if (bi) yakinlik(c, bi.x, 50);
        c.it += (kenet(YAK.it, -1, 1) - c.it) * Math.min(1, dt * 7);
        c.yk += (YAK.yk - c.yk) * Math.min(1, dt * 6);
      }
      for (const c of ARKA) cicekAdim(c, dt, oyun, px);
      for (const k of CALI) { k.salV += (-k.sal * 40 - k.salV * 5) * dt; k.sal += k.salV * dt; }
      // 20 sn içinde hiçbir tomurcuk tam açılmadıysa Pırıl bir kez söyler
      if (oyun && alanda && px < SIS_A - 200) { cicekBosT += dt; if (cicekBosT > 20 && !cicekYardim) { cicekYardim = true; soz('p_yn_cicek_yardim', SOZO); } }

      // İlmekler, şişler, atkı, yumak
      for (const m of ILMEKLER) {
        m.parla = Math.max(0, m.parla - dt * (R.faz === 'goster' || R.faz === 'pirilCal' ? .9 : 1.6)); m.vur = Math.max(0, m.vur - dt * 3);
        if (R.faz !== 'sira' && R.faz !== 'pirilCal' && R.faz !== 'basari' && !m.orgulu) m.dogru = Math.max(0, m.dogru - dt * 2);
        m.salV += (-m.sal * 26 - m.salV * 3) * dt; m.sal += m.salV * dt;
        if (m.orgulu) { m.orguT += dt; m.orgu = kenet((m.orguT - .12 * m.i) * 2.4, 0, 1); }
      }
      R.sisV += (-R.sisA * 260 - R.sisV * 14) * dt; R.sisA += R.sisV * dt;
      R.atkiV += ((R.atki - R.atkiG) * 180 - R.atkiV * 13) * dt; R.atkiG += R.atkiV * dt;
      R.hopV += (-R.hop * 220 - R.hopV * 12) * dt; R.hop += R.hopV * dt;
      R.yumakDon += R.yumakV * dt; R.yumakV *= Math.exp(-dt * 3);
      { const aA = -SIS_EGIM + R.sisA * .06, aB = SIS_EGIM - R.sisA * .06;
        UC.ax = SIS_A + Math.sin(aA) * 302 - 2; UC.ay = SIS_TABAN - Math.cos(aA) * 302;
        UC.bx = SIS_B + Math.sin(aB) * 302 + 2; UC.by = SIS_TABAN - Math.cos(aB) * 302; }
      ritimAdim(dt, oyun, px, py);

      // Dev çiçek yayları
      DEV.ezV += (-DEV.ez * 200 - DEV.ezV * 12) * dt; DEV.ez += DEV.ezV * dt;
      DEV.katV += ((DEV.kat - DEV.katG) * 180 - DEV.katV * 13) * dt; DEV.katG += DEV.katV * dt;
      DEV.salV += (-DEV.sal * 22 - DEV.salV * 3) * dt; DEV.sal += DEV.salV * dt;
      DEV.isik = Math.max(0, DEV.isik - dt * .8); if (DEV.acik) DEV.ta += dt;
      DEV.yapEz = Math.max(0, DEV.yapEz - dt * 3); DEV.bulutPf = Math.max(0, DEV.bulutPf - dt * 1.2);
      for (const o of DEV.cisimler) if (o.cisim) o.cisim.aktif = DEV.acik && DEV.ta > .8;

      // Babaanne bahçede yürürken örgü örer (gülümseyerek); koklama anında ve kendi pozları sürerken karışılmaz
      if (alanda && oyun && ba && !ba.sahip && BA.bekleT <= 0 && (!ba.zorPoz || ba.zorPoz === 'or')) { try { BABAANNE15.poz('or', .4); } catch (e) {} }
      babaanneAdim(dt, oyun, px);
      bilboAdim(dt, oyun, px);
      if (oyun) otoKusBak(px);
      kusAdim(dt);
      ucanAdim(dt);
      SAC.t = Math.max(0, SAC.t - dt); SAC.ezV += (-SAC.ez * 260 - SAC.ezV * 14) * dt; SAC.ez += SAC.ezV * dt;

      // Fırlayan ponponlar: zıplayıp yaylanarak yere oturur; Feza'nın ayağı değerse yuvarlanıp seker
      for (const q of PONPON) {
        q.vy += 1500 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.don += q.vx * dt / q.r;
        if (q.y > ZEMIN - q.r) {
          q.y = ZEMIN - q.r;
          if (q.vy > 120) { q.ez = Math.min(.45, q.vy / 1400); q.vy = -q.vy * .52; if (q.vy < -80) ses('pof', q.x, undefined, 5); } else q.vy = 0;
          q.vx *= Math.exp(-dt * 3);
        }
        q.ez += (0 - q.ez) * Math.min(1, dt * 9);
        if (oyun && Math.abs(P.x - q.x) < q.r + 22 && P.y > q.y - 20 && q.vy === 0 && Math.abs(P.vx) > 40) {
          q.vx = Math.sign(P.vx) * (260 + Math.abs(P.vx) * .6); q.vy = -380; q.ez = .3; ses('pof', q.x, undefined, 4);
        }
        q.x = kenet(q.x, 1080 * T + 20, 1280 * T - 20);
      }

      // Parçacıklar (sabit havuz)
      const sur = Math.exp(-dt * 1.6);
      for (const p of PAR) {
        if (!p.on) continue;
        p.t += dt;
        if (p.t >= p.omur) { p.on = false; continue; }
        if (p.tur === 1) { p.vx *= Math.exp(-dt * 4); p.vy *= Math.exp(-dt * 4); }
        else { p.vx *= sur; p.vy = p.vy * sur + p.gr * dt; }
        p.x += (p.vx + Math.sin(saat * 1.7 + p.ph) * (p.tur === 2 ? 22 : 12) + ruz(saat) * 6) * dt; p.y += p.vy * dt;
      }
      // açık çiçeklerden ara sıra tek bir pamuk tüyü kendiliğinden uçar (az)
      if (alanda && Math.random() < dt * .5) { const c = CICEKLER[(Math.random() * CICEKLER.length) | 0]; if (c.acik && gorunur(c.x, 0)) parLif(c.x, basY(c) - 10, 1, '#fffaf2'); }
    },

    // BÜTÜN bahçe durağın ARKA katmanında: Babaanne'den, kuzulardan, Feza'dan ve Bilbo'dan ÖNCE çizilir → hiçbir çiçek bir
    // karakterin önüne geçmez.
    cizArka(tm) {
      const hale = haleResmi(), orta = (SIS_A + SIS_B) / 2;
      for (const k of CALI) if (gorunur(k.x, 60)) caliCiz(k);
      for (const c of ARKA) if (gorunur(c.x, 80)) cicekCiz(c);
      if (gorunur(orta, 420)) { sisleriCiz(); ilmekleriCiz(hale); }
      if (gorunur(DEV.x, 320)) devCiz(hale);
      for (const c of CICEKLER) if (gorunur(c.x, 120)) cicekCiz(c);
      ponponlariCiz();
    },
    // Kuşlar ve tüyler (Babaanne'nin önünde, Feza'nın arkasında; kimseyi kapatmayacak kadar küçük)
    ciz(tm) {
      for (const k of KUS) if (k.on && gorunur(k.x, 30)) kusCiz(k);
      parcacikCiz();
      sacCicekYedek();
    },
    // Feza'nın önünde yalnız yay çizerek uçan küçük tüy/çiçek ve saçındaki minik pembe ponpon
    cizOn(tm) {
      const Y = yd();
      for (const u of UCAN) {
        if (!u.on || u.gec > 0) continue;
        if (u.tur === 0) { if (Y) Y.lifTutam(g, u.x, u.y, 7, u.renk, .95); else { g.fillStyle = u.renk; g.beginPath(); g.arc(u.x, u.y, 4, 0, TAU); g.fill(); } }
        else miniCicek(u.x, u.y, 9, u.rk, u.t * 6);
      }
      if (SAC.t > 0) {
        const h = fezaBas(NOK), f = P.f === -1 ? -1 : 1, s = Math.min(1, SAC.t / .4) * (1 + SAC.ez * .25), r = 5.5 * s;
        if (r > .4) {
          if (Y) { PON_O.lod = 'k'; PON_O.hale = 1; PON_O.sx = 1 + SAC.ez * .2; PON_O.sy = 1 - SAC.ez * .2; Y.ponpon(g, h.x - f * 5, h.y - 12, r, PEMBE, PON_O); PON_O.sx = 1; PON_O.sy = 1; }
          else { g.fillStyle = PEMBE; g.beginPath(); g.arc(h.x - f * 5, h.y - 12, r, 0, TAU); g.fill(); }
        }
      }
    },

    // Dokunuş nesneye isabet edince tepki verir ama olayı YUTMAZ: yürümek için basılı tutulan parmak bir ilmeğin/çiçeğin üstüne
    // denk gelse de Feza yürümeye devam eder (bahçede sürüklenen nesne yok).
    dokun(x, y) {
      for (const k of KUS) if (k.on && Math.abs(x - k.x) < 22 && Math.abs(y - k.y) < 20) { kusDokun(k); return false; }
      const orgulu = R.faz === 'orgu' || R.faz === 'bitis' || R.faz === 'bitti';
      for (const m of ILMEKLER) {
        if (!orgulu && (Math.hypot(x - m.x, y - m.cy) < 58 || (Math.abs(x - m.x) < 20 && y > m.iy - 10 && y < m.cy))) { ilmekDokun(m); return false; }
        if (orgulu && Math.hypot(x - m.x, y - (m.iy + 28)) < 70) { m.salV += 2.5; ilmekSes(m, .5); return false; }
      }
      for (const q of PONPON) if (Math.hypot(x - q.x, y - q.y) < q.r + 26) { q.vy = -560; q.vx = (q.x - x) * 4 + (Math.random() - .5) * 80; q.ez = .35; ses('pof', q.x, undefined, 6); return false; }
      let en = null, ed = 1e9;
      for (const c of CICEKLER) { const d = Math.hypot(x - c.x, y - basY(c)), r = c.acik ? 64 : 52; if (d < r && d < ed) { ed = d; en = c; } }
      if (en) { cicekDokun(en, x); return false; }
      const dy = ZEMIN - DEV.boy;
      if (Math.hypot(x - DEV.x, y - dy) < (DEV.acik ? 120 : 64)) {
        if (DEV.acik) { DEV.ezV -= 4; ses('nota', DEV.x, ILMEK_M[3], undefined, .8); parLif(DEV.x, dy, 3, '#fffaf2'); } else { DEV.salV += (x > DEV.x ? -1 : 1) * 2; DEV.ezV -= 2; ses('pof', DEV.x, undefined, 2); }
        return false;
      }
      for (const b of ARKA) if (Math.hypot(x - b.x, y - basY(b)) < 30) { if (b.durum < 2) tamAc(b, 0, 0); b.hv = -160; ses('pit', b.x, temaNota()); return false; }
      for (const k of CALI) if (Math.abs(x - k.x) < 40 && y > ZEMIN - 60 && y < ZEMIN) { k.salV += (x > k.x ? -1 : 1) * 3; parLif(k.x, ZEMIN - 34, 2, CALI_RENK[1]); ses('pof', k.x, undefined, 1); return false; }
      return false;
    }
  });
  // Klavye yedeği: Enter (ya da E) en yakın çiçeğe/ilmeğe dokunur (zıplama Space ile zaten çiçek patlatır)
  addEventListener('keydown', e => {
    if (e.repeat || (e.code !== 'Enter' && e.code !== 'KeyE') || DURUM !== 'oyun' || P.ucus || P.kilit > 0 || P.fade > 0 ||
        P.x < 1080 * T || P.x > 1280 * T || (e.target && /^(BUTTON|INPUT|A|SELECT|TEXTAREA)$/.test(e.target.tagName))) return;
    if (R.faz === 'sira' && Math.abs(P.x - (SIS_A + SIS_B) / 2) < 340) { ilmekDokun(ILMEKLER[SIRA[R.tur][R.j]]); return; }
    let mesafe = 120, hedef = null;
    for (const c of CICEKLER) { const d = Math.abs(c.x - P.x); if (d < mesafe) { mesafe = d; hedef = c; } }
    if (hedef) cicekDokun(hedef, P.x);
  });

  const YAK = { it: 0, yk: 0 };
  function yakinlik(c, x, r) {   // karakter yakınlığı: eğilme (it) ve küçülme (yk) payı
    const d = c.x - x, e = Math.abs(d);
    if (e < r) YAK.it += Math.sign(d || 1) * (1 - e / r);
    YAK.yk = Math.max(YAK.yk, e < 55 ? 1 : e < 90 ? (90 - e) / 35 : 0);
  }
  function cicekAdim(c, dt, oyun, px) {
    c.ta += dt; c.spT += dt;
    if (oyun && c.durum === 0 && P.ground && Math.abs(px - c.x) < 46) yarimAc(c);
    // ekrandan çıkan kapalı/yarım tomurcuk kendiliğinden tam açılır (sessiz; kimse beklemez)
    if (c.durum < 2 && c.x < cam.x - 90) { c.durum = 2; c.acik = true; c.a0 = 1; c.hedefA = 1; c.ta = 9; c.spT = 9; c.utan = 0; }
    c.salV += (-c.sal * 30 - c.salV * 3.2) * dt; c.sal += c.salV * dt;
    c.hv += (-c.hy * 200 - c.hv * 12) * dt; c.hy += c.hv * dt;
    c.utan += ((c.durum === 1 ? .5 : 0) - c.utan) * Math.min(1, dt * 1.6);
    if (c.cevT > 0) c.cevT = Math.max(0, c.cevT - dt);
  }

  // ── Çizimler ──
  // Şönil sap: geniş, düşük alfalı açık hâle + koyu öz + tüylü şönil dokusu
  function sapCiz(x, y0, ux, uy, boy, kalin) {
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y0 + 4); g.quadraticCurveTo(x - kalin * .6, y0 - boy * .5, ux, uy);
    g.globalAlpha = .22; g.strokeStyle = SAP_HALE; g.lineWidth = kalin * 1.9; g.stroke();
    g.globalAlpha = 1; g.strokeStyle = SAP_K; g.lineWidth = kalin; g.stroke();
    const p = sonilDesen();
    if (p) { g.strokeStyle = p; g.lineWidth = kalin * .78; g.stroke(); }
  }
  function yaprakCiz(x, y, yon, b, aci, en) {   // ilmek dokulu yeşil yaprak; aci: yukarı eğim (rad), en: en oranı
    const im = yesilResmi(), e = en || 1;
    g.save(); g.translate(x, y); g.rotate(yon * (aci == null ? -.45 : aci)); g.scale(yon, 1);
    if (im) g.drawImage(im, 0, -7.5 * b * e, 30 * b, 15 * b * e);
    else { g.fillStyle = YESIL_T.o; g.beginPath(); g.ellipse(14 * b, 0, 14 * b, 7 * b * e, 0, 0, TAU); g.fill(); }
    g.restore();
  }
  // tür düzeni: yaprak sayısı, boy/en (R'ye oranla), taban uzaklığı, ortadaki ponpon (yarıçap oranı, renk)
  const DUZEN = [
    { n: 6, L: .95, Wd: .62, b: .2, m: .74, mc: null },        // ponpon çiçek: kulak yapraklar + kocaman ponpon
    { n: 3, L: 1.2, Wd: .95, b: 0, m: 0, mc: null },           // örgü lale
    { n: 14, L: 1.0, Wd: .42, b: .16, m: .36, mc: '#ffcf4a' },  // püsküllü papatya
    { n: 5, L: .95, Wd: .62, b: .08, m: .32, mc: '#fff1b8' }    // ilmek yapraklı
  ];
  const LALE_A = [-.42, .42, 0], LALE_S = [1, 1, 0];
  // Çiçek başı ((0,0) baş; dünya dönüşümü kurulu). R yarıçap, bud tomurcuk çapı.
  function basCiz(c, R, bud) {
    const D0 = DUZEN[c.tur], t = TON[c.rk], Y = yd(), A = acDeger(c, 0);
    // tomurcuk: küçük sıkı yumak (kapalıyken nefes alır, gevşek ucu rüzgârla kıpırdar); açılırken döner ve çözülerek küçülür
    let tk;
    if (c.hedefA <= 0) tk = 1 + Math.sin(saat * 2.2 + c.faz) * .03;
    else { tk = A <= .5 ? 1 - A * .5 : .75 - (A - .5) * 1.6; if (c.ta < .12 && c.hedefA > c.a0) tk += c.ta / .12 * .15; }
    if (tk > .03) {
      const r = bud * .5 * tk;
      if (Y) { YUM_O.don = A * 6.5 + Math.sin(saat * .8 + c.faz) * .12; YUM_O.uc = c.durum === 2 ? 0 : .9; YUM_O.ucFaz = c.faz; YUM_O.tohum = c.i % 3; YUM_O.lod = 'k'; YUM_O.hale = 1; YUM_O.golgeY = null; YUM_O.ez = 0; Y.yumak(g, 0, -2, r, t.o, YUM_O); }
      else { g.fillStyle = t.o; g.beginPath(); g.arc(0, -2, r, 0, TAU); g.fill(); }
    }
    if (c.hedefA > 0) {
      const yap = yaprakResmi(c.tur, c.rk);
      if (yap) for (let j = 0; j < D0.n; j++) {
        const son = c.tur === 1 ? -Math.PI / 2 + LALE_A[j] : j / D0.n * TAU + (c.tur === 3 ? -Math.PI / 2 : .3);
        const sira = c.tur === 1 ? LALE_S[j] : (j * 7) % D0.n;
        const u = acDeger(c, sira * (c.tur === 1 ? .14 : .05));
        if (u <= .01) continue;
        let fark = son + Math.PI / 2; fark = Math.atan2(Math.sin(fark), Math.cos(fark));
        const L = R * D0.L * (.3 + .7 * u), Wd = R * D0.Wd * (.55 + .45 * Math.min(1, u));
        g.save(); g.rotate(-Math.PI / 2 + fark * Math.min(1.08, u));
        if (c.tur !== 1) g.translate(R * D0.b * u, 0);
        g.drawImage(yap, -L * 4 / 88, -Wd * .6, L * 96 / 88, Wd * 1.2);
        g.restore();
      }
      if (D0.m) {
        const mu = kenet((acDeger(c, .1) - .2) / .8, 0, 1.1), mr = R * D0.m * mu;
        if (mr > .6) {
          const mc = D0.mc || t.c0;
          if (Y) { PON_O.lod = 'o'; PON_O.hale = 1; Y.ponpon(g, 0, 0, mr, mc, PON_O); }
          else { g.fillStyle = mc; g.beginPath(); g.arc(0, 0, mr, 0, TAU); g.fill(); }
        }
      }
    }
    // "yumak çözülür": açılırken .4 sn spiral bir ip tomurcuktan dışa çözülür, sonra söner
    if (c.spT < .65) spiralCiz(c.spT, bud * .2, R * .95, c.faz, t);
  }
  function spiralCiz(st, r0, r1, faz, t) {
    const k = Math.min(1, st / .4), a = st < .4 ? 1 : 1 - (st - .4) / .25, tam = 1.7 * TAU, tMax = tam * k;
    if (a <= .02 || k <= .02) return;
    g.globalAlpha = a;
    g.beginPath();
    for (let s = 0; s <= 26; s++) {
      const th = tMax * s / 26, rr = r0 + (r1 - r0) * th / tam, x = Math.cos(th + faz) * rr, y = Math.sin(th + faz) * rr * .9 - 2;
      if (s) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.lineCap = 'round'; g.strokeStyle = t.k; g.lineWidth = 2.6; g.stroke();
    g.strokeStyle = t.a; g.lineWidth = 1; g.stroke();
    g.globalAlpha = 1;
  }
  function cicekCiz(c) {
    const o = c.olc, sal = ruz(saat * .9 + c.faz) * (c.durum ? .05 : .025) + Math.sin(saat * 1.25 + c.faz) * .015 + c.sal * .12 + c.it * .85;
    const boy = (c.boy - c.hy) * o, y0 = c.y0;     // hoplarken sap uzar (yay gibi)
    const ux = c.x + Math.sin(sal) * boy * .9, uy = y0 - boy * Math.cos(sal * .5);
    sapCiz(c.x, y0, ux, uy, boy, (c.es ? 5 : 6) * o);
    if (!c.arka) {
      yaprakCiz(c.x - 2, y0 - boy * .36, c.i % 2 ? 1 : -1, .95);
      if (c.boy > 80) yaprakCiz(c.x, y0 - boy * .62, c.i % 2 ? -1 : 1, .8);
    } else yaprakCiz(c.x - 1, y0 - boy * .4, c.i % 2 ? 1 : -1, .6);
    const kc = 1 - .3 * c.yk, R = (c.tur === 1 ? 42 : 46) * (c.es ? .8 : 1) * kc * o;   // karakter yanındayken ×0,7
    const ez = kenet(c.hy / 70, -.3, .35);   // yukarı fırlarken uzar, geri inerken ezilir
    let don = sal * 1.4 - c.utan * c.utanY * .32;
    if (c.cevT > 0) { const u = 1 - c.cevT / c.cevS; don += TAU * 2 * (1 - (1 - u) * (1 - u) * (1 - u)); }
    g.save(); g.translate(ux, uy); g.rotate(don);
    if (ez) g.scale(1 + ez * .18, 1 - ez * .22);
    if (c.tur === 1) g.translate(0, R * .12);
    basCiz(c, R, (c.es ? 44 : 54) * kc * o);
    g.restore();
  }
  function caliCiz(k) {   // ponpon çalı: üç yeşil ponpon + tepede küçük renkli bir ponpon (rüzgârla hafifçe salınır)
    const Y = yd(), w = ruz(saat * .8 + k.faz) * .03 + k.sal * .1, y0 = ZEMIN - 12;
    g.save(); g.translate(k.x, y0); g.rotate(w);
    for (const [dx, dy, r, ci] of CALI_TOP) {
      if (Y) { PON_O.lod = 'o'; PON_O.hale = 1; Y.ponpon(g, dx, dy - r * .8, r, CALI_RENK[ci], PON_O); }
      else { g.fillStyle = CALI_RENK[ci]; g.beginPath(); g.arc(dx, dy - r * .8, r, 0, TAU); g.fill(); }
    }
    if (Y) { PON_O.lod = 'k'; Y.ponpon(g, 3, -38, 7, TON[k.rk].c0, PON_O); }
    g.restore();
  }
  function sisleriCiz() {
    const im = sisResmi(), Y = yd();
    // iki gerçek ahşap şiş: tabanda yere saplı, dışa hafif eğik; tıkırdarken içe doğru vurur
    for (let s = 0; s < 2; s++) {
      const x = s ? SIS_B : SIS_A, a = s ? SIS_EGIM - R.sisA * .06 : -SIS_EGIM + R.sisA * .06;
      if (Y) Y.lifTutam(g, x, ZEMIN + 1, 13, '#d7f0cf', .8);
      g.save(); g.translate(x, SIS_TABAN); g.rotate(a);
      if (im) g.drawImage(im, -20, -356, 40, 360);
      else { g.fillStyle = '#d49a62'; g.fillRect(-6, -330, 12, 330); g.fillStyle = '#b5653c'; g.beginPath(); g.arc(0, -338, 15, 0, TAU); g.fill(); }
      g.restore();
    }
  }
  function atkiCiz() {
    // yarım örülmüş atkı: ipin sol ucundan sarkar; her başarılı turda en üstte yeni renkli bir sıra belirir
    const Y = yd(), w = 62, L = 46 + R.atkiG * 26, x0 = SIS_A + 26, y0 = IP_Y0 + 12;
    g.save(); g.translate(x0, y0); g.rotate(Math.sin(saat * .9) * .02 + R.atkiV * .006);
    for (let k = 0; k <= R.atki; k++) {
      const alt = k === 0 ? L : L - 46 - 26 * (k - 1), ust = Math.max(0, L - 46 - 26 * k);
      if (alt <= ust + .5) continue;
      const p = atkiDesen(k % 4);
      g.fillStyle = p || ILMEK_RENK[k % 4]; g.fillRect(-w / 2, ust, w, alt - ust);
    }
    const rp = ribDesen();
    g.fillStyle = rp || ILMEK_T[0].k; g.fillRect(-w / 2, L - 9, w, 9);   // ribana alt kenar
    const gi = atkiGolge(); if (gi) g.drawImage(gi, -w / 2, 0, w, L);
    // canlı ilmekler (üstte ipe takılı küçük halkalar) ve alttaki püsküller
    const ut = ILMEK_T[R.atki % 4];
    g.lineCap = 'round'; g.strokeStyle = ut.k; g.lineWidth = 3.2; g.beginPath();
    for (let i = 0; i < 6; i++) { const x = -w / 2 + 6 + i * 10; g.moveTo(x - 3.5, 3); g.quadraticCurveTo(x, -4, x + 3.5, 3); }
    g.stroke();
    for (let i = 0; i < 5; i++) {
      const x = -w / 2 + 8 + i * 11.5, sw = Math.sin(saat * 2 + i) * 2;
      if (Y) Y.ip(g, x, L - 2, x + sw * .5, L + 7, x + sw, L + 15, 3, ILMEK_RENK[0], null);
    }
    g.restore();
  }
  function ilmekleriCiz(hale) {
    const Y = yd(), salT = Math.sin(saat * 1.1) * 2, mx = (UC.ax + UC.bx) / 2, my = IP_Y0 + IP_SARK * 2 + salT;
    // şişler arasındaki kalın bükümlü ip (yumaktan gelir, atkıya gider)
    if (Y) Y.ip(g, UC.ax, UC.ay, mx, my, UC.bx, UC.by, 7, IP_RENK, null);
    else { g.lineCap = 'round'; g.strokeStyle = IP_RENK; g.lineWidth = 7; g.beginPath(); g.moveTo(UC.ax, UC.ay); g.quadraticCurveTo(mx, my, UC.bx, UC.by); g.stroke(); }
    atkiCiz();
    // "sıra sende": sıradaki ilmekler yavaşça nefes alır gibi parlar (yalnız gösterimden sonra)
    const nefes = R.faz === 'sira' ? .2 + Math.sin(saat * 2.6) * .12 : 0;
    for (const m of ILMEKLER) {
      const t = ILMEK_T[m.i], sal = Math.sin(saat * 1.3 + m.i) * .04 + m.sal * .1;
      const isik = Math.max(m.parla, m.dogru * .55, m.orgulu ? 0 : nefes);
      g.save(); g.translate(m.x, m.iy + salT * .5); g.rotate(sal);
      if (isik > .02 && hale) { g.globalAlpha = Math.min(1, isik); const w = 170 + m.vur * 50; g.globalCompositeOperation = 'lighter'; g.drawImage(hale, -w / 2, 76 - w / 2, w, w); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
      const ilmA = 1 - m.orgu;
      if (ilmA > .01) {
        // ipten sarkan iki kısa bükümlü askı + kalın bükümlü halka (koyu alt vuruş, bükümlü desen, ince açık orta çizgi)
        const b = 1 + m.vur * .16 + m.parla * .06, lit = m.parla > .3 || m.dogru > .5, renk = lit ? t.a : t.o;
        g.globalAlpha = ilmA;
        if (Y) { Y.ip(g, -5, 0, -9, 20, -13 * b, 40, 5, renk, null); Y.ip(g, 5, 0, 9, 20, 13 * b, 40, 5, renk, null); }
        g.beginPath(); g.ellipse(0, 76, 31 * b, 38 * b, 0, 0, TAU);
        g.globalAlpha = ilmA * .7; g.strokeStyle = t.kk; g.lineWidth = 15; g.stroke();
        g.globalAlpha = ilmA; g.strokeStyle = (Y && Y.ipDesen(g, renk)) || renk; g.lineWidth = 11; g.stroke();
        g.beginPath(); g.ellipse(1, 74.8, 31 * b, 38 * b, 0, 0, TAU);
        g.strokeStyle = t.l; g.lineWidth = 2; g.stroke();
        g.globalAlpha = 1;
      }
      if (m.orgu > .01) {   // örgü şeridi yukarıdan aşağı örülür
        const sb = seritResmi(m.i), h = 56 * Math.min(1, m.orgu * 1.1);
        if (sb) g.drawImage(sb, 0, 0, 136, h, -68, 4, 136, h);
        if (m.orgu < 1 && hale) { g.globalAlpha = 1 - m.orgu; g.drawImage(hale, -50, h - 46, 100, 100); g.globalAlpha = 1; }
      }
      g.restore();
    }
    // sağ şişin dibindeki yumak: ipi buradan gelir; tur tutunca ip çekilir, yumak hoplayıp döner
    const yx = SIS_B + 36, yy = ZEMIN - 34 + R.hop * 10;
    if (Y) { Y.ip(g, yx - 12, yy - 16, yx - 30, (yy + UC.by) / 2, UC.bx, UC.by, 3.2, YUMAK_RENK, null);
      YUM_O.don = R.yumakDon; YUM_O.uc = 0; YUM_O.ucFaz = 0; YUM_O.tohum = 1; YUM_O.lod = 'o'; YUM_O.hale = 1; YUM_O.golgeY = ZEMIN - 12; YUM_O.ez = -R.hop * .5;
      Y.yumak(g, yx, yy, 22, YUMAK_RENK, YUM_O); YUM_O.golgeY = null; YUM_O.ez = 0; }
    // Bitişte örgü şeridinden dev çiçeğe akan ışık (ip boyunca kayan küçük parıltı)
    if (R.isikU >= 0 && R.faz === 'bitis' && hale) {
      const u = R.isikU, x0 = UC.bx, y0 = UC.by, x1 = DEV.x, y1 = ZEMIN - DEV.boy;
      const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 60;
      g.drawImage(hale, x - 45, y - 45, 90, 90);
      g.fillStyle = '#fffbe8'; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    }
  }
  function devCiz(hale) {
    const Y = yd(), sal = DEV.acik ? DEV.sal * .02 : Math.sin(saat * .9) * .02 + DEV.sal * .06;
    const hx = DEV.x + Math.sin(sal) * DEV.boy * .9, hy = ZEMIN - DEV.boy * Math.cos(sal * .5);
    // şönil sap, alttaki yaylı yaprak (zıplama basamağı) ve ortadaki süs yaprağı
    sapCiz(DEV.x, ZEMIN, hx, hy, DEV.boy, 13);
    { const yz = DEV.yapEz; g.save(); g.translate(DEV.x - 4, ZEMIN - 62 + yz * 8); g.scale(1 + yz * .1, 1 - yz * .25); yaprakCiz(0, 0, -1, 3.8, -.08, .55); g.restore(); }
    yaprakCiz(DEV.x + 2, ZEMIN - 140, 1, 1.6);
    if (hale && (DEV.isik > .01 || DEV.acik)) { g.globalAlpha = Math.min(1, DEV.isik + (DEV.acik ? .22 + Math.sin(saat * 1.6) * .07 : 0)); g.drawImage(hale, hx - 160, hy - 160, 320, 320); g.globalAlpha = 1; }
    // dev çiçek: kapalıyken her turda büyüyen kocaman bir yumak; açılırken döner, ip çözülür, 18 püskül yaprak açılır, ortada pembe ponpon
    const ez = kenet(DEV.ez, -.4, .6);
    g.save(); g.translate(hx, hy + 60); g.scale(1 + ez * .16, 1 - ez * .2); g.translate(0, -60);
    const ta = DEV.acik ? DEV.ta * .8 : -1;
    let tk = 1;
    if (ta < 0) tk = 1 + Math.sin(saat * 1.8) * .025 + DEV.isik * .08; else if (ta < .12) tk = 1 + ta / .12 * .2; else tk = Math.max(0, 1.2 - (ta - .12) / .3 * 1.2);
    const br = 34 + DEV.katG * 7;
    if (tk > .01) {
      if (Y) { YUM_O.don = ta < 0 ? Math.sin(saat * .6) * .2 : ta * 9; YUM_O.uc = ta < 0 ? 1 : 0; YUM_O.ucFaz = 2.1; YUM_O.tohum = 0; YUM_O.lod = 'b'; YUM_O.hale = 1; YUM_O.golgeY = null; YUM_O.ez = 0; Y.yumak(g, 0, -4, br * tk, DEV_T.o, YUM_O); }
      else { g.fillStyle = DEV_T.o; g.beginPath(); g.arc(0, -4, br * tk, 0, TAU); g.fill(); }
    }
    if (ta >= 0 && ta < .7) spiralCiz(ta * 1.2, br * .3, 125, 1.3, DEV_T);
    if (ta > .1) {
      const yap = devYaprak(), n = 18, Rr = 125;
      if (yap) for (let j = 0; j < n; j++) {
        const son = j / n * TAU + .1, u = geriYay((ta - .12 - ((j * 7) % n) * .03) / .45);
        if (u <= 0) continue;
        let fark = son + Math.PI / 2; fark = Math.atan2(Math.sin(fark), Math.cos(fark));
        const L = Rr * (.3 + .7 * u), Wd = Rr * .3 * (.55 + .45 * Math.min(1, u)), sk = Math.sin(saat * 2 + j) * .02;
        g.save(); g.rotate(-Math.PI / 2 + fark * Math.min(1.08, u) + sk); g.translate(Rr * .2 * u, 0);
        g.drawImage(yap, -L * 4 / 88, -Wd * .6, L * 96 / 88, Wd * 1.2); g.restore();
      }
      const mu = geriYay((ta - .25) / .4), mr = 80 * mu;
      if (mr > .5) {
        if (Y) { PON_O.lod = 'b'; PON_O.hale = 1 + DEV.isik * .5; Y.ponpon(g, 0, 0, mr, DEV_ORTA, PON_O); PON_O.hale = 1; }
        else { g.fillStyle = DEV_ORTA; g.beginPath(); g.arc(0, 0, mr, 0, TAU); g.fill(); }
      }
    }
    g.restore();
    // tepedeki pamuk bulut (açılınca belirir; 8. inişte pofurdar, konfeti yağdırır)
    if (DEV.acik && Y) {
      const a = Math.min(1, DEV.ta * .8), bx = DEV.x + 120, by = ZEMIN - DEV.boy - 92 + Math.sin(saat * 1.1) * 4;
      g.globalAlpha = a; PAM_O.renk = '#fffaf2'; PAM_O.tohum = 1; PAM_O.lod = 'o'; PAM_O.cekik = DEV.bulutPf;
      Y.pamuk(g, bx, by, 34 * (1 + DEV.bulutPf * .12), PAM_O);
      PAM_O.cekik = 0; PAM_O.lod = 'k'; g.globalAlpha = 1;
    }
  }
  function ponponlariCiz() {
    const Y = yd();
    for (const q of PONPON) {
      if (!gorunur(q.x, 30)) continue;
      if (Y) { PON_O.lod = 'k'; PON_O.hale = 1; PON_O.sx = 1 + q.ez; PON_O.sy = 1 - q.ez; PON_O.don = q.don; Y.ponpon(g, q.x, q.y + q.r * q.ez, q.r, CICEK_RENK[q.rk], PON_O); PON_O.sx = 1; PON_O.sy = 1; PON_O.don = 0; }
      else { g.fillStyle = CICEK_RENK[q.rk]; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.fill(); }
    }
  }
  // Minik yün kuş: yumak gövde + yumak baş, keçe kanat (çırpar), bükümlü kuyruk, turuncu gaga; taşırken gagasının altında polen ponponu
  function kusCiz(k) {
    const Y = yd(), t = KUS_T[k.i], ucuyor = k.durum !== 1, kn = ucuyor ? .3 + .7 * Math.abs(Math.sin(k.kanat)) : .5;
    g.save(); g.translate(k.x, k.y); g.scale(k.yon, 1);
    g.rotate((ucuyor ? -.08 : Math.sin(saat * 5) * .05) + (k.takla > 0 ? -TAU * (1 - k.takla) : 0));
    if (Y) { Y.ip(g, -6, -1, -11, -3, -15, -6, 2.2, t.o, null); Y.ip(g, -6, 0, -12, 0, -16, -1, 2.2, t.a, null); }
    if (Y) { YUM_O.don = saat * .5; YUM_O.uc = 0; YUM_O.tohum = k.i; YUM_O.lod = 'k'; YUM_O.hale = .8; YUM_O.golgeY = null; YUM_O.ez = 0;
      Y.yumak(g, 0, 0, 8, t.o, YUM_O); Y.yumak(g, 6.5, -6.5, 5.6, t.o, YUM_O); YUM_O.hale = 1; }
    else { g.fillStyle = t.o; g.beginPath(); g.arc(0, 0, 8, 0, TAU); g.arc(6.5, -6.5, 5.6, 0, TAU); g.fill(); }
    g.fillStyle = '#f5a84a'; g.beginPath(); g.moveTo(11, -8); g.lineTo(15.5, -6.3); g.lineTo(11, -4.8); g.closePath(); g.fill();   // gaga
    g.fillStyle = '#3a2430'; g.beginPath(); g.arc(8.7, -7.6, 1.25, 0, TAU); g.fill();                                            // göz
    g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(9.1, -8, .45, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,140,160,.45)'; g.beginPath(); g.arc(7.4, -4.6, 1.3, 0, TAU); g.fill();                                // yanak
    g.save(); g.translate(-1, -4); g.rotate(-.35 - (ucuyor ? (kn - .5) * .9 : 0)); g.scale(1, kn);                                 // keçe kanat
    g.fillStyle = t.k; g.beginPath(); g.ellipse(-2, 0, 7, 4.6, 0, 0, TAU); g.fill();
    g.strokeStyle = t.l; g.lineWidth = 1; g.beginPath(); g.ellipse(-2, -.6, 6, 3.6, 0, Math.PI * 1.05, Math.PI * 1.9); g.stroke();
    g.restore();
    if (!ucuyor) { g.strokeStyle = '#c98a3a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-1.5, 7.5); g.lineTo(-2.5, 11); g.moveTo(2, 7.5); g.lineTo(2.5, 11); g.stroke(); }
    if (k.polen) { if (Y) { PON_O.lod = 'k'; PON_O.hale = 1; Y.ponpon(g, 13, -2, 3, PEMBE, PON_O); } else { g.fillStyle = PEMBE; g.beginPath(); g.arc(13, -2, 3, 0, TAU); g.fill(); } }
    g.restore();
  }
  // Küçük çiçek (Babaanne'nin saçına uçan): kulak yapraklı ponpon çiçek
  function miniCicek(x, y, r, rk, don) {
    const Y = yd(), yap = yaprakResmi(0, rk);
    g.save(); g.translate(x, y); g.rotate(don || 0);
    if (yap) for (let j = 0; j < 6; j++) { g.save(); g.rotate(j / 6 * TAU); g.drawImage(yap, -r * .95 * 4 / 88 + r * .15, -r * .62 * .6, r * .95 * 96 / 88, r * .62 * 1.2); g.restore(); }
    if (Y) { PON_O.lod = 'k'; PON_O.hale = 1; Y.ponpon(g, 0, 0, r * .55, TON[rk].c0, PON_O); }
    else { g.fillStyle = TON[rk].c0; g.beginPath(); g.arc(0, 0, r * .55, 0, TAU); g.fill(); }
    g.restore();
  }
  // Babaanne'nin saç çiçeği: babaanne15 kendisi çizmiyorsa (§C6 uzantıları yoksa) burada, Babaanne'nin hemen ardından çizilir
  function sacCicekYedek() {
    const B = window.BABAANNE15, s = B && B.st;
    if (!s || !s.sacCicek || s.sahip || !s.hazir || typeof B.sepetHop === 'function') return;
    const h = babaanneBas(NOK), rk = Math.max(0, CICEK_RENK.indexOf(s.sacCicek));
    miniCicek(h.x - (s.yon || 1) * 9, h.y - 2, 8, rk, .3);
  }
  function parcacikCiz() {
    const Y = yd();
    for (const p of PAR) {
      if (!p.on || !gorunur(p.x, 30)) continue;
      const u = p.t / p.omur, a = Math.min(1, p.t * 5) * Math.min(1, (p.omur - p.t) / .5);
      if (a <= .01) continue;
      if (!Y) { g.globalAlpha = a * .85; g.fillStyle = p.renk; g.beginPath(); g.arc(p.x, p.y, p.r * .6, 0, TAU); g.fill(); continue; }
      if (p.tur === 0) Y.lifTutam(g, p.x, p.y, p.r, p.renk, a * .9);
      else if (p.tur === 1) { g.globalAlpha = a * (1 - u) * .95; PAM_O.renk = p.renk; PAM_O.tohum = 0; PAM_O.lod = 'k'; Y.pamuk(g, p.x, p.y, p.r * (1 + u * .8), PAM_O); PAM_O.renk = '#fffaf2'; }
      else { g.globalAlpha = a; PON_O.lod = 'k'; PON_O.hale = 1; PON_O.don = p.ph + p.t * 3; Y.ponpon(g, p.x, p.y, p.r, p.renk, PON_O); PON_O.don = 0; }
    }
    g.globalAlpha = 1;
  }

  // Dev çiçeğin zıplanabilir yaprağı ve başı (motorun 'ustten' cisimleri; yandan geçilir, yolu kapatmaz). Açılana kadar kapalı.
  if (typeof TUR !== 'undefined' && typeof nesne === 'function') {
    TUR.kaydet('k15CicekZipla', {
      kur(o) { o.cisim = { w: o.w, h: 16, tip: 'ustten', aktif: false, dx: 0, dy: 0 }; },
      ustune(o) {
        P.vy = -o.guc; P.ground = false; P.dj = true; P.buf = 0;
        if (o.bas) devZipla(); else { DEV.yapEz = .6; ses('pof', o.x, undefined, 3); }
        olay('yunDevZipla', { bas: !!o.bas });
      }
    });
    DEV.cisimler.push(nesne('k15CicekZipla', 0, ZEMIN - 60 + 16, { x: DEV.x - 62, w: 120, guc: 1160 }));                // alt yaprak: yaylı basamak
    DEV.cisimler.push(nesne('k15CicekZipla', 0, ZEMIN - DEV.boy - 72 + 16, { x: DEV.x, w: 180, guc: 860, bas: true }));   // ponpon baş: trambolin
  }

  // Test kancası (yalnız deneme için): durum okuma
  window.CICEK15 = {
    get cicekler() { return CICEKLER; }, get arka() { return ARKA; }, get ilmekler() { return ILMEKLER; }, get dev() { return DEV; },
    get ritim() { return R; }, get bilbo() { return BIL; }, get babaanne() { return BA; }, get olay() { return OLAYLAR; },
    get kuslar() { return KUS.filter(k => k.on).length; }, get sac() { return SAC.t; }, get uret() { return isitI + '/' + ISIT.length; },
    ilmekOr: i => ilmekDokun(ILMEKLER[i]), ilmekDokun: i => ilmekDokun(ILMEKLER[i]), cicekAc: i => tamAc(CICEKLER[i], 2, 1), patlat: x => patlat(x)
  };
})();
