/* kaydirak15.js — Bölüm 15 "Babaannemin Yün Ülkesi", durak 8: KURDELE KAYDIRAĞI (sütun 1280–1480, gün batımına doğru).
   Yol dev bir YÜN YUMAĞI tepesine çıkar. Tepenin basamakları görünür tombul PONPONLARDIR (ksilofon): Feza yürüyerek çıkar,
   bastığı ponpon yastık gibi ezilir ve Fa majör gamın bir notasını çalar (inerken ezgi aşağı iner). Tepedeki ahşap makaradan
   uzun bir ÖRGÜ ATKI açılır (3 sıra yan yatık tombul V, ribanalı kenar kordonları, lif kenarı, ucunda püskül); örgü kılıflı
   direklere oturur, dalga dalga aşağı iner. Feza makaranın önünden atkıya adım atınca oturur ve KAYAR (P.ucus yolculuğu):
   hızlanır, üç yumuşak tümsekte havalanır (her tümsekte yükselen nota), havadaki 9 ponponu toplar (toplamak şart değil;
   toplananlar Feza'nın arkasında renkli bir kuyruk olur, sayısı görünür). Atkı Feza'nın altında yalnız çizimde çöker,
   arkasında dalgalanarak toparlanır; makara kayış hızıyla döner; kayış boyunca sürekli hışırtı (MZ15 'kayis').
   Kayarken ekrana dokunmak (ya da boşluk) Feza'yı hoplatır; tümsek tepesinde dokunursa havada TAKLA atar (ışıltı izi, yunKayTakla).
   Sonda büyük ponpon yığınına "puf" diye gömülür: kuyruktaki ponponlar havai fişek gibi yükselip sırayla notayla patlar,
   yığının ponponları tek tek saçılıp yaylanarak geri yuvarlanır; Feza ile Bilbo başlarını AYNI anda çıkarır, ikisinin de
   kafasına birer ponpon konar, birlikte "hapşu!" der, Babaanne kahkaha atar; önce Bilbo, sonra Feza yığından sağa sıçrar.
   Yığının ilerisindeki zıplatan ponpon kayıştan sonra ışıldar ("Ponpona bas, bir daha kay!"): üstüne zıplayınca (ya da yanında
   dururken ona dokununca) Feza tepeye geri uçar. 1. kayışta Bilbo aşağıdan yanında koşar; 2. kayışta atkı gökkuşağına döner ve
   Bilbo önde karnı üstü kayar; 3. kayıştan sonra Pırıl da arkadan kayar. Dokunmasa da her şey kendiliğinden tamamlanır.
   Dokununca tepki (hepsi false döner, yürüme parmağı yutulmaz; arka arkaya dokununca tepki büyür): yığın, zıplatan, makara
   (5. dokunuşta gökkuşağı sürprizi), asılı ponpon, ponpon basamak.
   Babaanne kaymaz: kendi takibiyle aşağıdaki yoldan yürür, varınca alkışlar. Devralınan Bilbo `dn15KarakterCiz` ile (yedekli).
   Ponponlar `YD15.ponpon` (yoksa eski önbellek resmi). Yalnız BOLUM_NO === 15 iken iş yapar. Kare başına nesne/gradyan üretmez;
   gradyanlar ve dokular önbellek tuvallerine bir kez çizilir; tepe resmi dört işe bölünüp karede en çok bir iş yapılır.

   SES15 (yeni Pırıl cümleleri; ses.js'e b15-koord ekler, kayıt yokken sessiz geçer):
     p_yn_kaydirak_tekrar  "Ponpona bas, bir daha kay!"
     p_yn_kaydirak_takla   "Tümsekte dokun, takla at!"
   (eskiler: p_yn_kaydirak_kay, p_yn_kaydirak_yardim, p_yn_kaydirak_sevinc) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  // ── yerleşim (dünya birimi; T = 40) ──
  const TEPE0 = 1284 * T;              // tepenin eteği (ilk basamak)
  const BAS_N = 10, BAS_W = 64, BAS_H = 16;
  const TEPE_Y = 720 - BAS_N * BAS_H;  // tepenin üstü (y 560)
  const RS = 1306 * T;                 // kurdelenin (atkının) inişe geçtiği yer (tepenin sağ kenarı)
  const RE = 1425 * T;                 // atkının sonu (yığına fırlatan dudak)
  const HX = 1433 * T;                 // ponpon yığınının ortası
  const HR = 150, HH = 122;            // yığının yarı genişliği, yüksekliği
  const CIK_X = HX + 300;              // Feza yığından buraya sıçrayıp iner
  const ZX = 1449 * T;                 // tepeye geri fırlatan zıplatan ponpon
  const G = 1300;                      // kayarken yerçekimi
  const MK_X = RS - 150, MK_Y = TEPE_Y - 22;   // makara (atkı buradan açılır)
  const KUR = { ana: '#ff7c9c', acik: '#ffc0cf', koyu: '#d9566f', golge: '#b8455d' };   // atkının ilk rengi (pembe)
  const GOK = ['#ff8fab', '#ffb088', '#f5d36c', '#8fd8b5', '#8cc6f0', '#b8a0ea'];         // 2. kayıştan sonra gökkuşağı şeritleri
  const PON = [
    ['#e6dcf5', '#c4b0e2', '#9a84c4'], ['#d4f0e2', '#a3d9c0', '#74b39a'], ['#ffd9cc', '#f4a995', '#d27f6c'],
    ['#fbebb8', '#e9c56a', '#c39a3f'], ['#ffd6e0', '#ff9db5', '#d9607e'], ['#d6ecff', '#9fcdf2', '#6c9fcc']];
  const BAS_RENK = [4, 2, 3, 1, 5, 0];                                       // basamak ponponları gökkuşağı sırasıyla
  const GAM = [65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86, 88];     // Fa majör (MIDI)
  const TAU = Math.PI * 2;
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const kel = (a, b, u) => a + (b - a) * u;
  const ken = (v, a, b) => v < a ? a : v > b ? b : v;

  // ── kurdelenin çizgisi: dalga dalga iniş + üç tümsek + sonda yukarı kıvrılan dudak (Feza'nın oturduğu yüzey) ──
  const TUMSEK = [[0.36, 58, 100], [0.6, 56, 100], [0.82, 50, 96]];   // [konum 0..1, yükseklik, genişlik]
  function kurY(x) {
    const u = (x - RS) / (RE - RS);
    let y = TEPE_Y + 62 * sm(u / 0.15) + 22 * ken(u, 0, 1);
    for (let i = 0; i < TUMSEK.length; i++) { const d = x - (RS + TUMSEK[i][0] * (RE - RS)); y -= TUMSEK[i][1] * Math.exp(-d * d / (2 * TUMSEK[i][2] * TUMSEK[i][2])); }
    y -= 34 * sm((u - 0.955) / 0.045);
    return y;
  }
  const kurEgim = x => (kurY(x + 6) - kurY(x - 6)) / 12;
  // tepenin üstü (basamakların orta noktalarından geçen yumuşak çizgi)
  const TEPE_N = [[TEPE0 - 50, 720]];
  for (let i = 0; i < BAS_N; i++) TEPE_N.push([TEPE0 + BAS_W * (i + 0.5), 720 - BAS_H * (i + 1)]);
  TEPE_N.push([RS, TEPE_Y]);
  function tepeY(x) {
    if (x <= TEPE_N[0][0]) return 720;
    for (let i = 1; i < TEPE_N.length; i++) if (x <= TEPE_N[i][0]) { const a = TEPE_N[i - 1], b = TEPE_N[i]; return kel(a[1], b[1], sm((x - a[0]) / (b[0] - a[0]))); }
    return TEPE_Y;
  }
  const yiginUst = x => { const d = (x - HX) / HR; return d <= -1 || d >= 1 ? 720 : 720 - HH * Math.sqrt(1 - d * d); };
  // önceden hesaplanmış çizgi noktaları (atkının yer gölgesi ve tepe çizgisi için; 30 birim aralık)
  const KX = [], KY = [];
  for (let x = MK_X; x <= RE + 0.1; x += 30) { KX.push(x); KY.push(kurY(x)); }
  const TX = [], TY = [];
  for (let x = TEPE0 - 60; x <= RS + 0.1; x += 30) { TX.push(x); TY.push(tepeY(x)); }

  // ── tepe basamakları (görünmez cisimler, üstten basılan; her biri öncekinden 16 birim yüksek → yürüyerek çıkılır).
  //    Görünüşleri ksilofon ponponlarıdır (BAS); cisimler değişmedi. ──
  TUR.kaydet('k15KayBasamak', {});
  for (let i = 0; i < BAS_N; i++) {
    const w = i === BAS_N - 1 ? RS - (TEPE0 + BAS_W * i) : BAS_W;
    const n = nesne('k15KayBasamak', 0, 720, {});
    n.x = TEPE0 + BAS_W * i + w / 2;
    n.cisim = { w, h: BAS_H * (i + 1), tip: 'ustten', aktif: true, dx: 0, dy: 0 };
  }
  // ── tepeye geri fırlatan zıplatan ponpon (üstüne zıplanınca; yandan geçilir) ──
  TUR.kaydet('k15KayZiplat', {
    kur(o) { o.ez = 0; o.ezV = 0; o.cisim = { w: 104, h: 44, tip: 'ustten', aktif: true, dx: 0, dy: 0 }; },
    guncelle(o, dt) { if (!(dt > 0)) return; o.ezV += (-170 * o.ez - 9 * o.ezV) * dt; o.ez += o.ezV * dt; },
    ustune(o) { o.ez = 0.4; o.ezV = -2; if (!P.ucus && DURUM === 'oyun') firlat(o); }
  });
  const ZIP = nesne('k15KayZiplat', 0, 720, {}); ZIP.x = ZX;

  // ── ksilofon basamakları: 9 basamak + düzlükte 2 ponpon (atkı makaranın altından başlar) ──
  const BAS = [];
  for (let i = 0; i < BAS_N - 1; i++) BAS.push({ x0: TEPE0 + BAS_W * i, x1: TEPE0 + BAS_W * (i + 1), ust: 720 - BAS_H * (i + 1), r: 27, sx: 1.2 });
  for (let j = 0; j < 2; j++) { const x0 = TEPE0 + BAS_W * (BAS_N - 1) + 77 * j; BAS.push({ x0, x1: x0 + 77, ust: TEPE_Y, r: 29, sx: 1.33 }); }
  BAS.forEach((b, i) => { b.x = (b.x0 + b.x1) / 2; b.k = BAS_RENK[i % BAS_RENK.length]; b.nota = GAM[i]; b.ez = 0; b.ezV = 0; });

  // ── durum ──
  const KZ = { tip: 'k15Kaydirak', faz: '', t: 0, ft: 0, x: 0, y: 0, vx: 0, vy: 0, yer: false, ez: 0, aci: 0, sevinc: 0,
    basOnce: false, gx: 0, gy: 0, fx0: 0, fy0: 0, adim: null, takla: 0, taklaV: 0, hapA: 0 };
  const PR = { x: 0, y: 0, vx: 0, vy: 0, aci: 0, takla: 0 };
  const FZ_O = { aci: 0, vy: 0, ruzgar: 1, sevinc: 0 };
  const BI_O = { poz: 'otur', yon: -1, kuyruk: 1, faz: 0, adim: 0 };
  const st = { yigin: 0, yiginV: 0, kayis: 0, toplanan: 0, alkisBekle: 0, sesKay: false, sesYardim: false, sesSevinc: false,
    sesTakla: false, sesTekrar: false, sesK: '', sesT: 0, tekrarT: 0, yakinT: 0, tm: 0, makaraA: 0, makaraV: 0, akisT: 0,
    gokX: -1e9, gokV: 0, davet: false, davetT: 0, tumsekCal: 0, hapsuT: 0, enIyi: 0, isit: false, kayisSes: false };
  V15.kaydirak = V15.kaydirak || 0;
  const ses = (k, o) => { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, o || {}); } catch (e) { /* ses yoksa sessiz geç */ } };
  const mz = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) { /* yut */ } };
  const olay = (ad, v) => { try { OLAY.emit(ad, v); } catch (e) { /* yut */ } };
  const hata = (ad, e) => { if (typeof omHataBildir === 'function') omHataBildir(ad, e); };
  const puf = (x, y, n, cols, hiz, boy) => { if (typeof burst === 'function') burst(x, y, n, cols, hiz, 0.9, boy); };
  const lifPof = (x, y, renk, n, guc) => { const Y = window.YD15; if (Y && Y.pof) { try { Y.pof(x, y, renk, n, guc); } catch (e) { /* yut */ } } };
  const ovgu = () => { if (typeof window.YN15ovgu === 'function') { try { window.YN15ovgu(); } catch (e) { /* yut */ } } };
  const NOTA_O = { m: 65, x: 0 }, POF_O = { n: 0, x: 0 }, KAYIS_O = { v: 0 }, BOING_O = { g: 0.5 };
  const HAPSU_O = { n: 0.35, al: true }, KAHKAHA_O = { ifade: 'kahkaha' };
  const nota = (m, x) => { NOTA_O.m = m; NOTA_O.x = x; mz('nota', NOTA_O); };
  const pofSes = (n, x) => { POF_O.n = n; POF_O.x = x; mz('pof', POF_O); };
  const BEYAZ = ['#ffffff', '#fff3b0'];
  const RENK3 = PON.map(p => [p[1], p[0], '#fff7d6']);   // fişek / pof renkleri (bir kez)
  const TW = () => g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S);   // dünya dönüşümü (kancanın kurduğu)
  const VWd = () => (typeof VW === 'number' ? VW : 1300) / Math.max(0.5, cam.zoom || 1);
  const gor = (x0, x1) => x1 > cam.x - 60 && x0 < cam.x + VWd() + 60;

  // tepki merdiveni: aynı şeye 4 sn içinde arka arkaya dokunulunca düzey büyür (1 küçük, 3 büyük, 5 gizli sürpriz; sonra baştan)
  const MERD = Object.create(null);
  function merdiven(ad) { const m = MERD[ad] || (MERD[ad] = { n: 0, t: -9 }); m.n = st.tm - m.t < 4 ? m.n + 1 : 1; m.t = st.tm; return ((m.n - 1) % 5) + 1; }

  // ══════════ önbellek tuvalleri ══════════
  const ON = Object.create(null);
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  // yalnız üretimde kullanılan renk yardımcıları (karede çağrılmaz)
  const rgbAl = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const tonS = (t, f, a) => 'rgba(' + Math.min(255, Math.round(t[0] * f)) + ',' + Math.min(255, Math.round(t[1] * f)) + ',' + Math.min(255, Math.round(t[2] * f)) + ',' + (a == null ? 1 : a) + ')';
  const acS = (t, k, a) => 'rgba(' + Math.round(t[0] + (255 - t[0]) * k) + ',' + Math.round(t[1] + (255 - t[1]) * k) + ',' + Math.round(t[2] + (255 - t[2]) * k) + ',' + (a == null ? 1 : a) + ')';
  const el = (c, x, y, rx, ry) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); };

  // eski ponpon resmi (YD15 yoksa yedek): tombul ponpon (r 40), kenarda yumuşak tüyler
  function ponSprite(k) {
    const ad = 'p' + k; if (ON[ad]) return ON[ad];
    const r = 40, im = tuval(r * 2 + 24, r * 2 + 24), c = im.getContext('2d'), m = r + 12, p = PON[k];
    c.lineCap = 'round';
    for (let j = 0; j < 80; j++) {
      const a = j / 80 * TAU + hash(j + k * 100) * 0.1, l = r * (0.92 + hash(j * 3 + k) * 0.16);
      c.strokeStyle = j % 3 ? p[1] : p[2]; c.lineWidth = 4;
      c.beginPath(); c.moveTo(m + Math.cos(a) * r * 0.6, m + Math.sin(a) * r * 0.6); c.lineTo(m + Math.cos(a) * l, m + Math.sin(a) * l); c.stroke();
    }
    const q = c.createRadialGradient(m + r * 0.35, m - r * 0.4, r * 0.1, m, m, r * 0.95);
    q.addColorStop(0, '#ffffff'); q.addColorStop(0.18, p[0]); q.addColorStop(0.62, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(m, m, r * 0.9, 0, TAU); c.fill();
    return (ON[ad] = im);
  }
  const PO = { sx: 1, sy: 1, don: 0, hale: 1 };
  function ponCiz(k, x, y, r, sx, sy, don, hale) {
    const Y = window.YD15;
    if (Y && Y.ponpon) { PO.sx = sx || 1; PO.sy = sy || 1; PO.don = don || 0; PO.hale = hale == null ? 1 : hale; Y.ponpon(g, x, y, r, PON[k][1], PO); return; }
    const im = ponSprite(k), w = im.width * r / 40 * (sx || 1), h = im.height * r / 40 * (sy || 1);
    g.drawImage(im, x - w / 2, y - h / 2, w, h);
  }
  function parlakSprite() {   // yumuşak ışık halesi (toplanabilir ponponların ve zıplatanın arkasında)
    if (ON.hale) return ON.hale;
    const im = tuval(128, 128), c = im.getContext('2d'), q = c.createRadialGradient(64, 64, 4, 64, 64, 62);
    q.addColorStop(0, 'rgba(255,250,225,.9)'); q.addColorStop(0.4, 'rgba(255,230,200,.35)'); q.addColorStop(1, 'rgba(255,230,200,0)');
    c.fillStyle = q; c.fillRect(0, 0, 128, 128); return (ON.hale = im);
  }
  function yildizSprite() {   // ışıltı: yumuşak öz + dört kollu ince yıldız
    if (ON.yildiz) return ON.yildiz;
    const im = tuval(48, 48), c = im.getContext('2d'), q = c.createRadialGradient(24, 24, 0, 24, 24, 14);
    q.addColorStop(0, 'rgba(255,252,235,.95)'); q.addColorStop(0.35, 'rgba(255,236,190,.45)'); q.addColorStop(1, 'rgba(255,236,190,0)');
    c.fillStyle = q; c.fillRect(0, 0, 48, 48);
    c.fillStyle = 'rgba(255,253,240,.95)';
    c.beginPath(); c.moveTo(24, 2); c.quadraticCurveTo(25.5, 22.5, 46, 24); c.quadraticCurveTo(25.5, 25.5, 24, 46); c.quadraticCurveTo(22.5, 25.5, 2, 24); c.quadraticCurveTo(22.5, 22.5, 24, 2); c.fill();
    return (ON.yildiz = im);
  }

  // ══════════ ÖRGÜ ATKI ══════════
  // Karo: atkı boyunca 2 ilmek (KL birim); enine üstte ribana kordon + 3 sıra yan yatık tombul V (">" akış yönüne bakar) + altta
  // ribana kordon; dışında lif kenarı. Karede atkı eğri boyunca kirişlere bölünür, her kirişe karo afin dönüşümle oturtulur.
  const KL = 24, KH = 33, KM = 4, KO = 3, KMERK = 13;   // karo boyu, atkı eni, lif payı, üretim ölçeği; orta çizgi yüzeyin 13 altında
  const KAROLAR = new Map();
  function atkiKaro(renk) {
    let im = KAROLAR.get(renk); if (im) return im;
    im = tuval(KL * KO, (KH + 2 * KM) * KO);
    const c = im.getContext('2d'), t = rgbAl(renk), ust = -KH / 2, alt = KH / 2, KK = 5.5, SY = (KH - 2 * KK) / 3, IB = KL / 2;
    c.scale(KO, KO); c.translate(0, KM + KH / 2);   // (0,0): karonun sol ucu, atkının orta çizgisi
    c.lineCap = 'round';
    c.fillStyle = tonS(t, 0.7); c.fillRect(0, ust + KK - 1, KL, KH - 2 * KK + 2);   // ilmek araları: koyu kanal (oyuk gölgesi)
    for (let s = 0; s < 3; s++) for (let i = -1; i <= 2; i++) {   // taşan ilmekler de çizilir → karo dikişsiz tekrar eder
      const p = ((i % 2) + 2) % 2, v = 1 + (hash(p * 7 + s * 13 + t[0] * 0.01) - 0.5) * 0.1;   // ±%5 benekli yün
      const cy = ust + KK + SY * (s + 0.5), cx = i * IB;
      for (let yan = -1; yan <= 1; yan += 2) {   // V'nin iki tombul eğik bacağı
        c.save(); c.translate(cx + IB * 0.36, cy + yan * SY * 0.25); c.rotate(-yan * 0.5);
        c.fillStyle = tonS(t, 0.78 * v); el(c, -0.3, 0.7, IB * 0.4, SY * 0.31);      // bacağın gölgesi
        c.fillStyle = tonS(t, 0.9 * v); el(c, 0, 0.15, IB * 0.37, SY * 0.28);        // alt yarı
        c.fillStyle = tonS(t, 1.02 * v); el(c, 0.3, -0.3, IB * 0.3, SY * 0.21);      // tombul orta
        c.strokeStyle = tonS(t, 0.66, 0.35); c.lineWidth = 0.45;                      // büküm izi
        c.beginPath(); c.moveTo(-IB * 0.14, -SY * 0.2); c.lineTo(-IB * 0.06, SY * 0.22); c.moveTo(IB * 0.08, -SY * 0.22); c.lineTo(IB * 0.16, SY * 0.2); c.stroke();
        c.strokeStyle = acS(t, 0.55, 0.6); c.lineWidth = 0.7;                          // sağ üstten ışık
        c.beginPath(); c.ellipse(0.3, -0.3, IB * 0.24, SY * 0.15, 0, -2.6, -0.6); c.stroke();
        c.restore();
      }
    }
    for (let kk = 0; kk < 2; kk++) {   // ribana kenar kordonları: tüp gibi yuvarlanmış, dik kabartma sütunlu
      const y0 = kk ? alt - KK : ust, q = c.createLinearGradient(0, y0, 0, y0 + KK);
      q.addColorStop(0, acS(t, kk ? 0.15 : 0.32)); q.addColorStop(0.45, tonS(t, kk ? 0.95 : 1.02)); q.addColorStop(1, tonS(t, 0.66));
      c.fillStyle = q; c.fillRect(0, y0, KL, KK);
      for (let x = 0; x < KL; x += 3) {
        c.fillStyle = tonS(t, 0.68, 0.45); c.fillRect(x, y0 + 0.5, 0.7, KK - 1);
        c.fillStyle = acS(t, 0.5, kk ? 0.22 : 0.38); c.fillRect(x + 1.6, y0 + 0.9, 0.6, KK - 1.8);
      }
    }
    c.globalCompositeOperation = 'source-atop';   // atkının yüzü: üst yumuşak ışık, alt gölge (AO)
    const q2 = c.createLinearGradient(0, ust, 0, alt);
    q2.addColorStop(0, 'rgba(255,255,255,.1)'); q2.addColorStop(0.55, 'rgba(255,255,255,0)'); q2.addColorStop(1, tonS(t, 0.45, 0.22));
    c.fillStyle = q2; c.fillRect(0, ust, KL, KH);
    c.globalCompositeOperation = 'source-over';
    for (let j = 0; j < 16; j++) {   // lif kenarı: üstte ışıkta açık lifler, altta gölgede koyu lifler
      const x = (j + 0.5) * KL / 16 + (hash(j * 3.1 + t[1] * 0.01) - 0.5) * 0.8, L = 2 + hash(j * 5.7) * 2.6, b = (hash(j * 2.3) - 0.5) * 2;
      c.lineWidth = 0.45;
      c.strokeStyle = acS(t, 0.6, 0.55); c.beginPath(); c.moveTo(x, ust + 0.8); c.quadraticCurveTo(x + b * 0.6, ust - L * 0.5, x + b, ust - L); c.stroke();
      c.strokeStyle = tonS(t, 0.72, 0.38); c.beginPath(); c.moveTo(x, alt - 0.8); c.quadraticCurveTo(x - b * 0.5, alt + L * 0.4, x - b * 0.8, alt + L * 0.8); c.stroke();
    }
    KAROLAR.set(renk, im);
    return im;
  }
  // atkının çökmesi (yalnız çizimde): Feza'nın altında Gauss çukur + arkasında sönen dalga
  const DP = { x: 0, y: 0, v: 0, w: 0, f: 0 };
  function dipAt(x) {
    const d = x - DP.x; let v = 0;
    if (d > -150 && d < 130) v += DP.y * Math.exp(-d * d / 2592);
    if (d < 0 && d > -330 && DP.w > 0.05) v += DP.w * Math.sin(-d * 0.05 - DP.f) * Math.exp(d / 110);
    return v;
  }
  const yC = x => kurY(x) + KMERK + dipAt(x);   // atkının orta çizgisi
  function karoAl(p) {   // p: karonun kalıcı sırası (akışla birlikte kayar) → renk
    const xa = MK_X + st.akisT + p * KL;
    if (xa < st.gokX) return atkiKaro(GOK[(((p >> 1) % 6) + 6) % 6]);
    return atkiKaro(KUR.ana);
  }
  // karo parçası: karonun [s0, s1] kesri (0..1) xa→xb kirişine (ya→yb) oturtulur
  function karoKoy(im, xa, ya, xb, yb, s0, s1) {
    const dx = xb - xa, dy = yb - ya, len = Math.hypot(dx, dy) || 1, L = KL * (s1 - s0);
    const nx = -dy / len, ny = dx / len;
    g.setTransform(S * dx / L, S * dy / L, S * nx, S * ny, S * (xa - cam.x), S * (ya - cam.y));
    g.drawImage(im, im.width * s0, 0, im.width * (s1 - s0), im.height, 0, -KH / 2 - KM, L + (s1 < 1 ? 1 : 2), KH + 2 * KM);
  }
  function atkiCiz() {
    const sol = Math.max(MK_X - KL, cam.x - 60), sag = Math.min(RE, cam.x + VWd() + 60);
    if (sag <= sol) return;
    const ince = P.ucus === KZ && KZ.faz === 'kay';   // Feza'nın yanında yarım karolar (çukur yumuşak görünsün)
    let p = Math.floor((sol - MK_X - st.akisT) / KL), xa = MK_X + st.akisT + p * KL, ya = yC(xa);
    while (xa < sag) {
      const im = karoAl(p);
      if (xa + KL > RE) { const f = (RE - xa) / KL; if (f > 0.02) karoKoy(im, xa, ya, RE, yC(RE), 0, f); break; }   // son karo dudakta biter
      const xb = xa + KL, yb = yC(xb);
      if (ince && xb > DP.x - 120 && xa < DP.x + 80) { const xm = xa + KL / 2, ym = yC(xm); karoKoy(im, xa, ya, xm, ym, 0, 0.5); karoKoy(im, xm, ym, xb, yb, 0.5, 1); }
      else karoKoy(im, xa, ya, xb, yb, 0, 1);
      xa = xb; ya = yb; p++;
    }
    TW();
  }
  // atkının ucu: yukarı kıvrılır, ucunda bağlı püskül (bükümlü iplikler rüzgârla salınır)
  const UC_N = 4;
  function atkiUcu(tm) {
    if (!gor(RE - 40, RE + 80)) return;
    const ax = RE, ay = yC(RE), cx = RE + 24, cy = ay + 1, bx = RE + 34, by = ay - 19;
    const im = karoAl(Math.floor((RE - MK_X - st.akisT) / KL));
    let px = ax, py = ay;
    for (let i = 1; i <= UC_N; i++) {
      const u = i / UC_N, v = 1 - u, qx = v * v * ax + 2 * v * u * cx + u * u * bx, qy = v * v * ay + 2 * v * u * cy + u * u * by;
      karoKoy(im, px, py, qx, qy, i % 2 ? 0 : 0.5, i % 2 ? 0.5 : 1); px = qx; py = qy;
    }
    TW();
    // püskül: ucun kenarı boyunca 7 iplik, aşağı sarkar
    const tx = bx - cx, ty = by - cy, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl, Y = window.YD15;
    const rz = Y && Y.ruzgar ? Y.ruzgar(tm) : Math.sin(tm * 0.4), renk = st.gokX > RE ? GOK[4] : KUR.ana;
    for (let i = 0; i < 7; i++) {
      const f = (i / 6 - 0.5) * (KH - 4), x0 = bx + nx * f, y0 = by + ny * f, w = rz * 4 + Math.sin(tm * 2.1 + i * 0.9) * 2.2, L = 15 + (i % 3) * 3;
      if (Y && Y.ip) Y.ip(g, x0, y0, x0 + w * 0.4 + 2, y0 + L * 0.5, x0 + w + 3, y0 + L, 2.4, renk);
      else { g.strokeStyle = KUR.koyu; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + w * 0.4 + 2, y0 + L * 0.5, x0 + w + 3, y0 + L); g.stroke(); }
    }
    ponCiz(4, bx + 1, by + 2, 7, 1, 1);   // püskülün bağı: minik ponpon düğüm
  }
  // atkının yerdeki çok hafif gölgesi
  function atkiGolge() {
    const sol = cam.x - 80, sag = cam.x + VWd() + 80;
    g.strokeStyle = 'rgba(90,60,110,.12)'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath();
    let ilk = true;
    for (let i = 0; i < KX.length; i += 2) { if (KX[i] < sol || KX[i] > sag) continue; if (ilk) { g.moveTo(KX[i], 718); ilk = false; } else g.lineTo(KX[i], 718); }
    if (!ilk) g.stroke();
  }

  // ══════════ MAKARA (ahşap arka disk + sarılı atkı + göbek); sarım kayış hızıyla döner ══════════
  function makaraArka() {
    if (ON.mkA) return ON.mkA;
    const R = 37, s = (R + 3) * 2, k = 3, im = tuval(s * k, s * k), c = im.getContext('2d');
    c.scale(k, k); c.translate(s / 2, s / 2);
    const q = c.createRadialGradient(R * 0.35, -R * 0.4, 2, 0, 0, R);
    q.addColorStop(0, '#e9bd86'); q.addColorStop(0.7, '#c98f55'); q.addColorStop(1, '#a66d3d');
    c.fillStyle = q; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(120,70,35,.25)'; c.lineWidth = 0.8;
    for (let i = 1; i < 5; i++) { c.beginPath(); c.arc(1, -1, R * i / 5.2, 0, TAU); c.stroke(); }   // ahşap halkaları
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,232,192,.55)'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, 0, R - 1.2, -1.7, -0.2); c.stroke();
    c.strokeStyle = 'rgba(105,60,30,.45)'; c.lineWidth = 1.3; c.beginPath(); c.arc(0, 0, R - 0.7, 1.0, 3.0); c.stroke();
    im.R = s / 2; return (ON.mkA = im);
  }
  function makaraSarim(gok) {
    const ad = gok ? 'mkG' : 'mkP'; if (ON[ad]) return ON[ad];
    const R = 30, s = (R + 4) * 2, k = 3, im = tuval(s * k, s * k), c = im.getContext('2d'), kat = 4, w = (R - 10) / kat;
    c.scale(k, k); c.translate(s / 2, s / 2); c.lineCap = 'round';
    for (let i = 0; i < kat; i++) {   // dört kat atkı; her katta akış yönüne bakan yan yatık V'ler
      const r1 = R - i * w, rm = r1 - w / 2, t = rgbAl(gok ? GOK[(i * 2 + 1) % 6] : KUR.ana);
      c.fillStyle = tonS(t, 0.7); c.beginPath(); c.arc(0, 0, r1, 0, TAU); c.arc(0, 0, r1 - w, 0, TAU, true); c.fill();
      const n = Math.max(6, Math.round(TAU * rm / 5.5));
      for (let j = 0; j < n; j++) {
        c.save(); c.rotate(j / n * TAU); c.translate(rm, 0); c.rotate(Math.PI / 2);
        for (let yan = -1; yan <= 1; yan += 2) {
          c.save(); c.translate(0.6, yan * w * 0.22); c.rotate(-yan * 0.5);
          c.fillStyle = tonS(t, 0.86); el(c, 0, 0.2, 2.3, w * 0.22);
          c.fillStyle = tonS(t, 1.02); el(c, 0.2, -0.2, 1.8, w * 0.16);
          c.restore();
        }
        c.restore();
      }
      c.strokeStyle = tonS(t, 0.55, 0.55); c.lineWidth = 0.8; c.beginPath(); c.arc(0, 0, r1 - w, 0, TAU); c.stroke();   // kat arası oluk
    }
    const t0 = rgbAl(gok ? GOK[1] : KUR.ana);
    for (let j = 0; j < 70; j++) {   // dış lif kenarı
      const a = j / 70 * TAU + hash(j) * 0.05, L = 1.6 + hash(j * 3.3) * 2;
      c.strokeStyle = Math.cos(a) * 0.62 - Math.sin(a) * 0.78 > 0 ? acS(t0, 0.6, 0.55) : tonS(t0, 0.75, 0.3); c.lineWidth = 0.4;
      c.beginPath(); c.moveTo(Math.cos(a) * (R - 0.6), Math.sin(a) * (R - 0.6)); c.lineTo(Math.cos(a + 0.05) * (R + L), Math.sin(a + 0.05) * (R + L)); c.stroke();
    }
    im.R = s / 2; return (ON[ad] = im);
  }
  function makaraGobek() {   // ışık sağ üstten (makara dönse de ışık yerinde kalır)
    if (ON.mkG2) return ON.mkG2;
    const R = 9, s = (R + 2) * 2, k = 3, im = tuval(s * k, s * k), c = im.getContext('2d');
    c.scale(k, k); c.translate(s / 2, s / 2);
    const q = c.createRadialGradient(R * 0.4, -R * 0.4, 1, 0, 0, R);
    q.addColorStop(0, '#f2cf9c'); q.addColorStop(1, '#b07843');
    c.fillStyle = q; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
    c.fillStyle = '#6e4426'; c.beginPath(); c.arc(0, 0, 3.3, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,236,200,.6)'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, R - 1.2, -1.6, -0.3); c.stroke();
    im.R = s / 2; return (ON.mkG2 = im);
  }
  function makaraCiz() {
    if (!gor(MK_X - 50, MK_X + 50)) return;
    g.fillStyle = 'rgba(90,50,110,.2)'; g.beginPath(); g.ellipse(MK_X, TEPE_Y + 17, 34, 5, 0, 0, TAU); g.fill();
    const A = makaraArka(), B = makaraSarim(st.gokX > MK_X), C = makaraGobek();
    g.drawImage(A, MK_X - A.R, MK_Y - A.R, A.R * 2, A.R * 2);
    g.save(); g.translate(MK_X, MK_Y); g.rotate(st.makaraA); g.drawImage(B, -B.R, -B.R, B.R * 2, B.R * 2); g.restore();
    g.drawImage(C, MK_X - C.R, MK_Y - C.R, C.R * 2, C.R * 2);
  }

  // ══════════ DİREKLER: örgü kılıflı (dikey ribana), üstte atkıyı taşıyan ponpon, dipte ponpon ayak ══════════
  const DIREK = [];
  for (let x = RS + 300; x < RE - 160; x += 560) DIREK.push({ x, k: DIREK.length % PON.length, pat: null, patOk: false });
  DIREK.push({ x: RE - 40, k: DIREK.length % PON.length, pat: null, patOk: false });
  const KF_W = 18, KF_H = 6, KF_O = 3;
  function kilifKaro(k) {
    const ad = 'kf' + k; if (ON[ad]) return ON[ad];
    const im = tuval(KF_W * KF_O, KF_H * KF_O), c = im.getContext('2d'), t = rgbAl(PON[k][1]);
    c.scale(KF_O, KF_O); c.lineCap = 'round';
    c.fillStyle = tonS(t, 0.68); c.fillRect(0, 0, KF_W, KF_H);   // sütun arası oluk
    for (let i = 0; i < 4; i++) {
      const x = 0.9 + i * 4.2;
      c.fillStyle = tonS(t, 0.86); c.fillRect(x, 0, 3.4, KF_H);
      c.fillStyle = tonS(t, 1.0); c.fillRect(x + 0.5, 0, 2.5, KF_H);
      c.fillStyle = acS(t, 0.45, 0.7); c.fillRect(x + 2.2, 0, 0.6, KF_H);
      c.strokeStyle = tonS(t, 0.7, 0.6); c.lineWidth = 0.5;
      for (let v = 0; v < 2; v++) { const y = v * 3; c.beginPath(); c.moveTo(x + 0.5, y + 0.4); c.lineTo(x + 1.7, y + 2.5); c.lineTo(x + 2.9, y + 0.4); c.stroke(); }
    }
    c.globalCompositeOperation = 'source-atop';   // tüp gölgesi: solda koyu, sağda ışık
    const q = c.createLinearGradient(0, 0, KF_W, 0);
    q.addColorStop(0, 'rgba(60,30,70,.35)'); q.addColorStop(0.35, 'rgba(60,30,70,0)'); q.addColorStop(0.75, 'rgba(255,255,255,.12)'); q.addColorStop(1, 'rgba(60,30,70,.18)');
    c.fillStyle = q; c.fillRect(0, 0, KF_W, KF_H);
    return (ON[ad] = im);
  }
  function mansetSprite(k) {   // kılıfın yuvarlanmış ağzı (tombul yatay kordon)
    const ad = 'mn' + k; if (ON[ad]) return ON[ad];
    const w = 23, h = 8, o = 3, im = tuval(w * o, h * o), c = im.getContext('2d'), t = rgbAl(PON[k][1]);
    c.scale(o, o);
    const q = c.createLinearGradient(0, 0, 0, h);
    q.addColorStop(0, acS(t, 0.35)); q.addColorStop(0.5, tonS(t, 1)); q.addColorStop(1, tonS(t, 0.65));
    c.fillStyle = q; c.beginPath(); c.moveTo(4, 0); c.lineTo(w - 4, 0); c.quadraticCurveTo(w, 0, w, h / 2); c.quadraticCurveTo(w, h, w - 4, h); c.lineTo(4, h); c.quadraticCurveTo(0, h, 0, h / 2); c.quadraticCurveTo(0, 0, 4, 0); c.fill();
    c.fillStyle = tonS(t, 0.7, 0.45);
    for (let x = 2.5; x < w - 2; x += 2.6) c.fillRect(x, 1, 0.6, h - 2);
    return (ON[ad] = im);
  }
  function direkCiz() {
    for (let i = 0; i < DIREK.length; i++) {
      const d = DIREK[i], x = d.x; if (!gor(x - 40, x + 40)) continue;
      const ust = yC(x) + KH / 2 - 4, k = d.k;
      g.fillStyle = 'rgba(90,60,110,.2)'; g.beginPath(); g.ellipse(x, 722, 22, 5, 0, 0, TAU); g.fill();
      if (!d.patOk) {   // örgü kılıf deseni direk başına bir kez (desen dünyaya sabitlenir)
        d.patOk = true;
        try { const p = g.createPattern(kilifKaro(k), 'repeat'); if (p && p.setTransform && typeof DOMMatrix === 'function') { p.setTransform(new DOMMatrix([1 / KF_O, 0, 0, 1 / KF_O, x - KF_W / 2, 0])); d.pat = p; } } catch (e) { d.pat = null; }
      }
      if (d.pat) { g.fillStyle = d.pat; g.fillRect(x - KF_W / 2, ust, KF_W, 712 - ust); }
      else { const im = kilifKaro(k); for (let y = ust; y < 712; y += KF_H) g.drawImage(im, x - KF_W / 2, y, KF_W, Math.min(KF_H, 712 - y) + 0.5); }
      const mn = mansetSprite(k);
      g.drawImage(mn, x - 11.5, ust - 2, 23, 8); g.drawImage(mn, x - 11.5, 702, 23, 8);
      ponCiz(k, x, 714, 16, 1, 0.8);                          // dipte tombul ponpon ayak
      ponCiz((k + 2) % PON.length, x, ust - 3, 14, 1, 1);   // atkıyı taşıyan ponpon (atkının altından görünür)
    }
  }

  // ══════════ TEPE: dev bir yün yumağı tepesi ══════════
  // Bir kez önbelleğe çizilir, DÖRT işe bölünür (karede en çok bir iş): 1 taban + ince alt sarım, 2–3 çapraz iplik kuşakları
  // (her iplik koyu kenar + orta ton + ince açık orta çizgi, büküm izleri, melanj), 4 ışık/AO + lif hâlesi. Işık sağ üstten.
  const TP = { ox: TEPE0 - 90, oy: TEPE_Y - 64, w: 0, h: 0, k: 1.4 };
  TP.w = RS + 270 - TP.ox; TP.h = 764 - TP.oy;
  const TEPE_DY = 20;   // tepe yüzeyi ponpon basamakların altından geçer (ponponlar tepeye oturur)
  let tepeIm = null, tepeC = null, tepeIs = 0;
  function tepeYol(c) {
    c.beginPath(); c.moveTo(TEPE0 - 70, 764);
    for (let i = 0; i < TX.length; i++) c.lineTo(TX[i], TY[i] + TEPE_DY);
    c.bezierCurveTo(RS + 90, TEPE_Y + TEPE_DY + 2, RS + 150, 700, RS + 230, 764);
    c.closePath();
  }
  // iplik kuşakları: aynı merkezli büyük yaylar (paralel iplikler), merkez tepenin dışında → kürenin üstünü saran sarım gibi eğrilir
  const KUSAK = [   // [merkez x, merkez y, ilk yarıçap, iplik sayısı, ana renk, melanj rengi]
    [TEPE0 + 260, 1420, 712, 12, '#cbb6ec', '#d6b5e4'],
    [RS + 520, 300, 960, 12, '#c3abe7', '#b8b0ec'],
    [TEPE0 - 560, 320, 1030, 12, '#cfbcf0', '#dcbde8'],
    [RS - 140, 1690, 1078, 11, '#c0a8e4', '#c9b0ee']];
  function kusakCiz(c, K, kalin, araY) {
    const [mx, my, r0, n, ana, mel] = K, t = rgbAl(ana), tm2 = rgbAl(mel), A0 = Math.atan2(TP.oy - my, TP.ox - mx), A1 = Math.atan2(TP.oy - my, TP.ox + TP.w - mx);
    const A2 = Math.atan2(TP.oy + TP.h - my, TP.ox - mx), A3 = Math.atan2(TP.oy + TP.h - my, TP.ox + TP.w - mx);
    let a0 = Math.min(A0, A1, A2, A3), a1 = Math.max(A0, A1, A2, A3);
    if (a1 - a0 > Math.PI) { a0 = -Math.PI; a1 = Math.PI; }   // tepe merkezi sarıyorsa bütün çember
    c.lineCap = 'round';
    for (let j = 0; j < n; j++) {
      const r = r0 + j * araY, tt = j % 4 === 2 ? tm2 : t, v = 1 + (hash(j * 3.7 + mx * 0.001) - 0.5) * 0.08;
      c.beginPath(); c.arc(mx, my, r, a0, a1);
      c.strokeStyle = tonS(tt, 0.66, 0.55); c.lineWidth = kalin + 2.2; c.stroke();     // koyu kenar (iplikler arası oyuk)
      c.strokeStyle = tonS(tt, v); c.lineWidth = kalin; c.stroke();                    // orta ton
      // büküm izleri: ipliği çapraz kesen kısa eğik çizgiler (yalnız tepe kutusunun içinde)
      const adim = 8 / r;
      c.beginPath();
      for (let a = a0; a <= a1; a += adim) {
        const ca = Math.cos(a), sa = Math.sin(a), x = mx + ca * r, y = my + sa * r;
        if (x < TP.ox || x > TP.ox + TP.w || y < TP.oy || y > TP.oy + TP.h) continue;
        const h = kalin * 0.45; c.moveTo(x - ca * h - sa * 1.6, y - sa * h + ca * 1.6); c.lineTo(x + ca * h + sa * 1.6, y + sa * h - ca * 1.6);
      }
      c.strokeStyle = tonS(tt, 0.7, 0.28); c.lineWidth = 1.1; c.stroke();
      c.beginPath(); c.arc(mx, my, r - kalin * 0.18, a0, a1);                           // ince açık orta çizgi (ışık sağ üstten)
      c.strokeStyle = acS(tt, 0.62, 0.55); c.lineWidth = Math.max(1.2, kalin * 0.26); c.stroke();
    }
  }
  const TEPE_ISLER = [
    c => {   // 1: taban (koyu oyuk tonu + yumuşak küre ışığı) + ince alt sarım (her yeri iplik kaplasın)
      tepeYol(c); c.fillStyle = '#9580c2'; c.fill();
      c.save(); tepeYol(c); c.clip();
      kusakCiz(c, [RS - 330, 1250, 492, 40, '#b49fdc', '#bba3dc'], 5.2, 7);
    },
    c => { c.save(); tepeYol(c); c.clip(); kusakCiz(c, KUSAK[0], 8.4, 12.2); kusakCiz(c, KUSAK[1], 8.4, 12.2); },
    c => { c.save(); tepeYol(c); c.clip(); kusakCiz(c, KUSAK[2], 8.4, 12.2); kusakCiz(c, KUSAK[3], 8.4, 12.2); },
    c => {   // 4: ışık + AO (yalnız tepenin üstüne) ve lif hâlesi
      c.save(); c.globalCompositeOperation = 'source-atop';
      let q = c.createRadialGradient(RS - 120, TEPE_Y - 40, 20, RS - 260, TEPE_Y + 140, 640);
      q.addColorStop(0, 'rgba(255,248,255,.24)'); q.addColorStop(0.45, 'rgba(255,248,255,.06)'); q.addColorStop(1, 'rgba(70,40,110,.12)');
      c.fillStyle = q; c.fillRect(TP.ox, TP.oy, TP.w, TP.h);
      q = c.createLinearGradient(0, TEPE_Y + 40, 0, 764);
      q.addColorStop(0, 'rgba(70,40,110,0)'); q.addColorStop(1, 'rgba(70,40,110,.32)');   // alt ortam kapanması
      c.fillStyle = q; c.fillRect(TP.ox, TP.oy, TP.w, TP.h);
      q = c.createLinearGradient(0, TEPE_Y, 0, TEPE_Y + 120);   // sırtta ılık ışık
      q.addColorStop(0, 'rgba(255,214,190,.14)'); q.addColorStop(1, 'rgba(255,214,190,0)');
      c.fillStyle = q; c.fillRect(TP.ox, TP.oy, TP.w, TP.h);
      c.lineCap = 'round';   // yüzeyde kısa lif ışıltıları
      for (let j = 0; j < 260; j++) {
        const x = TP.ox + hash(j * 1.7) * TP.w, y = TP.oy + hash(j * 2.9 + 4) * TP.h, a = hash(j * 5.3) * TAU, L = 2.5 + hash(j * 7.1) * 3.5;
        c.strokeStyle = j % 3 ? 'rgba(248,240,255,.32)' : 'rgba(120,90,170,.2)'; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.6) * L * 0.6, y + Math.sin(a + 0.6) * L * 0.6, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke();
      }
      c.restore();
      // lif hâlesi: dış çizgi boyunca siluetin dışına taşan kısa kıvrık yarı saydam lifler (sağ üstte daha parlak) + uzun başıboş lifler
      const NK = [];
      for (let i = 0; i < TX.length; i++) NK.push([TX[i], TY[i] + TEPE_DY]);
      for (let u = 0; u <= 1.0001; u += 0.04) { const v = 1 - u;
        NK.push([v * v * v * RS + 3 * v * v * u * (RS + 90) + 3 * v * u * u * (RS + 150) + u * u * u * (RS + 230), v * v * v * (TEPE_Y + TEPE_DY) + 3 * v * v * u * (TEPE_Y + TEPE_DY + 2) + 3 * v * u * u * 700 + u * u * u * 764]); }
      for (let i = 1; i < NK.length; i++) {
        const [x0, y0] = NK[i - 1], [x1, y1] = NK[i], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L;
        for (let j = 0; j < L; j += 3) {
          const x = x0 + dx * j / L, y = y0 + dy * j / L; if (y > 748) continue;
          const h = hash(i * 13.1 + j * 0.7), l = 3 + h * 6, b = (hash(i * 7 + j) - 0.5) * 1.6, isik = nx * 0.62 - ny * 0.78 > 0 ? 1 : 0;
          c.strokeStyle = isik ? 'rgba(246,238,255,.5)' : 'rgba(214,198,240,.38)'; c.lineWidth = 0.9 + (h > 0.8 ? 0.4 : 0);
          c.beginPath(); c.moveTo(x - nx, y - ny); c.quadraticCurveTo(x + nx * l * 0.5 + ny * b * 2, y + ny * l * 0.5 - nx * b * 2, x + nx * l + ny * b * 3, y + ny * l - nx * b * 3); c.stroke();
        }
      }
      c.strokeStyle = 'rgba(240,230,255,.32)'; c.lineWidth = 0.8;
      for (let j = 0; j < 9; j++) {   // uzun başıboş lifler
        const p = NK[2 + Math.floor(hash(j * 9.1) * (NK.length - 6))], L = 14 + hash(j * 4.3) * 10, s2 = hash(j * 2.2) > 0.5 ? 1 : -1;
        c.beginPath(); c.moveTo(p[0], p[1] + 1); c.bezierCurveTo(p[0] + 4 * s2, p[1] - L * 0.5, p[0] + 10 * s2, p[1] - L * 0.6, p[0] + 12 * s2, p[1] - L); c.stroke();
      }
    }];
  function tepeIsle() {   // bir iş (≈ birkaç ms)
    if (tepeIs >= TEPE_ISLER.length) return;
    if (!tepeIm) { tepeIm = tuval(TP.w * TP.k, TP.h * TP.k); tepeC = tepeIm.getContext('2d'); }
    tepeC.setTransform(TP.k, 0, 0, TP.k, -TP.ox * TP.k, -TP.oy * TP.k);
    tepeC.save();
    try { TEPE_ISLER[tepeIs](tepeC); } catch (e) { hata('kaydirak15.tepe', e); }
    tepeC.restore(); tepeC.restore();   // işler kendi save'ini açık bırakabilir (clip)
    tepeC.setTransform(1, 0, 0, 1, 0, 0); tepeC.globalCompositeOperation = 'source-over'; tepeC.globalAlpha = 1;
    tepeIs++;
  }
  function tepeCiz() {
    if (!gor(TP.ox, TP.ox + TP.w)) return;
    if (!tepeIs) tepeIsle();   // ilk karede en azından taban
    g.drawImage(tepeIm, TP.ox, TP.oy, TP.w, TP.h);
  }

  // ══════════ ksilofon basamakları ══════════
  function basCiz() {
    for (let i = 0; i < BAS.length; i++) {
      const b = BAS[i]; if (!gor(b.x0 - 10, b.x1 + 10)) continue;
      const sy = 0.74 * (1 - 0.3 * b.ez), sx = b.sx * (1 + 0.18 * b.ez), alt = b.ust + 2 * b.r * 0.74 - 3;
      ponCiz(b.k, b.x, alt - b.r * sy, b.r, sx, sy, 0, b.ez > 0.05 ? 1 + b.ez * 2 : 1);   // basılınca lifler yanlara taşar
    }
  }
  let basSon = -1, basYer = false;
  function basVur(i, guc) {   // ponpon yastık gibi ezilir, gamın notasını çalar
    const b = BAS[i]; b.ezV += 5.5 * guc; nota(b.nota, b.x);
    if (guc > 0.9) lifPof(b.x, b.ust - 2, PON[b.k][1], 2, 0.6);
  }
  function basAdim() {
    let i = -1;
    if (P.ground && !P.ucus) for (let j = 0; j < BAS.length; j++) { const b = BAS[j]; if (P.x >= b.x0 && P.x < b.x1 && Math.abs(P.y - b.ust) < 5) { i = j; break; } }
    if (i >= 0 && (i !== basSon || !basYer)) basVur(i, 1);
    basSon = i; basYer = !!P.ground;
  }

  // ══════════ ponpon yığını ══════════
  // [dx, dy (yığın tabanından yukarı), boy, renk]; dy < 60 olanlar ön sıra (Feza'nın önünde), arkadakiler gömülmede saçılır
  const YIGIN = [];
  [[-120, 26, .9, 0], [-70, 40, 1.05, 2], [-10, 48, 1.15, 3], [55, 42, 1.05, 1], [112, 28, .9, 4], [-95, 70, .85, 1], [-40, 92, 1.0, 4], [30, 96, 1.0, 0], [90, 66, .85, 2],
    [-5, 120, .8, 5], [-60, 112, .7, 3], [60, 114, .7, 2]].forEach(a => YIGIN.push({ dx: a[0], dy: a[1], b: a[2], k: a[3], on: a[1] < 60,
    faz: 0, x: 0, y: 0, vx: 0, vy: 0, t: 0, gec: 0, donus: 0, don: 0, d0: 0, x0: 0, y0: 0, ez: 0, ezV: 0, hop: 0, hv: 0 }));
  const YIGIN_SIRA = YIGIN.map((p, i) => i).sort((a, b) => YIGIN[a].dx - YIGIN[b].dx);   // soldan sağa (dalga sürprizi)
  let dalgaT = -1;
  function yiginSac() {   // gömülme anı: arka sıradaki ponponlar tek tek saçılır, sonra yaylanarak geri yuvarlanır
    let j = 0;
    for (let i = 0; i < YIGIN.length; i++) {
      const p = YIGIN[i]; if (p.on) { p.ezV += 3.5; continue; }
      const yon = p.dx > -20 ? 1 : -1;
      p.faz = 1; p.t = 0; p.gec = j * 0.045; p.x = HX + p.dx; p.y = 720 - p.dy;
      p.vx = yon * (150 + hash(i * 3.3) * 170); p.vy = -(360 + hash(i * 5.1) * 180); p.don = 0; p.donus = 0.95 + j * 0.07; j++;
    }
  }
  function yiginAdim(dt) {
    for (let i = 0; i < YIGIN.length; i++) {
      const p = YIGIN[i];
      p.ezV += (-260 * p.ez - 14 * p.ezV) * dt; p.ez += p.ezV * dt;
      if (p.hv || p.hop < 0) { p.hv += 1500 * dt; p.hop += p.hv * dt; if (p.hop >= 0) { p.hop = 0; p.hv = 0; p.ezV += 2.5; } }
      if (p.faz === 1) {
        p.t += dt; if (p.t < p.gec) continue;
        const rr = 34 * p.b;
        p.vy += 1400 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y > 720 - rr * 0.85) { p.y = 720 - rr * 0.85; if (p.vy > 90) { p.vy = -p.vy * 0.42; p.vx *= 0.72; p.ezV += 2.4; } else p.vy = 0; }
        p.vx *= Math.exp(-dt * (p.vy === 0 ? 3 : 0.3)); p.don += p.vx * dt / rr;   // yerde yuvarlanır
        if (p.t >= p.gec + p.donus) { p.faz = 2; p.t = 0; p.x0 = p.x; p.y0 = p.y; p.d0 = p.don; }
      } else if (p.faz === 2) {
        p.t += dt;
        const u = Math.min(1, p.t / 0.45), e = sm(u), hx = HX + p.dx, hy = 720 - p.dy;
        p.x = kel(p.x0, hx, e); p.y = kel(p.y0, hy, e) - Math.sin(u * Math.PI) * (46 + 30 * p.b);
        p.don = p.d0 + (hx - p.x0) / (34 * p.b) * e;   // geri yuvarlanır
        if (u >= 1) { p.faz = 0; p.ezV += 4.5; p.don = 0; lifPof(hx, hy - 14, '#fffaf2', 3, 0.8); pofSes(i % 8, hx); }
      }
    }
    if (dalgaT >= 0) {   // gizli sürpriz: ponponlar soldan sağa sırayla zıplar, gam yukarı çıkar
      const once = dalgaT; dalgaT += dt;
      for (let j = 0; j < YIGIN_SIRA.length; j++) { const a = j * 0.07; if (once < a && dalgaT >= a) { const p = YIGIN[YIGIN_SIRA[j]]; if (!p.faz) { p.hv = -300 - j * 8; nota(GAM[j], HX + p.dx); } } }
      if (dalgaT > YIGIN_SIRA.length * 0.07 + 0.3) dalgaT = -1;
    }
  }
  function yiginCiz(on) {
    if (!gor(HX - HR - 60, HX + HR + 60)) return;
    const sy = 1 - 0.18 * st.yigin, sx = 1 + 0.1 * st.yigin, tm = st.tm;
    if (!on) { g.fillStyle = 'rgba(90,60,110,.22)'; g.beginPath(); g.ellipse(HX, 722, HR + 20, 12, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < YIGIN.length; i++) {
      const p = YIGIN[i]; if (p.on !== on || p.faz) continue;
      const nef = 1 + Math.sin(tm * 1.3 + i) * 0.015;
      ponCiz(p.k, HX + p.dx * sx, 720 - p.dy * sy + p.hop, 38 * p.b * nef, 1 + 0.14 * p.ez, 1 - 0.2 * p.ez, 0, p.ez > 0.1 ? 1 + p.ez : 1);
    }
  }
  function yiginUcanCiz() {   // saçılmış ponponlar (her şeyin önünde uçar, yerde yuvarlanır)
    for (let i = 0; i < YIGIN.length; i++) {
      const p = YIGIN[i]; if (!p.faz || (p.faz === 1 && p.t < p.gec)) continue;
      if (!gor(p.x - 50, p.x + 50)) continue;
      ponCiz(p.k, p.x, p.y, 34 * p.b, 1 + 0.14 * p.ez, 1 - 0.2 * p.ez, p.don);
    }
  }
  function yiginArkaBekleyenCiz() {   // sırası gelmemiş (henüz uçmamış) arka ponponlar yerinde
    const sy = 1 - 0.18 * st.yigin, sx = 1 + 0.1 * st.yigin;
    for (let i = 0; i < YIGIN.length; i++) { const p = YIGIN[i]; if (p.faz === 1 && p.t < p.gec) ponCiz(p.k, HX + p.dx * sx, 720 - p.dy * sy, 38 * p.b, 1, 1); }
  }

  // ── havada asılı toplanabilir ponponlar ──
  const ASILI = [];
  [[0.2, 52], [0.29, 64], [0.36, 118], [0.45, 52], [0.53, 58], [0.6, 124], [0.7, 52], [0.82, 112], [0.9, 56]].forEach((a, i) => {
    const x = RS + a[0] * (RE - RS);
    ASILI.push({ x, y: kurY(x) - a[1], k: i % PON.length, alindi: false, pof: 0, faz: i * 1.7, hop: 0 });
  });
  // toplanan ponponların kuyruğu: Feza'nın geçtiği yolu (iz halkası) izler
  const IZ_N = 128, IZX = new Float32Array(IZ_N), IZY = new Float32Array(IZ_N);
  let izI = 0, izSay = 0;
  function izEkle(x, y) {
    if (izSay) { const j = (izI - 1 + IZ_N) % IZ_N; if (Math.abs(IZX[j] - x) + Math.abs(IZY[j] - y) < 3) return; }
    IZX[izI] = x; IZY[izI] = y; izI = (izI + 1) % IZ_N; if (izSay < IZ_N) izSay++;
  }
  const KUYRUK = [];   // {k, u, x0, y0, x, y, ez}
  const KUYRUK_HAVUZ = ASILI.map(() => ({ k: 0, u: 0, x0: 0, y0: 0, x: 0, y: 0, ez: 0 }));
  function kuyrukYerles(dt) {
    if (!KUYRUK.length || !izSay) return;
    const i0 = (izI - 1 + IZ_N) % IZ_N;
    let px = IZX[i0], py = IZY[i0], top = 0, k = 1;
    for (let m = 0; m < KUYRUK.length; m++) {
      const d = 30 + m * 21;
      while (k < izSay) { const j = (i0 - k + IZ_N) % IZ_N, L = Math.hypot(IZX[j] - px, IZY[j] - py); if (top + L >= d) break; top += L; px = IZX[j]; py = IZY[j]; k++; }
      let qx = px, qy = py;
      if (k < izSay) { const j = (i0 - k + IZ_N) % IZ_N, L = Math.hypot(IZX[j] - px, IZY[j] - py), f = L > 0 ? (d - top) / L : 0; qx = px + (IZX[j] - px) * f; qy = py + (IZY[j] - py) * f; }
      const q = KUYRUK[m], hy = qy - 11 - Math.abs(Math.sin(KZ.ft * 9 + m * 0.8)) * 3;
      q.ez *= Math.exp(-dt * 6);
      if (q.u < 1) { q.u = Math.min(1, q.u + dt / 0.32); const e = sm(q.u); q.x = kel(q.x0, qx, e); q.y = kel(q.y0, hy, e) - Math.sin(q.u * Math.PI) * 30; }
      else { q.x = qx; q.y = hy; }
    }
  }
  function kuyrukCiz() {
    for (let m = KUYRUK.length - 1; m >= 0; m--) { const q = KUYRUK[m]; ponCiz(q.k, q.x, q.y, 10.5, 1 + 0.25 * q.ez, 1 - 0.25 * q.ez); }
  }
  // havai fişekler: gömülme anında kuyruktaki ponponlar yükselip sırayla notayla patlar (sayı duyulur)
  const FS = ASILI.map(() => ({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, pat: 0, k: 0, m: 0 }));
  let fisekSay = 0;
  function fisekAt() {
    const n = KUYRUK.length; fisekSay = n;
    for (let m = 0; m < n; m++) {
      const q = KUYRUK[m], f = FS[m];
      f.on = true; f.x = q.x; f.y = q.y; f.k = q.k; f.m = m; f.t = 0;
      f.vx = (m - (n - 1) / 2) * 46 + 60; f.vy = -430 - (m % 3) * 50; f.pat = 0.38 + m * 0.11;
    }
    KUYRUK.length = 0;
  }
  function fisekAdim(dt) {
    for (let i = 0; i < FS.length; i++) {
      const f = FS[i]; if (!f.on) continue;
      f.t += dt; f.vy += 650 * dt; f.x += f.vx * dt; f.y += f.vy * dt;
      if (Math.random() < dt * 30) isEkle(f.x, f.y + 6, (Math.random() - 0.5) * 30, 30, 5, 0.4);
      if (f.t >= f.pat) {
        f.on = false;
        puf(f.x, f.y, 12, RENK3[f.k], 200, 7); lifPof(f.x, f.y, PON[f.k][1], 4, 1.4);
        nota(GAM[Math.min(f.m, GAM.length - 1)] + 12, f.x);
        if (f.m === fisekSay - 1) {   // son fişek: toplam kutlanır
          if (fisekSay >= ASILI.length) { puf(f.x, f.y - 20, 24, ['#ffffff', '#fff3b0', PON[4][1], PON[5][1], PON[3][1]], 260, 8); mz('parilti'); }
          if (fisekSay > st.enIyi) { st.enIyi = fisekSay; if (st.kayis > 1) ovgu(); }
        }
      }
    }
  }
  function fisekCiz() {
    for (let i = 0; i < FS.length; i++) { const f = FS[i]; if (f.on) ponCiz(f.k, f.x, f.y, 9, 1, 1); }
  }
  // ışıltılar (sabit havuz): takla izi, fişek izi, zıplatan daveti
  const IS = []; for (let i = 0; i < 40; i++) IS.push({ on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, omur: 1, r: 4 });
  function isEkle(x, y, vx, vy, r, omur) {
    let p = null;
    for (let i = 0; i < IS.length; i++) { const q = IS[i]; if (!q.on) { p = q; break; } if (!p || q.t / q.omur > p.t / p.omur) p = q; }
    p.on = true; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.t = 0; p.omur = omur; p.r = r;
  }
  function isAdim(dt) { for (const p of IS) { if (!p.on) continue; p.t += dt; if (p.t >= p.omur) { p.on = false; continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; } }
  function isCiz() {
    const im = yildizSprite();
    for (const p of IS) {
      if (!p.on) continue;
      const u = p.t / p.omur, r = p.r * (u < 0.2 ? u / 0.2 : 1 - (u - 0.2) * 0.6);
      g.globalAlpha = 1 - u * u; g.drawImage(im, p.x - r * 2.4, p.y - r * 2.4, r * 4.8, r * 4.8);
    }
    g.globalAlpha = 1;
  }

  // ══════════ şapka ponponları: gömülmeden sonra Feza'nın ve Bilbo'nun kafasına konar ══════════
  const BP = { faz: '', x: 0, y: 0, vx: 0, vy: 0, t: 0, u: 0, x0: 0, y0: 0, k: 4, ez: 0, hop: 0, hv: 0 };   // Feza'nın
  const BH = { faz: '', x: 0, y: 0, vx: 0, vy: 0, t: 0, u: 0, x0: 0, y0: 0, k: 3, ez: 0, hop: 0, hv: 0 };   // Bilbo'nun
  const BAS_N1 = { x: 0, y: 0 }, BAS_N2 = { x: 0, y: 0 };
  function sapkaGel(s, x0, y0) { s.faz = 'gel'; s.u = 0; s.x0 = x0; s.y0 = y0; s.x = x0; s.y = y0; s.t = 0; s.hop = 0; s.hv = 0; s.ez = 0; s.vx = s.vy = 0; }
  function sapkaDus(s, yon) { if (s.faz !== 'gel' && s.faz !== 'tak') return; s.faz = 'dus'; s.vx = yon * 90; s.vy = -260; s.t = 0; s.hop = 0; s.hv = 0; pofSes(5, s.x); }
  function sapkaAdim(s, dt, bas) {
    if (!s.faz) return;
    s.t += dt; s.ez *= Math.exp(-dt * 6);
    if (s.hv || s.hop < 0) { s.hv += 1500 * dt; s.hop += s.hv * dt; if (s.hop >= 0) { s.hop = 0; s.hv = 0; s.ez = 0.5; } }
    const hx = bas.x, hy = bas.y - 8;
    if (s.faz === 'gel') {
      s.u = Math.min(1, s.u + dt / 0.38); const e = sm(s.u);
      s.x = kel(s.x0, hx, e); s.y = kel(s.y0, hy, e) - Math.sin(s.u * Math.PI) * 60;
      if (s.u >= 1) { s.faz = 'tak'; s.ez = 0.6; s.t = 0; mz('pit', POF_O); }
    } else if (s.faz === 'tak') {
      s.vx += (260 * (hx - s.x) - 16 * s.vx) * dt; s.vy += (260 * (hy - s.y) - 16 * s.vy) * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (Math.abs(s.x - hx) > 40 || Math.abs(s.y - hy) > 40) { s.x = hx; s.y = hy; s.vx = s.vy = 0; }
    } else if (s.faz === 'dus') {
      s.vy += 1300 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.y > 708) { s.y = 708; s.vy = -s.vy * 0.45; s.vx *= 0.7; s.ez = 0.6; }
      if (s.t > 1.3) { s.faz = ''; puf(s.x, s.y, 8, ['#ffffff', PON[s.k][1]], 90, 5); lifPof(s.x, s.y, PON[s.k][1], 3, 0.8); }
    }
  }
  function sapkaCiz(s) { if (s.faz && gor(s.x - 30, s.x + 30)) ponCiz(s.k, s.x, s.y + s.hop, 10, 1 + 0.25 * s.ez, 1 - 0.25 * s.ez); }
  function fezaBas(o) {   // Feza'nın başının tepesi (o karede)
    if (P.ucus === KZ) {
      if (KZ.faz === 'cik' || KZ.faz === 'firla') { o.x = KZ.x; o.y = KZ.y - 77 + Math.sin(((KZ.ft % 0.72) / 0.72) * Math.PI) * -8; }
      else { o.x = KZ.x - 5; o.y = KZ.y - 58; }   // oturur (kayma pozu)
    } else { o.x = (P.rx ?? P.x) + (P.f || 1) * 2; o.y = (P.ry ?? P.y) - 75; }
  }

  // ══════════ Bilbo ══════════
  // 1. kayış: aşağıdan, yerde Feza'nın ÖNÜNDE koşar ('kos'); 2. kayıştan sonra kurdelede karnı üstü önden kayar ('bin' → 'kay').
  // İkisinde de yığına önce o dalar, Feza'yla AYNI anda başını çıkarır, birlikte hapşırır; Feza'dan önce sağa sıçrar ('cik'),
  // silkelenir ('bekle'); Feza yere inince eşliğe döner. Devralınan Bilbo dn15KarakterCiz ile (akşam tonu) çizilir.
  const BB = { faz: '', mod: 'kos', t: 0, x: 0, y: 0, x0: 0, y0: 0, aci: 0, bas: 0, off: 0, adim: 0, dx: 0, cx: 0, cy: 0, ct: 0, ca: 0 };
  const BB_ON = 135;                    // Feza'nın en az bu kadar önünde (≥ 75 kuralı)
  const BB_YX = HX + 98;                // yığındaki yeri
  function bilboBasla() {
    if (!window.BILBO15 || BB.faz) return;
    BILBO15.devral('kaydirak', true);
    BB.mod = st.kayis >= 2 ? 'kay' : 'kos';
    BB.faz = BB.mod === 'kay' ? 'bin' : 'kos'; BB.t = 0; BB.x0 = BILBO15.st.x; BB.y0 = BILBO15.st.y;
    if (!(Math.abs(BB.x0 - KZ.x) < 500) || !Number.isFinite(BB.y0)) { BB.x0 = KZ.x + 160; BB.y0 = 720; }
    BB.x0 = Math.max(BB.x0, KZ.x + 90);   // asla Feza'nın soluna geçmez
    BB.x = BB.x0; BB.y = BB.y0; BB.aci = 0; BB.bas = 0; BB.off = BB.x - KZ.x;
  }
  function bilboBirak(x) {
    if (!window.BILBO15) { BB.faz = ''; return; }
    BILBO15.st.x = x; BILBO15.st.y = 720; BILBO15.st.yon = 1;
    BILBO15.birak('kaydirak'); BB.faz = '';
  }
  function bilboAdim(dt) {
    if (!BB.faz || !window.BILBO15) return;
    BB.t += dt;
    const fz = P.ucus === KZ ? KZ.faz : '', xOnce = BB.x;
    if (BB.faz === 'kos') {   // yerde koşar: Feza'nın 135 birim önünde, yığının kıyısına gelince dalar
      const hedef = KZ.x + BB_ON + Math.sin(st.tm * 1.3) * 10;
      BB.x += (hedef - BB.x) * (1 - Math.exp(-dt * 5)); BB.x = Math.max(BB.x, KZ.x + 90); BB.y = 720; BB.aci = 0;
      if (BB.x >= HX - HR - 70 || (fz !== 'kay' && fz !== '')) { BB.faz = 'dal'; BB.t = 0; BB.x0 = BB.x; BB.y0 = 720; mz('hav', { kez: 2 }); }
    } else if (BB.faz === 'bin') {   // yerden kurdeleye yaylı sıçrayış
      const u = Math.min(1, BB.t / 0.45), tx = Math.max(KZ.x + BB_ON, RS - 40), ty = kurY(tx) - 4;
      BB.x = Math.max(kel(BB.x0, tx, sm(u)), KZ.x + 90); BB.y = kel(BB.y0, ty, u) - Math.sin(u * Math.PI) * 70; BB.aci = 0;
      if (u >= 1) { BB.faz = 'kay'; BB.t = 0; BB.off = BB.x - KZ.x; }
    } else if (BB.faz === 'kay') {   // karnı üstü önden kayar; ara yumuşakça BB_ON'a oturur
      if (fz === 'kay' && KZ.x < RE - 40) { BB.off = kel(BB.off, BB_ON + Math.sin(st.tm * 1.3) * 12, 1 - Math.exp(-dt * 3)); BB.x = Math.max(BB.x, KZ.x + Math.max(90, BB.off)); }
      else BB.x += 650 * dt;
      BB.y = kurY(Math.min(BB.x, RE)) - 4 + dipAt(BB.x);
      BB.aci += (ken(Math.atan(kurEgim(Math.min(BB.x, RE))), -0.6, 0.6) - BB.aci) * (1 - Math.exp(-dt * 10));
      if (BB.x >= RE) { BB.faz = 'dal'; BB.t = 0; BB.x0 = BB.x; BB.y0 = BB.y; mz('hav', { kez: 2 }); }
    } else if (BB.faz === 'dal') {   // yığına kafa üstü dalış
      const u = Math.min(1, BB.t / 0.5);
      BB.x = kel(BB.x0, BB_YX, u); BB.y = kel(BB.y0, 690, u) - Math.sin(u * Math.PI) * (BB.mod === 'kos' ? 95 : 60); BB.aci = kel(BB.mod === 'kos' ? -0.5 : -0.3, 0.9, u);
      if (u >= 1) { BB.faz = 'yigin'; BB.t = 0; BB.bas = 0; st.yigin = Math.max(st.yigin, 0.7); mz('puf'); puf(BB_YX, 650, 14, ['#ffffff', PON[3][1], PON[0][1]], 160, 7); lifPof(BB_YX, 640, '#fffaf2', 5, 1.2); }
    } else if (BB.faz === 'yigin') {   // gömülü bekler; Feza'yla AYNI anda başını çıkarır
      const gt = fz === 'gomul' ? KZ.t : 9;
      if (gt >= GM.bas0) BB.bas = Math.min(1, BB.bas + dt / (GM.bas1 - GM.bas0));
      if ((fz === 'gomul' && KZ.t >= GM.bilboCik) || fz === 'cik' || fz === '') {   // yığından sıçrayıp Feza'nın inişinin sağına
        BB.faz = 'cik'; BB.t = 0; BB.x0 = BB_YX; BB.y0 = 690;
        puf(BB_YX, 650, 10, ['#ffffff', PON[2][1]], 120, 6); lifPof(BB_YX, 645, '#fffaf2', 4, 1); mz('hav', { kez: 1 });
      }
    } else if (BB.faz === 'cik') {
      const u = Math.min(1, BB.t / 0.6), hx = Math.max(CIK_X, P.ucus === KZ ? KZ.x : P.x) + 115;
      BB.x = kel(BB.x0, hx, sm(u)); BB.y = kel(BB.y0, 720, u) - Math.sin(u * Math.PI) * 90; BB.aci = 0;
      if (u >= 1) { BB.faz = 'bekle'; BB.t = 0; BB.x = hx; BB.y = 720; sapkaDus(BH, 1); puf(hx, 716, 6, ['#ffffff'], 70, 5); }
    } else if (BB.faz === 'bekle') {   // silkelenir, sonra Feza'ya dönük oturur; Feza yere inince bırakılır
      if (P.ucus !== KZ) { bilboBirak(BB.x); BILBO15.st.yon = -1; return; }
      BB.x = Math.max(BB.x, KZ.x + 100);
    }
    BB.dx = Math.abs(BB.x - xOnce);
    // mesafeye bağlı adım evresi (dörtnala; bilbo15 o.adim'i okursa ayaklar kaymaz)
    const v = BB.dx / Math.max(dt, 1e-3), boy = Math.min(95, 70 + 0.1 * Math.max(0, v - 220));
    BB.adim = (BB.adim + BB.dx / boy * TAU) % (TAU * 1000);
    // Feza kayışı yarıda bıraktıysa (başka bir şey devraldıysa) Bilbo hemen eşliğe döner
    if (BB.faz && BB.faz !== 'yigin' && BB.faz !== 'cik' && BB.faz !== 'bekle' && P.ucus !== KZ) bilboBirak(Math.min(BB.x, P.x + 150));
    if (BB.faz) { BILBO15.st.x = BB.x; BILBO15.st.y = BB.faz === 'yigin' ? 720 : BB.y; }
  }
  // Bilbo çizimi (ton katmanına verilen işlevler bir kez kurulur; karede yeni işlev üretilmez)
  const bilboFn = c => { c.save(); try { if (BB.ca) { c.translate(BB.cx, BB.cy); c.rotate(BB.ca); window.bilbo15Ciz(c, 0, 0, 1, BB.ct, BI_O); } else window.bilbo15Ciz(c, BB.cx, BB.cy, 1, BB.ct, BI_O); } finally { c.restore(); } };
  const bilboYiginFn = c => { c.save(); try { c.beginPath(); c.rect(BB_YX - 120, 400, 240, 318); c.clip(); window.bilbo15Ciz(c, BB.cx, BB.cy, 1, BB.ct, BI_O); } finally { c.restore(); } };
  function karakterCiz(fn, x, y) {
    if (typeof window.dn15KarakterCiz === 'function') { try { window.dn15KarakterCiz(fn, x, y); TW(); return; } catch (e) { hata('kaydirak15.ton', e); TW(); } }
    fn(g);
  }
  function bilboCiz(tm, katman) {
    if (!BB.faz || typeof window.bilbo15Ciz !== 'function') return;
    // başka bir durak Bilbo'yu bu karede devraldıysa (ör. uzaktaki köprü), kayış sürerken sahipliği geri al: iki Bilbo çizilmesin
    if (window.BILBO15 && katman === 'yigin' && (BILBO15.st.sahip !== 'kaydirak' || !BILBO15.st.cizme)) BILBO15.devral('kaydirak', true);
    try {
      BI_O.kuyruk = 1; BI_O.adim = BB.adim; BI_O.faz = 0;
      if (BB.faz === 'yigin') {
        if (katman !== 'yigin' || BB.bas <= 0) return;   // tamamen gömülü
        const u = sm(BB.bas);
        BI_O.yon = -1;
        if (st.hapsuT > 0 && st.hapsuT < 1.3) { BI_O.poz = 'hapsir'; BB.ct = st.hapsuT + 0.1; } else { BI_O.poz = 'otur'; BB.ct = tm; }
        BB.cx = BB_YX; BB.cy = 770 - 108 * u; BB.ca = 0;
        karakterCiz(bilboYiginFn, BB.cx, BB.cy);
        return;
      }
      if (katman !== 'kay') return;
      BB.ct = tm; BB.ca = BB.aci; BB.cx = BB.x; BB.cy = BB.y;
      if (BB.faz === 'kos') { BI_O.poz = 'kos'; BI_O.yon = 1; }
      else if (BB.faz === 'kay') { BI_O.poz = 'kay'; BI_O.yon = 1; }
      else if (BB.faz === 'dal') { BI_O.poz = 'yakala'; BI_O.yon = 1; }
      else if (BB.faz === 'cik') { BI_O.poz = 'zipla'; BI_O.yon = 1; }
      else { BI_O.poz = BB.t < 1.25 ? 'silkelen' : 'otur'; BI_O.yon = BB.t < 1.25 ? 1 : -1; }
      karakterCiz(bilboFn, BB.cx, BB.cy);
    } catch (e) { hata('kaydirak15.bilbo', e); TW(); }
  }
  function bilboBas(o) {   // Bilbo'nun başının tepesi (şapka için): bilbo15 yayınlıyorsa onu, yoksa tahmin
    const N = window.BILBO15_NOKTA;
    if (N && Number.isFinite(N.basX) && Number.isFinite(N.basY) && Math.abs(N.basX - BB.cx) < 90 && Math.abs(N.basY - BB.cy) < 110) { o.x = N.basX; o.y = N.basY - 10; return; }
    const yon = BI_O.yon || 1;
    o.x = BB.cx + yon * 25; o.y = BB.cy - 52;
  }

  // ══════════ kayış ══════════
  const GM = { bat: 0.25, bas0: 1.5, bas1: 1.95, ha: 2.0, su: 2.62, kah: 2.78, bilboCik: 3.25, cik: 3.6 };   // gömülme zaman çizelgesi (sn)
  function basla(x, y, vy) {
    KZ.faz = 'kay'; KZ.t = 0; KZ.x = x; KZ.y = y; KZ.vx = 330; KZ.vy = vy || 0; KZ.yer = true; KZ.ez = 0; KZ.aci = 0; KZ.sevinc = 0.6; KZ.basOnce = true; KZ.hapA = 0;
    KZ.adim = kayAdim;
    P.ucus = KZ; P.vx = P.vy = 0; P.kilit = 0; P.fade = 0; P.buf = 0; P.f = 1;
    PR.x = Number.isFinite(D.x) ? D.x : x - 60; PR.y = Number.isFinite(D.y) ? D.y : y - 120; PR.vx = PR.vy = 0; PR.aci = 0; PR.takla = 0;
    for (const a of ASILI) { a.alindi = false; a.pof = 0; }
    st.kayis++; st.toplanan = 0; st.tumsekCal = 0; KZ.takla = 0; KZ.taklaV = 0; st.davet = false;
    KUYRUK.length = 0; izSay = 0; izEkle(x, y);
    if (st.kayis >= 2 && st.gokX < RE) { st.gokX = MK_X - 40; st.gokV = 1; }   // atkı gökkuşağına döner (makaradan aşağı yayılır)
    if (BP.faz === 'tak') sapkaDus(BP, -1);
    bilboBasla();
    st.kayisSes = true;
    olay('yunKaydirakBasla', { x, y });
  }
  // zıplatan ponpondan tepeye geri uçuş
  function firlat(o) {
    KZ.faz = 'firla'; KZ.t = 0; KZ.fx0 = P.x; KZ.fy0 = P.y; KZ.x = P.x; KZ.y = P.y; KZ.sevinc = 1; KZ.basOnce = true;
    KZ.adim = kayAdim;
    P.ucus = KZ; P.vx = P.vy = 0; P.kilit = 0; P.fade = 0; P.buf = 0;
    PR.x = Number.isFinite(D.x) ? D.x : P.x - 60; PR.y = Number.isFinite(D.y) ? D.y : P.y - 120; PR.vx = PR.vy = 0; PR.aci = 0; PR.takla = 0;
    puf(o.x, o.y - 40, 12, ['#ffffff', PON[1][1], PON[4][1]], 150, 7); lifPof(o.x, o.y - 50, PON[1][1], 5, 1.3);
    st.davet = false; st.tekrarT = 0;
    if (BP.faz === 'tak') sapkaDus(BP, 1);
    mz('zip', { g: 1 }); BOING_O.g = 1; mz('boing', BOING_O);
    olay('yunKaydirakFirla', { x: o.x, y: o.y });
  }
  function bitir() {
    P.ucus = null; P.x = KZ.x; P.y = 720; P.vx = 0; P.vy = 0; P.ground = true; P.safeX = P.x; P.safeY = 720; P.dj = true; P.buf = 0; P.f = 1;
    D.x = PR.x; D.y = PR.y;
    KZ.faz = '';
  }
  function kayisSesDur() { if (st.kayisSes) { st.kayisSes = false; KAYIS_O.v = 0; mz('kayis', KAYIS_O); } }
  function tumsekNota() {   // tümsekten havalanınca: üç tümsekte yükselen nota (do-mi-sol)
    for (let i = 0; i < TUMSEK.length; i++) {
      if (st.tumsekCal & (1 << i)) continue;
      if (Math.abs(KZ.x - (RS + TUMSEK[i][0] * (RE - RS))) < 170) { st.tumsekCal |= 1 << i; nota(GAM[4 + 2 * i], KZ.x); return; }
    }
  }

  // ── her fizik adımı (P.ucus === KZ iken motor çağırır) ──
  function kayAdim(dt, gir) {
    if (P.ucus !== KZ || !(dt > 0)) return;
    KZ.t += dt; KZ.ft += dt;
    const bas = !!(gir && (gir.basili || gir.eksenY < 0));
    const yeniBas = bas && !KZ.basOnce; KZ.basOnce = bas;
    KZ.sevinc = Math.max(0, KZ.sevinc - dt * 0.8);
    if (KZ.faz === 'kay') {
      if (KZ.yer) {
        const s = kurEgim(KZ.x), a = 1150 * s / Math.sqrt(1 + s * s) - 35;
        KZ.vx = ken(KZ.vx + a * dt, 360, 760);
        const yOnce = KZ.y;
        KZ.x += KZ.vx * dt;
        const ys = kurY(KZ.x), yYer = yOnce + KZ.vy * dt + G * dt * dt;
        if (KZ.x >= RE) { KZ.yer = false; KZ.vy = Math.min(KZ.vy, -330); }   // dudaktan yığına fırla
        else if (ys > yYer + 0.5) { KZ.yer = false; KZ.y = yYer; KZ.vy += G * dt; tumsekNota(); }   // tümsekten havalan
        else { KZ.y = ys; KZ.vy = (ys - yOnce) / dt; }
        if (yeniBas && KZ.yer) {   // hop! tümsek tepesinde daha yükseğe
          const tepe = TUMSEK.some(b => Math.abs(KZ.x - (RS + b[0] * (RE - RS))) < 130);
          KZ.yer = false; KZ.vy = Math.min(KZ.vy, 0) - (tepe ? 660 : 480); KZ.sevinc = 1; KZ.ez = -0.6;   // eksi: zıplarken uzar
          DP.v -= 60;   // atkı yaylanır
          if (tepe) {   // tümsekte zamanında: havada takla! (ışıltı izi, "yuppi" kolları)
            KZ.taklaV = TAU / 0.95; tumsekNota();
            puf(KZ.x, KZ.y, 10, ['#ffffff', '#fff3b0', KUR.acik], 140, 6);
            olay('yunKayTakla', { x: KZ.x, y: KZ.y });
          }
          mz('zip', { g: tepe ? 1 : 0.6 });
          olay('yunKaydirakZipla', { x: KZ.x, y: KZ.y, takla: tepe });
        }
      } else {
        KZ.vy += G * dt; KZ.x += KZ.vx * dt; KZ.y += KZ.vy * dt;
        if (KZ.x < RE) {
          const ys = kurY(KZ.x);
          if (KZ.y >= ys) {   // kurdeleye iniş: yaylanma + tüy + atkı çöküp sallanır
            const vur = KZ.vy - kurEgim(KZ.x) * KZ.vx;
            KZ.y = ys; KZ.yer = true; KZ.vy = kurEgim(KZ.x) * KZ.vx; KZ.takla = 0; KZ.taklaV = 0;
            DP.v += Math.min(420, Math.max(0, vur) * 0.5); DP.w = Math.min(7, DP.w + vur * 0.01);
            if (vur > 260) { KZ.ez = ken(vur / 700, 0.3, 1); puf(KZ.x, ys, 6, ['#ffffff', KUR.acik], 90, 5); lifPof(KZ.x, ys, '#fffaf2', 3, 0.8); olay('yunKaydirakIn', { x: KZ.x, y: ys }); }
          }
        } else if (KZ.x > HX - HR + 20 && KZ.y >= yiginUst(KZ.x) + 18 || KZ.x > HX + 30) {   // yığına gömül
          KZ.faz = 'gomul'; KZ.t = 0; KZ.fx0 = KZ.x; KZ.fy0 = KZ.y;
          st.yigin = 1; st.yiginV = 0; st.hapsuT = 0;
          puf(KZ.x, KZ.y - 20, 26, ['#ffffff', PON[0][1], PON[2][1], PON[3][1], PON[4][1], PON[1][1]], 230, 9);
          lifPof(KZ.x, KZ.y - 30, '#fffaf2', 8, 1.6);
          KZ.takla = 0; KZ.taklaV = 0; mz('puf'); kayisSesDur();
          yiginSac(); fisekAt();
          if (window.BABAANNE15 && typeof BABAANNE15.bak === 'function') { try { BABAANNE15.bak(HX, 640, 3); } catch (e) { /* yut */ } }
          olay('yunKaydirakPuf', { x: KZ.x, y: KZ.y });
        }
      }
      // asılı ponponları topla → kuyruğa katılır
      const cy = KZ.y - 30;
      for (const p of ASILI) {
        if (p.alindi || Math.abs(p.x - KZ.x) > 60) continue;
        if (Math.hypot(p.x - KZ.x, p.y - cy) < 50) {
          p.alindi = true; p.pof = 1; st.toplanan++; V15.kaydirak = Math.max(V15.kaydirak, st.toplanan); KZ.sevinc = 1;
          puf(p.x, p.y, 10, ['#ffffff', PON[p.k][1], '#fff3b0'], 120, 6);
          pofSes(st.toplanan % 8, p.x);
          if (KUYRUK.length < KUYRUK_HAVUZ.length) { const q = KUYRUK_HAVUZ[KUYRUK.length]; q.k = p.k; q.u = 0; q.x0 = p.x; q.y0 = p.y; q.x = p.x; q.y = p.y; q.ez = 0.6; KUYRUK.push(q); }
          olay('yunKaydirakPonpon', { x: p.x, y: p.y, renk: PON[p.k][1], n: st.toplanan });
        }
      }
      // poz açısı: kurdelede eğim, havada hız yönünün yarısı
      const hedefAci = KZ.yer ? Math.atan(kurEgim(KZ.x)) : 0.5 * Math.atan2(KZ.vy, Math.max(200, KZ.vx));
      KZ.aci += (ken(hedefAci, -0.7, 0.7) - KZ.aci) * (1 - Math.exp(-dt * 10));
      if (KZ.taklaV) {
        KZ.takla += KZ.taklaV * dt;
        if (Math.random() < dt * 40) isEkle(KZ.x - 10 + Math.random() * 20, KZ.y - 30 + Math.random() * 20, -KZ.vx * 0.15, -10, 6 + Math.random() * 3, 0.55);   // ışıltı izi
        if (KZ.takla >= TAU) { KZ.takla = 0; KZ.taklaV = 0; }
      }
      KZ.ez = KZ.ez > 0 ? Math.max(0, KZ.ez - dt * 3) : Math.min(0, KZ.ez + dt * 2.2);
      // hız tüyleri: hızlıyken arkada küçük beyaz yün tüyleri uçuşur
      if (KZ.yer && KZ.vx > 400 && Math.random() < dt * 18 && typeof parca === 'function') parca(KZ.x - 20, KZ.y - 6 - Math.random() * 14, -KZ.vx * 0.25, -20 - Math.random() * 30, 0.6, '#ffffff', 3 + Math.random() * 3);
      if (KZ.faz === 'kay') {   // kayış hışırtısı her kare (havada kısılır); kuyruk izi
        KAYIS_O.v = KZ.yer ? KZ.vx : KZ.vx * 0.3; mz('kayis', KAYIS_O);
        izEkle(KZ.x, KZ.y + (KZ.yer ? DP.y : 0));
        kuyrukYerles(dt);
      }
    } else if (KZ.faz === 'gomul') {
      // 0–.25 içeri batar · gömülü (ponponlar saçılıp geri yuvarlanır, fişekler patlar) · 1,5–1,95 Feza ve Bilbo AYNI anda başını çıkarır,
      // kafalarına ponpon konar · 2,0 "ha… ha…" · 2,62 HAPŞU! · Babaanne kahkaha · 3,25 Bilbo sıçrar · 3,6 Feza sıçrar
      const t = KZ.t, t0 = t - dt, gx = HX - 12, gy = 745, gec = a => t0 < a && t >= a;
      if (t < GM.bat) { const u = sm(t / GM.bat); KZ.x = kel(KZ.fx0, gx, u); KZ.y = kel(KZ.fy0, gy, u); }
      else if (t < GM.bas0) { KZ.x = gx; KZ.y = gy; }
      else if (t < GM.bas1) { KZ.x = gx; KZ.y = kel(gy, 652, sm((t - GM.bas0) / (GM.bas1 - GM.bas0))); }
      else { KZ.x = gx; KZ.y = 652 + (t > GM.su ? Math.sin((t - GM.su) * 18) * 1.5 : 0); }
      if (gec(GM.bas0)) { puf(gx, 610, 8, ['#ffffff', PON[3][1]], 90, 6); lifPof(gx, 615, '#fffaf2', 4, 1); sapkaGel(BP, HX - 30, 625); sapkaGel(BH, HX + 50, 630); }
      if (gec(GM.ha)) { mz('hapsu', HAPSU_O); st.hapsuT = 0.0001; }
      if (gec(GM.su)) {   // HAPŞU! şapkalar zıplar, pamuk pofu
        KZ.ez = 0.55; BP.hv = -280; BH.hv = -250; st.yigin = Math.max(st.yigin, 0.45);
        lifPof(gx, 600, '#fffaf2', 6, 1.3); puf(gx + 50, 610, 10, ['#ffffff', '#fff3b0'], 150, 6);
      }
      if (gec(GM.kah) && window.BABAANNE15) { try { BABAANNE15.poz('alkis', 2.4, KAHKAHA_O); } catch (e) { /* yut */ } }
      // hapşırık duruşu: "ha… ha…" geriye yaslanır, "ŞU!" öne fırlar
      KZ.hapA = t >= GM.ha && t < GM.su ? -0.2 * sm((t - GM.ha) / (GM.su - GM.ha)) : t >= GM.su && t < GM.su + 0.5 ? 0.24 * (1 - (t - GM.su) / 0.5) : 0;
      if (t > GM.su) KZ.sevinc = 1;
      KZ.ez = KZ.ez > 0 ? Math.max(0, KZ.ez - dt * 2.5) : 0;
      KZ.aci *= Math.exp(-dt * 6);
      if (t >= GM.cik) { KZ.faz = 'cik'; KZ.t = 0; KZ.fx0 = KZ.x; KZ.fy0 = KZ.y - 40; KZ.hapA = 0; puf(KZ.x, 640, 12, ['#ffffff', PON[4][1], PON[1][1]], 140, 7); lifPof(KZ.x, 630, '#fffaf2', 4, 1); }
    } else if (KZ.faz === 'cik') {   // yığından sıçrayıp sağda yere iner (önden, kollar havada)
      const u = sm(Math.min(1, KZ.t / 0.85));
      KZ.x = kel(KZ.fx0, CIK_X, u); KZ.y = kel(KZ.fy0 + 40, 720, u) - Math.sin(u * Math.PI) * 120;
      if (KZ.t >= 0.85) {
        KZ.x = CIK_X; bitir();
        puf(P.x, 718, 8, ['#ffffff', PON[2][1]], 80, 5);
        st.alkisBekle = 14; BP.t = 0;
        if (!st.sesSevinc) { st.sesSevinc = true; st.sesK = 'p_yn_kaydirak_sevinc'; st.sesT = 0.6; }
        st.davet = true; st.davetT = 0;
        if (!st.sesTekrar) st.tekrarT = 3.8;   // "Ponpona bas, bir daha kay!" (bir kez)
        olay('yunKaydirakBitti', { x: P.x, n: st.toplanan });
        return;
      }
    } else if (KZ.faz === 'firla') {   // zıplatandan tepeye: büyük, yavaş bir yay
      const S0 = 2.2, u = Math.min(1, KZ.t / S0), e = sm(u);
      const hx = RS - 120;
      KZ.x = kel(KZ.fx0, hx, e); KZ.y = kel(KZ.fy0, TEPE_Y, e) - Math.sin(u * Math.PI) * 300;
      if (u >= 1) { KZ.x = hx; P.ucus = null; P.x = hx; P.y = TEPE_Y; P.vx = P.vy = 0; P.ground = true; P.safeX = hx; P.safeY = TEPE_Y; P.dj = true; P.f = 1; D.x = PR.x; D.y = PR.y; KZ.faz = '';
        puf(hx, TEPE_Y - 4, 8, ['#ffffff', '#d9c8f0'], 80, 5); return; }
    }
    // kamera: uçuş kamerası Feza'yı izler; kayarken P.y'yi biraz yukarı yazarak kurdele + yamaç ekrana sığar
    // (Feza'yı ve Pırıl'ı bu dosya KZ.x/KZ.y'den çizer; eşlikçiler kendi zeminlerinde yürür)
    P.x = KZ.faz === 'gomul' ? KZ.x - 240 : KZ.x;
    P.y = KZ.faz === 'gomul' ? KZ.y - 70 : KZ.faz === 'kay' ? KZ.y - 70 - 0.75 * Math.max(0, kurY(Math.min(KZ.x, RE)) - KZ.y) : KZ.y;   // havada kamera önden yukarı bakar (Feza ekrandan çıkmasın)
    P.vx = KZ.faz === 'kay' ? KZ.vx : 0;
    P.vy = 0;
    P.ground = false;
    P.f = KZ.faz === 'firla' ? -1 : 1;
    // Pırıl: Feza'nın arkasında-üstünde yaylı süzülür; 3. kayıştan sonra o da kurdelede arkadan kayar (P.ucus iken oyun Pırıl'ı çizmez; biz çizeriz)
    const pk = st.kayis >= 3 && KZ.faz === 'kay' && KZ.x < RE - 20;
    let hx, hy, kk;
    if (pk) { hx = Math.max(KZ.x - 100, MK_X); hy = kurY(hx) - 15 + dipAt(hx); kk = 140; }
    else { hx = KZ.x - 92 * (KZ.faz === 'firla' ? -1 : 1); hy = Math.min(KZ.y, 700) - 125 + Math.sin(KZ.ft * 1.7) * 8; kk = 30; }
    const dd = 2 * Math.sqrt(kk) * 0.9;
    PR.vx += (kk * (hx - PR.x) - dd * (PR.vx - (KZ.faz === 'kay' ? KZ.vx : 0))) * dt; PR.vy += (kk * (hy - PR.y) - dd * PR.vy) * dt;
    PR.x += PR.vx * dt; PR.y += PR.vy * dt;
    if (Math.abs(PR.x - KZ.x) > 260) PR.x = KZ.x - Math.sign(KZ.x - PR.x) * 260;
    const aciH = pk ? ken(Math.atan(kurEgim(Math.min(PR.x, RE))), -0.6, 0.6) : 0;
    PR.aci += (aciH - PR.aci) * (1 - Math.exp(-dt * 8));
    if (st.kayis >= 3 && KZ.faz === 'kay' && !PR.takla && PR.x > RE - 30) { PR.takla = 0.0001; puf(PR.x, PR.y, 8, ['#ffffff', '#e8d6ff'], 110, 5); }   // dudaktan takla atarak havalanır
    if (PR.takla) { PR.takla += dt * TAU / 0.8; if (PR.takla >= TAU) PR.takla = 0; }
    if (pk && Math.random() < dt * 14) isEkle(PR.x - 14, PR.y + 6, -40, -10, 4, 0.45);
    D.x = PR.x; D.y = PR.y;
  }
  KZ.adim = kayAdim;

  // ══════════ çizim: Feza, Pırıl, zıplatan, asılı ponponlar ══════════
  function asiliCiz(tm) {
    const hale = parlakSprite();
    for (const p of ASILI) {
      if (!gor(p.x - 40, p.x + 40)) continue;
      const y = p.y + Math.sin(tm * 1.6 + p.faz) * 5 - Math.sin((p.hop || 0) * Math.PI) * 22;
      if (!p.alindi) {
        g.globalAlpha = 0.55 + 0.2 * Math.sin(tm * 3 + p.faz); g.drawImage(hale, p.x - 34, y - 34, 68, 68); g.globalAlpha = 1;
        ponCiz(p.k, p.x, y, 17, 1, 1);
      } else if (p.pof > 0) {   // "pof": büyüyüp sönen halka
        g.globalAlpha = p.pof; g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, y, 18 + (1 - p.pof) * 30, 0, TAU); g.stroke(); g.globalAlpha = 1;
      }
    }
  }
  const ZT = { hop: 0, hv: 0, don: 0, dv: 0 };   // zıplatanın tepesindeki minik ponpon
  function ziplatCiz(tm) {
    if (!gor(ZX - 90, ZX + 90)) return;
    const o = ZIP, sy = 1 - o.ez, sx = 1 + o.ez * 0.6, dv = st.davet ? 1 : 0;
    const nb = dv ? 1 + 0.06 * Math.sin(tm * 5) : 1;   // davet: ışıldar, nefes alır gibi kabarır
    g.globalAlpha = (0.35 + 0.15 * Math.sin(tm * 2.4)) * (1 + dv * 0.9); g.drawImage(parlakSprite(), ZX - 80 - dv * 30, 650 - 80 - dv * 30, 160 + dv * 60, 160 + dv * 60); g.globalAlpha = 1;
    g.fillStyle = 'rgba(80,60,110,.22)'; g.beginPath(); g.ellipse(ZX, 722, 58 * sx, 9, 0, 0, TAU); g.fill();
    ponCiz(1, ZX, 720 - 40 * sy * nb + 6, 58, sx * nb, sy * nb, 0, o.ez > 0.1 ? 1 + o.ez * 2 : 1);
    ponCiz(4, ZX + 4, 720 - 76 * sy * nb + 6 + ZT.hop - (dv ? Math.abs(Math.sin(tm * 4)) * 6 : 0), 20, sx, sy, ZT.don);   // tepesinde minik pembe ponpon
  }
  function fezaCiz(tm) {
    if (typeof fezaCizPoz !== 'function') return;
    try {
      if (KZ.faz === 'cik' || KZ.faz === 'firla') { fezaCizPoz(g, KZ.x, KZ.y, KZ.faz === 'firla' ? -1 : 1, 'sevinc', KZ.ft); return; }
      FZ_O.aci = KZ.aci + KZ.hapA; FZ_O.vy = KZ.yer ? 0 : KZ.vy * 0.4; FZ_O.ruzgar = KZ.faz === 'gomul' ? 0.3 : ken(0.5 + KZ.vx / 900, 0.5, 1); FZ_O.sevinc = KZ.sevinc;
      // ezilme (iniş, ez>0) / uzama (zıplayış ez<0, havada yükselirken) ; takla gövdenin ortasından
      const uz = !KZ.yer && KZ.vy < 0 ? ken(-KZ.vy / 900, 0, 0.6) * 0.08 : 0;
      const sx = 1 + 0.09 * KZ.ez - uz, sy = 1 - 0.11 * KZ.ez + uz * 1.3;
      if (KZ.taklaV) FZ_O.sevinc = 1;
      const yy = KZ.y + (KZ.faz === 'kay' && KZ.yer ? DP.y : 0);   // atkı çökünce Feza da onunla iner
      g.save(); g.translate(KZ.x, yy);
      if (KZ.takla) { g.translate(0, -30); g.rotate(KZ.takla); g.translate(0, 30); }
      g.scale(sx, sy);
      fezaCizPoz(g, 0, 0, 1, 'kayma', KZ.ft, null, FZ_O);
      g.restore();
    } catch (e) { hata('kaydirak15.feza', e); }
  }
  // hız hissi: Feza'nın arkasında atkının üstünde akan ışık çizgileri (hızla uzar)
  function hizCizgi() {
    const h = ken((KZ.vx - 320) / 260, 0, 1); if (h <= 0.02) return;
    g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const kay = ((KZ.ft * 900 + i * 47) % 160), x1 = KZ.x - 30 - kay - i * 22, x0 = x1 - 30 - 50 * h;
      if (x0 < RS - 100) continue;
      g.globalAlpha = (0.55 - kay / 400) * h; g.strokeStyle = i % 2 ? '#ffffff' : '#fff1d6'; g.lineWidth = 2.5;
      const ox = -10 - i * 8;
      g.beginPath(); g.moveTo(x0, kurY(x0) + ox); g.lineTo(x1, kurY(x1) + ox); g.stroke();
    }
    g.globalAlpha = 1;
  }
  function pirilCiz() {
    if (typeof pirilCizPoz !== 'function') return;
    try {
      if (!PR.aci && !PR.takla) { pirilCizPoz(g, PR.x, PR.y, 1, 'ucus', KZ.ft); return; }
      g.save(); g.translate(PR.x, PR.y); g.rotate(PR.aci - PR.takla); pirilCizPoz(g, 0, 0, 1, 'ucus', KZ.ft); g.restore();
    } catch (e) { hata('kaydirak15.piril', e); }
  }
  // kuzular için (KUZU durağı isterse): yığına düşen kuzu "pof" yapar (meleme sırayla değişir)
  let kuzuSira = 0;
  function kuzuPof(x, y) { st.yigin = Math.max(st.yigin, 0.5); puf(x, (y || 680) - 20, 10, ['#ffffff', PON[0][1], PON[1][1]], 140, 6); lifPof(x, (y || 680) - 24, '#fffaf2', 3, 1); pofSes(3, x); mz('mee', { n: kuzuSira++ % 3 }); }

  // ══════════ durak kaydı ══════════
  YUN15.durak({
    ad: 'kaydirak', x0: 1280, x1: 1480,
    adim(dt) {
      if (!(dt > 0)) return;
      st.tm += dt; st.akisT += dt * 10;
      st.yiginV += (-140 * st.yigin - 6 * st.yiginV) * dt; st.yigin += st.yiginV * dt;
      if (Math.abs(st.yigin) < 0.002 && Math.abs(st.yiginV) < 0.01) st.yigin = st.yiginV = 0;
      for (const p of ASILI) { if (p.pof > 0) p.pof = Math.max(0, p.pof - dt * 2.2); if (p.hop > 0) p.hop = Math.max(0, p.hop - dt * 2); }
      for (const b of BAS) { b.ezV += (-240 * b.ez - 14 * b.ezV) * dt; b.ez += b.ezV * dt; }
      if (ZT.hv || ZT.hop < 0) { ZT.hv += 1500 * dt; ZT.hop += ZT.hv * dt; if (ZT.hop >= 0) { ZT.hop = 0; ZT.hv = 0; } }
      ZT.don += ZT.dv * dt; ZT.dv *= Math.exp(-dt * 2); if (Math.abs(ZT.dv) < 0.05) { ZT.dv = 0; ZT.don *= Math.exp(-dt * 4); }
      // makara: kayarken atkının hızıyla döner, sonra yavaşlar
      if (P.ucus === KZ && KZ.faz === 'kay') st.makaraV += (KZ.vx / 30 - st.makaraV) * (1 - Math.exp(-dt * 3));
      else st.makaraV *= Math.exp(-dt * 1.6);
      st.makaraA = (st.makaraA + st.makaraV * dt) % TAU;
      // gökkuşağı yayılması (makaradan atkının ucuna)
      if (st.gokV) { st.gokX += 4300 * dt; if (Math.random() < dt * 40) isEkle(st.gokX, yC(Math.min(st.gokX, RE)) - 14, 0, -20, 6, 0.5); if (st.gokX > RE + 60) { st.gokX = RE + 60; st.gokV = 0; } }
      // atkının çöküşü (yay) ve arkasındaki dalga
      const dHedef = P.ucus === KZ && KZ.faz === 'kay' && KZ.yer ? 3 + 5 * sm((KZ.vx - 360) / 400) : 0;
      DP.v += (220 * (dHedef - DP.y) - 14 * DP.v) * dt; DP.y += DP.v * dt;
      DP.w = kel(DP.w, P.ucus === KZ && KZ.faz === 'kay' ? 0.5 * Math.max(0, DP.y) + 0.8 : 0, 1 - Math.exp(-dt * 1.5));
      DP.f += dt * 9; if (P.ucus === KZ) DP.x = KZ.x;
      yiginAdim(dt); fisekAdim(dt); isAdim(dt);
      if (P.ucus !== KZ) kayisSesDur();
      if (st.hapsuT > 0) { st.hapsuT += dt; if (st.hapsuT > 2) st.hapsuT = 0; }
      if (DURUM !== 'oyun') return;
      // ısıtma: tepe resmi (dört iş, karede biri) ve YD15 ponponları duraktan önce hazırlanır
      if (P.x > 1180 * T && P.x < 1500 * T) {
        if (tepeIs < TEPE_ISLER.length) tepeIsle();
        if (!st.isit && window.YD15 && YD15.isitIste) { st.isit = true; try { YD15.isitIste(PON.map(p => ['ponpon', p[1], 'o'])); YD15.isitIste(PON.map(p => ['ponpon', p[1], 'k'])); } catch (e) { /* yut */ } }
      }
      // Pırıl'ın cümleleri (oyun saatiyle)
      if (st.sesT > 0 && (st.sesT -= dt) <= 0 && st.sesK) { ses(st.sesK); st.sesK = ''; }
      if (st.tekrarT > 0 && (st.tekrarT -= dt) <= 0) { if (!st.sesTekrar && st.davet && !P.ucus && Math.abs(P.x - ZX) < 600) { st.sesTekrar = true; ses('p_yn_kaydirak_tekrar'); } }
      // tepeden kurdeleye adım: kayış başlar
      if (!P.ucus && !(P.fade > 0)) {
        if (P.ground && P.x >= RS - 96 && P.x < RS + 80 && P.y <= TEPE_Y + 4) basla(P.x, kurY(P.x), 0);
        else if (!P.ground && P.vy > 0 && P.x > RS && P.x < RE - 300) { const ys = kurY(P.x); if (P.y >= ys - 4 && P.y <= ys + 22) basla(P.x, ys, 0); }
      }
      basAdim();   // ksilofon
      if (!st.sesKay && P.x > 1279 * T && P.x < RS) { st.sesKay = true; ses('p_yn_kaydirak_kay'); }
      if (st.sesKay && !st.kayis && !st.sesYardim && P.x > 1278 * T && P.x < RS + 200) { st.yakinT += dt; if (st.yakinT > 20) { st.sesYardim = true; ses('p_yn_kaydirak_yardim'); } }
      if (!st.sesTakla && P.ucus === KZ && KZ.faz === 'kay' && KZ.x > RS + 0.2 * (RE - RS)) { st.sesTakla = true; ses('p_yn_kaydirak_takla'); }
      bilboAdim(dt);
      fezaBas(BAS_N1); sapkaAdim(BP, dt, BAS_N1);
      if (BH.faz) { bilboBas(BAS_N2); sapkaAdim(BH, dt, BAS_N2); }
      // Feza'nın şapkası: zıplayınca, başka bir yolculukta ya da 7 sn sonra "pof" diye düşer
      if (BP.faz === 'tak' && P.ucus !== KZ && ((P.vy < -300 && !P.ground) || BP.t > 7 || P.ucus)) sapkaDus(BP, -(P.f || 1));
      // zıplatan daveti: ışıltılar (Feza uzaklaşınca söner)
      if (st.davet) {
        st.davetT += dt;
        if (Math.random() < dt * 5) isEkle(ZX - 50 + Math.random() * 100, 640 + Math.random() * 60, (Math.random() - 0.5) * 20, -30, 5, 0.8);
        if (!P.ucus && P.x > ZX + 700) st.davet = false;
      }
      // Babaanne yetişince alkışlar
      if (st.alkisBekle > 0) {
        st.alkisBekle -= dt;
        if (window.BABAANNE15 && !P.ucus && Math.abs(BABAANNE15.st.x - P.x) < 300 && Math.abs(BABAANNE15.st.vx) < 120) { BABAANNE15.poz('alkis', 3.2); st.alkisBekle = 0; }
      }
    },
    cizArka(tm) {
      if (!gor(TEPE0 - 80, RE + 60)) return;
      tepeCiz(); basCiz(); atkiGolge(); direkCiz(); atkiCiz(); atkiUcu(tm); makaraCiz();   // atkı makaranın altından açılır
    },
    ciz(tm) {
      const gom = P.ucus === KZ && KZ.faz === 'gomul';
      yiginCiz(false); yiginArkaBekleyenCiz();
      if (gom && KZ.y < 728) { g.save(); g.beginPath(); g.rect(HX - 200, 380, 400, 338); g.clip(); fezaCiz(tm); g.restore(); }   // tamamen gömülüyken hiç görünmez
      bilboCiz(tm, 'yigin');   // yığından başını çıkaran Bilbo (gövdesi ön ponponların arkasında)
      yiginCiz(true);
      if (gom) sapkaCiz(BP);
      if (BB.faz === 'yigin') sapkaCiz(BH);
      yiginUcanCiz();
      ziplatCiz(tm);
      asiliCiz(tm);
      bilboCiz(tm, 'kay');
      if (BB.faz === 'cik' || BB.faz === 'bekle') sapkaCiz(BH);
    },
    // dokununca tepki: hiçbir şey ilerlemez ve parmak yutulmaz (hep false); arka arkaya dokununca tepki büyür
    dokun(x, y) {
      if (P.ucus) return false;   // kayarken her dokunuş hoplatmaya gider
      // zıplatan: Feza yanında duruyorsa dokunmak da yeter (tepeye uçar); değilse ezilip "boing" der
      if (Math.abs(x - ZX) < 62 && y > 720 - 92 && y < 728) {
        if (P.ground && DURUM === 'oyun' && Math.abs(P.x - ZX) < 130) { ZIP.ez = 0.4; ZIP.ezV = -2; firlat(ZIP); return false; }
        const d = merdiven('zip');
        ZIP.ez = d >= 3 ? 0.5 : 0.28; ZIP.ezV = -2; BOING_O.g = d >= 3 ? 0.9 : 0.45; mz('boing', BOING_O);
        if (d >= 3) { ZT.hv = -380; for (let i = 0; i < 4; i++) isEkle(ZX - 30 + i * 20, 660, (i - 1.5) * 40, -60, 6, 0.7); }
        if (d === 5) { ZT.dv = 14; puf(ZX, 640, 16, RENK3[4], 180, 7); mz('parilti'); }
        return false;
      }
      // yığın: en yakın ponponlar hoplar; 5. dokunuşta bütün yığın soldan sağa gam çalarak zıplar
      if (Math.abs(x - HX) < HR && y > 720 - HH - 30 && y < 735) {
        const d = merdiven('yigin');
        st.yigin = Math.max(st.yigin, d >= 3 ? 0.8 : 0.4);
        if (d === 5) { dalgaT = 0; lifPof(HX, 600, '#fffaf2', 6, 1.4); }
        else {
          const kac = d >= 3 ? 4 : d;   // 1 → 1 ponpon, 2 → 2, 3–4 → 4
          for (let n = 0; n < kac; n++) {
            let en = null, ed = 1e9;
            for (const p of YIGIN) { if (p.faz || p.hv) continue; const dd = Math.hypot(HX + p.dx - x, 720 - p.dy - y); if (dd < ed) { ed = dd; en = p; } }
            if (en) en.hv = d >= 3 ? -340 : -220;
          }
          lifPof(x, y, PON[(x | 0) % 6][1], d >= 3 ? 6 : 3, d >= 3 ? 1.3 : 0.8); pofSes(d * 2 % 8, x);
        }
        return false;
      }
      // makara: döner; 3'te hızlı; 5. dokunuşta atkı gökkuşağına döner (gizli sürpriz)
      if (Math.hypot(x - MK_X, y - MK_Y) < 42) {
        const d = merdiven('makara');
        st.makaraV += d >= 3 ? 16 : 6; mz(d >= 3 ? 'tikir' : 'pit', POF_O);
        if (d === 5) { if (st.gokX < RE) { st.gokX = MK_X - 40; st.gokV = 1; } else st.makaraV += 20; mz('parilti'); }
        return false;
      }
      for (const p of ASILI) if (!p.alindi && Math.hypot(x - p.x, y - p.y) < 40) { p.hop = 1; pofSes(p.k, p.x); return false; }
      for (let i = 0; i < BAS.length; i++) { const b = BAS[i]; if (x >= b.x0 && x < b.x1 && y > b.ust - 8 && y < b.ust + 40) { basVur(i, 0.8); return false; } }
      return false;
    },
    cizOn(tm) {
      if (BP.faz && P.ucus !== KZ) sapkaCiz(BP);
      if (BH.faz === 'dus') sapkaCiz(BH);
      if (P.ucus === KZ) {
        if (KZ.faz === 'kay') { hizCizgi(); kuyrukCiz(); }
        if (st.kayis >= 3 && KZ.faz === 'kay') pirilCiz();   // kurdelede Feza'nın arkasında
        if (KZ.faz !== 'gomul') fezaCiz(tm);
        if (BP.faz && KZ.faz !== 'gomul') sapkaCiz(BP);   // şapka Feza'nın üstünde
        if (!(st.kayis >= 3 && KZ.faz === 'kay')) pirilCiz();
      }
      fisekCiz(); isCiz();
    }
  });
  // test kancası
  window.KAYDIRAK15 = { st, KZ, BB, BP, BH, BAS, YIGIN, DP, KUYRUK, FS, RS, RE, HX, HR, ZX, MK_X, kurY, yiginUst, kuzuPof,
    get tepeIs() { return tepeIs; }, basla: () => basla(RS, kurY(RS), 0) };
})();
