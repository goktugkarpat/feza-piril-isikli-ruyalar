/* final15.js — Bölüm 15 "Babaannemin Yün Ülkesi": Durak 10, Battaniye Tepesi finali (sütun 1900–2040; yıldızlı gece).
   Rüyanın duygusal doruğu (~60 sn):
     1. Tepede yassı bir yumak-minder ve Babaanne'nin neredeyse bitmiş tığ battaniyesi havada dalgalanarak süzülür: 4×3 granny kare,
        7'si BOŞ (püsküllü, köşeleri ponponlu). Kareler yolda toplanan renklerden (V15.renkler, V15.balon; azsa sıcak varsayılanlar);
        her karenin ortasında gerçek minik bir yumak, ponpon ya da düğme durur (hatıra kimliği). Dördü boşlukların çevresinde süzülür,
        üçünü ötekiler getirir: biri Bilbo'nun ağzında (sağdan), biri peşteki bir kuzunun sırtında (soldan; kuzu yoksa Babaanne sepetten
        atar), biri Pırıl'la gökten iner. Bekleyenler sırayla "beni seç" der gibi ezilip uzayarak zıplar.
     2. Feza bir kareye dokunur (kare kıkırdar) ya da sürükleyip bırakır (peşinden gökkuşağı ip izi) → kare en yakın boş yere "pıt" diye
        oturur (yanlış yok), battaniye dalgalanır, kenarında tığ "tik-tik-tik" dolanır ('yunKareDikis'). Boş yere dokunursa en yakın kare
        oraya uçar. Yardım: 8 sn ilerleme olmazsa Babaanne bir kareyi kendisi yerleştirir, sonra 5 sn'de bir; 40 sn'den sonra kalanları
        .9 sn arayla (asla takılma yok).
     3. Hepsi dolunca battaniye sallanır, püsküller ve köşe ponponları sıçrar; Babaanne son ilmeği atar. Sonra kesintisiz sinematik an
        (dokunma gerekmez): Feza mindere yürür, oturur, uzanır; Pırıl koluna sokulur; Babaanne battaniyeyi alıp Feza'nın üstüne ÖRTER
        ('ort'), yanında eğilip sarılır ('saril'); Bilbo ayak ucuna kıvrılıp uyur; peşteki kuzular çevrede kıvrılır. Gökte yıldızlar
        birer birer yanar, yün iple birleşip kısa bir an BÜYÜK BİR KALP olur. Feza'nın gözleri kapanır.
        İzlerken dokunulabilir (hepsi isteğe bağlı): battaniye altındaki Bilbo kabartısı (kuyruk sallanır, boğuk "hav"; tepki merdiveni),
        uyuyan Bilbo, yıldızlar (çocuğun yün ipten takımyıldızı; 21–25 sn'deki kalp ipi çocuğun ilk yıldızından başlar), Babaanne (Pırıl
        iyi geceler öpücüğünü öğretir: Feza'nın öpücüğü uçar, Babaanne karşılık verir), hatıra yumağı / Feza (Babaanne hatıraya öpücük üfler).
     4. Bitiş: V15.final = true (sinematik başlarken) ve OLAY.emit('yunFinalBitti') (bolum15.js → omFinalPlanla(2) → sabah; RAF'ın işi).
   SES15 (bu turda eklenen Pırıl cümleleri; kayıt gelene dek sessizce geçilir):
     p_yn_final_getir  "Bilbo da bir kare getirdi!"
     p_yn_final_opucuk "Babaanneye öpücük gönder. Ona dokun!"
     p_yn_final_yildiz "Yıldızlara dokun, iple birleştir!"
   Olaylar (müzik/ses/kuzu sahipleri dinleyebilir): 'yunBattaniyeBasla', 'yunKareOturdu' {x,y,kalan,renk}, 'yunKareDikis' {x,y},
   'yunBattaniyeTamam', 'yunFinalBasla' {x,y}, 'yunFinalAn' {an}, 'yunHatiraOpucugu' {nakis (kimlik: yumak|ponpon|dugme), renk},
   'yunFinalBitti'.
   Babaanne BABAANNE15.devral('final') ile devralınır ve burada babaanne15Ciz ile çizilir (Bilbo da sinemada); ikisi de
   dn15KarakterCiz (gece tonu + kenar ışığı; yoksa doğrudan) ile. Sinematikte P.ucus = bu durak: Feza'yı ve Pırıl'ı (feza.js/piril.js
   çizmez) fezaCizPoz / pirilCizPoz ile burada çizeriz.
   Performans: granny kareler, battaniye bileşik tuvali (yalnız kare oturunca yeniden), kenar dantel, minder, yığın, püskül, kalp,
   düğme, ışık lekeleri bir kez önbelleğe; Feza finale yaklaşırken karede en çok bir iş olarak ısıtılır. Karede yalnız drawImage ve
   basit yol (battaniye 12 eğik dikey dilimle dalgalanır); gradyan, yeni nesne, renk dizesi birleştirme yok; parçacıklar sabit havuz. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const PI2 = Math.PI * 2;
  const ke = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const yum = v => { v = ke(v); return v * v * (3 - 2 * v); };
  const arasi = (t, a, b) => yum((t - a) / (b - a));
  const kar = (a, b, k) => a + (b - a) * k;
  const geriEsne = v => { if (!(v < 1)) return 1; if (!(v > 0)) return 0; const w = v - 1; return 1 + 2.70158 * w * w * w + 1.70158 * w * w; };   // "pıt"
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };   // tekrarlanabilir "rastgele" (önbellek üretimi)
  const ruz = t => window.YD15 ? YD15.ruzgar(t) : 0.5 * Math.sin(t * 0.37) + 0.5 * Math.sin(t * 0.13 + 1);   // ortak rüzgâr

  // ── yerleşim (dünya birimi; zemin y = 720) ──
  const C0 = 1990;
  const FX = C0 * T + T / 2;          // minderin ortası = Feza'nın uzanacağı yer
  const ZY = 720;
  const MINDER_H = 24;                // minderin üst yüzeyi ZY - 24
  const FY = ZY - MINDER_H + 2;       // Feza'nın yattığı nokta (poposunun altı)
  const BX = FX - 6, BY = ZY - 212;   // havadaki battaniyenin ortası
  const K = 44;                       // bir granny karenin kenarı
  const SUT = 4, SAT = 3;             // battaniye 4×3 kare
  const BOS_SIRA = [1, 3, 4, 6, 8, 9, 11];   // boş kareler (Feza'nın dolduracağı); Babaanne'ninkiler 0, 2, 5, 7, 10
  const BAX = FX - 104;               // Babaanne'nin örterken / sarılırken durduğu yer (Feza'nın başı tarafı, arkada)
  const BILBO_X = FX + 100;           // Bilbo'nun kıvrılacağı yer (ayak ucu)
  const FENER_X = FX + 222;           // küçük sıcak fener (yastık yığınının üstünde)
  const YIGIN_X = FX + 205;           // minderin sağında yumuşak ponpon-yastık yığını: Feza buraya varınca minderin yanına döner
  const DUR_X = FX + 64;              // Feza'nın sağa gidebileceği en uç nokta (yığının önü)
  const HX = FX + 10, HY = ZY - 318;  // yıldız kalbinin ortası
  const BASLA_X = 1893 * T;           // Feza buraya gelince etkinlik başlar
  const BW = SUT * K + 18, BH = SAT * K + 18, BP = 10;   // battaniye (kenar dantel dahil) ve önbellek tuvalinin payı

  // Babaanne'nin battaniyedeki kendi kareleri (sıcak, yumuşak tonlar) ve Feza'nın kareleri için varsayılanlar
  const BA_RENK = ['#f3e2c6', '#a8d3b4', '#f2a9b8', '#bcaae6', '#f3cf7c', '#f6b994', '#9fcbe9'];
  const VARSAYILAN = ['#ff8fa8', '#6fcfba', '#ffc457', '#a98ff0', '#ff9a66', '#7cc0f2', '#9ad46a'];
  const KIMLIK = ['yumak', 'ponpon', 'dugme'];                       // karenin ortasındaki gerçek minik nesne (hatıra kimliği)
  const IKON_RENK = ['#fff1d6', '#ff9fb8', '#ffd36a', '#8fd0ff', '#b9a0f2'];
  // Kareler havada: boşlukların yanında, battaniyenin iki yanında ve üstünde süzülür (son üçünü Bilbo, kuzu ve Pırıl getirir)
  const BEKLE_YER = [[-168, -46], [-150, 62], [8, -126], [152, 58], [166, -50], [-98, -116], [110, -112]];
  const GETIREN = [null, null, null, null, 'bilbo', 'kuzu', 'piril'];
  const GETIR_T = { bilbo: 1.0, kuzu: 2.8, piril: 4.6 };            // etkinliğin kaçıncı saniyesinde getirilen kare yerine zıplar
  const GOKKUSAGI = ['#ff7b8f', '#ffa65c', '#ffd65a', '#7fd47a', '#5cc6e8', '#8f8cf0', '#d58ff0'];
  const KOSE_RENK = ['#f7b3c7', '#b9a8e6', '#9fd8c4', '#f8d987'];
  const YIGIN = [[-48, -24, 26, '#b9a8e6'], [48, -24, 26, '#9fd8c4'], [0, -28, 30, '#f6b3c8'], [-22, -62, 22, '#f8d987'], [26, -60, 22, '#f6bd98']];

  // ════════════════ renk yardımcıları (yalnız önbellek üretiminde) ════════════════
  function hexOk(r) { return typeof r === 'string' && /^#[0-9a-f]{6}$/i.test(r); }
  function hexRgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function karisim(a, b, k) {
    const A = hexRgb(a), B = hexRgb(b);
    const f = i => Math.round(A[i] + (B[i] - A[i]) * k).toString(16).padStart(2, '0');
    return '#' + f(0) + f(1) + f(2);
  }
  function ikonRenk(renk) {   // karenin rengine en çok zıt düşen minik nesne rengi
    const A = hexRgb(renk); let en = IKON_RENK[0], ed = -1;
    for (const r of IKON_RENK) { const B = hexRgb(r), d = Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) * 1.2 + Math.abs(A[2] - B[2]); if (d > ed) { ed = d; en = r; } }
    return en;
  }

  // ════════════════ önbellek tuvalleri ════════════════
  const OB_K = 3;
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w * OB_K)); c.height = Math.max(2, Math.ceil(h * OB_K)); return c; }
  const KARE_OB = {};   // renk + kimlik → tuval

  function yuvarlakKutu(x, x0, y0, w, h, r) {
    x.beginPath(); x.moveTo(x0 + r, y0); x.lineTo(x0 + w - r, y0); x.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    x.lineTo(x0 + w, y0 + h - r); x.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); x.lineTo(x0 + r, y0 + h);
    x.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); x.lineTo(x0, y0 + r); x.quadraticCurveTo(x0, y0, x0 + r, y0); x.closePath();
  }
  function golgeOval(x, cx, cy, rx, ry, a) {   // yumuşak yer gölgesi (yalnız önbellekte)
    x.save(); x.translate(cx, cy); x.scale(1, ry / rx);
    const gr = x.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, 'rgba(30,14,48,' + a + ')'); gr.addColorStop(0.6, 'rgba(30,14,48,' + (a * 0.45) + ')'); gr.addColorStop(1, 'rgba(30,14,48,0)');
    x.fillStyle = gr; x.beginPath(); x.arc(0, 0, rx, 0, PI2); x.fill(); x.restore();
  }

  // ── yün çubukları: her çubuk koyu kenar + orta ton + ince açık orta çizgi (yuvarlak iplik okunur); melanj için üç yakın ton ──
  function yolCiz(x, yol, grp, toh) {   // grp −1: hepsi; 0..2: yalnız o tona düşen kümeler (üçer çubuk)
    x.beginPath();
    for (let i = 0, n = 0; i < yol.length; i += 4, n++) {
      if (grp >= 0) { const h = hash(Math.floor(n / 3) * 7.31 + toh * 1.7), g2 = h < 0.72 ? 0 : h < 0.86 ? 1 : 2; if (g2 !== grp) continue; }
      x.moveTo(yol[i], yol[i + 1]); x.lineTo(yol[i + 2], yol[i + 3]);
    }
  }
  function turCiz(x, yol, renk, w, toh) {
    const tonlar = [renk, karisim(renk, '#ffffff', 0.12), karisim(renk, '#2e1c3c', 0.09)];
    x.lineCap = 'round';
    x.strokeStyle = karisim(renk, '#2e1c3c', 0.42); x.lineWidth = w * 1.42; x.globalAlpha = 0.85; yolCiz(x, yol, -1, toh); x.stroke();
    x.globalAlpha = 1; x.lineWidth = w;
    for (let t = 0; t < 3; t++) { x.strokeStyle = tonlar[t]; yolCiz(x, yol, t, toh); x.stroke(); }
    x.strokeStyle = karisim(renk, '#ffffff', 0.5); x.lineWidth = w * 0.3; x.globalAlpha = 0.55; yolCiz(x, yol, -1, toh); x.stroke();
    x.globalAlpha = 1;
  }
  // Bir granny turunun çubukları: kare halka (yarı boy h), kenar başına m küme × 3 çubuk; köşelerde tığ deliği kalır
  function turYol(h, m, boy, ara) {
    const yol = [], ls = 2 * h - 2.4, cw = (ls - (m - 1) * ara) / m, pa = cw / 3;
    const CA = [1, 0, -1, 0], SA = [0, 1, 0, -1];   // kenarın 90°'lik dönüşü
    for (let s = 0; s < 4; s++) for (let k = 0; k < m; k++) for (let p = 0; p < 3; p++) {
      const tt = -ls / 2 + k * (cw + ara) + (p + 0.5) * pa, yay = (p - 1) * 0.1;   // kümenin çubukları hafif yelpaze
      const x0 = tt - yay * boy * 0.5, y0 = h - boy / 2, x1 = tt + yay * boy * 0.5, y1 = h + boy / 2;
      yol.push(x0 * CA[s] - y0 * SA[s], x0 * SA[s] + y0 * CA[s], x1 * CA[s] - y1 * SA[s], x1 * SA[s] + y1 * CA[s]);
    }
    return yol;
  }

  // ── karenin ortasındaki gerçek minik nesne: yumak / ponpon / düğme (YD15 yoksa yumuşak yedek) ──
  const KIM_O = { don: 0, lod: 'k', uc: 0.8, ucFaz: 1.7, hale: 1 };
  function kimlikCiz(c, kim, x, y, r, renk, don, lod) {
    if (kim === 'dugme') { const im = dugmeResmi(renk); c.save(); c.translate(x, y); if (don) c.rotate(don); c.drawImage(im, -r * 1.12, -r * 1.12, r * 2.24, r * 2.24); c.restore(); return; }
    const Y = window.YD15;
    if (Y) {
      try {
        KIM_O.don = don || 0; KIM_O.lod = lod || 'k';
        if (kim === 'ponpon') Y.ponpon(c, x, y, r, renk, KIM_O); else Y.yumak(c, x, y, r, renk, KIM_O);
        return;
      } catch (e) { /* yedek çizime düş */ }
    }
    c.fillStyle = karisim(renk, '#2e1c3c', 0.3); c.beginPath(); c.arc(x, y, r, 0, PI2); c.fill();
    c.fillStyle = renk; c.beginPath(); c.arc(x + r * 0.08, y - r * 0.1, r * 0.86, 0, PI2); c.fill();
    c.strokeStyle = karisim(renk, '#ffffff', 0.45); c.lineWidth = Math.max(0.5, r * 0.12); c.lineCap = 'round';
    for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x, y, r * 0.8, r * (0.25 + i * 0.2), -0.8 + i * 1.1, 0.2, 2.6); c.stroke(); }
  }
  function dugmeResmi(renk) {   // tahta-pastel düğme: kalın kenar, hafif çukur orta, dört delik, deliklerden geçen krem iplik çarpısı
    const ad = 'd' + renk;
    if (KARE_OB[ad]) return KARE_OB[ad];
    const c = tuval(20, 20), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(10, 10);
    const koyu = karisim(renk, '#2e1c3c', 0.45), cukur = karisim(renk, '#2e1c3c', 0.12);
    const daire = (px, py, r) => { x.beginPath(); x.arc(px, py, r, 0, PI2); x.fill(); };
    x.fillStyle = 'rgba(30,18,48,0.28)'; daire(0.6, 1.3, 9);
    x.fillStyle = koyu; daire(0, 0, 9);
    x.fillStyle = renk; daire(-0.2, -0.3, 8.1);
    x.fillStyle = cukur; daire(0, 0, 5.4);
    x.strokeStyle = karisim(renk, '#ffffff', 0.45); x.lineWidth = 1.2; x.globalAlpha = 0.6; x.lineCap = 'round';
    x.beginPath(); x.arc(0, 0, 7.2, -1.4, -0.15); x.stroke(); x.globalAlpha = 1;   // sağ üstte mat kenar ışığı
    x.fillStyle = '#3a2448';
    for (const [px, py] of [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]]) daire(px, py, 1.15);
    turCiz(x, [-2.1, -2.1, 2.1, 2.1, 2.1, -2.1, -2.1, 2.1], '#f8ead2', 1.05, 4);
    return (KARE_OB[ad] = c);
  }

  // ════════════════ tığ işi granny kare ════════════════
  // Ortada halka (Feza'nın karelerinde minik nesne), üç düz renkli tur, en dışta kareleri birleştiren krem tur.
  // Turlar üçlü çubuk kümelerinden; aralarda tığın delikleri koyu görünür. Işık sağ üstten (mat; parlak benek yok).
  function kareCiz(renk, kim) {
    const ad = kim ? renk + kim : renk;
    if (KARE_OB[ad]) return KARE_OB[ad];
    const P = 6, w = K + P * 2, c = tuval(w, w), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(w / 2, w / 2);
    const h = K / 2, toh = parseInt(renk.slice(1), 16) % 97;
    x.fillStyle = 'rgba(30,18,48,0.3)'; yuvarlakKutu(x, -h + 0.8, -h + 2.2, K, K, 8); x.fill();          // yumuşak alt gölge
    x.fillStyle = karisim(renk, '#2e1c3c', 0.55); yuvarlakKutu(x, -h, -h, K, K, 8); x.fill();            // delikler (koyu taban)
    // orta halka: dört küme, sihirli halkanın deliği ortada
    const orta = [];
    for (let k = 0; k < 4; k++) for (let p = 0; p < 3; p++) {
      const a = k * Math.PI / 2 + Math.PI / 4 + (p - 1) * 0.36;
      orta.push(Math.cos(a) * 1.7, Math.sin(a) * 1.7, Math.cos(a) * 5.1, Math.sin(a) * 5.1);
    }
    turCiz(x, orta, kim ? karisim(renk, '#fff8ee', 0.3) : '#fff2dc', 1.85, toh);
    turCiz(x, turYol(8.4, 2, 3.6, 1.3), karisim(renk, '#fff8ee', 0.3), 1.9, toh + 1);
    turCiz(x, turYol(12.8, 3, 3.8, 1.3), renk, 1.9, toh + 2);
    turCiz(x, turYol(17.0, 4, 3.8, 1.3), karisim(renk, '#3a2448', 0.1), 1.9, toh + 3);
    turCiz(x, turYol(20.4, 8, 2.6, 0.25), '#f4e6cf', 1.5, toh + 4);                                     // krem kenar turu
    // ışık sağ üstten, alt-solda gölge + alt kenarda ortam kapanması
    x.globalCompositeOperation = 'source-atop';
    const gr = x.createLinearGradient(h * 0.7, -h * 0.9, -h * 0.6, h);
    gr.addColorStop(0, 'rgba(255,248,232,0.2)'); gr.addColorStop(0.45, 'rgba(255,248,232,0)'); gr.addColorStop(1, 'rgba(46,24,64,0.2)');
    x.fillStyle = gr; x.fillRect(-h - 2, -h - 2, K + 4, K + 4);
    x.globalCompositeOperation = 'source-over';
    if (kim) {   // gerçek minik nesne (önbellekte; YD15 resmi önce eşzamanlı üretilir ki yedek görüntü önbelleğe girmesin)
      const ir = ikonRenk(renk), Y = window.YD15;
      try { if (Y && kim === 'ponpon') Y.ponponResmi(ir, 'k'); else if (Y && kim === 'yumak') Y.yumakResmi(ir, 'k', 0); } catch (e) { /* yedek */ }
      x.fillStyle = 'rgba(30,18,48,0.25)'; x.beginPath(); x.ellipse(0.5, 5.4, 6, 2, 0, 0, PI2); x.fill();
      kimlikCiz(x, kim, 0, -0.3, 6.4, ir, 0, 'k');
    }
    return (KARE_OB[ad] = c);
  }
  function kareYap(x, renk, kim, cx, cy, olc, aci) {   // kareyi (cx,cy) ortasına çiz
    const c = kareCiz(renk, kim), w = (K + 12) * olc;
    if (aci) { x.save(); x.translate(cx, cy); x.rotate(aci); x.drawImage(c, -w / 2, -w / 2, w, w); x.restore(); }
    else x.drawImage(c, cx - w / 2, cy - w / 2, w, w);
  }

  // ── battaniyenin kenarı: dışta deniz kabuğu dantel (5 çubuklu yelpazeler), içte iki sıra kısa krem çubuk ──
  function kenarCiz() {
    const W = BW, H = BH, c = tuval(W + BP * 2, H + BP * 2), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(BP + W / 2, BP + H / 2);
    const iw = SUT * K / 2, ih = SAT * K / 2;
    x.fillStyle = 'rgba(25,15,45,0.24)'; yuvarlakKutu(x, -W / 2 + 1, -H / 2 + 4, W, H, 13); x.fill();
    const kab = [];
    const kabuk = (cx, cy, nx, ny) => { const a0 = Math.atan2(ny, nx); for (let p = 0; p < 5; p++) { const a = a0 + (p - 2) * 0.42; kab.push(cx, cy, cx + Math.cos(a) * 5.4, cy + Math.sin(a) * 5.4); } };
    for (let px = -W / 2 + 13; px <= W / 2 - 12; px += 10.6) { kabuk(px, -H / 2 + 1.8, 0, -1); kabuk(px, H / 2 - 1.8, 0, 1); }
    for (let py = -H / 2 + 13; py <= H / 2 - 12; py += 10.6) { kabuk(-W / 2 + 1.8, py, -1, 0); kabuk(W / 2 - 1.8, py, 1, 0); }
    turCiz(x, kab, '#f2e3cb', 1.45, 3);
    x.fillStyle = '#c9ae92'; yuvarlakKutu(x, -W / 2, -H / 2, W, H, 13); x.fill();
    x.fillStyle = '#efdfc5'; yuvarlakKutu(x, -W / 2 + 1.2, -H / 2 + 1, W - 2.4, H - 2.6, 12); x.fill();
    const sira = [];
    for (const d of [2.4, 6.4]) {
      for (let px = -iw - 3; px <= iw + 3; px += 2.3) { sira.push(px, -ih - d - 1.5, px, -ih - d + 1.5, px, ih + d - 1.5, px, ih + d + 1.5); }
      for (let py = -ih - 1; py <= ih + 1; py += 2.3) { sira.push(-iw - d - 1.5, py, -iw - d + 1.5, py, iw + d - 1.5, py, iw + d + 1.5, py); }
    }
    turCiz(x, sira, '#f4e6cf', 1.35, 5);
    // kareler arası birleştirme (krem) ve hafif alt-sol gölge
    x.fillStyle = 'rgba(70,40,80,0.10)'; yuvarlakKutu(x, -iw, -ih + 1, iw * 2, ih * 2, 6); x.fill();
    return { c, w: W + BP * 2, h: H + BP * 2 };
  }
  // ── battaniye bileşik tuvali: kenar + oturmuş kareler + boş yerlerin çukurları. Yalnız bir kare oturunca yeniden çizilir. ──
  let BIL = null, bilKirli = true;
  function bilesikYap() {
    if (!OB.kenar) OB.kenar = kenarCiz();
    if (!BIL) BIL = tuval(BW + BP * 2, BH + BP * 2);
    const x = BIL.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, BIL.width, BIL.height);
    x.setTransform(OB_K, 0, 0, OB_K, (BP + BW / 2) * OB_K, (BP + BH / 2) * OB_K);
    const kn = OB.kenar; x.drawImage(kn.c, -kn.w / 2, -kn.h / 2, kn.w, kn.h);
    for (const s of S15.slotlar) {
      if (s.renk) { const w = K + 12; x.drawImage(kareCiz(s.renk, s.kimlik), s.sx - w / 2, s.sy - w / 2, w, w); }
      else {   // boş yer: koyu yumuşak çukur (sıcak ışık ipucu karede çizilir)
        x.fillStyle = 'rgba(52,36,84,0.58)'; yuvarlakKutu(x, s.sx - K / 2 + 2, s.sy - K / 2 + 2, K - 4, K - 4, 9); x.fill();
        x.fillStyle = 'rgba(20,10,40,0.22)'; yuvarlakKutu(x, s.sx - K / 2 + 3, s.sy - K / 2 + 2, K - 6, 6, 4); x.fill();
      }
    }
    bilKirli = false;
  }

  function isikCiz(r, g2, b) {   // yumuşak ışık lekesi (radyal; bir kez)
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, `rgba(${r},${g2},${b},0.9)`); gr.addColorStop(0.35, `rgba(${r},${g2},${b},0.4)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return c;
  }
  // ── Minder: yassı bir yumak. Gövde + dört çapraz sarım kuşağı (melanj iplikler) + lif hâlesi + gevşek uç; ışık sağ üstten ──
  function minderCiz() {
    const W = 200, H = 48, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K);
    const cx = W / 2, cy = H - 19, A = 88, B = 17, renk = '#e58fb6';
    const koyu = '#a9577f', acik = '#fbd3e5', lif = '#fff0f6', tonlar = [renk, '#ee9fc4', '#d97eab'];
    golgeOval(x, cx, H - 3.5, 95, 6, 0.34);
    x.save(); x.beginPath(); x.ellipse(cx, cy, A, B, 0, 0, PI2); x.clip();
    x.fillStyle = '#c96f9b'; x.fillRect(cx - A, cy - B, A * 2, B * 2);
    const KUSAK = [-0.32, 1.22, 0.18, 2.05];
    for (let b = 0; b < KUSAK.length; b++) {
      const f = KUSAK[b], ca = Math.cos(f), sa = Math.sin(f), yon = b % 2 ? -1 : 1;
      const n = Math.max(9, Math.min(46, Math.round(2 * Math.hypot(A * sa, B * ca) / 3.3)));
      const seritler = [];
      for (let i = 0; i < n; i++) {
        const d = -0.96 + 1.92 * (i + 0.5) / n, L = Math.sqrt(1 - d * d), bow = 0.16 * L * yon, s = [];
        for (let j = 0; j <= 12; j++) {
          const xp = -L + 2 * L * j / 12, yp = d + bow * (1 - (xp / L) * (xp / L));
          s.push(cx + A * (xp * ca - yp * sa), cy + B * (xp * sa + yp * ca));
        }
        seritler.push(s);
      }
      const yolla = grp => { x.beginPath(); for (let i = 0; i < seritler.length; i++) { if (grp >= 0 && (hash(b * 31 + i * 7.7) < 0.7 ? 0 : hash(b + i * 3.1) < 0.5 ? 1 : 2) !== grp) continue; const s = seritler[i]; x.moveTo(s[0], s[1]); for (let j = 2; j < s.length; j += 2) x.lineTo(s[j], s[j + 1]); } };
      x.lineCap = 'round'; x.lineJoin = 'round';
      x.strokeStyle = koyu; x.lineWidth = 3.1; x.globalAlpha = 0.75; yolla(-1); x.stroke(); x.globalAlpha = 1;
      x.lineWidth = 2.2; for (let t = 0; t < 3; t++) { x.strokeStyle = tonlar[t]; yolla(t); x.stroke(); }
      x.strokeStyle = acik; x.lineWidth = 0.6; x.globalAlpha = 0.6; yolla(-1); x.stroke(); x.globalAlpha = 1;
    }
    const gr = x.createLinearGradient(cx + A * 0.4, cy - B, cx - A * 0.3, cy + B);
    gr.addColorStop(0, 'rgba(255,240,248,0.26)'); gr.addColorStop(0.5, 'rgba(255,240,248,0)'); gr.addColorStop(1, 'rgba(70,24,60,0.32)');
    x.fillStyle = gr; x.fillRect(cx - A, cy - B, A * 2, B * 2);
    x.restore();
    // lif hâlesi: siluetin dışına taşan kısa kıvrık lifler (ışık alan sağ üstte daha açık)
    x.lineCap = 'round'; x.lineWidth = 0.5;
    for (let i = 0; i < 180; i++) {
      const a = hash(i * 1.37) * PI2, ex = cx + Math.cos(a) * A, ey = cy + Math.sin(a) * B;
      const nx = Math.cos(a) * B, ny = Math.sin(a) * A, nl = Math.hypot(nx, ny), ux = nx / nl, uy = ny / nl;
      const boy = 1.4 + hash(i * 2.9) * 2.6, isik = ux * 0.62 - uy * 0.78 > 0.2, kv = (hash(i * 7.3) - 0.5) * 2;
      x.strokeStyle = isik ? lif : acik; x.globalAlpha = (isik ? 0.6 : 0.3) * (0.5 + hash(i * 5.1) * 0.5);
      const bx = ex - ux, by = ey - uy;
      x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + ux * boy * 0.6 - uy * kv, by + uy * boy * 0.6 + ux * kv, bx + ux * boy - uy * kv * 0.5, by + uy * boy + ux * kv * 0.5); x.stroke();
    }
    x.globalAlpha = 1;
    // gevşek uç: sağ önde sarımın altından çıkıp yere kıvrılan kısa ip
    x.beginPath(); x.moveTo(cx + A * 0.6, cy + B * 0.72); x.quadraticCurveTo(cx + A * 0.72, H - 2, cx + A * 0.86, H - 4.5);
    x.strokeStyle = koyu; x.lineWidth = 3; x.stroke(); x.strokeStyle = renk; x.lineWidth = 2.1; x.stroke();
    x.strokeStyle = acik; x.lineWidth = 0.6; x.globalAlpha = 0.7; x.stroke(); x.globalAlpha = 1;
    return { c, w: W, h: H };
  }
  // Küçük sıcak fener (yere konmuş): koyu çerçeve, sıcak cam, tutamak
  function fenerCiz() {
    const W = 34, H = 52, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 2);
    x.fillStyle = 'rgba(20,10,40,0.35)'; x.beginPath(); x.ellipse(0, 0, 13, 3, 0, 0, PI2); x.fill();
    x.fillStyle = '#6b4a3a'; yuvarlakKutu(x, -11, -6, 22, 6, 2); x.fill();
    x.fillStyle = '#ffd98a'; yuvarlakKutu(x, -9, -30, 18, 25, 5); x.fill();
    x.fillStyle = '#fff3c8'; x.beginPath(); x.ellipse(0, -17, 5, 8, 0, 0, PI2); x.fill();
    x.strokeStyle = '#6b4a3a'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -30); x.lineTo(0, -5); x.stroke();
    x.fillStyle = '#6b4a3a'; yuvarlakKutu(x, -10, -35, 20, 6, 3); x.fill();
    x.lineWidth = 2; x.beginPath(); x.arc(0, -38, 6, Math.PI, 0); x.stroke();
    return { c, w: W, h: H };
  }
  function yildizCiz() {   // sıcak beyaz yıldız: parıltılı nokta + dört ince ışın
    const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
    const gr = x.createRadialGradient(48, 48, 0, 48, 48, 48);
    gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(0.12, 'rgba(255,240,200,0.9)'); gr.addColorStop(0.35, 'rgba(255,215,170,0.22)'); gr.addColorStop(1, 'rgba(255,200,160,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 96, 96);
    x.fillStyle = 'rgba(255,248,225,0.85)';
    x.beginPath(); x.moveTo(48, 14); x.quadraticCurveTo(51, 45, 82, 48); x.quadraticCurveTo(51, 51, 48, 82); x.quadraticCurveTo(45, 51, 14, 48); x.quadraticCurveTo(45, 45, 48, 14); x.fill();
    return c;
  }
  // Kıvrılmış uyuyan kuzu (kuzu durağı kendi kuzularını çizmiyorsa yedek)
  function kuzuCiz() {
    const W = 60, H = 40, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 3);
    x.fillStyle = 'rgba(20,10,40,0.28)'; x.beginPath(); x.ellipse(0, 1, 24, 4, 0, 0, PI2); x.fill();
    x.fillStyle = '#e6e0f0';
    for (const [px, py, r] of [[-12, -10, 10], [0, -14, 12], [12, -10, 10], [-4, -6, 10], [8, -6, 9]]) { x.beginPath(); x.arc(px, py, r, 0, PI2); x.fill(); }
    x.fillStyle = '#fbf8ff';
    for (const [px, py, r] of [[-12, -12, 8], [0, -16, 10], [12, -12, 8]]) { x.beginPath(); x.arc(px, py, r, 0, PI2); x.fill(); }
    x.fillStyle = '#f3d9cc'; x.beginPath(); x.ellipse(17, -7, 8, 6.5, 0.3, 0, PI2); x.fill();
    x.fillStyle = '#e8c3b4'; x.beginPath(); x.ellipse(11, -11, 4, 2.4, -0.6, 0, PI2); x.fill();
    x.strokeStyle = '#6a4a50'; x.lineWidth = 1.2; x.lineCap = 'round'; x.beginPath(); x.arc(18, -8, 2.2, 0.2, 2.9); x.stroke();
    x.fillStyle = 'rgba(240,140,150,0.45)'; x.beginPath(); x.arc(21, -5.5, 1.8, 0, PI2); x.fill();
    return { c, w: W, h: H };
  }
  // Ponpon-yastık yığını: iri, tombul, pastel YD15 ponponları (minderin sağında; yolun sonu yumuşak). Mat; parlak benek yok.
  function yiginCiz() {
    const W = 170, H = 96, c = tuval(W, H), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(W / 2, H - 3);
    golgeOval(x, 0, 0, 82, 7, 0.32);
    const Y = window.YD15;
    for (const [px, py, r, renk] of YIGIN) {
      x.fillStyle = 'rgba(40,20,60,0.15)'; x.beginPath(); x.ellipse(px + 2, py + r * 0.55, r * 0.95, r * 0.5, 0, 0, PI2); x.fill();   // temas gölgesi
      if (Y) { try { Y.ponponResmi(renk, 'o'); Y.ponpon(x, px, py, r, renk, { lod: 'o' }); continue; } catch (e) { /* yedek */ } }
      x.fillStyle = karisim(renk, '#3a2448', 0.25); x.beginPath(); x.arc(px, py + 1.5, r, 0, PI2); x.fill();
      x.fillStyle = renk; x.beginPath(); x.arc(px + 1, py - 0.5, r - 1.5, 0, PI2); x.fill();
      x.strokeStyle = karisim(renk, '#ffffff', 0.35); x.lineWidth = 1.2; x.lineCap = 'round';
      for (let k = 0; k < 24; k++) { const a = hash(k * 3.3 + r) * PI2, rr = r * (0.3 + hash(k * 1.9) * 0.6); x.beginPath(); x.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); x.lineTo(px + Math.cos(a) * (rr + 3), py + Math.sin(a) * (rr + 3)); x.stroke(); }
    }
    return { c, w: W, h: H };
  }
  function puskulCiz() {   // tek püskül: tepede düğüm, altta yedi krem iplik; asılma noktası (8, 2)
    const c = tuval(16, 22), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(8, 2);
    const yol = [];
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.08; yol.push((i - 3) * 0.45, 4, Math.sin(a) * 14 + (i - 3) * 0.6, 4 + Math.cos(a) * 14.5); }
    turCiz(x, yol, '#f3e4cc', 1.25, 2);
    x.fillStyle = '#d9c3a3'; x.beginPath(); x.ellipse(0, 5.6, 2.6, 1.3, 0, 0, PI2); x.fill();   // bağ
    x.fillStyle = '#c9ae92'; x.beginPath(); x.arc(0, 2.2, 2.7, 0, PI2); x.fill();
    x.fillStyle = '#f2e3cb'; x.beginPath(); x.arc(-0.2, 1.9, 2.15, 0, PI2); x.fill();
    return c;
  }
  function kalpCiz() {   // yün kalp: pembe dolgu, içte çapraz sarım, kenarda bükümlü ip; merkez (20, 21)
    const c = tuval(40, 40), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.translate(20, 21);
    const yol = () => { x.beginPath(); x.moveTo(0, 13); x.bezierCurveTo(-21, 0, -12, -18, 0, -8); x.bezierCurveTo(12, -18, 21, 0, 0, 13); x.closePath(); };
    yol(); x.fillStyle = '#ff9ab8'; x.fill();
    x.save(); yol(); x.clip();
    const s = [];
    for (let i = -6; i <= 6; i++) s.push(-18, i * 3.2 - 9, 18, i * 3.2 + 9);
    turCiz(x, s, '#ffadc6', 1.5, 6);
    x.restore();
    yol(); x.lineJoin = 'round';
    x.strokeStyle = '#d65f86'; x.lineWidth = 3.2; x.stroke(); x.strokeStyle = '#ff8fb1'; x.lineWidth = 2.3; x.stroke();
    x.strokeStyle = '#ffe3ec'; x.lineWidth = 0.7; x.globalAlpha = 0.8; x.stroke(); x.globalAlpha = 1;
    return c;
  }
  function tigCiz() {   // tığ: ince lavanta çubuk, solda kanca; kanca ucu (3, 4)
    const c = tuval(24, 8), x = c.getContext('2d');
    x.scale(OB_K, OB_K); x.lineCap = 'round';
    x.strokeStyle = '#6c5490'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(4, 4); x.lineTo(22, 4); x.stroke();
    x.strokeStyle = '#c7b0ee'; x.lineWidth = 1.8; x.stroke();
    x.strokeStyle = '#efe6ff'; x.lineWidth = 0.5; x.beginPath(); x.moveTo(6, 3.6); x.lineTo(21, 3.6); x.stroke();
    x.fillStyle = '#a993d6'; x.beginPath(); x.ellipse(13.5, 4, 2.8, 1.6, 0, 0, PI2); x.fill();
    x.strokeStyle = '#6c5490'; x.lineWidth = 1.3; x.beginPath(); x.arc(3.6, 3.1, 1.3, 0.4, 3.7); x.stroke();
    return c;
  }

  const OB = {};
  const OB_ISLER = [
    ['isik', () => isikCiz(255, 214, 150)], ['sicak', () => isikCiz(255, 180, 120)], ['pembe', () => isikCiz(255, 160, 200)],
    ['yildiz', yildizCiz], ['fener', fenerCiz], ['kuzu', kuzuCiz], ['puskul', puskulCiz], ['kalp', kalpCiz], ['tig', tigCiz],
    ['kenar', kenarCiz], ['minder', minderCiz], ['yigin', yiginCiz]
  ];
  let obTamam = false;
  function obHazirla() {   // ısıtma yetişmediyse (ör. ?b15x ile ışınlanınca) eksikleri hemen üret
    if (obTamam) return;
    for (const it of OB_ISLER) if (!OB[it[0]]) OB[it[0]] = it[1]();
    obTamam = true;
  }
  // Isıtma kuyruğu: Feza finale yaklaşırken karede en çok bir önbellek işi (iPad'de takılma olmasın)
  const ISIT = [];
  let isitBasladi = false;
  function isitAdim() {
    if (!isitBasladi) {
      if (S15.asama === 'bekle' && !(P.x > (C0 - 330) * T)) return;
      isitBasladi = true;
      // YD15 resimleri dünyanın ortak kuyruğuna (dunya15: karede bir iş, sütun önceliği); yoksa bu kuyrukta
      const yd = (tur, renk, lod) => {
        if (window.YUN15 && typeof YUN15.isitIste === 'function') YUN15.isitIste(C0, [tur, renk, lod, 0]);
        else ISIT.push(() => { if (window.YD15) YD15.ponponResmi(renk, lod); });
      };
      for (const it of YIGIN) yd('ponpon', it[3], 'o');
      for (const r of KOSE_RENK) yd('ponpon', r, 'k');
      for (const it of OB_ISLER) ISIT.push(() => { if (!OB[it[0]]) OB[it[0]] = it[1](); });
      for (const r of BA_RENK) ISIT.push(() => kareCiz(r, ''));
    }
    if (ISIT.length) { const f = ISIT.shift(); try { f(); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.isit', e); } }
  }
  function resim(ob, x, yAlt, olc) { const w = ob.w * olc, h = ob.h * olc; g.drawImage(ob.c, x - w / 2, yAlt - h + 4 * olc, w, h); }

  // ════════════════ durum ════════════════
  const S15 = {
    asama: 'bekle',     // bekle → etkinlik → tamam → yuru → sinema → bitti
    t: 0, et: 0, sonIlerleme: 0, yardimSay: 0, tamamT: 0, ft: 0, yuruT: 0,
    slotlar: [], kareler: [], parla: 0, bob: 0,
    bsx: 0, bsy: 0, bsOlc: 1,         // battaniyenin o anki yeri/ölçeği
    ba: { x: 0, y: ZY, yon: 1, poz: 'dur', pozOnce: 'dur', gecis: 1, faz: 0, ifade: '' },
    piril: { x: 0, y: 0 }, bb: { x: 0 }, bilboSahip: false, kabarX: 0, sesler: {}, yildizlar: [], anlar: {},
    dalgaX: 0, dalgaT0: -9, sallaT0: -9,                          // battaniye dalgası: son oturan karenin yeri, sallanma anı
    cocuk: [], cocukT: [], cocukAX: [], cocukAY: [],             // çocuğun takımyıldızı (yıldız sırası, an, ipin başladığı yer)
    kabZ: 0, kabV: 0, kabSay: 0, kabSon: -9, kuyrukHiz: 1, burunT: -9, bbKuyrukT: -9, opucukHedef: 'ani'
  };
  window.FINAL15 = S15;   // test ve diğer modüller için salt okunur
  const PSK = { x: 0, v: 0 }, KPON = { x: 0, v: 0 };   // yaylar: püskül salınımı, köşe ponponlarının sıçraması

  function renkleriTopla() {
    const r = [];
    const ekle = v => { if (hexOk(v) && r.indexOf(v.toLowerCase()) < 0) r.push(v.toLowerCase()); };
    if (typeof V15 !== 'undefined' && V15) {
      if (Array.isArray(V15.renkler)) V15.renkler.forEach(ekle);
      if (Array.isArray(V15.balonRenk)) V15.balonRenk.forEach(ekle);
      if (typeof V15.balon === 'string') ekle(V15.balon);
      else if (Array.isArray(V15.balon)) V15.balon.forEach(ekle);
      if (hexOk(V15.yelekRenk)) ekle(V15.yelekRenk);
    }
    for (let i = 0; r.length < BOS_SIRA.length; i++) ekle(VARSAYILAN[i % VARSAYILAN.length]) || (i > 20 && r.push(VARSAYILAN[i % VARSAYILAN.length]));
    return r.slice(0, BOS_SIRA.length);
  }
  function kur() {
    S15.hatira = null; S15.hatiraRenk = null; S15.opucukT = -10; S15.opucukSay = 0;
    S15.slotlar.length = 0; S15.kareler.length = 0;
    S15.cocuk.length = 0; S15.cocukT.length = 0; S15.cocukAX.length = 0; S15.cocukAY.length = 0; S15.ipKur = 0;
    for (const q of KALPLER) q.on = false;
    for (let i = 0; i < SUT * SAT; i++) {
      const bos = BOS_SIRA.indexOf(i) >= 0;
      S15.slotlar.push({ i, sx: ((i % SUT) - (SUT - 1) / 2) * K, sy: (Math.floor(i / SUT) - (SAT - 1) / 2) * K,
        renk: bos ? null : BA_RENK[(i * 3) % BA_RENK.length], kimlik: '', bos, hedef: null, pop: 1, tigT: 9 });
    }
    bilKirli = true;
    S15.bsx = BX; S15.bsy = BY; S15.bsOlc = 1;
    // yıldız kalbi: kalp eğrisinin 14 noktası (üst ortadaki çukurdan başlayıp saat yönünde)
    S15.yildizlar.length = 0;
    // eğriyi sık örnekle, yıldızları eşit aralıkla seç (çukurda yığılma olmasın)
    let son = null;
    for (let k = 0; k < 120; k++) {
      const a = Math.PI + k / 120 * PI2, s = Math.sin(a);   // alt uçtan (kalbin sivri ucu) başlar
      const x = HX + 16 * s * s * s * 7.2, y = HY + 10 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 7.4;
      if (son && Math.hypot(x - son.x, y - son.y) < 56) continue;
      son = { x, y, faz: k * 0.37, dokunT: -9 }; S15.yildizlar.push(son);
    }
    const y0 = S15.yildizlar[0], yS = S15.yildizlar[S15.yildizlar.length - 1];
    if (S15.yildizlar.length > 3 && Math.hypot(y0.x - yS.x, y0.y - yS.y) < 40) S15.yildizlar.pop();
    // yıldızlar kalbin dibinden sırayla yansın (iki yana doğru): görüntü düzeni
    S15.ysira = S15.yildizlar.map((y, i) => i).sort((a, b) => S15.yildizlar[b].y - S15.yildizlar[a].y);
    S15.ipS0 = 0; S15.ipYon = 1;
  }
  // Renkler Feza finale yaklaşınca toplanır (yolda toplananlar gelsin; oyun başında toplamak hep varsayılanları verirdi)
  function kareleriHazirla() {
    if (S15.kareler.length) return;
    const r = renkleriTopla();
    for (let i = 0; i < BOS_SIRA.length; i++) {
      const k = { renk: r[i], kimlik: KIMLIK[i % KIMLIK.length], getiren: GETIREN[i], hx: BEKLE_YER[i][0], hy: BEKLE_YER[i][1],
        x: BX + BEKLE_YER[i][0], y: BY + BEKLE_YER[i][1], durum: GETIREN[i] ? 'gel' : 'bekle', gizli: !!GETIREN[i],
        tut: null, u: 0, ax: 0, ay: 0, slot: null, faz: i * 1.3, gir: 0, aci: 0, aci0: 0, kik: 0, ipA: 0, kimTasir: '',
        vx: 0, vy: 0, tx: 0, ty: 0, sq: 0, hop: 1, iz: [], izN: 0, izT: 0, izA: 0, onX: 0, onY: 0 };
      S15.kareler.push(k);
      ISIT.unshift(() => kareCiz(k.renk, k.kimlik));
    }
  }
  function slotXY(s) { return [S15.bsx + s.sx * S15.bsOlc, S15.bsy + s.sy * S15.bsOlc]; }
  function bosKalan() { let n = 0; for (const s of S15.slotlar) if (s.bos && !s.renk) n++; return n; }
  function enYakinBos(x, y) {
    let en = null, ed = 1e9;
    for (const s of S15.slotlar) {
      if (!s.bos || s.renk || s.hedef) continue;
      const [sx, sy] = slotXY(s), d = Math.hypot(sx - x, sy - y);
      if (d < ed) { ed = d; en = s; }
    }
    return en;
  }
  function ucur(k) {   // kare en yakın boş yere uçsun
    const s = enYakinBos(k.x, k.y);
    if (!s) { k.durum = 'bekle'; return; }
    s.hedef = k; k.slot = s; k.durum = 'uc'; k.u = 0; k.ax = k.x; k.ay = k.y; k.tut = null;
    if (k.elle) hatiraSec(k);
    S15.sonIlerleme = S15.et;
  }
  function hatiraSec(k) {
    if (S15.hatira) return;
    S15.hatira = k.kimlik; S15.hatiraRenk = k.renk;
    const kim = k.kimlik, renk = k.renk;   // gökteki hatıra için orta boy YD15 resmi önceden ısınsın
    ISIT.push(() => { const Y = window.YD15; if (!Y) return; if (kim === 'ponpon') Y.ponponResmi(renk, 'o'); else if (kim === 'yumak') Y.yumakResmi(renk, 'o', 0); });
  }
  // Pırıl'ın cümleleri (önek p_yn_). Kayıt yoksa sessiz geçer; her cümle bir kez.
  function soyle(k) {
    if (S15.sesler[k]) return; S15.sesler[k] = 1;
    try { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k] && typeof SES.soyle === 'function') SES.soyle(k, { oncelik: 3 }); } catch (e) { /* ses yoksa sessiz geç */ }
  }
  function mz(ad, o) { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) { /* ses yoksa sessiz geç */ } }
  function an(ad) { if (S15.anlar[ad]) return; S15.anlar[ad] = 1; try { OLAY.emit('yunFinalAn', { an: ad }); } catch (e) { /* önemsiz */ } }
  function pof(x, y, renk, n) { try { if (window.YD15) YD15.pof(x, y, renk, n, 1); } catch (e) { /* önemsiz */ } }

  // ── parıltı havuzu (sabit) ──
  const PARCA = []; for (let i = 0; i < 60; i++) PARCA.push({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, o: 1, r: 3 });
  function parilti(x, y, n, hiz) {
    for (let i = 0, k = 0; i < PARCA.length && k < n; i++) {
      const p = PARCA[i]; if (p.on) continue;
      const a = Math.random() * PI2, s = (hiz || 70) * (0.4 + Math.random());
      p.on = true; p.x = x; p.y = y; p.vx = Math.cos(a) * s; p.vy = Math.sin(a) * s - 25; p.t = 0; p.o = 0.7 + Math.random() * 0.6; p.r = 2 + Math.random() * 2.5; k++;
    }
  }
  // ── uçan yün kalpler (öpücükler; sabit havuz) ──
  const KALPLER = []; for (let i = 0; i < 8; i++) KALPLER.push({ on: false, x0: 0, y0: 0, x1: 0, y1: 0, u: 0, sure: 1, h: 30, r: 16, gec: 0 });
  function kalpAt(x0, y0, x1, y1, sure, h, r, gec) {
    for (const q of KALPLER) if (!q.on) { q.on = true; q.x0 = x0; q.y0 = y0; q.x1 = x1; q.y1 = y1; q.u = 0; q.sure = sure; q.h = h; q.r = r; q.gec = gec || 0; return q; }
    return null;
  }

  // ════════════════ getirilen kareler (Bilbo'nun ağzında, kuzunun sırtında, Pırıl'la) ════════════════
  function getirenYer(k) {
    const t = S15.t;
    let var_ = false;
    k.kimTasir = '';
    if (k.getiren === 'bilbo') {
      const B = window.BILBO15, st = B && B.st, N = window.BILBO15_NOKTA;
      if (st && Number.isFinite(st.x) && !st.sahip && !balonda()) {
        // ağız: yayınlanmış nokta varsa o; yoksa bakışa (yw: 1 sağ profil · 0 önden · −1 sol profil) göre tahmin.
        // Önden bakarken kare ağzın yanından tutulur (Bilbo bu katmandan sonra çizildiği için göğsünün arkasında kaybolmasın).
        const yw = Number.isFinite(st.yw) ? st.yw : (st.yon || 1), yon = yw >= 0 ? 1 : -1, yy = Number.isFinite(st.y) ? st.y : ZY;
        let ax, ay;
        if (N && Number.isFinite(N.agizX) && Math.abs(N.agizX - st.x) < 90) { ax = N.agizX + (Math.abs(yw) < 0.55 ? yon * 12 : 0); ay = N.agizY; }
        else if (Math.abs(yw) < 0.55) { ax = st.x + yon * 16; ay = yy - 35; }
        else { ax = st.x + yw * 29; ay = yy - 31; }
        k.x = ax + yon * 7; k.y = ay + 10 + Math.abs(Math.sin(t * 7)) * 1.5; k.aci = yon * (Math.abs(yw) < 0.55 ? 0.45 : 0.22) + Math.sin(t * 9) * 0.05;
        var_ = true; k.kimTasir = 'bilbo';
      }
    } else if (k.getiren === 'kuzu') {
      const L = window.KUZU15 && typeof KUZU15.liste === 'function' ? KUZU15.liste() : null;
      let en = null;
      if (L) for (const o of L) if (o.peste && (o.durum === 'takip' || o.durum === 'bekle') && Number.isFinite(o.x) && (!en || o.x > en.x)) en = o;
      if (en) { k.x = en.x - 2; k.y = en.y - 46 + Math.sin(t * 6) * 1.2; k.aci = Math.sin(t * 5) * 0.07; var_ = true; k.kimTasir = 'kuzu'; }
      else if (window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir && Number.isFinite(BABAANNE15.st.x)) {   // kuzu yoksa Babaanne'nin sepetinde
        const st = BABAANNE15.st;
        k.x = st.x + (st.yon || 1) * 16; k.y = (Number.isFinite(st.y) ? st.y : ZY) - 60; k.aci = -0.15; var_ = true; k.kimTasir = 'ba';
      }
    } else if (k.getiren === 'piril') {
      const t0 = GETIR_T.piril - 1.1;   // gökten iniş başlangıcı
      if (S15.asama === 'etkinlik' && S15.et >= t0 && typeof D !== 'undefined' && Number.isFinite(D.x)) {
        const u = yum((S15.et - t0) / 0.9), hx = D.x + 2, hy = D.y + 34 + Math.sin(t * 3) * 2;
        k.x = kar(D.x + 90, hx, u); k.y = kar(cam.y - 50, hy, u); k.aci = Math.sin(t * 2.6) * 0.12 * u;
        k.ipA = arasi(S15.et, t0 + 0.6, t0 + 0.95); var_ = true; k.kimTasir = 'piril';
        if (u < 1 && (S15.izP = (S15.izP || 0) + 1) % 4 === 0) parilti(k.x, k.y - 8, 1, 30);   // inerken ışıltı izi
      }
    }
    k.gizli = !var_;
  }
  function getirBirak(k) {   // taşıyıcıdan zıplayıp havadaki yerine süzülür
    if (k.gizli) {   // taşıyıcı yoksa ekranın o kenarından yay çizerek gelir
      const vw = typeof VW === 'number' ? VW : 1200;
      if (k.getiren === 'bilbo') { k.x = cam.x + vw + 40; k.y = BY; } else if (k.getiren === 'kuzu') { k.x = cam.x - 40; k.y = BY; } else { k.x = cam.x + vw / 2; k.y = cam.y - 50; }
      k.gizli = false;
    }
    k.durum = 'atla'; k.u = 0; k.ax = k.x; k.ay = k.y; k.aci0 = k.aci || 0; k.ipA = 0;
    if (k.getiren === 'bilbo') { soyle('p_yn_final_getir'); mz('hav', { kez: 2 }); }
    else if (k.getiren === 'kuzu') { if (k.kimTasir === 'ba' && window.BABAANNE15 && !BABAANNE15.st.sahip) BABAANNE15.poz('yumak_goster', 1); else mz('mee', { n: 1 }); }
    else mz('cin', { n: 6 });
    mz('boing', { g: 0.5 });
  }

  // ════════════════ adım ════════════════
  function adim(dt) {
    if (!(dt > 0)) return;
    dt = Math.min(dt, 0.05);
    isitAdim();
    S15.t += dt; S15.bob += dt;
    S15.parla = Math.max(0, S15.parla - dt * 0.9);
    for (const s of S15.slotlar) { s.pop = Math.min(1, s.pop + dt / 0.45); s.tigT += dt; }
    for (const p of PARCA) if (p.on) { p.t += dt / p.o; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 30 * dt; p.vx *= 0.97; if (p.t >= 1) p.on = false; }
    for (const q of KALPLER) if (q.on) { if (q.gec > 0) q.gec -= dt; else { q.u += dt / q.sure; if (q.u >= 1) q.on = false; } }
    // yaylar (v += (−k·x − d·v)·dt): püskül salınımı, köşe ponponları, Bilbo kabartısı
    PSK.v += (-120 * PSK.x - 6 * PSK.v) * dt; PSK.x += PSK.v * dt;
    KPON.v += (-220 * KPON.x - 12 * KPON.v) * dt; KPON.x += KPON.v * dt;
    S15.kabV += (-220 * S15.kabZ - 13 * S15.kabV) * dt; S15.kabZ += S15.kabV * dt;
    S15.kuyrukHiz = 1 + (S15.kuyrukHiz - 1) * Math.exp(-dt * 1.5);
    if (typeof DURUM !== 'undefined' && DURUM !== 'oyun' && S15.asama !== 'sinema' && S15.asama !== 'bitti') return;

    // havadaki battaniyenin yeri (sinemada Babaanne'ye iner)
    if (S15.asama !== 'sinema' && S15.asama !== 'bitti') {
      // battaniye rüyada Feza'nın peşinden süzülür: hep görünen alanın üst-ortasında kalır (hangi sütundan girilirse girilsin)
      const gw = typeof cv !== 'undefined' && cv.width && S ? cv.width / S : 1100;
      let hx = BX, hy = BY;
      S15.bsOlc = Math.min(1, gw / 416);
      if (S15.asama !== 'bekle' || P.x > BASLA_X - 300) {
        // Ortadaki örtüyle iki yanındaki hareketli yamalar aynı kadraja sığar.
        const kenar = 200 * S15.bsOlc;
        hx = Math.max(cam.x + gw * 0.5, Math.min(cam.x + gw * 0.72, BX, cam.x + gw - kenar));
        if (Number.isFinite(S15.ax)) S15.ax = Math.max(cam.x + kenar, Math.min(cam.x + gw - kenar, S15.ax));
        hy = Math.max(cam.y + 150, BY);   // Feza'nın göz hizasının biraz üstü (minderin üstünde)
      }
      S15.ax = Number.isFinite(S15.ax) ? kar(S15.ax, hx, 1 - Math.exp(-dt * 2.2)) : hx;
      S15.ay = Number.isFinite(S15.ay) ? kar(S15.ay, hy, 1 - Math.exp(-dt * 2.2)) : hy;
      S15.bsx = S15.ax + Math.sin(S15.bob * 0.7) * 3; S15.bsy = S15.ay + Math.sin(S15.bob * 1.1) * 5;
    }

    if (DURUM === 'oyun' && !P.ucus && (S15.asama === 'bekle' || S15.asama === 'etkinlik' || S15.asama === 'tamam') && P.x > DUR_X) {
      if (P.x > DUR_X + 40) { P.kilit = Math.max(P.kilit || 0, 0.25); P.x = Math.max(DUR_X, P.x - 140 * dt); P.vx = -140; P.f = -1; }   // ötedeyse geri yürür
      else { if (P.vx > 0 || P.f > 0) { P.f = -1; } P.x = DUR_X; if (P.vx > 0) P.vx = 0; if (!S15.yiginT || S15.t - S15.yiginT > 1.5) { S15.yiginT = S15.t; S15.yiginZip = 1; mz('puf'); } }
    }
    S15.yiginZip = Math.max(0, (S15.yiginZip || 0) - dt * 2.5);
    if (S15.asama === 'bekle') {
      if (P.x > (C0 - 150) * T) kareleriHazirla();
      if (DURUM === 'oyun' && P.x > BASLA_X && !P.ucus && !balonda()) {
        kareleriHazirla();
        S15.asama = 'etkinlik'; S15.et = 0; S15.sonIlerleme = 0;
        soyle('p_yn_final_kare');
        try { OLAY.emit('yunBattaniyeBasla', { x: BX, y: BY }); } catch (e) { /* önemsiz */ }
      }
    }
    if (S15.asama === 'etkinlik' || S15.asama === 'tamam') S15.et += dt;

    // kareler
    // sırayla biri hoplar ("beni seç!"): boşluk kalmasın, göz kareye gitsin
    if (S15.asama === 'etkinlik') {
      S15.hopT = (S15.hopT || 0) + dt;
      if (S15.hopT > 1.7) {
        S15.hopT = 0;
        let n = 0; for (const k of S15.kareler) if (k.durum === 'bekle') n++;
        if (n) { S15.hopI = ((S15.hopI || 0) + 1) % n; let j = 0; for (const k of S15.kareler) if (k.durum === 'bekle' && j++ === S15.hopI) { k.hop = 0; break; } }
      }
      // getirilen kareler sırayla taşıyıcıdan zıplar (kuzu ekrana girene dek biraz bekler)
      for (const k of S15.kareler) if (k.durum === 'gel' && S15.et >= GETIR_T[k.getiren]) {
        if (k.kimTasir === 'kuzu' && k.x < cam.x + 30 && S15.et < 7) continue;
        if (k.getiren === 'piril' && k.gizli && S15.et < 7) continue;
        getirBirak(k);
      }
    }
    for (const k of S15.kareler) {
      k.gir = Math.min(1, k.gir + dt / 0.8);
      k.hop = Math.min(1, k.hop + dt / 0.7); k.sq = Math.max(0, k.sq - dt * 3); k.kik = Math.max(0, k.kik - dt * 1.6);
      // ip izi (sürüklerken ve uçarken peşinden gökkuşağı ip)
      const izde = k.durum === 'tut' || k.durum === 'uc';
      k.izA = izde ? Math.min(1, k.izA + dt * 6) : Math.max(0, k.izA - dt * 1.8);
      k.izT += dt;
      if (izde && k.izT > 0.03) { k.izT = 0; k.iz.push(k.x, k.y); k.izN++; if (k.iz.length > 28) k.iz.splice(0, 2); }
      if (!izde && k.izA <= 0 && k.iz.length) k.iz.length = 0;
      const ox = k.x, oy = k.y;
      if (k.durum === 'bekle') {
        const tx = S15.bsx + (k.hx + Math.sin(S15.bob * 0.9 + k.faz) * 6) * S15.bsOlc;
        const ty = S15.bsy + (k.hy + Math.sin(S15.bob * 1.4 + k.faz) * 7) * S15.bsOlc;
        k.x = kar(k.x, tx, 1 - Math.exp(-dt * 5)); k.y = kar(k.y, ty, 1 - Math.exp(-dt * 5));
      } else if (k.durum === 'gel') {
        getirenYer(k);
      } else if (k.durum === 'atla') {   // taşıyıcıdan havadaki yerine: yay çizerek, takla atar gibi dönerek
        k.u = Math.min(1, k.u + dt / 0.75);
        const tx = S15.bsx + k.hx * S15.bsOlc, ty = S15.bsy + k.hy * S15.bsOlc, u = yum(k.u);
        const mx = (k.ax + tx) / 2, my = Math.min(k.ay, ty) - 80;
        k.x = (1 - u) * (1 - u) * k.ax + 2 * (1 - u) * u * mx + u * u * tx;
        k.y = (1 - u) * (1 - u) * k.ay + 2 * (1 - u) * u * my + u * u * ty;
        k.aci = kar(k.aci0, 0, u) + Math.sin(u * Math.PI) * (k.getiren === 'kuzu' ? 0.6 : -0.6);
        if (k.u >= 1) { k.durum = 'bekle'; k.hop = 0; k.aci = 0; k.sq = 1; mz('pof', { n: 5 }); pof(k.x, k.y, k.renk, 4); }
      } else if (k.durum === 'tut') {   // parmağın peşinden yaylı gelir (gecikip sallanarak)
        const ax = (k.tx - k.x) * 260 - k.vx * 22, ay = (k.ty - k.y) * 260 - k.vy * 22;
        k.vx += ax * dt; k.vy += ay * dt; k.x += k.vx * dt; k.y += k.vy * dt;
      } else if (k.durum === 'uc') {
        k.u = Math.min(1, k.u + dt / 0.55);
        const [sx, sy] = slotXY(k.slot), u = yum(k.u);
        const mx = (k.ax + sx) / 2, my = Math.min(k.ay, sy) - 55;
        k.x = (1 - u) * (1 - u) * k.ax + 2 * (1 - u) * u * mx + u * u * sx;
        k.y = (1 - u) * (1 - u) * k.ay + 2 * (1 - u) * u * my + u * u * sy;
        k.vx = (k.x - ox) / dt; k.vy = (k.y - oy) / dt;
        if (k.u >= 1) {   // pıt!
          const s = k.slot; s.renk = k.renk; s.kimlik = k.kimlik; s.hedef = null; s.pop = 0; s.tigT = 0; k.durum = 'yerde';
          bilKirli = true; S15.dalgaX = s.sx; S15.dalgaT0 = S15.t; PSK.v += 25; KPON.v += 90;   // battaniye dalgalanır, püsküller sallanır
          S15.parla = 1; parilti(sx, sy, 10, 80);
          const kalan = bosKalan();
          try { OLAY.emit('yunKareOturdu', { x: sx, y: sy, kalan, renk: k.renk }); } catch (e) { /* önemsiz */ }
          try { OLAY.emit('yunKareDikis', { x: sx, y: sy }); } catch (e) { /* önemsiz */ }
          if (kalan === 0 && S15.asama === 'etkinlik') {
            if (!S15.hatira) hatiraSec(S15.kareler[S15.kareler.length - 1]);
            S15.asama = 'tamam'; S15.tamamT = 0;
            S15.sallaT0 = S15.t; PSK.v += 70; KPON.v += 300; mz('boing', { g: 0.9 });   // battaniye sallanır, ponponlar sıçrar
            if (window.BABAANNE15 && !BABAANNE15.st.sahip) BABAANNE15.poz('or', 2.2);   // son ilmeği atar
            try { OLAY.emit('yunBattaniyeTamam', { x: BX, y: BY }); } catch (e) { /* önemsiz */ }
            soyle('p_yn_final_tamam');
          }
        }
      }
    }

    if (S15.asama === 'etkinlik') {
      // yardım: 8 sn ilerleme yoksa Babaanne bir kareyi kendisi yerleştirir, sonra 5 sn'de bir; 40 sn'den sonra kalanları .9 sn arayla
      const bekleyen = S15.kareler.find(k => k.durum === 'bekle');
      const gec = S15.et > 40;
      if (bekleyen && (S15.et - S15.sonIlerleme > (gec ? 0.9 : S15.yardimSay ? 5 : 8))) {
        if (window.BABAANNE15 && !BABAANNE15.st.sahip) BABAANNE15.poz('isaret', 1.4);
        S15.yardimSay++;
        if (S15.yardimSay === 1) soyle('p_yn_final_yardim');
        ucur(bekleyen);
      }
    } else if (S15.asama === 'tamam') {
      S15.tamamT += dt;
      if (S15.tamamT < 2.2) S15.parla = Math.max(S15.parla, 0.6 + 0.4 * Math.sin(S15.tamamT * 3));
      // Feza yakındaysa (ya da yaklaşınca) sinematik başlar
      if (S15.tamamT > 2.4 && DURUM === 'oyun' && P.x > BASLA_X - 300 && P.ground !== false && !P.ucus && !balonda()) finalBasla();
    } else if (S15.asama === 'yuru') yuruAdim(dt);
    else if (S15.asama === 'sinema' || S15.asama === 'bitti') sinemaAdim(dt);
  }

  // ════════════════ sinematik ════════════════
  const UCUS = { tip: 'k15Final', adim() { P.vx = 0; P.vy = 0; P.ground = true; } };
  function finalBasla() {
    S15.asama = 'yuru'; S15.yuruT = 0;
    if (typeof V15 !== 'undefined' && V15) V15.final = true;
    try { OLAY.emit('yunFinalBasla', { x: FX, y: ZY }); } catch (e) { /* önemsiz */ }
    // Babaanne Feza mindere varana dek kendi takibiyle arkasından gelir; sinema başında devralınır (ışınlanma yok)
    if (!window.BABAANNE15) { S15.ba.x = P.x - 100; }
    if (window.BILBO15 && !balonda()) BILBO15.git(BILBO_X);
  }
  // Babaanne'nin poz geçişi: önceki pozdan eklem eklem yumuşak karışım (babaanne15Ciz pozB + gecis)
  function baPoz(ad, ifade, sure) { const B = S15.ba; if (ad !== B.poz) { B.pozOnce = B.poz; B.poz = ad; B.gecis = 0; B.gecisSure = sure || 0.45; } B.ifade = ifade || ''; }
  function baYuru(dt, hedef, hiz, yonSabit) {   // yumuşak hızlanıp yavaşlayarak yürür (doğrusal değil)
    const B = S15.ba, d = hedef - B.x;
    if (Math.abs(d) < 2 && Math.abs(B.v || 0) < 12) { B.x = hedef; B.v = 0; return true; }
    const vH = Math.sign(d) * Math.min(hiz, Math.abs(d) * 2.2);
    B.v = kar(B.v || 0, vH, 1 - Math.exp(-dt * 5));
    B.x += B.v * dt; B.faz = (B.faz + Math.abs(B.v) * dt / 64) % 1; if (!yonSabit && Math.abs(B.v) > 15) B.yon = B.v > 0 ? 1 : -1;
    return Math.abs(d) < 2;
  }
  // Bilbo: ayak ucuna koşar; oyun anında devralınır ve burada çizilir (battaniyenin altına dalar)
  function balonda() { return !!(window.BALON15 && (BALON15.ucuyor || BALON15.faz === 'cik')); }
  function bilboYaklas() {
    if (!window.BILBO15 || S15.bilboSahip || balonda()) return;
    const st = BILBO15.st;
    if (st && st.mod !== 'git' && Math.abs(st.x - BILBO_X) > 10) BILBO15.git(BILBO_X);
  }
  // Bilbo ayak ucuna koşar; Feza/Babaanne'nin yanından geçerken bir adım arkaya (derinliğe) çekilir, üstlerine binmez
  function bilboKos(dt) {
    const bb = S15.bb, d = BILBO_X - bb.x;
    bb.v = kar(bb.v || 0, Math.abs(d) < 3 ? 0 : Math.sign(d) * Math.min(220, Math.abs(d) * 3), 1 - Math.exp(-dt * 6));
    bb.x += bb.v * dt;
    const yakin = Math.abs(bb.x - P.x) < 95 || Math.abs(bb.x - S15.ba.x) < 85 ? 1 : 0;
    bb.derin = kar(bb.derin || 0, Math.abs(bb.v) > 20 ? yakin : 0, 1 - Math.exp(-dt * 8));
    bb.yon = bb.v > 15 ? 1 : bb.v < -15 ? -1 : -1;
    if (window.BILBO15) { const st = BILBO15.st; st.x = bb.x; st.y = ZY; st.yon = bb.yon; }
  }
  function bilboDevral() {
    if (S15.bilboSahip) return;
    S15.bilboSahip = true;
    const bb = S15.bb;
    if (window.BILBO15) { const st = BILBO15.st; bb.x = Number.isFinite(st.x) ? st.x : BILBO_X; BILBO15.devral('final', true); }
    else bb.x = BILBO_X;
  }
  // Kamera: oyunun kendi takibi (oyun.js uçuş kamerasında 'k15Final' istisnası var); gökteki kalp kameraya göre yerleşir.
  // 1) Feza mindere yürür (kontrol kapalı; feza.js kendi yürüyüşüyle ve yeleğiyle çizer). Babaanne arkasında yürür.
  function yuruAdim(dt) {
    S15.yuruT += dt;
    const B = S15.ba;
    B.gecis = Math.min(1, B.gecis + dt / (B.gecisSure || 0.45));
    const d = FX - P.x;
    P.kilit = Math.max(P.kilit || 0, 0.3); P.buf = 0;
    // son adımda mindere küçük bir hopla çıkar (oturuş inişte olur: poz değişimi zıplamanın içinde kalır)
    if (!S15.hop && Math.abs(d) < 46 && P.ground) { S15.hop = 1; P.vy = -430; P.ground = false; }
    if (Math.abs(d) > 4 || !P.ground) {
      const v = Math.abs(d) > 2 ? Math.sign(d) * Math.min(Math.abs(d) > 300 ? 170 : 105, Math.abs(d) * 3 + 25) : 0;
      P.x += v * dt; P.vx = v; if (v) P.f = v > 0 ? 1 : -1;
    } else {
      P.x = FX; P.vx = 0; P.vy = 0; P.f = 1;
      P.ucus = UCUS; P.ground = true; S15.asama = 'sinema'; S15.ft = 0;
      const B = S15.ba;
      if (window.BABAANNE15) { const st = BABAANNE15.st; B.x = Number.isFinite(st.x) && st.hazir ? st.x : P.x - 100; B.yon = st.yon || 1; B.poz = st.poz || 'dur'; BABAANNE15.devral('final'); }
      B.y = ZY; B.pozOnce = B.poz; B.gecis = 1; B.v = 0;
    }
    if (!S15.bilboSahip && window.BILBO15 && !balonda() && Number.isFinite(BILBO15.st.x) && BILBO15.st.x < FX + 40) bilboDevral();
    if (S15.bilboSahip) bilboKos(dt); else bilboYaklas();
  }
  // 2) Kesintisiz sinematik (S15.ft sn). Sarılma acele etmez.
  const Z = { otur: 0, oturB: 0.22, indir: 0.3, indirB: 2.6, yat: 2.0, yatB: 3.3, ort: 3.2, ortU: 3.5, ortB: 6.2, dik: 6.4,
    bilbo: 6.9, kabar: 7.4, kabarB: 10.8, cik: 10.8, silk: 11.3, yat2: 12.4,
    saril: 11.6, sarilU: 13.6, yildiz: 14.2, uyku: 17.0, ip: 21.0, ipB: 25.0, kalp: 25.0, kalpB: 29.0, bitti: 34.0 };
  const OGRET_T = Z.sarilU + 0.9, YILDIZ_SOZ_T = 18.2;   // Pırıl'ın öpücük gösterisi; "yıldızlara dokun" cümlesi
  function hatiraYerles(t) {
    const u = arasi(t, Z.yildiz + .2, Z.yildiz + 4.3);
    S15.aniX = kar(FX + 21, HX, u) + Math.sin(u * Math.PI * 2) * 42;
    S15.aniY = kar(FY - 30, HY + (S15.hdy || 0) + 12, u) - Math.sin(u * Math.PI) * 18;
  }

  // İyi geceler öpücüğü. hedef 'ani': Babaanne hatıra yumağına öpücük üfler (hatıra / Feza dokunuşu, E tuşu).
  // hedef 'ba': Feza'nın öpücüğü Babaanne'ye uçar, Babaanne de ona karşılık üfler (Pırıl öğretir). Tepki merdiveni: art arda daha çok kalp.
  function iyiGeceler(hedef) {
    hedef = hedef || 'ani';
    if (S15.asama !== 'sinema' || DURUM !== 'oyun' || S15.ft - S15.opucukT < 2.3) return false;
    if (hedef === 'ani' && (S15.ft < Z.yildiz + .6 || S15.ft > Z.kalpB)) return false;
    if (hedef === 'ba' && (S15.ft < Z.sarilU - .4 || S15.ft > Z.bitti - 2)) return false;
    const B = S15.ba;
    S15.opucukSay++;
    S15.opucukSeri = S15.ft - (S15.opucukSon || -9) < 4 ? (S15.opucukSeri || 0) + 1 : 1; S15.opucukSon = S15.ft;
    const ekKalp = Math.min(2, (S15.opucukSeri || 1) - 1);
    S15.opucukHedef = hedef;
    if (hedef === 'ani') {
      S15.opucukT = S15.ft;
      mz('yildiz', { n: 3 + (S15.opucukSay % 3) });
      parilti(S15.aniX, S15.aniY, 9, 55);
      for (let i = 0; i <= ekKalp; i++) kalpAt(B.x + 36, ZY - 62, S15.aniX, S15.aniY, 1.5, 34 + i * 14, 24 - i * 4, 0.42 + i * 0.18);
      try { OLAY.emit('yunHatiraOpucugu', { nakis: S15.hatira, renk: S15.hatiraRenk }); } catch (e) { /* önemsiz */ }
    } else {
      S15.opucukT = S15.ft + 0.8;   // Babaanne'nin karşılığı Feza'nın kalbi varınca başlar
      mz('cin', { n: 5 });
      kalpAt(FX - 14, FY - 26, B.x + 10, ZY - 92, 0.9, 30, 18, 0);
      for (let i = 0; i <= ekKalp; i++) kalpAt(B.x + 36, ZY - 62, FX - 12 + i * 10, FY - 30, 1.1, 26 + i * 12, 20 - i * 3, 1.22 + i * 0.2);
      S15.opucukSesT = S15.ft + 1.2;
    }
    return true;
  }

  function hatiraCiz() {
    const t = S15.ft, gor = arasi(t, Z.yildiz + .2, Z.yildiz + 1.1) * (1 - arasi(t, Z.kalpB, Z.kalpB + 2));
    if (!gor || !S15.hatira) return;
    const x = S15.aniX, y = S15.aniY, yas = t - S15.opucukT;
    const cevap = S15.opucukHedef === 'ani' ? arasi(yas, 0, .28) * (1 - arasi(yas, 1, 1.9)) : 0;
    g.globalAlpha = gor;
    const r = 15 + arasi(t, Z.yildiz + .3, Z.yildiz + 4) * 9 + Math.sin(t * 2) * 1.2 + cevap * 5;
    g.drawImage(OB.pembe, x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
    // hatıra kimliği: Feza'nın ilk yerleştirdiği karenin ortasındaki gerçek minik nesne, büyük (yumak yavaşça döner)
    kimlikCiz(g, S15.hatira, x, y, r, S15.hatiraRenk, S15.hatira === 'dugme' ? Math.sin(t * 0.8) * 0.3 : t * 0.35, 'o');
    g.globalAlpha = 1;
  }
  function kalplerCiz() {
    const im = OB.kalp;
    for (const q of KALPLER) {
      if (!q.on || q.gec > 0) continue;
      const u = yum(q.u), x = kar(q.x0, q.x1, u) + Math.sin(q.u * Math.PI * 3) * 4, y = kar(q.y0, q.y1, u) - Math.sin(q.u * Math.PI) * q.h;
      const sz = q.r * (0.55 + 0.45 * Math.sin(Math.min(1, q.u * 2) * Math.PI / 2)) * 1.25;
      g.globalAlpha = q.u > 0.82 ? (1 - q.u) / 0.18 : 1;
      g.drawImage(im, x - sz / 2, y - sz / 2, sz, sz);
    }
    g.globalAlpha = 1;
  }
  function sinemaAdim(dt) {
    S15.ft += dt;
    // Babaanne yerine varmadan örtme başlamaz (uzaktan geliyorsa sahne onu bekler)
    if (S15.asama === 'sinema' && S15.ft > Z.ort - 0.2 && Math.abs(S15.ba.x - BAX) > 6 && S15.ft < Z.dik) S15.ft -= dt;
    const t = S15.ft, B = S15.ba;
    hatiraYerles(t);
    P.kilit = Math.max(P.kilit || 0, 0.3); P.buf = 0;
    if (S15.asama === 'sinema') { P.ucus = UCUS; P.x = FX; P.y = ZY; P.vx = P.vy = 0; P.ground = true; }
    B.gecis = Math.min(1, B.gecis + dt / (B.gecisSure || 0.45));
    // Babaanne: yerine varır, battaniyeyi tutar, örter (ort, u), doğrulur, yanına oturup sarılır (otur_saril, u, okşar)
    if (!baYuru(dt, t < Z.ort ? BAX : t < Z.dik ? BAX + 6 : BAX - 4, Math.abs(B.x - BAX) > 250 ? 180 : t < Z.ort ? 110 : 40, t >= Z.ort)) baPoz('yuru');   // örterken yarım adım yaklaşır, sarılmadan önce geri (yüzü kapanmasın)
    else {
      B.yon = 1;
      if (t < Z.ort) baPoz('dur', 'gulum');
      else if (t < Z.dik) baPoz('ort', 'sevgi', 0.6);
      else if (t < Z.saril) baPoz('dur', 'mutlu', 0.6);
      else baPoz('otur_saril', 'sevgi', 0.9);
    }
    B.u = B.poz === 'ort' ? arasi(t, Z.ortU, Z.ortB) : B.poz === 'otur_saril' ? arasi(t, Z.saril + 0.3, Z.sarilU) : 0;
    // battaniye: havadan süzülüp Babaanne'nin ellerine iner (ellerin gerçek yeri BABAANNE15_ELLER)
    const E = window.BABAANNE15_ELLER, ex = E && Number.isFinite(E.onX) && E.onX ? (E.onX + E.arkaX) / 2 : BAX + 48, ey = E && Number.isFinite(E.onY) && E.onY ? (E.onY + E.arkaY) / 2 : ZY - 66;
    const iu = arasi(t, Z.indir, Z.indirB);
    S15.bsx = kar(BX, ex, iu); S15.bsy = kar(BY, ey + 26, iu) - Math.sin(iu * Math.PI) * 30; S15.bsOlc = kar(1, 0.42, iu);
    S15.elX = ex; S15.elY = ey;
    // Pırıl: oyundaki yerinden süzülüp Feza'nın koluna sokulur (Babaanne'nin başının üstüne gelmez)
    const pr = S15.piril;
    if (!S15.prBas && Number.isFinite(D.x)) { S15.prBas = 1; pr.x = D.x; pr.y = D.y; }
    if (!Number.isFinite(pr.x) || pr.x === 0) { pr.x = FX + 40; pr.y = ZY - 120; }
    const ptx = t < Z.yat ? FX + 40 + Math.sin(t * 1.4) * 10 : FX + 26 + Math.sin(t * 0.7) * 6, pty = t < Z.yat ? ZY - 122 + Math.sin(t * 2.2) * 6 : ZY - 104 + Math.sin(t * 1.1) * 5;
    pr.x = kar(pr.x, ptx, 1 - Math.exp(-dt * 3)); pr.y = kar(pr.y, pty, 1 - Math.exp(-dt * 3));
    if (Number.isFinite(pr.x)) { D.x = pr.x; D.y = pr.y; }
    // Bilbo: ayak ucuna gelir → battaniyenin altına dalar, kabartı olarak dolaşır (kahkaha anı) → çıkar, silkelenir, kıvrılıp uyur
    if (t < Z.bilbo && !S15.bilboSahip) bilboYaklas(); else bilboDevral();
    if (S15.bilboSahip && t < Z.bilbo) bilboKos(dt);
    if (S15.bilboSahip) {
      const bb = S15.bb;
      if (t < Z.bilbo) { /* bilboKos yürütür */ }
      else if (t < Z.kabar) { bb.x = kar(bb.x, FX + 58, 1 - Math.exp(-dt * 6)); bb.derin = kar(bb.derin || 0, 0, 0.2); }
      else if (t < Z.cik) {   // battaniye altında: ileri-geri, tümsek
        const k = (t - Z.kabar) / (Z.kabarB - Z.kabar);
        S15.kabarX = FX + 50 - 40 * Math.sin(k * Math.PI * 1.5) * (1 - 0.3 * k) + 6 * Math.sin(t * 9);
        if (!S15.hav1 && t > Z.kabar + 0.8) { S15.hav1 = 1; mz('hav', { kez: 1, bogu: true }); }
        if (!S15.hav2 && t > Z.kabar + 2.4) { S15.hav2 = 1; mz('hav', { kez: 2, bogu: true }); }
      } else bb.x = kar(bb.x, BILBO_X, 1 - Math.exp(-dt * 5));
      if (window.BILBO15) { const st = BILBO15.st; st.x = bb.x; st.y = ZY; st.yon = -1; }
    }
    // Pırıl iyi geceler öpücüğünü öğretir: önce kendisi Babaanne'ye bir yün kalp üfler, sonra söyler
    if (!S15.ogretti && t > OGRET_T && S15.asama === 'sinema') {
      S15.ogretti = 1; kalpAt(pr.x - 8, pr.y + 4, B.x + 12, ZY - 96, 1.1, 26, 15, 0); mz('cin', { n: 4 });
      soyle('p_yn_final_opucuk');
    }
    if (!S15.yildizSoz && t > YILDIZ_SOZ_T && S15.asama === 'sinema') { S15.yildizSoz = 1; soyle('p_yn_final_yildiz'); }
    if (S15.opucukSesT && t > S15.opucukSesT) { S15.opucukSesT = 0; mz('yildiz', { n: 4 }); }   // Babaanne'nin karşılık öpücüğü
    if (t > Z.ort) { an('ort'); soyle('p_yn_final_ort'); }
    if (t > Z.kabar) an('bilboOyun');
    if (t > Z.yat2 + 0.4) { an('bilboUyu'); soyle('p_yn_final_bilbo'); }
    if (t > Z.saril) an('saril');
    if (t > Z.sarilU) soyle('p_yn_final_saril');
    if (t > Z.yildiz) an('yildiz');
    if (t > Z.kalp) { an('kalp'); soyle('p_yn_final_sevgi'); }
    if (t > Z.uyku + 3.2) an('uyudu');
    if (S15.asama === 'sinema' && t > Z.bitti) {
      S15.asama = 'bitti';
      if (typeof V15 !== 'undefined' && V15) V15.final = true;
      try { OLAY.emit('yunFinalBitti'); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.bitti', e); }
    }
  }

  // ════════════════ çizim ════════════════
  function ekranda() { return FX + 420 > cam.x && FX - 420 < cam.x + (typeof VW === 'number' ? VW : 1400); }

  // ── battaniye: bileşik tuval 12 eğik dikey dilimle çizilir (kesintisiz kumaş dalgası + sarkan yanlar + oturuş dalgası + sallanma) ──
  const DILIM = 12, DOFF = new Float32Array(DILIM + 1), DW = (BW + BP * 2) / DILIM;
  function dalgaHesapla(guc) {
    const t = S15.t, rT = t - S15.dalgaT0, sT = t - S15.sallaT0;
    for (let i = 0; i <= DILIM; i++) {
      const lx = -BW / 2 - BP + i * DW, u = lx / (BW / 2);
      let o = guc * (1.5 * Math.sin(t * 1.7 + i * 0.55) + 0.7 * Math.sin(t * 1.13 - i * 0.9)) + 4 * u * u;   // dalga + sarkan köşeler
      if (rT < 1.5) { const d = Math.abs(lx - S15.dalgaX); if (d < rT * 240) o += 3.6 * Math.sin(d * 0.085 - rT * 13) * Math.exp(-rT * 2.8); }
      if (sT < 2.2) o += 6 * Math.sin(sT * 12 + i * 0.75) * Math.exp(-sT * 2);
      DOFF[i] = o;
    }
  }
  function dalgaY(lx) { const f = (lx + BW / 2 + BP) / DW, i = Math.max(0, Math.min(DILIM - 1, Math.floor(f))), k = ke(f - i); return DOFF[i] + (DOFF[i + 1] - DOFF[i]) * k; }
  const PON_O = { sx: 1, sy: 1, lod: 'k', hale: 1 };
  function ponponCiz(x, y, r, renk, sx, sy) {
    if (window.YD15) { try { PON_O.sx = sx || 1; PON_O.sy = sy || 1; YD15.ponpon(g, x, y, r, renk, PON_O); return; } catch (e) { /* yedek */ } }
    g.fillStyle = renk; g.beginPath(); g.ellipse(x, y, r * (sx || 1), r * (sy || 1), 0, 0, PI2); g.fill();
  }
  function battaniyeCiz(x0, y0, olc, aci, parla) {
    // arkadan sıcak ışık
    const ia = 0.18 + 0.5 * parla;
    if (ia > 0.01) { g.globalAlpha = ia; const r = 190 * olc; g.drawImage(OB.isik, x0 - r, y0 - r, r * 2, r * 2); g.globalAlpha = 1; }
    if (bilKirli || !BIL) bilesikYap();
    dalgaHesapla(S15.asama === 'sinema' ? 0.6 : 1);
    g.save(); g.translate(x0, y0); if (aci) g.rotate(aci); g.scale(olc, olc);
    const sw = BIL.width / DILIM, yu = -BH / 2 - BP, hh = BH + BP * 2;
    for (let i = 0; i < DILIM; i++) {   // her dilim sol ve sağ kenarının dalga yüksekliğine göre eğilir (basamak oluşmaz)
      const xl = -BW / 2 - BP + i * DW, sh = (DOFF[i + 1] - DOFF[i]) / DW;
      g.save(); g.transform(1, sh, 0, 1, 0, DOFF[i] - sh * xl);
      g.drawImage(BIL, i * sw, 0, sw, BIL.height, xl, yu, DW + 0.35, hh);
      g.restore();
    }
    // boş yerler: nabız gibi atan sıcak ışık (ipucu)
    const nab = 0.5 + 0.5 * Math.sin(S15.t * 3.2);
    g.strokeStyle = '#ffe2aa'; g.lineWidth = 2.2;
    for (const s of S15.slotlar) if (s.bos && !s.renk) {
      g.globalAlpha = 0.35 + 0.45 * nab; yuvarlakKutu(g, s.sx - K / 2 + 4, s.sy - K / 2 + 4 + dalgaY(s.sx), K - 8, K - 8, 8); g.stroke();
    }
    g.globalAlpha = 1;
    // yeni oturan kare "pıt" diye büyüyüp yerine oturur; kenarında tığ dolanır
    for (const s of S15.slotlar) if (s.renk && s.bos) {
      const dy = dalgaY(s.sx);
      if (s.pop < 1) kareYap(g, s.renk, s.kimlik, s.sx, s.sy + dy, kar(1.35, 1, geriEsne(s.pop)), 0);
      if (s.tigT < 0.75) tigIzCiz(s, dy);
    }
    // alt kenarda püsküller, köşelerde ponponlar (rüzgârla salınır, oturuşta ve sonda sıçrar)
    const t = S15.t;
    for (let j = 0; j < 9; j++) {
      const lx = -BW / 2 + 14 + j * (BW - 28) / 8, a = 0.16 * ruz(t * 1.6 + j * 0.7) + 0.05 * Math.sin(t * 2.3 + j) + PSK.x * (j % 2 ? 0.05 : -0.04);
      g.save(); g.translate(lx, BH / 2 + 3 + dalgaY(lx)); g.rotate(a); g.drawImage(OB.puskul, -8, -2, 16, 22); g.restore();
    }
    const hop = Math.max(0, KPON.x), ez = Math.max(-0.22, Math.min(0.22, KPON.v * 0.0012));
    for (let j = 0; j < 4; j++) {
      const lx = j % 2 ? BW / 2 - 3 : -BW / 2 + 3, ly = (j < 2 ? -BH / 2 + 3 : BH / 2 - 1) + dalgaY(lx), k = j % 2 ? 1 : 0.85;
      ponponCiz(lx, ly - hop * k, 7.5, KOSE_RENK[j], 1 - ez * k, 1 + ez * k);
    }
    g.restore();
  }
  // Tığ, yeni oturan karenin kenarında bir tur dolanır; arkasında krem birleştirme ipi kalır (.6 sn; sesi 'yunKareDikis')
  function tigIzCiz(s, dy) {
    const u = ke(s.tigT / 0.6), hs = K / 2 - 2, L = u * 4, cx = s.sx, cy = s.sy + dy;
    const KX = [-hs, hs, hs, -hs, -hs], KY = [-hs, -hs, hs, hs, -hs];
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (let kat = 0; kat < 2; kat++) {
      g.strokeStyle = kat ? '#fff4e2' : '#b89a7c'; g.lineWidth = kat ? 1.5 : 2.6; g.globalAlpha = (kat ? 0.95 : 0.6) * (1 - arasi(s.tigT, 0.6, 0.75));
      g.beginPath(); g.moveTo(cx + KX[0], cy + KY[0]);
      for (let i = 1; i <= 4 && i - 1 < L; i++) { const k = Math.min(1, L - (i - 1)); g.lineTo(cx + kar(KX[i - 1], KX[i], k), cy + kar(KY[i - 1], KY[i], k)); }
      g.stroke();
    }
    g.globalAlpha = 1;
    if (u < 1) {
      const i = Math.min(3, Math.floor(L)), k = L - i, hx = cx + kar(KX[i], KX[i + 1], k), hy = cy + kar(KY[i], KY[i + 1], k);
      g.save(); g.translate(hx, hy); g.rotate(i * Math.PI / 2 + 0.6 + Math.sin(s.tigT * 31) * 0.25); g.drawImage(OB.tig, -3, -4, 24, 8); g.restore();
    }
  }
  // Sürüklenen / uçan karenin peşinden gökkuşağı ip (her renk iki örnek boyu; renkler ipte sabit kalır)
  function izCiz(k) {
    const z = k.iz, n = z.length;
    if (k.izA <= 0 || n < 4) return;
    const sx = k.durum === 'yerde' ? z[n - 2] : k.x, sy = k.durum === 'yerde' ? z[n - 1] : k.y, ilk = k.izN - n / 2;
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.globalAlpha = k.izA * 0.35; g.strokeStyle = '#3a2448'; g.lineWidth = 5.4;
    g.beginPath(); g.moveTo(z[0], z[1]); for (let i = 2; i < n; i += 2) g.lineTo(z[i], z[i + 1]); g.lineTo(sx, sy); g.stroke();
    g.globalAlpha = k.izA * 0.95; g.lineWidth = 3.4;
    for (let i = 0; i < n; i += 2) {
      g.strokeStyle = GOKKUSAGI[Math.floor((ilk + i / 2) / 2) % 7];
      g.beginPath(); g.moveTo(z[i], z[i + 1]); g.lineTo(i + 2 < n ? z[i + 2] : sx, i + 2 < n ? z[i + 3] : sy); g.stroke();
    }
    g.globalAlpha = k.izA * 0.6; g.strokeStyle = '#fffaf0'; g.lineWidth = 0.9;
    g.beginPath(); g.moveTo(z[0], z[1] - 0.6); for (let i = 2; i < n; i += 2) g.lineTo(z[i], z[i + 1] - 0.6); g.lineTo(sx, sy - 0.6); g.stroke();
    g.globalAlpha = 1;
  }

  // ── Örtme: battaniye kumaş gibi bir ağ (5×4 köşe). Elde asılı → dalgalanarak Feza'nın üstüne iner, biçimini alır. ──
  // Her kare kendi dört köşesinden eğilip bükülür (tek parça kart gibi inmez). Bilbo altına girince köşeler kabarır.
  const MX = new Float64Array(20), MY = new Float64Array(20);
  function govdeUst(x) {   // uzanan Feza'nın üstündeki tümseğin yüksekliği (omuz ve kalça tombul, bacaklar incelir)
    const omuz = Math.exp(-Math.pow((x - (FX - 12)) / 22, 2)), kalca = Math.exp(-Math.pow((x - (FX + 12)) / 20, 2)), bacak = Math.exp(-Math.pow((x - (FX + 40)) / 18, 2));
    return FY - 5 - 21 * Math.max(omuz, kalca * 0.95, bacak * 0.6);
  }
  function agKur(u, tm) {
    const hx = S15.elX || BAX + 48, hy = S15.elY || ZY - 66;
    const kab = S15.ft > Z.kabar && S15.ft < Z.cik + 0.4 ? 1 - arasi(S15.ft, Z.cik, Z.cik + 0.4) : 0, kz = Math.max(0, S15.kabZ);
    const nefes = Math.sin(tm * 1.5) * 1.1;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const i = r * 5 + c;
      // elde: ellerden ileri (ayak ucuna doğru) açılmış tutulur, Feza'nın başının ÜSTÜNDE kalır (yüzü kapanmaz); uçları dalgalanır
      const sal = Math.sin(tm * 3.1 - c * 0.9) * c * 1.6;
      const ax = hx - 6 + c * 19 + r * 4, ay = hy - 10 - r * 7 + c * c * 0.9 + sal;
      // serili: omuzdan ayak ucuna (baş açıkta); uç sütunlar yumuşakça aşağı kıvrılır, ön sıralar yuvarlak sarkar
      const dx = FX - 19 + c * 19.5, top = govdeUst(dx) + (c === 0 || c === 4 ? 5 : 0);
      const dy = top + (FY + 9 - top) * Math.pow(r / 3, 1.7);
      const ux = (c - 2) * Math.pow(r / 3, 2) * 2.5;
      // her sütun sırayla iner (Babaanne'nin tarafından ayak ucuna): havalanıp kabarır, sonra yerleşir
      const uc = yum((u * 1.55) - (c / 4) * 0.55), kalk = Math.sin(uc * Math.PI) * (14 + c * 4);
      const dal = Math.sin(tm * 7 - c * 1.2 - r * 0.8) * 3.5 * (1 - u) * (u > 0 ? 1 : 0);
      let x = kar(ax, dx + ux, uc), y = kar(ay, dy, uc) - kalk + dal;
      if (u >= 1) y -= nefes * (c < 4 ? 1 - r / 4 : 0.3);
      if (kab > 0) { const dd = (x - S15.kabarX) / 30, gk = Math.abs(dd) < 1 ? 0.5 + 0.5 * Math.cos(dd * Math.PI) : 0; y -= gk * (5 + kz * 0.5) * kab * (1 - r / 6) + Math.sin(tm * 6 - c) * 1.2 * kab; x += gk * Math.sin(tm * 9) * 1 * kab; }
      MX[i] = x; MY[i] = y;
    }
  }
  function ortuCiz(u, tm) {
    agKur(u, tm);
    const ek = 1.1;   // dikiş aralığı kalmasın diye kareler hafif taşar
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const i0 = r * 5 + c, s = S15.slotlar[r * SUT + c], rn = (s && s.renk) || BA_RENK[0];
      const x0 = MX[i0], y0 = MY[i0], x1 = MX[i0 + 1], y1 = MY[i0 + 1], x2 = MX[i0 + 5], y2 = MY[i0 + 5], x3 = MX[i0 + 6], y3 = MY[i0 + 6];
      // iki üçgen yerine: ortalama paralelkenar (dört köşenin ortası çevresinde)
      const cx = (x0 + x1 + x2 + x3) / 4, cy = (y0 + y1 + y2 + y3) / 4;
      const ux = ((x1 - x0) + (x3 - x2)) / 2, uy = ((y1 - y0) + (y3 - y2)) / 2, vx = ((x2 - x0) + (x3 - x1)) / 2, vy = ((y2 - y0) + (y3 - y1)) / 2;
      g.save(); g.transform(ux * ek, uy * ek, vx * ek, vy * ek, cx, cy);
      const ob = kareCiz(rn, s && s.kimlik), p = 6 / K;
      g.drawImage(ob, -0.5 - p, -0.5 - p, 1 + 2 * p, 1 + 2 * p);
      g.restore();
    }
    // krem kenar ilmeği (dış çevre)
    g.strokeStyle = '#f7ead6'; g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath();
    for (let c = 0; c < 5; c++) (c ? g.lineTo : g.moveTo).call(g, MX[c], MY[c]);
    for (let r = 1; r < 4; r++) g.lineTo(MX[r * 5 + 4], MY[r * 5 + 4]);
    for (let c = 3; c >= 0; c--) g.lineTo(MX[15 + c], MY[15 + c]);
    for (let r = 2; r >= 0; r--) g.lineTo(MX[r * 5], MY[r * 5]);
    g.stroke();
    // ön kenarda sarkan püsküller ve iki köşe ponponu (battaniyenin kendi süsleri)
    for (let c = 0; c < 5; c++) {
      const i = 15 + c, a = 0.12 * ruz(tm * 1.5 + c) + 0.04 * Math.sin(tm * 2.1 + c);
      g.save(); g.translate(MX[i], MY[i] + 0.5); g.rotate(a); g.drawImage(OB.puskul, -6, -1.5, 12, 16.5); g.restore();
    }
    ponponCiz(MX[15], MY[15] + 1, 5, KOSE_RENK[0]); ponponCiz(MX[19], MY[19] + 1, 5, KOSE_RENK[3]);
    // Bilbo'nun kabartısı: battaniyeyle aynı örgüden yuvarlak, alçak bir tümsek (köpek sırtı gibi); dokununca zıplar
    const kab = S15.ft > Z.kabar && S15.ft < Z.cik + 0.4 ? yum((S15.ft - Z.kabar) / 0.35) * (1 - arasi(S15.ft, Z.cik, Z.cik + 0.4)) : 0;
    if (kab > 0.01) {
      const kz = Math.max(0, S15.kabZ), bx = S15.kabarX, by = govdeUst(bx) + 4 - kz * 0.5, rx = 25, ry = 14 * kab + 2 + kz * 0.5, ny = Math.sin(tm * 8) * 1.5 * kab;
      const sut = Math.max(0, Math.min(3, Math.floor((bx - (FX - 19)) / 19.5))), sl = S15.slotlar[sut];
      g.save(); g.beginPath(); g.ellipse(bx, by + ny, rx, ry, 0, Math.PI, 0); g.lineTo(bx + rx, by + 6 + kz * 0.5); g.lineTo(bx - rx, by + 6 + kz * 0.5); g.closePath(); g.clip();
      const ob = kareCiz((sl && sl.renk) || BA_RENK[0], sl && sl.kimlik); g.drawImage(ob, bx - rx - 6, by - ry - 6 + ny, rx * 2 + 12, ry + 18 + kz * 0.5);
      g.fillStyle = 'rgba(255,245,225,0.22)'; g.beginPath(); g.ellipse(bx + 6, by - ry * 0.6 + ny, rx * 0.6, ry * 0.35, 0, 0, PI2); g.fill();
      g.restore();
      g.strokeStyle = 'rgba(60,35,70,0.25)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(bx, by + ny, rx, ry, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    }
    // Bilbo battaniye altındayken kuyruğu dışarıda sallanır (dokununca daha hızlı ve geniş)
    if (S15.ft > Z.kabar && S15.ft < Z.cik) {
      const kh = S15.kuyrukHiz, kx = S15.kabarX + 22, ky = govdeUst(S15.kabarX) + 6 - Math.max(0, S15.kabZ) * 0.3, a = Math.sin(tm * 16 * kh) * 0.6 * Math.min(1.6, kh);
      g.save(); g.translate(kx, ky); g.rotate(-0.5 + a);
      g.fillStyle = '#5a3424'; g.beginPath(); g.ellipse(9, 0, 10, 3.6, 0, 0, PI2); g.fill();
      g.fillStyle = '#7a4a34'; g.beginPath(); g.ellipse(8, -1, 7, 1.6, 0, 0, PI2); g.fill();
      g.restore();
      // tepki merdiveninin gizli sürprizi: battaniyenin ön kenarından burnu çıkıp bakar
      const bu = S15.ft - S15.burunT;
      if (bu >= 0 && bu < 1.1) {
        const c = arasi(bu, 0, 0.18) * (1 - arasi(bu, 0.85, 1.1)), bx = S15.kabarX - 6, by = FY + 8 + (1 - c) * 6;
        g.save(); g.beginPath(); g.rect(bx - 14, FY + 4, 28, 20); g.clip();
        g.fillStyle = '#6b3f2c'; g.beginPath(); g.ellipse(bx, by, 7.5, 5.5, 0, 0, PI2); g.fill();
        g.fillStyle = '#2a1712'; g.beginPath(); g.ellipse(bx - 3.6, by - 1.6, 2.4, 1.8, 0, 0, PI2); g.fill();
        g.fillStyle = '#ff8fa3'; g.beginPath(); g.ellipse(bx + 1, by + 4.2, 2.2, 2.8 * c, 0, 0, PI2); g.fill();
        g.restore();
      }
    }
  }
  // Karakterler gece tonu ve kenar ışığıyla (dn15KarakterCiz; yoksa doğrudan). Karede yeni işlev kurulmaz.
  const BA_ARG = { x: 0, y: 0, s: 1, tm: 0 }, BB_ARG = { x: 0, y: 0, s: 1, tm: 0 };
  const baFn = c => babaanne15Ciz(c, BA_ARG.x, BA_ARG.y, BA_ARG.s, BA_ARG.tm, BA_O);
  const bbFn = c => bilbo15Ciz(c, BB_ARG.x, BB_ARG.y, BB_ARG.s, BB_ARG.tm, BB_O);
  const BA_KUTU = { w: 300, ust: 250, alt: 40 }, BB_KUTU = { w: 260, ust: 150, alt: 40 };   // ara tuvalin karakter çevresindeki payı
  function tonluCiz(fn, x, y, kutu) {
    const kc = window.dn15KarakterCiz;
    if (typeof kc === 'function') { kc(fn, x, y, kutu); return; }
    fn(g);
  }
  function bilboCiz(tm) {
    if (!S15.bilboSahip || typeof bilbo15Ciz !== 'function') return;
    const t = S15.ft, bb = S15.bb, o = BB_O;
    if (t > Z.kabar - 0.15 && t < Z.cik) return;   // battaniyenin altında (tümsek + kuyruk)
    const once = S15.asama === 'yuru' || t < Z.bilbo;
    o.poz = once ? (Math.abs(bb.v || 0) > 25 ? 'kos' : 'otur') : t < Z.kabar ? 'kos' : t < Z.silk ? 'yuru' : t < Z.yat2 ? 'silkelen' : 'uyu';
    o.yon = once ? (bb.yon || -1) : -1;
    const okSal = t - S15.bbKuyrukT < 1.6;   // uyurken dokununca kuyruğu sallanır
    o.kuyruk = o.poz === 'uyu' ? (okSal ? 1 : 0.15) : 1; o.agiz = null; o.faz = tm * 2;
    const yas = t - S15.opucukT; o.ruya = Math.max(arasi(yas, .3, .65) * (1 - arasi(yas, 1.4, 2.05)), okSal ? arasi(t - S15.bbKuyrukT, 0.1, 0.4) * (1 - arasi(t - S15.bbKuyrukT, 1.2, 1.6)) : 0);
    g.globalAlpha = t < Z.kabar ? 1 - arasi(t, Z.kabar - 0.35, Z.kabar - 0.15) : arasi(t, Z.cik, Z.cik + 0.2);
    const dr = bb.derin || 0;
    BB_ARG.x = bb.x; BB_ARG.y = ZY - 12 * dr; BB_ARG.s = 1 - 0.1 * dr; BB_ARG.tm = tm;
    try { tonluCiz(bbFn, bb.x, ZY, BB_KUTU); } catch (e) { /* Bilbo hatası finali durdurmasın */ }
    g.globalAlpha = 1;
  }
  const BB_O = { poz: 'dur', yon: -1, kuyruk: 1, agiz: null, yumakRenk: '#ff7aa8', faz: 0 };

  function fezaCiz(tm) {
    if (typeof fezaCizPoz !== 'function') return;
    const t = S15.ft;
    try {
      if (t < Z.otur + 0.5) {   // ayakta → oturuş (yumuşak çapraz geçiş)
        const k = arasi(t, Z.otur, Z.oturB);
        if (k < 1) { g.globalAlpha = 1 - k; fezaCizPoz(g, FX, ZY, 1, 'ayakta', tm); }
        if (k > 0) { g.globalAlpha = k; fezaCizPoz(g, FX, FY, 1, 'uyanis', 1.15); }
        g.globalAlpha = 1;
      } else if (t < Z.yat) fezaCizPoz(g, FX, FY, 1, 'uyanis', 1.15);
      else if (t < Z.yatB) fezaCizPoz(g, FX, FY, 1, 'uyanis', kar(1.1, 0.0, arasi(t, Z.yat, Z.yatB)));   // oturuştan uzanmaya
      else if (t < Z.uyku) fezaCizPoz(g, FX, FY, 1, 'bakis', tm);       // gözler açık, Babaanne'ye/göğe bakar
      else fezaCizPoz(g, FX, FY, 1, 'uykuya_dalis', Math.min(t - Z.uyku, 4) + (t - Z.uyku > 4 ? (t - Z.uyku - 4) * 0.2 : 0));
    } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.feza', e); }
  }
  function pirilUcarCiz(tm) {   // uzanana kadar Pırıl Feza'nın üstünde süzülür
    if (typeof pirilCizPoz !== 'function') return;
    const pr = S15.piril;
    try { g.save(); g.translate(pr.x, pr.y); g.rotate(Math.sin(tm * 1.5) * 0.05); pirilCizPoz(g, 0, 0, 1, 'ucus', tm); g.restore(); }
    catch (e) { g.restore(); }
  }
  function babaanneCiz(tm) {
    if (typeof babaanne15Ciz !== 'function') return;
    const B = S15.ba;
    const o = BA_O;
    o.poz = B.poz; o.yon = B.yon; o.ifade = B.ifade; o.faz = B.faz; o.sepet = B.poz !== 'ort' && B.poz !== 'saril' && B.poz !== 'otur_saril' && B.pozOnce !== 'otur_saril';
    o.pozB = B.pozOnce; o.gecis = yum(B.gecis); o.yuruK = 0; o.yuruKB = 0; o.bak = 0;
    o.u = B.u || 0; o.oksa = B.poz === 'otur_saril' && S15.ft > Z.sarilU; o.battaniye = false; o.puf = false;
    o.opucukYasi = S15.ft - S15.opucukT;
    const yakin = Math.abs(B.x - P.x) < 80 && S15.asama !== 'sinema' && S15.asama !== 'bitti' ? 1 : (S15.asama === 'sinema' && Math.abs(B.x - FX) < 80 ? 1 : 0);
    S15.baDerin = kar(S15.baDerin || 0, yakin, 0.08);
    const dr = S15.baDerin;
    // Pırıl öğrettikten sonra, çocuk öpücük gönderene dek Babaanne'nin arkasında yumuşak pembe bir ışık atar (ipucu)
    if (S15.ogretti && !S15.opucukSay && S15.ft < Z.kalpB) { g.globalAlpha = 0.16 + 0.12 * Math.sin(S15.t * 3); g.drawImage(OB.pembe, B.x - 60, ZY - 150, 120, 120); g.globalAlpha = 1; }
    BA_ARG.x = B.x; BA_ARG.y = B.y - 10 * dr; BA_ARG.s = 1 - 0.08 * dr; BA_ARG.tm = tm;
    try { tonluCiz(baFn, B.x, B.y, BA_KUTU); } catch (e) { if (typeof omHataBildir === 'function') omHataBildir('final15.babaanne', e); }
  }
  const BA_O = { poz: 'dur', yon: 1, ifade: '', faz: 0, sepet: true, pozB: '', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0, u: 0, oksa: false, battaniye: false, puf: false };

  function kuzularCiz() {
    if (window.KUZU15 || typeof V15 === 'undefined' || !V15) return;   // kuzu durağı kendi kuzularını kıvırıyorsa onu çizmeyiz
    const n = Math.min(3, Math.max(0, +V15.kuzu || 0));
    const yer = [FX - 182, FX + 228, FX - 234];   // kenarlarda: Babaanne'den ≥ 85, Bilbo ve fenerden uzak
    for (let i = 0; i < n; i++) resim(OB.kuzu, yer[i], ZY, 1 + 0.02 * Math.sin(S15.t * 1.3 + i));
  }

  // Yün ip (koyu alt vuruş + desenli orta + ince açık çizgi): YD15.ip, yoksa üç düz vuruş
  function ipCiz(x0, y0, cx, cy, x1, y1, kalin, renk) {
    if (window.YD15) { try { YD15.ip(g, x0, y0, cx, cy, x1, y1, kalin, renk); return; } catch (e) { /* yedek */ } }
    g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1);
    g.strokeStyle = '#4a3466'; g.lineWidth = kalin * 1.4; g.stroke(); g.strokeStyle = renk; g.lineWidth = kalin; g.stroke();
  }
  function yildizKalpCiz() {
    const t = S15.ft, Y = S15.yildizlar, n = Y.length;
    if (t < Z.yildiz) return;
    if (S15.hdy === undefined) {   // kalbi bir kez yerleştir: görünen göğün üst kısmında (kamera ne olursa olsun)
      const gorH = typeof cv !== 'undefined' && cv.height && S ? cv.height / S : 560;
      const hy = Math.min(ZY - 230, Math.max(HY, cam.y + gorH * 0.26));
      S15.hdy = hy - HY;
      for (const s of Y) s.y += S15.hdy;
    }
    const HYs = HY + S15.hdy;
    // çocuğun takımyıldızı: dokunduğu yıldızlara sırayla uzanan lavanta yün ip
    const ca = 1 - arasi(t, Z.kalpB, Z.kalpB + 2.5), nc = S15.cocuk.length;
    if (nc && ca > 0) {
      g.globalAlpha = ca;
      for (let m = 0; m < nc; m++) {
        const b = Y[S15.cocuk[m]], u = yum((t - S15.cocukT[m]) / 0.35), ax = S15.cocukAX[m], ay = S15.cocukAY[m];
        const ex = kar(ax, b.x, u), ey = kar(ay, b.y, u);
        ipCiz(ax, ay, (ax + ex) / 2, (ay + ey) / 2 + 9, ex, ey, 2.3, '#c3a6ff');
      }
      g.globalAlpha = 1;
    }
    // kalp ipi (sıcak pembe bükümlü yün): yıldızdan yıldıza ilerler, kalp kısa bir an parlar, sonra ip söner.
    // Çocuk yıldızlara dokunduysa ip onun ilk yıldızından başlar ve ikinci yıldızına doğru döner (önce çocuğun sırasını izler).
    const ipU = arasi(t, Z.ip, Z.ipB), ipA = 1 - arasi(t, Z.kalpB, Z.kalpB + 2.5);
    if (ipU > 0 && ipA > 0) {
      if (!S15.ipKur) {
        S15.ipKur = 1;
        if (nc) { S15.ipS0 = S15.cocuk[0]; if (nc > 1) { const d = (S15.cocuk[1] - S15.ipS0 + n) % n; S15.ipYon = d <= n / 2 ? 1 : -1; } }
      }
      const s0 = S15.ipS0, yn = S15.ipYon, top = ipU * n;
      const desen = window.YD15 ? YD15.ipDesen(g, '#ff9cc4') : null;
      g.lineCap = 'round'; g.lineJoin = 'round';
      for (let kat = 0; kat < 4; kat++) {
        g.globalAlpha = ipA * (kat === 0 ? 0.25 : kat === 1 ? 0.5 : kat === 2 ? 0.95 : 0.75);
        g.strokeStyle = kat === 0 ? '#ff8cbe' : kat === 1 ? '#b8487a' : kat === 2 ? (desen || '#ff9cc4') : '#ffe9f2';
        g.lineWidth = kat === 0 ? 9 : kat === 1 ? 5.2 : kat === 2 ? 3.4 : 0.9;
        const a0 = Y[((s0 % n) + n) % n];
        g.beginPath(); g.moveTo(a0.x, a0.y);
        for (let i = 1; i <= n; i++) {
          const a = Y[((s0 + yn * (i - 1)) % n + n) % n], b = Y[((s0 + yn * i) % n + n) % n], k = ke(top - (i - 1));
          if (k <= 0) break;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + 6;   // ip hafif sarkık
          if (k >= 1) g.quadraticCurveTo(mx, my, b.x, b.y);
          else { const qx = kar(a.x, mx, k), qy = kar(a.y, my, k), ex = kar(kar(a.x, mx, k), kar(mx, b.x, k), k), ey = kar(kar(a.y, my, k), kar(my, b.y, k), k); g.quadraticCurveTo(qx, qy, ex, ey); }
        }
        g.stroke();
      }
      g.globalAlpha = 1;
      // kalp parlaması (kısa an)
      const kp = arasi(t, Z.kalp, Z.kalp + 1.2) * (1 - arasi(t, Z.kalpB - 1, Z.kalpB + 1.5));
      if (kp > 0.01) { g.globalAlpha = 0.45 * kp; const r = 170; g.drawImage(OB.pembe, HX - r, HYs - r + 20, r * 2, r * 2); g.globalAlpha = 1; }
    }
    // yıldızlar birer birer yanar (dokunulan yıldız pırıldar)
    for (let j = 0; j < n; j++) {
      const i = S15.ysira[j], s = Y[i];
      const yu = arasi(t, Z.yildiz + j * 0.48, Z.yildiz + j * 0.48 + 0.5);
      if (yu <= 0) continue;
      const pd = t - s.dokunT, pir = pd >= 0 && pd < 0.6 ? Math.sin(pd / 0.6 * Math.PI) * 0.5 : 0;
      const tw = 0.82 + 0.18 * Math.sin(S15.t * 2.3 + s.faz), r = (13 + 10 * geriEsne(yu) * (1 - 0.3 * yu)) * tw * (1 + pir);
      g.globalAlpha = yu; g.drawImage(OB.yildiz, s.x - r, s.y - r, r * 2, r * 2);
    }
    g.globalAlpha = 1;
  }

  // Zeminin hemen üstü: minder, fener ve ışığı (hep), sinemada Babaanne arkada
  function cizArka(tm) {
    if (!ekranda()) return;
    obHazirla();
    const fa = 0.55 + 0.06 * Math.sin(S15.t * 2.1) + 0.03 * Math.sin(S15.t * 7.3);
    g.globalAlpha = fa; g.drawImage(OB.sicak, FENER_X - 150, ZY - 270, 300, 300); g.globalAlpha = 1;
    // yığın (Feza değince hafifçe ezilip yaylanır) + üstünde fener
    const z = S15.yiginZip || 0, ez = Math.sin(z * Math.PI * 2) * 0.06 * z;
    g.save(); g.translate(YIGIN_X, ZY); g.scale(1 + ez, 1 - ez); resim(OB.yigin, 0, 0, 1); g.restore();
    resim(OB.fener, FENER_X, ZY - 82 * (1 - ez), 1);
    resim(OB.minder, FX + 4, ZY, 1);
  }
  function ciz(tm) {
    const havada = S15.asama === 'etkinlik' || S15.asama === 'tamam' || S15.asama === 'yuru';   // battaniye Feza'nın peşinden süzülür: minder ekranda olmasa da çizilir
    if (!ekranda() && !havada) return;
    obHazirla();
    const sinema = S15.asama === 'sinema' || S15.asama === 'bitti';
    yildizKalpCiz();
    if (sinema) hatiraCiz();
    if (sinema || S15.asama === 'yuru') kuzularCiz();
    if (sinema) babaanneCiz(tm);
    // battaniye: havada (ya da Babaanne'nin ellerinde, örtme başlayana dek)
    const t = S15.ft;
    if (!sinema || t < Z.ortU) {
      const aci = sinema ? 0 : Math.sin(S15.bob * 0.8) * 0.025;
      battaniyeCiz(S15.bsx, S15.bsy, S15.bsOlc, aci, S15.parla);
    }
    // bekleyen/uçan kareler: peşlerinde gökkuşağı ip, yaylı ezilme-uzama, sırayla hoplama (getirilenler cizOn'da)
    if (!sinema) for (const k of S15.kareler) {
      izCiz(k);
      if (k.durum === 'yerde' || k.durum === 'gel' || k.durum === 'atla') continue;
      const gir = yum(k.gir);
      let sc = (k.durum === 'tut' ? 1.1 : 1) * (0.6 + 0.4 * gir) * (k.durum === 'uc' ? kar(1, 0.95, k.u) : 1) * (1 + 0.18 * Math.sin(k.sq * Math.PI));
      let hy = 0, sx = 1, sy = 1, ang = 0;
      if (k.durum === 'bekle' && k.hop < 1) {   // "beni seç": çömel → zıpla (uzar) → in (ezilir) → yaylanıp otur
        const h = k.hop;
        hy = -20 * Math.sin(ke((h - 0.15) / 0.62) * Math.PI);
        const ez = h < 0.15 ? Math.sin(h / 0.15 * Math.PI) * 0.18 : h < 0.77 ? -0.12 * Math.sin((h - 0.15) / 0.62 * Math.PI) : Math.sin((h - 0.77) / 0.23 * Math.PI * 2) * 0.16 * (1 - (h - 0.77) / 0.23);
        sx = 1 + ez; sy = 1 - ez;
      }
      if (k.durum === 'tut' || k.durum === 'uc') {   // hıza göre hareket yönünde uzar
        const v = Math.hypot(k.vx, k.vy), e = Math.min(0.22, v / 1600);
        if (e > 0.01) { ang = Math.atan2(k.vy, k.vx); sx = 1 + e; sy = 1 - e * 0.8; }
      }
      if (k.durum === 'bekle') { g.globalAlpha = (0.22 + 0.12 * Math.sin(S15.t * 2.4 + k.faz)) * gir; g.drawImage(OB.isik, k.x - 40, k.y - 40 + hy, 80, 80); }
      g.globalAlpha = gir;
      g.save(); g.translate(k.x, k.y + hy + (sy < 1 && k.durum === 'bekle' ? (1 - sy) * K * 0.5 : 0));
      if (ang) g.rotate(ang);
      g.scale(sx * sc * S15.bsOlc, sy * sc * S15.bsOlc);
      if (ang) g.rotate(-ang);
      const kik = k.kik > 0 ? Math.sin(S15.t * 34) * 0.14 * k.kik : 0;   // dokununca kıkırdar gibi titrer
      kareYap(g, k.renk, k.kimlik, 0, 0, 1, (k.durum === 'bekle' ? Math.sin(S15.bob * 1.2 + k.faz) * 0.08 : 0) + kik);
      g.restore();
      g.globalAlpha = 1;
    }
    if (S15.asama === 'yuru') bilboCiz(tm);   // yürürken (Feza'nın arkasındaki katmanda)
    if (sinema) {
      const bilboOnce = t < Z.bilbo;   // ayak ucuna koşarken Feza'nın arkasında kalır
      if (bilboOnce) bilboCiz(tm);
      fezaCiz(tm);
      pirilUcarCiz(tm);
      if (t >= Z.ortU) {   // örtme: ellerden dalgalanarak Feza'nın üstüne serilir
        ortuCiz(arasi(t, Z.ortU, Z.ortB), tm);
        const p = 0.12 + 0.2 * arasi(t, Z.ortB, Z.ortB + 1) + 0.06 * Math.sin(S15.t * 1.6);   // battaniye yumuşakça parlar
        g.globalAlpha = p; g.drawImage(OB.isik, FX - 110, FY - 120, 220, 220); g.globalAlpha = 1;
      }
      if (!bilboOnce) bilboCiz(tm);
      kalplerCiz();
    }
    // parıltılar
    g.fillStyle = '#fff4d0';
    for (const p of PARCA) if (p.on) { g.globalAlpha = 1 - p.t; g.beginPath(); g.arc(p.x, p.y, p.r * (1 - p.t * 0.5), 0, PI2); g.fill(); }
    g.globalAlpha = 1;
  }
  // Feza'nın önünde: getirilen kareler (Bilbo'nun ağzında, kuzunun sırtında, Pırıl'ın altında) ve taşıyıcıdan zıplayışları
  function cizOn(tm) {
    if (S15.asama === 'sinema' || S15.asama === 'bitti' || !S15.kareler.length) return;
    for (const k of S15.kareler) {
      if ((k.durum !== 'gel' && k.durum !== 'atla') || k.gizli) continue;
      const a = (k.durum === 'gel' ? 0.55 : kar(0.55, 1, yum(k.u))) * (k.durum === 'atla' ? kar(1, S15.bsOlc, k.u) : 1);
      if (k.kimTasir === 'piril' && k.durum === 'gel' && k.ipA > 0 && typeof D !== 'undefined') {   // Pırıl'dan sarkan kısa yün ip
        g.globalAlpha = k.ipA; ipCiz(D.x, D.y + 8, (D.x + k.x) / 2 + 3, (D.y + k.y) / 2 + 2, k.x, k.y - K * a * 0.48, 1.4, '#ffb3cf'); g.globalAlpha = 1;
      }
      kareYap(g, k.renk, k.kimlik, k.x, k.y, a, k.aci || 0.0001);
    }
  }

  // ════════════════ dokunma ════════════════
  // Sinemadaki tepkiler (hepsi isteğe bağlı; yürümeyi etkilemez, olayı yutmaz)
  function yildizDokun(x, y) {
    const t = S15.ft, Y = S15.yildizlar, n = Y.length;
    if (t < Z.yildiz || t > Z.kalpB || S15.hdy === undefined) return false;
    for (let j = 0; j < n; j++) {
      const i = S15.ysira[j], s = Y[i];
      if (arasi(t, Z.yildiz + j * 0.48, Z.yildiz + j * 0.48 + 0.5) < 0.6 || Math.hypot(x - s.x, y - s.y) > 34) continue;
      s.dokunT = t;
      if (S15.cocuk.indexOf(i) < 0) {   // takımyıldıza ekle: ip bir önceki yıldızdan (ilkinde hatıra yumağından ya da Pırıl'dan) uzanır
        const m = S15.cocuk.length, on = m ? Y[S15.cocuk[m - 1]] : null, hat = S15.hatira && t > Z.yildiz + 1;
        S15.cocukAX.push(on ? on.x : hat ? S15.aniX : S15.piril.x); S15.cocukAY.push(on ? on.y : hat ? S15.aniY : S15.piril.y);
        S15.cocuk.push(i); S15.cocukT.push(t);
        mz('yildiz', { n: (m % 7) + 1 }); parilti(s.x, s.y, 6, 50);
      } else { mz('cin', { n: 5 }); parilti(s.x, s.y, 4, 40); }
      return true;
    }
    return false;
  }
  function kabartiDokun(x, y) {   // tepki merdiveni: 1 küçük hop, 3 büyük hop + çift "hav", 5 burnu dışarı çıkar
    const t = S15.ft;
    if (t < Z.kabar + 0.2 || t > Z.cik - 0.1) return false;
    const bx = S15.kabarX, by = govdeUst(bx);
    if (Math.abs(x - bx) > 36 || y < by - 30 || y > FY + 18) return false;
    S15.kabSay = t - S15.kabSon < 4 ? S15.kabSay + 1 : 1; S15.kabSon = t;
    const c = S15.kabSay;
    S15.kabV += 120 + 50 * Math.min(4, c); S15.kuyrukHiz = 1.4 + 0.25 * Math.min(4, c);
    mz('hav', { kez: c >= 3 ? 2 : 1, bogu: true });
    if (c === 5) { S15.burunT = t; mz('kikir', { n: 2 }); }
    if (c >= 3) pof(bx, by - 6, '#fff4e2', 4);
    return true;
  }
  function dokun(x, y, id) {
    if (S15.asama === 'sinema') {
      if (yildizDokun(x, y) || kabartiDokun(x, y)) return false;
      const t = S15.ft, bb = S15.bb, B = S15.ba;
      if (S15.bilboSahip && t > Z.cik + 0.5 && Math.abs(x - bb.x) < 46 && y > ZY - 58 && y < ZY + 15) {   // uyuyan Bilbo: kuyruk + uykulu boğuk "hav"
        if (t - S15.bbKuyrukT > 1) { S15.bbKuyrukT = t; mz('hav', { kez: 1, bogu: true }); }
        return false;
      }
      if (Math.abs(x - B.x) < 44 && y > ZY - 140 && y < ZY + 10) { iyiGeceler('ba'); return false; }   // Babaanne'ye öpücük
      if (Math.hypot(x - S15.aniX, y - S15.aniY) < 72 || (x > FX - 90 && x < FX + 150 && y > FY - 115 && y < ZY + 25)) iyiGeceler('ani');
      return false;
    }
    if (S15.asama !== 'etkinlik' && S15.asama !== 'bekle') return false;
    if (S15.asama === 'bekle') { if (P.x < BASLA_X - 300) return false; kareleriHazirla(); S15.asama = 'etkinlik'; S15.et = 0; S15.sonIlerleme = 0; soyle('p_yn_final_kare'); }
    // bekleyen (ya da getirilmekte olan) kareye isabet → tut (sürüklenebilir; bırakınca en yakın boşa uçar)
    let en = null, ed = 46;
    for (const k of S15.kareler) {
      if (k.durum !== 'bekle' && ((k.durum !== 'gel' && k.durum !== 'atla') || k.gizli)) continue;
      const d = Math.hypot(k.x - x, k.y - y) * (k.durum === 'gel' ? 1.35 : 1);
      if (d < ed) { ed = d; en = k; }
    }
    if (en) en.elle = true;
    if (en) {
      en.durum = 'tut'; en.tut = id; en.ox = en.x - x; en.oy = en.y - y; en.tx = en.x; en.ty = en.y - 8; en.vx = 0; en.vy = -120; en.sq = 1; en.kik = 1; en.aci = 0;
      S15.sonIlerleme = S15.et; mz('kikir', { n: S15.kareler.indexOf(en) % 4 }); return true;
    }
    // boş yere isabet → en yakın bekleyen kare oraya uçar
    for (const s of S15.slotlar) {
      if (!s.bos || s.renk || s.hedef) continue;
      const [sx, sy] = slotXY(s);
      if (Math.abs(x - sx) < K * 0.6 * S15.bsOlc && Math.abs(y - sy) < K * 0.6 * S15.bsOlc) {
        let k2 = null, d2 = 1e9;
        for (const k of S15.kareler) { if (k.durum !== 'bekle') continue; const d = Math.hypot(k.x - sx, k.y - sy); if (d < d2) { d2 = d; k2 = k; } }
        if (!k2) return false;
        hatiraSec(k2);
        s.hedef = k2; k2.slot = s; k2.durum = 'uc'; k2.u = 0; k2.ax = k2.x; k2.ay = k2.y; S15.sonIlerleme = S15.et;
        return true;
      }
    }
    return false;
  }
  function surukle(x, y, id) {
    for (const k of S15.kareler) if (k.durum === 'tut' && k.tut === id) { k.tx = x + k.ox; k.ty = y + k.oy; S15.sonIlerleme = S15.et; return true; }
    return false;
  }
  function birak(x, y, id) {
    for (const k of S15.kareler) if (k.durum === 'tut' && k.tut === id) { ucur(k); return true; }
    return false;
  }

  addEventListener('keydown', e => { if (e.code === 'KeyE' && !e.repeat && iyiGeceler('ani')) e.preventDefault(); });
  YUN15.durak({ ad: 'final', x0: BASLA_X / T, x1: 2040, kur, adim, cizArka, ciz, cizOn, dokun, surukle, birak });
})();
