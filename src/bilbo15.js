/* bilbo15.js — Bölüm 15 "Babaannemin Yün Ülkesi": halanın köpeği Bilbo (çikolata Labrador), 2B yandan görünüş.
   Renkler ve oranlar onaylı 3B Bilbo'dan (../feza-kayip-isiklar/src/04_bilbo.js): tüy #67432f, kulak #573929, ağız çevresi #704c36,
   beyaz puanlı mavi bandana #2f78e0, pembe dil #e07c86, sıcak kahve göz #c08f45.

   window.bilbo15Ciz(c, x, y, olcek, t, o) — saf çizim. (x,y) = ön ve arka patilerin ortası, zemin. Sağa bakış yon=1.
     olcek 1 = oyundaki gerçek boy (içeride 0,72 ile çarpılır): sırt ≈ 36, baş tepesi ≈ 58, boy ≈ 60 birim (Feza 80).
    o = { poz, yon:1|-1, kuyruk:0..1, agiz:null|'yumak'|'terlik'|'kare'|'pecete', yumakRenk, faz, ipRenk, adim, hiz, sapka }
     pozlar: dur, yuru, kos, otur, yat, zipla, kokla, havla, dolanmis (ipe dolanmış, komik; ip rengi o.ipRenk), uyu,
             sepette (= sepet; ön patiler kenarda, kulaklar rüzgârda; ön pati uçları x+32, y-27 birimde → st.y = kenarY + 27),
             kay (karın üstü kayma), yakala (zıplayıp havadaki yumağı yakalar), silkelen, don (kendi etrafında döner), hapsir.
             karin (sırtüstü, karnını gösterir), pati (pati verir), kasin (kulağını kaşır), esne, kovala (kuyruğunu kovalar);
             davet, zoom, tasi, popo, kuyruk_kovala, fok; ara hareketler (o.u 0..1): otur_in, kalk, yat_in, yat_kalk.
     o.yw (isteğe bağlı) -1..1 sürekli bakış: |yw| < 0,42 iken önden (don/kovala'da arkadan da) hacimli görünüş çizilir — dönüş kâğıt gibi çevrilmez.
     o.ywV dönüş hızı (kulak/kuyruk gecikmesi), o.ezil (+ ezilir, - uzar).
   window.BILBO15 = { sifirla(x,y), adim(dt, P, zeminY), ciz(c), git(x), poz(ad, sn), tasi(renk|{tur,renk}|null), govde(), devral(kim, cizme), birak(kim), tepki(), st }
     tepki(): dokununca sırayla davet, havla, don, karin, pati, silkelen; boştayken kendiliğinden kovala/kasin/esne.
     En az aralıklar: Feza 82, Babaanne 82, kuzular 47. Feza yön değiştirse de Bilbo sağında kalır.
     Feza'nın 90–220 birim önünde koşar, durup geri bakar, kuyruk sallar, ara sıra koklar; Feza durunca Feza'nın ÖNÜNE (~82 birim)
     gelip ona dönük oturur; Feza'nın ve Babaanne'nin (BABAANNE15.st.x) üstünde durmaz; Feza dönerse o da döner;
     Feza'dan en çok 250 birim uzaklaşır (ekrandan çıkmaz); ışınlanmaz (yalnız sifirla).
     devral(kim): eşlik durur; git/poz/tasi ve st.x/st.y/st.yon'u doğrudan yazmak çalışır; poz(ad) süresiz verilirse kalıcıdır.
       devral(kim, true): ayrıca ciz() çizmez (sahip bilbo15Ciz ile kendi katmanında çizer). birak(kim): olduğu yerden eşliğe döner.
   Çizim B15 ve B16'da kullanılır; son baş/ağız/burun/sırt noktaları BILBO15_NOKTA'da. Eşlik durumu B15'e aittir. */
'use strict';
(function () {
  if (!((typeof BOLUM_NO !== 'undefined' && (BOLUM_NO === 15 || BOLUM_NO === 16)) || window.BI15_DENEME)) return;

  // ── renkler ──
  const BI15_TUY = '#67432f', BI15_TUY_K = '#55372a', BI15_TUY_A = '#7f5741', BI15_KULAK = '#573929', BI15_AGIZ = '#7a553c',
    BI15_CIZGI = '#4b3024', BI15_BURUN = '#241b19', BI15_DIL = '#e07c86', BI15_DIL_K = '#bd5a66', BI15_GOZ = '#8a5a2b',
    BI15_BANT = '#2f78e0', BI15_BANT_K = '#2560b8', BI15_PATI = '#5a3a2a';
  const BI15_2PI = Math.PI * 2;
  function bi15Kel(a, b, k) { return a + (b - a) * k; }
  function bi15Sin(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function bi15Akis(v) { v = bi15Sin(v); return v * v * (3 - 2 * v); }
  function bi15AdimBoy(hiz) {
    return bi15Kel(bi15Kel(30, 50, bi15Akis((hiz - 90) / 40)), Math.min(95, 70 + Math.max(0, hiz - 220) * 0.1), bi15Akis((hiz - 200) / 40));
  }

  // ── iskelet: her karede yeniden doldurulan tek nesne ──
  // bacak açıları: [üst, alt] dikeyden (radyan, + öne). Sıra: 0 uzak ön, 1 uzak arka, 2 yakın ön, 3 yakın arka.
  const R = { esn: 0, cok: 0, kambur: 0, karin: 0, pati: 0, kasin: 0, donHiz: 6, ez: 0, hapsu: 0, sepet: 0, kay: 0, silk: 0, don: 0, gy: 0, ga: 0, bas: 0, egik: 0, kul: 0, kulS: 0, dil: 0, agizA: 0, gozK: 0, kuyA: 0, kuyS: 0,
    b: [0, 0, 0, 0, 0, 0, 0, 0], otur: 0, yat: 0, uyu: 0, dolan: 0, kokla: 0, havla: 0, gozYuk: 0 };
  const BI15_KALCA = [20, -27, -22, -29, 22, -27, -20, -29];   // bacak tepe noktaları (gövde çerçevesinde) x,y
  const L1 = 15.5, L2 = 15.5;
  const AYAK = new Float32Array(8);
  const YURU = [0.5, 0.25, 0, 0.75], TIRIS = [0.5, 0, 0, 0.5], DORTNAL = [0.07, 0.59, 0, 0.65];
  const bi15HareketPoz = poz => poz === 'yuru' || poz === 'kos' || poz === 'tasi' || poz === 'zoom';
  const GECIS = ['gy', 'ga', 'bas', 'egik', 'kul', 'kulS', 'dil', 'agizA', 'kuyA', 'kuyU', 'esn', 'ez'];

  function bi15PozGecis(o, poz, t) {
    const K = o.karisim;
    if (!K) return;
    if (K.poz !== poz) { K.once.set(K.son); K.bas = K.poz ? t : t - .12; K.poz = poz; }
    const u = bi15Akis((t - K.bas) / .12);
    for (let i = 0; i < GECIS.length; i++) {
      const a = GECIS[i];
      K.son[i] = R[a] = bi15Kel(K.once[i], R[a], u);
    }
  }

  // Basılan pati geri giderken Bilbo aynı mesafeyi ileri alır. Kalkınca yayla yeni basma yerine döner.
  function bi15Yuruyus(t, o, poz) {
    const hiz = Number.isFinite(o.hiz) ? Math.abs(o.hiz) : poz === 'kos' || poz === 'zoom' ? 285 : poz === 'tasi' ? 78 : 92;
    const adim = bi15AdimBoy(hiz), wT = bi15Akis((hiz - 90) / 40), wD = bi15Akis((hiz - 200) / 40);
    const u = (Number.isFinite(o.adim) ? o.adim : t * bi15Kel(7, 13, wD) + (+o.faz || 0)) / BI15_2PI;
    const basma = bi15Kel(bi15Kel(.67, .55, wT), .38, wD), aciklik = adim / BI15_OLCEK * basma;
    let yakinPati = Infinity;
    for (let i = 0; i < 4; i++) {
      let p = u - bi15Kel(bi15Kel(YURU[i], TIRIS[i], wT), DORTNAL[i], wD); p -= Math.floor(p);
      const yerde = p < basma, v = yerde ? p / basma : (p - basma) / (1 - basma);
      AYAK[i * 2] = aciklik * (yerde ? .5 - v : bi15Akis(v) - .5);
      AYAK[i * 2 + 1] = yerde ? 0 : Math.sin(Math.PI * v) * (5.6 + 2 * wT + 6 * wD);
      yakinPati = Math.min(yakinPati, AYAK[i * 2 + 1]);
    }
    const sal = Math.sin(u * BI15_2PI), vur = Math.cos(u * BI15_2PI), havada = bi15Akis(yakinPati / 3.6);
    R.gidis = bi15Akis((hiz - 14) / 28); R.gy = R.gidis * (vur * .45 + wD * (2.3 - 5.9 * havada));
    R.ga = sal * (.025 + .055 * wD); R.bas = -.07 * wD + vur * .048;
    R.esn = sal * (1.0 + 2.0 * wD); R.kambur = Math.max(0, -sal) * wD;
    R.ez = wD * bi15Kel(.12 * Math.max(0, vur), -.08, havada);
    R.kul = -wD * .68 + sal * (.09 + .16 * wD); R.dil = .22 + wD * .75; R.agizA = .23 + wD * .36;
    if (poz === 'zoom') { R.ga -= .08; R.dil = 1; R.agizA = .6; }
    if (poz === 'tasi') { R.bas -= .14; R.agizA = .16; R.dil = 0; }
  }

  function bi15Hazirla(t, o) {
    const poz = o.poz || 'dur', faz = +o.faz || 0;
    const kuy = o.kuyruk == null ? 0.7 : bi15Sin(+o.kuyruk);
    const dl = Math.min(1, Math.abs(+o.ywV || 0) / 8);   // dönüşün kulaklara/kuyruğa gecikmeli savruluşu
    const nefes = Math.sin(t * 2.4 + faz);
    R.gy = nefes * 0.4; R.ga = 0; R.bas = 0; R.egik = 0; R.kul = 0; R.kulS = Math.sin(t * 1.7 + faz) * 0.04 + dl * 0.25; R.dil = 0; R.agizA = 0;
    R.gozK = Math.pow(Math.max(0, Math.sin(t * 0.7 + faz * 3 + 1)), 60); R.gozYuk = 0;
    R.otur = 0; R.yat = 0; R.uyu = 0; R.dolan = 0; R.kokla = 0; R.havla = 0; R.sepet = 0; R.kay = 0; R.silk = 0; R.don = 0; R.hapsu = 0; R.esn = 0; R.cok = 0; R.kambur = 0; R.karin = 0; R.pati = 0; R.kasin = 0; R.donHiz = 6; R.ez = 0; R.gidis = 0;
    // kuyruk: hep sallanır (yandan bakınca yukarı-aşağı yay çizer)
    R.kuyA = -0.55 + Math.sin(t * 13 + faz) * 0.45 * kuy - dl * 0.4; R.kuyS = 1 - Math.abs(Math.cos(t * 13 + faz)) * 0.25 * kuy;
    const b = R.b;
    for (let i = 0; i < 8; i++) b[i] = 0;
    // durarak: ön bacaklar dik, arka bacaklar hafif açılı (Labrador duruşu)
    b[0] = 0.04; b[1] = 0; b[2] = -0.02; b[3] = 0;
    b[4] = 0.25; b[5] = -0.45; b[6] = 0.2; b[7] = -0.4;
    if (bi15HareketPoz(poz)) {
      bi15Yuruyus(t, o, poz);
    } else if (poz === 'davet') {
      const sal = Math.sin(t * 9 + faz);
      R.ga = .22; R.gy = 2 + sal * .7; R.bas = -.1; R.dil = .6; R.agizA = .41;
      R.kuyA = -.86 + Math.sin(t * 19 + faz) * .37; b[0] = .8; b[1] = -.9; b[2] = .9; b[3] = -.98;
    } else if (poz === 'popo') {
      R.otur = 1; R.egik = -.28; R.pati = 1; R.gy = Math.sin(t * 12) * 1.6; R.dil = .86; R.agizA = .5;
    } else if (poz === 'fok') {
      R.otur = 1; R.egik = -.68 + Math.sin(t * 4 + faz) * .12; R.gozYuk = 1; R.dil = .2; R.agizA = .2; R.kul = -.14;
    } else if (poz === 'otur') {
      R.otur = 1;
      R.egik = Math.sin(t * 0.9 + faz) * 0.2 + 0.15;   // başını yana eğer (meraklı)
      R.dil = 0.6 + Math.sin(t * 6) * 0.05; R.agizA = 0.35;
      R.kuyA = 0.25 + Math.sin(t * 11 + faz) * 0.3 * kuy;   // yerde süpürür
    } else if (poz === 'yat') {
      R.yat = 1; R.dil = 0.5; R.agizA = 0.3; R.kuyA = 0.15 + Math.sin(t * 9 + faz) * 0.3 * kuy;
    } else if (poz === 'uyu') {
      R.yat = 1; R.uyu = 1; R.gozK = 1; R.kuyA = 0.4; R.kuyS = 1; R.gy += nefes * 0.8;
    } else if (poz === 'zipla') {
      R.gy = -18 - Math.sin(t * 6 + faz) * 3; R.ga = -0.18;
      b[0] = 0.9; b[1] = -1.4; b[2] = 0.8; b[3] = -1.3;   // ön ayaklar katlanır
      b[4] = -0.6; b[5] = 0.2; b[6] = -0.7; b[7] = 0.25;  // arkalar geriye uzanır
      R.kul = -0.7; R.dil = 0.8; R.agizA = 0.5; R.bas = -0.1; R.ez = -0.6; R.esn = 2.5;
    } else if (poz === 'kokla') {
      R.kokla = 1; R.ga = 0.12;
      R.bas = 0.85 + Math.sin(t * 9 + faz) * 0.04;     // burun yere iner, koklarken titrer
      b[0] = -0.15; b[2] = -0.2; b[1] = 0.1; b[3] = 0.1;
      R.kul = 0.25; R.kuyA = -0.85 + Math.sin(t * 15 + faz) * 0.35 * kuy;
    } else if (poz === 'havla') {
      R.havla = 1;
      const h = Math.max(0, Math.sin(t * 7 + faz));
      R.bas = -0.3 - h * 0.12; R.agizA = 0.2 + h * 0.6; R.dil = 0.3; R.ga = -0.06 - h * 0.05; R.gy -= h * 3;
      b[0] = -0.15; b[2] = -0.2;
      R.kul = -0.15 + h * 0.3;
    } else if (poz === 'dolanmis') {
      R.dolan = 1; R.otur = 1;
      R.egik = 0.35 + Math.sin(t * 1.6 + faz) * 0.12;   // "ne oldu bana?" diye eğik baş
      R.gozYuk = 1; R.dil = 0.8; R.agizA = 0.35;
      R.kuyA = 0.2 + Math.sin(t * 12 + faz) * 0.35 * kuy;
      R.kul = 0.3 + Math.sin(t * 3) * 0.1;
    } else if (poz === 'hapsir') {
      // hapşırma: başını geriye alıp nefes çeker (gözler kısılır), sonra öne "hapşu" (komik, kısa); döngü ~1,3 sn
      const k = (t * 0.75 + faz * 0.1) % 1;
      if (k < 0.55) { const u = k / 0.55; R.bas = -0.35 * u; R.gozK = u > 0.6 ? 1 : 0; R.agizA = 0.15 * u; R.kul = 0.1 * u; }
      else if (k < 0.7) { const u = (k - 0.55) / 0.15; R.bas = -0.35 + 0.75 * u; R.gozK = 1; R.kul = -0.6 * u; R.gy -= 2 * u; }
      else { const u = (k - 0.7) / 0.3; R.bas = 0.4 * (1 - u); R.gozK = u < 0.5 ? 1 : 0; R.kul = -0.6 * (1 - u); R.hapsu = 1 - u; R.dil = 0.4 * u; R.agizA = 0.25 * u; }
      b[0] = -0.1; b[2] = -0.12;
    } else if (poz === 'kovala' || poz === 'kuyruk_kovala') {
      // kendi kuyruğunu kovalar: başı aşağıda, hızla döner (her dönüşte önden/arkadan görünüşten geçer)
      R.don = 1; R.donHiz = 8.5; R.bas = 0.35; R.gy = -Math.abs(Math.sin(t * 8.5 + faz)) * 3; R.dil = 1; R.agizA = 0.45; R.kul = -0.4;
      R.kuyA = -0.2 + Math.sin(t * 16) * 0.4; R.esn = -2;
    } else if (poz === 'karin') {
      // sırtüstü: patiler havada tepinir, kuyruk yerde çırpınır, baş öne-yukarı, dil dışarıda
      R.karin = 1; R.bas = 0; R.dil = 1; R.agizA = 0.45; R.kul = 0.6;
      const w = t * 9 + faz;
      b[0] = 0.5 + Math.sin(w) * 0.35; b[1] = -1.3; b[2] = 0.4 + Math.sin(w + 1.5) * 0.35; b[3] = -1.2;
      b[4] = 0.6 + Math.sin(w + 0.8) * 0.3; b[5] = -0.9; b[6] = 0.5 + Math.sin(w + 2.3) * 0.3; b[7] = -0.8;
      R.kuyA = 0.2 + Math.sin(t * 14) * 0.45;
    } else if (poz === 'pati') {
      // oturup yakın ön patisini uzatır (pati verme), başı eğik
      R.otur = 1; R.pati = 1; R.egik = 0.25 + Math.sin(t * 1.3) * 0.08; R.dil = 0.6; R.agizA = 0.35;
      R.kuyA = 0.25 + Math.sin(t * 12 + faz) * 0.35 * kuy;
    } else if (poz === 'kasin') {
      // oturup arka ayağıyla kulağını kaşır: gözler mutlulukla kısık, ayak hızla titrer
      R.otur = 1; R.kasin = 1; R.egik = 0.45; R.gozK = 1; R.dil = 0.7; R.agizA = 0.3; R.kul = 0.35 + Math.sin(t * 30) * 0.12;
    } else if (poz === 'esne') {
      // esneme: baş yukarı, ağız kocaman açılır (diş yok), gözler kapanır; ~1,6 sn döngü
      const k = (t * 0.62 + faz * 0.1) % 1, a = Math.sin(Math.min(1, k / 0.7) * Math.PI);
      R.otur = 1; R.egik = -0.35 * a; R.agizA = 1.25 * a; R.gozK = a > 0.25 ? 1 : 0; R.dil = 0.35 * a; R.kul = 0.2 * a;
    } else if (poz === 'otur_in' || poz === 'kalk') {
      // oturmaya iniş (arka taraf önce) ya da kalkış (ön ayaklar iter): o.u 0..1
      const u = bi15Sin(+o.u || 0), k = poz === 'otur_in' ? u : 1 - u;
      R.cok = k * k * (3 - 2 * k);
      if (poz === 'kalk') { const it = Math.sin(u * Math.PI); b[0] -= it * 0.35; b[2] -= it * 0.35; R.gy -= it * 3; R.bas = -0.1 * it; }
      else R.bas = -0.12 * u;
    } else if (poz === 'yat_in' || poz === 'yat_kalk') {
      // yatmaya iniş: önce ön dirsekler katlanır, sonra arka; kalkarken tersi
      const u = bi15Sin(+o.u || 0), k = poz === 'yat_in' ? u : 1 - u, ks = k * k * (3 - 2 * k);
      R.gy += ks * 16; b[0] = ks * 1.1; b[1] = -ks * 2.0; b[2] = ks * 1.0; b[3] = -ks * 2.0; R.cok = ks * 0.35; R.ga = ks * 0.08;
    } else if (poz === 'sepette' || poz === 'sepet') {
      // balon sepetinde: ön patiler sepetin kenarında, kulaklar rüzgârda uçuşur, dil dışarıda
      R.otur = 1; R.sepet = 1;
      R.egik = 0.05 + Math.sin(t * 0.8 + faz) * 0.08;
      R.kul = -0.7 + Math.sin(t * 9 + faz) * 0.35; R.kulS = Math.sin(t * 13 + faz) * 0.12;
      R.dil = 1; R.agizA = 0.45;
    } else if (poz === 'kay') {
      // kurdelede karın üstü kayma: ön ayaklar önde, kulaklar arkaya savrulur, ağız açık sevinç
      R.yat = 1; R.kay = 1;
      R.kul = -1.0 + Math.sin(t * 11 + faz) * 0.25; R.dil = 1; R.agizA = 0.55;
      R.kuyA = -0.1 + Math.sin(t * 15 + faz) * 0.25 * kuy;
    } else if (poz === 'yakala') {
      // havadaki yumağı zıplayıp yakalama: gövde yukarı uzanır, ağız açık (yumak verildiyse ağızda)
      const h = 0.5 + 0.5 * Math.sin(t * 5 + faz);
      R.gy = -16 - h * 10; R.ga = -0.38; R.bas = -0.5;
      b[0] = 1.1; b[1] = -1.5; b[2] = 1.0; b[3] = -1.4;
      b[4] = 0.1; b[5] = -0.2; b[6] = -0.05; b[7] = -0.1;
      R.kul = -0.6 + h * 0.4; R.agizA = o.agiz ? 0.3 : 0.7; R.dil = 0.4;
      R.ez = -0.9 * h + 0.5 * (1 - h) * (1 - h); R.esn = 3 * h;   // yükselirken uzar, inişe yakın toplanır
    } else if (poz === 'silkelen') {
      // silkelenme: gövde ve baş hızla iki yana sallanır, kulaklar savrulur, tüy tozları uçar
      const w = Math.sin(t * 28 + faz);
      R.silk = 1; R.ga = w * 0.08; R.bas = -0.05 + w * 0.3; R.kul = w * 1.1; R.gozK = 1; R.gy += Math.abs(w) * -2.5; R.esn = w * 2.5; R.kambur = Math.abs(w) * 0.8;
      R.kuyA = -0.5 + w * 0.5;
    } else if (poz === 'don') {
      // sevinçle kendi etrafında dönme (çizimde yön ölçeği döner), hoplar
      const p = t * 9 + faz;
      R.don = 1; R.donHiz = 6.5; R.gy = -Math.abs(Math.sin(t * 6.5 + faz)) * 6;
      b[0] = Math.sin(p + Math.PI) * 0.35; b[2] = Math.sin(p) * 0.35; b[4] = 0.25 + Math.sin(p) * 0.35; b[6] = 0.2 + Math.sin(p + Math.PI) * 0.35;
      R.dil = 1; R.agizA = 0.45; R.kul = -0.4 + Math.sin(t * 7) * 0.3;
    }
    R.kulS += o.kulG || 0;
    R.kuyU = Number.isFinite(o.kuyU) ? o.kuyU : Math.sin(t * 10.5 + faz - .8) * .23 * kuy;
    bi15PozGecis(o, poz, t);
  }

  // ── çizim yardımcıları ──
  function bi15Ov(c, x, y, rx, ry, r, renk) { c.fillStyle = renk; c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, BI15_2PI); c.fill(); }
  function bi15OvK(c, x, y, rx, ry, r, renk) { c.fillStyle = renk; c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, BI15_2PI); c.fill(); c.stroke(); }

  // yumuşak ışık-gölge: az önce çizilen yolun içine kırpılmış koyu (alt) ve açık (üst) iki oval. Gradyan yok, yeni nesne yok.
  function bi15Golge(c, gx, gy, grx, gry, ax, ay, arx, ary) {
    c.save(); c.clip();
    bi15Ov(c, gx, gy, grx, gry, 0, 'rgba(45,22,12,0.22)');
    bi15Ov(c, ax, ay, arx, ary, 0, 'rgba(255,214,170,0.16)');
    c.restore();
  }

  // tek bacak: kalça (hx,hy), açılar a1, a2; kalın kapsül + pati
  function bi15Bacak(c, hx, hy, a1, a2, kal, renk, onBacak) {
    const kx = hx + Math.sin(a1) * 14, ky = hy + Math.cos(a1) * 14;
    const ax = kx + Math.sin(a1 + a2) * 14, ay = ky + Math.cos(a1 + a2) * 14;
    bi15PatiCiz(c, hx, hy, kx, ky, ax, ay, a1 * .6, kal, renk, onBacak);
  }

  function bi15YuruyenPati(c, i, hx, hy, kal, renk, onBacak, onden = false) {
    const x = hx + AYAK[i * 2] * R.gidis * (onden ? .13 : 1);
    const y = -3.7 - AYAK[i * 2 + 1] * R.gidis;
    const a = onden ? 0 : R.ga, si = Math.sin(a), co = Math.cos(a), by = y - R.gy + 36;
    const ax = x * co + by * si, ay = by * co - x * si - 36;
    const dx = ax - hx, dy = ay - hy, d = Math.hypot(dx, dy) || 1;
    const boy = Math.sqrt(Math.max(0, L1 * L2 - d * d * .25)) / d * (onBacak ? -.83 : .94);
    const kx = (hx + ax) * .5 + dy * boy, ky = (hy + ay) * .5 - dx * boy;
    bi15PatiCiz(c, hx, hy, kx, ky, ax, ay, Math.atan2(kx - hx, ky - hy) * .6, kal, renk, onBacak);
  }

  function bi15PatiCiz(c, hx, hy, kx, ky, ax, ay, kalcaAcisi, kal, renk, onBacak) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = BI15_CIZGI; c.lineWidth = kal + 1.4;
    c.beginPath(); c.moveTo(hx, hy); c.lineTo(kx, ky); c.lineTo(ax, ay); c.stroke();
    c.strokeStyle = renk; c.lineWidth = kal;
    c.beginPath(); c.moveTo(hx, hy); c.lineTo(kx, ky); c.lineTo(ax, ay); c.stroke();
    // üst bacak kası (arka bacakta kalın but)
    if (!onBacak) { c.fillStyle = renk; c.beginPath(); c.ellipse(hx + 1, hy + 4, 9, 11, kalcaAcisi, 0, BI15_2PI); c.fill(); }
    // pati: öne bakan yumuşak oval
    c.lineWidth = 0.9; c.strokeStyle = BI15_CIZGI;
    bi15OvK(c, ax + 2.2, ay + 0.5, 5.2, 3.2, 0, renk);
  }

  // kuyruk: kalın, ucuna doğru incelen "su samuru" kuyruğu (çerçeve kökte)
  function bi15Kuyruk(c, x, y, aci, s) {
    c.save(); c.translate(x, y); c.rotate(aci); c.scale(1, s);
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    const u = R.kuyU * 11;
    c.beginPath(); c.moveTo(3, -6.5); c.quadraticCurveTo(-13, -7, -25, -2.5 + u); c.quadraticCurveTo(-29.5, u, -25, 2.8 + u);
    c.quadraticCurveTo(-13, 6.5, 3, 6.5); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = BI15_TUY_A; c.lineWidth = .85; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-18, -1 + u * .6); c.quadraticCurveTo(-21, -1 + u * .76, -23, u); c.moveTo(-19, 1 + u * .64); c.lineTo(-23, 1.5 + u); c.stroke();
    c.restore();
  }

  // bandana: boyna sarılı mavi üçgen, beyaz puanlar
  function bi15Bandana(c) {
    c.fillStyle = BI15_BANT_K; c.strokeStyle = '#2756a0'; c.lineWidth = 0.8;
    // boyun bandı
    c.beginPath(); c.moveTo(20, -49); c.quadraticCurveTo(27, -44, 30, -36); c.lineTo(36, -38); c.quadraticCurveTo(32, -48, 26, -53); c.closePath(); c.fill(); c.stroke();
    // öne sarkan üçgen
    c.fillStyle = BI15_BANT;
    c.beginPath(); c.moveTo(25, -45); c.lineTo(42, -40); c.quadraticCurveTo(38, -30, 30, -24); c.quadraticCurveTo(27, -34, 25, -45); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(31, -38, 1.5, 0, BI15_2PI); c.fill();
    c.beginPath(); c.arc(36, -36.5, 1.4, 0, BI15_2PI); c.fill();
    c.beginPath(); c.arc(31.5, -31, 1.4, 0, BI15_2PI); c.fill();
    c.beginPath(); c.arc(26, -49.5, 1.2, 0, BI15_2PI); c.fill();
    c.beginPath(); c.arc(30, -42, 1.2, 0, BI15_2PI); c.fill();
  }

  // yün yumağı (ağızda)
  const YUMAK = { don: 0, uc: .78, ucFaz: 2, tohum: 2 };
  function bi15Yumak(c, x, y, renk, t) {
    if (window.YD15 && typeof YD15.yumak === 'function') { YUMAK.don = Math.sin(t * 4) * .28; YD15.yumak(c, x, y, 7, renk || '#ff7aa8', YUMAK); return; }
    c.strokeStyle = 'rgba(60,40,40,.55)'; c.lineWidth = 1.2;
    bi15OvK(c, x, y, 7, 7, 0, renk || '#ff7aa8');
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.1;
    c.beginPath(); c.ellipse(x, y, 5.5, 2.6, 0.6, 0, BI15_2PI); c.stroke();
    c.beginPath(); c.ellipse(x, y, 5.5, 2.6, -0.7, 0, BI15_2PI); c.stroke();
    // sarkan ip ucu
    c.strokeStyle = renk || '#ff7aa8'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x - 3, y + 6); c.quadraticCurveTo(x - 8, y + 14 + Math.sin(t * 8) * 2, x - 4 + Math.sin(t * 6) * 3, y + 20); c.stroke();
  }

  function bi15AgizNesnesi(c, x, y, t, o) {
    if (o.agiz === 'yumak') { bi15Yumak(c, x, y, o.yumakRenk, t); return; }
    if (o.agiz !== 'terlik' && o.agiz !== 'kare' && o.agiz !== 'pecete') return;
    c.save(); c.translate(x, y + 2); c.rotate(.18 + Math.sin(t * 6) * .07);
    c.strokeStyle = BI15_CIZGI; c.lineWidth = .75;
    if (o.agiz === 'terlik') {
      bi15OvK(c, 0, 2, 12, 4.5, .1, o.yumakRenk || '#8d547b');
      bi15Ov(c, 5, -.4, 6.3, 4.3, .1, '#ba80a7'); bi15Ov(c, -5, .5, 5, 1.9, .1, '#f4c4d4');
    } else {
      c.fillStyle = o.yumakRenk || (o.agiz === 'kare' ? '#8dc8af' : '#fff7dc');
      c.beginPath(); c.moveTo(-6, -3); c.lineTo(5, -3); c.quadraticCurveTo(7, 3, 6, 7); c.lineTo(-5, 7); c.quadraticCurveTo(-7, 3, -6, -3); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.68)'; c.beginPath(); c.moveTo(-3, 0); c.lineTo(3, 0); c.moveTo(-3, 3); c.lineTo(3, 3); c.stroke();
    }
    c.restore();
  }

  function bi15Sapka(c, x, y, o, t) {
    if (o.sapka === 'yumak') bi15Yumak(c, x, y - 4, o.sapkaRenk || '#f0a2bb', t);
    else if (o.sapka === 'pembeTuy') {
      c.save(); c.translate(x, y); c.rotate(Math.sin(t * 7) * .19);
      c.fillStyle = '#ef95bb'; c.beginPath(); c.moveTo(-8, 3); c.quadraticCurveTo(-10, -5, -3, -9); c.quadraticCurveTo(0, -10, 2, -5); c.quadraticCurveTo(7, -14, 12, -12); c.quadraticCurveTo(10, -2, 5, 5); c.closePath(); c.fill();
      c.strokeStyle = '#ffd1e4'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 3); c.quadraticCurveTo(3, -3, 9, -9); c.stroke(); c.restore();
    } else if (o.sapka === 'ponpon') {
      bi15Ov(c, x, y - 1, 8, 6.3, 0, o.sapkaRenk || '#f0a2bb'); bi15Ov(c, x + 2, y - 3, 5, 3.8, 0, '#ffd1e4');
    } else if (o.sapka === 'pecete') {
      c.fillStyle = '#fff7dc'; c.beginPath(); c.moveTo(x - 8, y + 3); c.quadraticCurveTo(x - 4, y - 9, x + 1, y - 5); c.lineTo(x + 10, y + 4); c.quadraticCurveTo(x + 3, y + 1, x - 8, y + 3); c.fill();
    }
  }

  // baş: çerçeve = boyun noktası (0,0); sağa bakar
  function bi15Bas(c, t, o) {
    c.save(); c.scale(1.2, 1.2);   // Labrador başı geniş ve iri
    bi15BasIc(c, t, o);
    c.restore();
  }
  function bi15BasIc(c, t, o) {
    const kul = R.kul;
    c.lineWidth = 0.9; c.strokeStyle = BI15_CIZGI;
    // kafatası (geniş, yuvarlak) + alın çıkıntısı
    bi15OvK(c, 7, -14, 13.5, 12, 0, BI15_TUY);
    bi15Golge(c, 6, -3, 14, 4, 6, -24, 9, 3.5);
    // ağız-burun (kalın, kutumsu Labrador burnu)
    c.fillStyle = BI15_TUY;
    c.beginPath(); c.moveTo(12, -21); c.quadraticCurveTo(24, -22, 30, -17); c.quadraticCurveTo(33, -12, 30, -8);
    c.quadraticCurveTo(22, -5, 12, -6); c.closePath(); c.fill(); c.stroke();
    // kapatma: kafatası ile ağız birleşimini doldur
    bi15Ov(c, 12, -13, 9, 8.5, 0, BI15_TUY);
    bi15Ov(c, 24, -11.5, 6, 3.5, 0, BI15_AGIZ);
    // alt çene: ağız açıklığına göre aşağı döner
    const aa = R.agizA;
    if (aa > 0.02) {
      c.save(); c.translate(15, -8); c.rotate(aa * 0.45);
      c.fillStyle = '#7a3a40'; c.beginPath(); c.moveTo(0, -1); c.lineTo(15, -1); c.quadraticCurveTo(16, 3, 12, 4); c.lineTo(0, 3); c.closePath(); c.fill();
      c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(-1, 1); c.lineTo(13, 2); c.quadraticCurveTo(16, 3.5, 13, 5.5); c.lineTo(-1, 5); c.closePath(); c.fill(); c.stroke();
      c.restore();
    }
    // dil: pembe, dışarı sarkar (koşuda çırpınır)
    if (R.dil > 0.02 && !o.agiz) {
      const dl = R.dil, sal = Math.sin(t * (R.agizA > 0.45 ? 14 : 5)) * (R.agizA > 0.45 ? 0.25 : 0.08);
      c.save(); c.translate(20, -7 + aa * 2.5); c.rotate(0.5 + sal + aa * 0.3);
      c.fillStyle = BI15_DIL; c.strokeStyle = BI15_DIL_K; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(-3, 0); c.lineTo(3.2, 0); c.quadraticCurveTo(4, 6 * dl + 2, 0, 9 * dl + 2); c.quadraticCurveTo(-4, 6 * dl + 2, -3, 0); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, 1); c.lineTo(0, 6 * dl); c.stroke();
      c.restore();
    }
    // ağız çizgisi (gülümseme)
    c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(29, -8.5); c.quadraticCurveTo(24, -6.2, 18, -7.5); c.quadraticCurveTo(16.5, -8.5, 16, -10); c.stroke();
    // burun: iri, koyu, parlak
    bi15Ov(c, 30.5, -16.5, 3.8, 3.1, 0.2, BI15_BURUN);
    bi15Ov(c, 29.5, -17.8, 1.3, 0.8, 0, 'rgba(255,255,255,.45)');
    // göz
    const gx = 15, gy = -19;
    if (R.gozK > 0.5) {
      c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
      c.beginPath(); c.arc(gx, gy - 1, 3, 0.25 * Math.PI, 0.85 * Math.PI); c.stroke();   // kapalı, mutlu göz
    } else {
      bi15Ov(c, gx, gy, 3.6, 3.9, 0, BI15_GOZ);
      const yy = R.gozYuk ? -1.2 : 0;
      bi15Ov(c, gx + 0.6, gy + 0.2 + yy, 2.6, 2.9, 0, '#171311');
      bi15Ov(c, gx - 0.4, gy - 1.2 + yy, 1.1, 1.1, 0, '#ffffff');
      bi15Ov(c, gx + 1.6, gy + 1.2 + yy, 0.5, 0.5, 0, '#fff1d6');
      // kaş: sevimli, yumuşak kaş kemiği
      c.strokeStyle = BI15_TUY_K; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(gx - 3.5, gy - 5 - R.gozYuk * 1.5); c.quadraticCurveTo(gx, gy - 6.5 - R.gozYuk * 2, gx + 3.5, gy - 5); c.stroke();
    }
    c.strokeStyle = BI15_TUY_A; c.lineWidth = .82; c.lineCap = 'round';
    c.beginPath(); c.moveTo(19, -13); c.quadraticCurveTo(21, -12, 22, -12); c.moveTo(18.5, -11.2); c.lineTo(21, -10.1); c.stroke();
    // yakın kulak: geniş, yumuşak, sarkık (kafanın arkasından iner)
    c.save(); c.translate(3, -22); c.rotate(-kul + R.kulS + (R.uyu ? 0.4 : 0));
    c.fillStyle = BI15_KULAK; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-3, -1); c.quadraticCurveTo(7, -3, 8, 4); c.quadraticCurveTo(8, 15, 2, 18); c.quadraticCurveTo(-4, 17, -5, 9); c.quadraticCurveTo(-6, 2, -3, -1); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = BI15_TUY_A; c.lineWidth = .7; c.beginPath(); c.moveTo(1, 13); c.quadraticCurveTo(2.5, 15.5, 2, 16.5); c.moveTo(3.3, 12); c.lineTo(4.2, 14.7); c.stroke();
    c.restore();
    bi15AgizNesnesi(c, 22 + aa * 2, -5, t, o);
    if (o.sapka) bi15Sapka(c, 6, -24, o, t);
  }

  function bi15UzakKulak(c) {
    c.save(); c.translate(9, -24); c.rotate(-R.kul * 0.8 + R.kulS);
    bi15Ov(c, -1, 4, 5, 7.5, 0.2, '#4a2f22');
    c.restore();
  }

  // dolanmış ip: gövdeyi ve bacakları saran ilmekler
  function bi15Ip(c, renk, t) {
    c.strokeStyle = renk || '#ff8fb8'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.ellipse(-2, -32, 9, 20, 0.15, 0, BI15_2PI); c.stroke();
    c.beginPath(); c.ellipse(10, -38, 8, 19, -0.25, 0, BI15_2PI); c.stroke();
    c.beginPath(); c.ellipse(20, -16, 9, 6, 0.3, 0, BI15_2PI); c.stroke();
    // boşta kalan ip ucu yere kıvrılır
    c.beginPath(); c.moveTo(-10, -20); c.bezierCurveTo(-22, -10, -18 + Math.sin(t * 2) * 2, 0, -34, 0); c.stroke();
    c.beginPath(); c.moveTo(26, -14); c.bezierCurveTo(34, -6, 40, 0, 46, -1); c.stroke();
  }

  // ── yandan duruş (dur/yürü/koş/zıpla/koklama/havlama) ──
  function bi15Ayakta(c, t, o) {
    const b = R.b, e = R.esn, ck = R.cok;
    c.save(); c.translate(0, R.gy); c.translate(0, -36); c.rotate(R.ga); c.translate(0, 36);
    // oturmaya inerken: arka taraf önce iner (gövde ön omuz çevresinde geriye yatar)
    if (ck > 0) { c.translate(22, -30); c.rotate(-ck * 0.6); c.translate(-22, 30); }
    // Uzak bacaklar önden önce, yakındakiler gövdeden sonra çizilir.
    if (R.gidis) {
      bi15YuruyenPati(c, 0, BI15_KALCA[0] + 6 + e, BI15_KALCA[1], 8, BI15_TUY_K, true);
      bi15YuruyenPati(c, 1, BI15_KALCA[2] - 4 - e, BI15_KALCA[3], 8, BI15_TUY_K, false);
    } else {
      bi15Bacak(c, BI15_KALCA[0] + 6 + e, BI15_KALCA[1], b[0] + 0.12 - ck * 0.6, b[1], 8, BI15_TUY_K, true);
      bi15Bacak(c, BI15_KALCA[2] - 4 - e, BI15_KALCA[3], b[4] + 0.1 + ck * 1.1, b[5] - ck * 1.7, 8, BI15_TUY_K, false);
    }
    // kuyruk
    bi15Kuyruk(c, -30 - e, -40, R.kuyA, R.kuyS);
    // gövde: güçlü göğüs, düz sırt, yuvarlak but; koşuda omurga toplanıp uzar (yatay esneme), sırt kamburlaşır
    c.save(); c.scale(.94 + e / 34, 1 - e / 120);
    if (R.kambur) { c.translate(0, -36); c.scale(1, 1 + R.kambur * 0.06); c.translate(0, 36); }
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(-30, -44); c.quadraticCurveTo(-6, -51 - R.kambur * 4, 18, -49);    // sırt
    c.quadraticCurveTo(34, -48, 34, -32);                       // göğüs
    c.quadraticCurveTo(32, -22, 20, -23);                       // göğüs altı
    c.quadraticCurveTo(-2, -24, -18, -26);                      // karın (hafif içe)
    c.quadraticCurveTo(-36, -26, -35, -36);                     // but
    c.quadraticCurveTo(-34, -42, -30, -44); c.closePath(); c.fill(); c.stroke();
    bi15Golge(c, 0, -20, 42, 9, -4, -50, 34, 6);   // yumuşak ışık-gölge: karın koyu, sırt açık
    // sırt parlaklığı
    c.strokeStyle = BI15_TUY_A; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-22, -45.5); c.quadraticCurveTo(-4, -49, 12, -47.5); c.stroke();
    c.lineWidth = 1.05; c.lineCap = 'round'; c.beginPath();
    c.moveTo(22, -36); c.quadraticCurveTo(24, -32, 22, -29); c.moveTo(25, -38); c.quadraticCurveTo(28, -34, 26, -31); c.moveTo(28, -39); c.lineTo(30, -34); c.stroke();
    c.restore();
    // yakın bacaklar
    if (R.gidis) {
      bi15YuruyenPati(c, 2, BI15_KALCA[4] + e, BI15_KALCA[5], 9, BI15_TUY, true);
      bi15YuruyenPati(c, 3, BI15_KALCA[6] - e, BI15_KALCA[7], 9, BI15_TUY, false);
    } else {
      bi15Bacak(c, BI15_KALCA[4] + e, BI15_KALCA[5], b[2] - ck * 0.6, b[3], 9, BI15_TUY, true);
      bi15Bacak(c, BI15_KALCA[6] - e, BI15_KALCA[7], b[6] + ck * 1.2, b[7] - ck * 1.8, 9, BI15_TUY, false);
    }
    // boyun + baş (omurgayla öne kayar)
    const nx = 27 + e;
    if (R.karin) { c.restore(); return; }   // sırtüstünde baş ayrıca (dik) çizilir
    c.save(); c.translate(nx, -50); c.rotate(R.bas);
    // boyun kalın: gövdeyle baş arası dolgu
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-10, 4); c.quadraticCurveTo(-8, -14, 2, -18); c.lineTo(14, -8); c.quadraticCurveTo(14, 6, 8, 16); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-10, 4); c.quadraticCurveTo(-8, -14, 2, -20); c.stroke();
    bi15UzakKulak(c);
    c.restore();
    c.save(); c.translate(nx, -50); c.rotate(R.bas * 0.3); c.translate(-27, 50); bi15Bandana(c); c.restore();
    c.save(); c.translate(nx, -50); c.rotate(R.bas); bi15Bas(c, t, o); c.restore();
    c.restore();
  }

  // sırtüstü yatıp karnını gösterir: ayakta çizimin dikey aynası (sırt yerde, patiler havada tepinir), baş öne-yukarı
  function bi15Karin(c, t, o) {
    c.save();
    c.translate(0, -50); c.rotate(Math.sin(t * 5) * 0.06); c.scale(1, -1);
    // açık karın lekesi ayakta çizimin altına (aynada üste) düşer
    bi15Ayakta(c, t, o);
    c.fillStyle = 'rgba(190,140,105,0.55)'; c.beginPath(); c.ellipse(2, -26, 20, 4.5, 0, 0, BI15_2PI); c.fill();
    c.restore();
    // baş: yerde, göğsün önünde, mutlu yüzle yana yatık; bandana boynunda
    const w = Math.sin(t * 5) * 0.08;
    c.save(); c.translate(30, -6); c.rotate(0.25 + w);
    c.fillStyle = BI15_TUY; c.beginPath(); c.ellipse(-4, -4, 10, 8, 0, 0, BI15_2PI); c.fill();
    c.save(); c.translate(-27, 50); c.scale(0.9, 0.9); c.restore();
    bi15Bas(c, t, o);
    c.restore();
  }

  // ÖNDEN / ARKADAN görünüş: dönüşün ortası (kâğıt gibi çevirme yerine hacimli üç çeyrek-önden geçiş).
  // bk: baş ve bakış yönü (-1 sol .. 1 sağ; baş gövdeden önce döner), arka: sırtı dönük, lag: dönüş hızı (kulak/kuyruk gecikmesi)
  function bi15Onden(c, t, o, bk, arka, lag) {
    const yat = R.yat || R.karin, otur = R.otur, kd = (o.kuyruk == null ? 0.7 : +o.kuyruk);
    c.save(); c.translate(0, R.gy + (R.cok || 0) * 5);
    c.lineWidth = 0.9; c.strokeStyle = BI15_CIZGI;
    // kuyruk: sallanan kalın kuyruk gövdenin arkasından iki yana (arkadan bakınca önde)
    const kx = Math.sin(t * 13) * 13 * Math.max(0.3, kd) - lag * 6, ky = yat ? -12 : otur ? -6 : -40;
    if (!arka) bi15OnKuyruk(c, bk, kx, ky, arka);
    let hy;
    if (yat) {
      bi15OvK(c, 0, -12, 27, 12, 0, BI15_TUY); bi15Golge(c, 0, -2, 30, 5, 0, -22, 20, 4);
      bi15OvK(c, -8, -3, 5.5, 3.2, 0, BI15_TUY); bi15OvK(c, 8, -3, 5.5, 3.2, 0, BI15_TUY);
      hy = -32;
    } else if (otur) {
      bi15OvK(c, -14, -10, 10, 10, 0, BI15_TUY); bi15OvK(c, 14, -10, 10, 10, 0, BI15_TUY);   // yanlardaki arka butlar
      bi15OvK(c, 0, -30, 15, 20, 0, BI15_TUY); bi15Golge(c, 0, -12, 18, 6, -4, -44, 8, 8);
      if (!arka) { bi15Bacak(c, -6.5, -26, 0, 0, 7, BI15_TUY, true); bi15Bacak(c, 6.5, -26, 0, 0, 7, BI15_TUY, true); }
      hy = -56;
    } else {
      if (R.gidis) { bi15YuruyenPati(c, 1, -11, -28, 7, BI15_TUY_K, false, true); bi15YuruyenPati(c, 3, 11, -28, 7, BI15_TUY_K, false, true); }
      else { bi15Bacak(c, -11, -28, 0, 0, 7, BI15_TUY_K, true); bi15Bacak(c, 11, -28, 0, 0, 7, BI15_TUY_K, true); }
      bi15OvK(c, 0, -37, 16, 14, 0, BI15_TUY); bi15Golge(c, 0, -26, 18, 6, -4, -48, 9, 5);
      if (R.gidis) { bi15YuruyenPati(c, 0, -7, -30, 8, BI15_TUY, true, true); bi15YuruyenPati(c, 2, 7, -30, 8, BI15_TUY, true, true); }
      else { bi15Bacak(c, -7, -30, 0, 0, 8, BI15_TUY, true); bi15Bacak(c, 7, -30, 0, 0, 8, BI15_TUY, true); }
      hy = -58;
    }
    hy += (R.bas || 0) * 6;
    const hx = bk * 4;
    // bandana (önden: göğüste üçgen)
    if (!arka) {
      c.fillStyle = BI15_BANT; c.strokeStyle = '#2756a0'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(hx * 0.6 - 13, hy + 9); c.lineTo(hx * 0.6 + 13, hy + 9); c.lineTo(hx * 0.3, hy + 26); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(hx * 0.6 - 5, hy + 13, 1.4, 0, BI15_2PI); c.fill();
      c.beginPath(); c.arc(hx * 0.6 + 5, hy + 13, 1.4, 0, BI15_2PI); c.fill();
      c.beginPath(); c.arc(hx * 0.4, hy + 19, 1.4, 0, BI15_2PI); c.fill();
    } else { c.fillStyle = BI15_BANT_K; c.fillRect(hx * 0.6 - 12, hy + 8, 24, 4); }
    c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    // baş: geniş kafatası, iki yana sarkan kulaklar (gecikmeyle savrulur)
    hy -= 3;
    bi15OvK(c, hx, hy, 16.5, 14.5, 0, BI15_TUY);
    bi15Golge(c, hx, hy + 12, 16, 4.5, hx - 3, hy - 10, 8, 3.5);
    const ks = lag * 0.35 + R.kulS * 2, kk = R.kul * 0.25;
    c.fillStyle = BI15_KULAK;
    c.beginPath(); c.ellipse(hx - 16, hy + 4, 6, 12, 0.25 + ks - kk, 0, BI15_2PI); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(hx + 16, hy + 4, 6, 12, -0.25 + ks + kk, 0, BI15_2PI); c.fill(); c.stroke();
    if (!arka) {
      const mx = hx + bk * 3;
      bi15Ov(c, mx, hy + 8, 10, 7.5, 0, BI15_AGIZ);
      // ağız: gülümseme; açıksa (havlama/esneme) yuvarlak koyu ağız, diş yok
      if (R.agizA > 0.4) bi15Ov(c, mx, hy + 11, 3.5, 2 + R.agizA * 2.5, 0, '#7a3a40');
      if (R.dil > 0.05 && !o.agiz) { c.fillStyle = BI15_DIL; c.beginPath(); c.ellipse(mx + Math.sin(t * 9) * 0.6, hy + 13 + R.dil * 2.5, 2.8, 2 + R.dil * 2.5, 0, 0, BI15_2PI); c.fill(); }
      c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(mx - 5, hy + 8.5); c.quadraticCurveTo(mx - 2.5, hy + 11, mx, hy + 8); c.quadraticCurveTo(mx + 2.5, hy + 11, mx + 5, hy + 8.5); c.stroke();
      bi15Ov(c, mx, hy + 4.2, 5, 3.5, 0, BI15_BURUN); bi15Ov(c, mx - 1, hy + 3.3, 1.3, 0.8, 0, 'rgba(255,255,255,.45)');
      const ex = hx + bk * 2;
      for (let i = -1; i <= 1; i += 2) {
        const gx = ex + i * 7, gy = hy - 3.5;
        if (R.gozK > 0.5) { c.beginPath(); c.arc(gx, gy - 1, 2.6, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); }
        else { bi15Ov(c, gx, gy, 3.2, 3.4, 0, BI15_GOZ); bi15Ov(c, gx + bk * 0.5, gy + 0.2, 2.3, 2.5, 0, '#171311'); bi15Ov(c, gx - 0.6, gy - 1, 0.9, 0.9, 0, '#ffffff'); }
      }
      bi15AgizNesnesi(c, mx, hy + 13, t, o);
    }
    if (arka) bi15OnKuyruk(c, bk, kx, ky, arka);
    if (o.sapka) bi15Sapka(c, hx, hy - 13, o, t);
    c.restore();
  }
  function bi15OnKuyruk(c, bk, kx, ky, arka) {
    c.save(); c.translate(-bk * 4, ky); c.rotate(kx * 0.05);
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath(); c.ellipse(kx * 0.5, arka ? 6 : -8, 4.5, 12, kx * 0.05, 0, BI15_2PI); c.fill(); c.stroke();
    c.restore();
  }


  // ── oturuş (otur, dolanmis) ──
  function bi15Oturus(c, t, o) {
    c.save(); c.translate(0, R.gy * 0.5);
    // uzak ön bacak (sepette: kenara dayalı)
    if (R.sepet) bi15Bacak(c, 15, -36, 2.0, -0.7, 8, BI15_TUY_K, true);
    else bi15Bacak(c, 15, -30, 0.08, 0, 8, BI15_TUY_K, true);
    // kuyruk yerde (sepette görünmez: sepetin içinde kalır)
    if (!R.sepet) bi15Kuyruk(c, -18, -8, R.kuyA * 0.6, 1);
    // gövde: dik, arka yere oturmuş
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(-20, -4); c.quadraticCurveTo(-26, -24, -10, -42);    // sırt (eğik)
    c.quadraticCurveTo(2, -58, 16, -58);
    c.quadraticCurveTo(30, -56, 28, -38);                           // göğüs
    c.quadraticCurveTo(26, -26, 18, -24);
    c.quadraticCurveTo(8, -2, -4, -1); c.quadraticCurveTo(-16, 0, -20, -4); c.closePath(); c.fill(); c.stroke();
    bi15Golge(c, 22, -18, 10, 22, -12, -44, 8, 18);
    // katlanmış arka bacak (yan but) + yerde arka pati
    c.lineWidth = 0.9; bi15OvK(c, -6, -14, 13, 12, -0.3, BI15_TUY);
    c.strokeStyle = BI15_TUY_A; c.lineWidth = 2; c.beginPath(); c.arc(-6, -14, 8, -2.6, -1.4); c.stroke();
    c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9; bi15OvK(c, 6, -2.5, 7, 3.2, 0, BI15_TUY);
    // yakın ön bacak (dik; sepette kenara dayalı)
    if (R.sepet) bi15Bacak(c, 18, -34, 2.05, -0.65, 9, BI15_TUY, true);
    else if (R.pati) bi15Bacak(c, 18, -32, 1.35 + Math.sin(t * 3) * 0.1, -0.5, 9, BI15_TUY, true);   // pati uzatır
    else bi15Bacak(c, 18, -30, -0.02, 0, 9, BI15_TUY, true);
    if (R.kasin) {   // arka ayak kulağa uzanır, hızla kaşır
      const tt = Math.sin(t * 30) * 2.5;
      c.lineCap = 'round'; c.strokeStyle = BI15_CIZGI; c.lineWidth = 9.6;
      c.beginPath(); c.moveTo(-2, -12); c.lineTo(10, -30); c.lineTo(18 + tt, -46 + tt); c.stroke();
      c.strokeStyle = BI15_TUY; c.lineWidth = 8.2;
      c.beginPath(); c.moveTo(-2, -12); c.lineTo(10, -30); c.lineTo(18 + tt, -46 + tt); c.stroke();
      c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9; bi15OvK(c, 19 + tt, -48 + tt, 5, 3, -0.9, BI15_TUY);
    }
    if (R.dolan) bi15Ip(c, o.ipRenk, t);
    // baş: yukarıda, yana eğik
    c.save(); c.translate(20, -58);
    c.rotate(-0.15 + R.egik * 0.5);
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-10, 6); c.quadraticCurveTo(-8, -12, 2, -18); c.lineTo(14, -8); c.quadraticCurveTo(14, 6, 6, 12); c.closePath(); c.fill();
    bi15UzakKulak(c);
    c.restore();
    c.save(); c.translate(-6, -10); bi15Bandana(c); c.restore();
    c.save(); c.translate(20, -58); c.rotate(-0.15 + R.egik * 0.5);
    // eğik baş: yandan bakınca kafa öne-yukarı döner, ayrıca hafif "kafayı yatırma" (dikey sıkıştırma)
    c.scale(1, 1 - R.egik * 0.12);
    bi15Bas(c, t, o);
    c.restore();
    if (R.dolan) {   // bir ilmek de boyunda
      c.strokeStyle = o.ipRenk || '#ff8fb8'; c.lineWidth = 2.6;
      c.beginPath(); c.ellipse(17, -49, 7, 10, 0.5, 0, BI15_2PI); c.stroke();
    }
    c.restore();
  }

  // ── yatış (yat, uyu) ──
  function bi15Yatis(c, t, o) {
    const u = R.uyu;
    c.save(); c.translate(0, R.gy * 0.5);
    if (u) {
      const sevin=bi15Sin(o.ruya||0), pati=Math.sin(t*10)*sevin;
      // kıvrılmış uyku: yuvarlak gövde, baş patilerin üstünde, kuyruk öne sarılı
      c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
      c.beginPath(); c.ellipse(-4, -15 - R.gy * 0.3, 31, 15 + R.gy * 0.25, 0, Math.PI, BI15_2PI); c.quadraticCurveTo(27, 0, -4, 0); c.quadraticCurveTo(-35, 0, -35, -15); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = BI15_TUY_A; c.lineWidth = 2.5; c.beginPath(); c.arc(-4, -12, 22, -2.6, -1.1); c.stroke();
      c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
      bi15OvK(c, -16, -8, 11, 8, 0.2, BI15_TUY);   // but
      // kuyruk önden sarılı
      c.fillStyle = BI15_TUY; c.beginPath(); c.moveTo(-26, -2); c.quadraticCurveTo(-6, 4-3*pati, 16, -7*pati); c.quadraticCurveTo(-6, -4-3*pati, -26, -6); c.closePath(); c.fill(); c.stroke();
      // ön patiler
      bi15OvK(c, 30, -2.5, 7, 3, 0, BI15_TUY); bi15OvK(c, 34, -1.5, 7, 3, 0, BI15_TUY);
      // bandana boyunda, başın altında görünür
      c.save(); c.translate(-12, 22); c.scale(0.85, 0.85); bi15Bandana(c); c.restore();
      c.save(); c.translate(16, -16-3*sevin); c.rotate(0.38-.12*sevin); bi15Bas(c, t, o); c.restore();
      c.restore(); return;
    }
    // sfenks yatışı: gövde yerde, ön ayaklar öne uzanmış, baş dik
    bi15Kuyruk(c, -32, -8, R.kuyA * 0.5, 1);
    c.fillStyle = BI15_TUY; c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-34, -6); c.quadraticCurveTo(-34, -27, -12, -28); c.quadraticCurveTo(10, -30, 22, -30);
    c.quadraticCurveTo(32, -28, 30, -14); c.quadraticCurveTo(28, -1, 16, -1); c.lineTo(-28, -1); c.quadraticCurveTo(-34, -1, -34, -6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = BI15_TUY_A; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-26, -24); c.quadraticCurveTo(-8, -28.5, 12, -28); c.stroke();
    c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9;
    bi15OvK(c, -20, -11, 12, 10, -0.2, BI15_TUY);                   // katlı arka but
    bi15OvK(c, -10, -2.2, 7, 3, 0, BI15_TUY);                       // arka pati
    // öne uzanmış ön bacaklar
    c.lineCap = 'round'; c.strokeStyle = BI15_CIZGI; c.lineWidth = 11;
    c.beginPath(); c.moveTo(18, -6); c.lineTo(40, -4); c.stroke();
    c.strokeStyle = BI15_TUY; c.lineWidth = 8; c.beginPath(); c.moveTo(18, -6); c.lineTo(40, -4); c.stroke();
    c.strokeStyle = BI15_CIZGI; c.lineWidth = 0.9; bi15OvK(c, 43, -3, 6, 3.2, 0, BI15_TUY);
    c.save(); c.translate(22, -36);
    c.fillStyle = BI15_TUY; c.beginPath(); c.moveTo(-12, 10); c.quadraticCurveTo(-8, -12, 2, -18); c.lineTo(14, -8); c.quadraticCurveTo(14, 6, 6, 12); c.closePath(); c.fill();
    bi15UzakKulak(c);
    c.restore();
    c.save(); c.translate(-4, 12); bi15Bandana(c); c.restore();
    c.save(); c.translate(22, -36); c.rotate(-0.05 + Math.sin(t * 0.8) * 0.05); bi15Bas(c, t, o); c.restore();
    c.restore();
  }

  // havlama: neşeli küçük ses yayları (yazı değil)
  function bi15SesYay(c, t) {
    const h = Math.max(0, Math.sin(t * 7));
    if (h < 0.3) return;
    c.strokeStyle = 'rgba(255,255,255,' + (0.5 + h * 0.4).toFixed(2) + ')'; c.lineWidth = 2.2; c.lineCap = 'round';
    for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(62, -68, 6 + i * 6 + h * 2, -0.7, 0.5); c.stroke(); }
  }
  // koklama: burundan küçük toz tüyleri
  function bi15Koku(c, t) {
    for (let i = 0; i < 3; i++) {
      const k = (t * 1.5 + i / 3) % 1;
      c.fillStyle = 'rgba(255,248,235,' + ((1 - k) * 0.8).toFixed(2) + ')';
      c.beginPath(); c.arc(58 + k * 10 + i * 2, -6 - k * 14, 1.6 + k * 1.5, 0, BI15_2PI); c.fill();
    }
  }

  // silkelenme: gövdeden uçuşan küçük tüy tozları
  function bi15Toz(c, t) {
    for (let i = 0; i < 6; i++) {
      const k = (t * 2.2 + i / 6) % 1, yan = (i & 1) ? 1 : -1;
      c.fillStyle = 'rgba(150,100,70,' + ((1 - k) * 0.8).toFixed(2) + ')';
      c.beginPath(); c.arc(-20 + i * 9 + yan * k * 16, -50 - k * 20 + (i % 3) * 4, 2.4 - k, 0, BI15_2PI); c.fill();
    }
  }
  // hapşırık bulutçuğu: burnun önünde açılıp sönen üç yumuşak tüy topu
  function bi15Hapsu(c, h) {
    const a = 1 - h;
    c.fillStyle = 'rgba(255,250,240,' + (h * 0.85).toFixed(2) + ')';
    c.beginPath(); c.arc(72 + a * 10, -68 - a * 4, 3 + a * 4, 0, BI15_2PI); c.fill();
    c.beginPath(); c.arc(76 + a * 16, -60 + a * 2, 2.5 + a * 3, 0, BI15_2PI); c.fill();
    c.beginPath(); c.arc(68 + a * 12, -58 + a * 6, 2 + a * 3, 0, BI15_2PI); c.fill();
  }
  const BI15_OLCEK = 0.72, BI15_ON = 0.55;
  const NOKTA = { basX: NaN, basY: NaN, sirtX: NaN, sirtY: NaN, agizX: NaN, agizY: NaN, burunX: NaN, burunY: NaN, yon: 1 };
  const GOVDE = { x: 0, y: 0, rx: 21, ry: 13, yon: 1, ayakX: NaN, ayakY: NaN };

  function bi15Capalar(x, y, sx, sy, yw, on, bk, t, o) {
    let hx, hy, bx, by, mx, my, nx, ny, gx = -2, gy = -37, rx = 33, ry = 13;
    if (on) {
      const yat = R.yat || R.karin;
      hx = bk * 4; hy = (yat ? -32 : R.otur ? -56 : -58) + R.bas * 6 - 3 + R.gy + R.cok * 5;
      bx = hx; by = hy - 14; mx = nx = hx + bk * 3; my = hy + 13; ny = hy + 4.2;
      gx = 0; gy = (yat ? -12 : R.otur ? -30 : -37) + R.gy + R.cok * 5; rx = yat ? 27 : 16;
    } else {
      let aci, basS = 1, govdeAci = 0, govdeY = 0;
      if (R.karin) {
        hx = 30; hy = -6; aci = .25 + Math.sin(t * 5) * .08; gx = 0; gy = -15;
      } else if (R.otur) {
        hx = 20; hy = -58; aci = -.15 + R.egik * .5; basS = 1 - R.egik * .12;
        govdeY = R.gy * .5; gx = 0; gy = -31; rx = 21; ry = 21;
      } else if (R.yat) {
        const sevin = bi15Sin(o.ruya || 0);
        hx = R.uyu ? 16 : 22; hy = R.uyu ? -16 - 3 * sevin : -36;
        aci = R.uyu ? .38 - .12 * sevin : -.05 + Math.sin(t * .8) * .05;
        govdeY = R.gy * .5; gy = -16;
      } else {
        hx = 27 + R.esn; hy = -50; aci = R.bas; govdeAci = R.ga; govdeY = R.gy;
        if (R.cok) {
          const co = Math.cos(-R.cok * .6), si = Math.sin(-R.cok * .6), dx = hx - 22, dy = hy + 30;
          hx = 22 + dx * co - dy * si; hy = -30 + dx * si + dy * co; aci -= R.cok * .6;
        }
        rx *= .94 + R.esn / 34;
      }
      const co = Math.cos(govdeAci), si = Math.sin(govdeAci), cy = hy + 36, sirtY = gy + 36;
      hy = -36 + hx * si + cy * co + govdeY; hx = hx * co - cy * si;
      gy = -36 + gx * si + sirtY * co + govdeY; gx = gx * co - sirtY * si;
      const hC = Math.cos(aci + govdeAci), hS = Math.sin(aci + govdeAci);
      bx = hx + 8.4 * hC + 31.2 * basS * hS; by = hy + 8.4 * hS - 31.2 * basS * hC;
      const agiz = 1.2 * (22 + R.agizA * 2);
      mx = hx + agiz * hC + 6 * basS * hS; my = hy + agiz * hS - 6 * basS * hC;
      nx = hx + 36.6 * hC + 19.8 * basS * hS; ny = hy + 36.6 * hS - 19.8 * basS * hC;
    }
    const yon = on && o.yon ? o.yon : yw < 0 ? -1 : 1;
    NOKTA.basX = x + bx * sx; NOKTA.basY = y + by * sy;
    NOKTA.agizX = x + mx * sx; NOKTA.agizY = y + my * sy;
    NOKTA.burunX = x + nx * sx; NOKTA.burunY = y + ny * sy;
    NOKTA.sirtX = x + gx * sx; NOKTA.sirtY = y + (gy - ry) * sy; NOKTA.yon = yon;
    GOVDE.x = x + gx * sx; GOVDE.y = y + gy * sy; GOVDE.rx = rx * Math.abs(sx); GOVDE.ry = ry * sy;
    GOVDE.yon = yon; GOVDE.ayakX = x; GOVDE.ayakY = y;
    window.BILBO15_NOKTA = NOKTA;
  }

  window.bilbo15Ciz = function (c, x, y, s, t, o) {
    if (!c || !Number.isFinite(x) || !Number.isFinite(y) || !(s > 0)) return;
    o = o || BI15_VARS;
    t = +t || 0;
    bi15Hazirla(t, o);
    s *= BI15_OLCEK;   // Feza'ya göre gerçek boy (sırt ≈ 36, baş tepesi ≈ 58 birim)
    c.save(); c.translate(x, y);
    // yer gölgesi (sepette yok: sepet kendi gölgesini çizer)
    const gk = R.gy < -2 ? Math.max(0.35, 1 + R.gy / 40) : 1;
    if (!R.sepet) { c.fillStyle = 'rgba(70,40,40,0.18)'; c.beginPath(); c.ellipse(2 * s, 0, 38 * s * gk, 5 * s * gk, 0, 0, BI15_2PI); c.fill(); }
    // bakış: yw 1 sağ profil · 0 önden · -1 sol profil. Dönüş ölçeği sıfırdan geçirmez: ortada önden (ya da arkadan) hacimli görünüş çizilir.
    let yw = Number.isFinite(o.yw) ? Math.max(-1, Math.min(1, o.yw)) : (o.yon === -1 ? -1 : 1), arka = false, lag = Math.max(-1, Math.min(1, (+o.ywV || 0) / 9));
    if (R.don) { const a = t * R.donHiz + (+o.faz || 0); yw = Math.cos(a); arka = Math.sin(a) < 0; lag = -Math.sin(a); }
    const ayw = Math.abs(yw);
    // ezilme-uzama (ayak tabanından): + ezilir, - uzar
    const ez = R.ez + (+o.ezil || 0);
    if (ez) c.scale(1 + 0.12 * ez, 1 - 0.12 * ez);
    const on = ayw < BI15_ON;
    const bk = Math.max(-1, Math.min(1, yw / BI15_ON + lag * .7));
    const k = on || R.don ? 1 : .92 + .08 * Math.min(1, (ayw - BI15_ON) / (1 - BI15_ON) * 1.6);
    const sx = s * k * (on || yw >= 0 ? 1 : -1);
    bi15Capalar(x, y, sx * (1 + .12 * ez), s * (1 - .12 * ez), yw, on, bk, t, o);
    if (on) {
      c.scale(s, s);
      // baş gövdeden önce döner: bakış yeni yöne doğru öne kayar
      bi15Onden(c, t, o, bk, arka, lag);
    } else {
      // profile yaklaşırken hafifçe daralır (üç çeyrek), hiçbir zaman 0,84'ün altına inmez
      c.scale(sx, s);
      if (R.karin) bi15Karin(c, t, o);
      else if (R.otur) bi15Oturus(c, t, o);
      else if (R.yat) bi15Yatis(c, t, o);
      else {
        bi15Ayakta(c, t, o);
        if (R.havla) bi15SesYay(c, t);
        if (R.kokla) bi15Koku(c, t);
        if (R.silk) bi15Toz(c, t);
        if (R.hapsu > 0) bi15Hapsu(c, R.hapsu);
      }
    }
    c.restore();
  };
  window.bilbo15Ciz.adimVar = true;
  const BI15_VARS = { poz: 'dur', yon: 1, kuyruk: 0.7, agiz: null, yumakRenk: '#ff7aa8', faz: 0, ipRenk: '#ff8fb8' };
  if (typeof BOLUM_NO!=='undefined' && BOLUM_NO===16) return;

  // ── eşlik davranışı ──
  const st = { sahip: null, cizme: false, hazir: false, x: 0, y: 0, vx: 0, yon: 1, poz: 'dur', t: 0, fYon: 1, fV: 0, sonPX: NaN, durSure: 0,
    mod: 'onde', hedef: 0, bekle: 0, koklaSure: 0, koklaSay: 2.5, zorPoz: null, zorSure: 0, gitX: NaN, gitBitti: 0,
    yumak: null, tasinan: null, sapka: null, kuyruk: 0.7, yw: 1, ywV: 0, derin: 0, gPoz: 'dur', gecTur: null, gecSure: 0, gecTop: 1, gecHedef: 'dur',
    adim: 0, adimX: NaN, hiz: 0, kulK: 0, kulV: 0, kulU: 0, kulUV: 0, kuyU: 0, kuyUV: 0,
    havada: false, ezT: 0, bekleB: 0, kac: 0, kacX: NaN, tepkiPoz: null, tepkiSure: 0, tepkiSira: 0, bosT: 0, bosEsik: 6, bosSira: 0,
    ciz: { poz: 'dur', yon: 1, yw: 1, ywV: 0, u: 0, ezil: 0, kuyruk: 0.7, agiz: null, yumakRenk: '#ff7aa8', faz: 0.7, ipRenk: '#ff8fb8',
      karisim: { poz: '', bas: 0, once: new Float32Array(GECIS.length), son: new Float32Array(GECIS.length) } } };
  // dokununca sırayla gelen komik tepkiler: [poz, süre sn]
  const BI15_TEPKI = [['davet', 1.2], ['havla', 1.2], ['don', 1.1], ['karin', 2.0], ['pati', 1.6], ['silkelen', 1.0]];
  // poz aileleri: 0 ayakta, 1 oturan, 2 yatan (aileler arası geçişte ara hareket oynar)
  const BI15_OTURAN = { otur: 1, dolanmis: 1, sepette: 1, sepet: 1, pati: 1, kasin: 1, esne: 1, popo: 1, fok: 1 }, BI15_YATAN = { yat: 1, uyu: 1, kay: 1, karin: 1 };
  const BI15_SOL = 40;
  function bi15Aile(p) { return BI15_OTURAN[p] ? 1 : BI15_YATAN[p] ? 2 : 0; }
  // en az aralıklar (merkezden merkeze): Feza 78, Babaanne 82, kuzular 47
  function bi15Bos(h, px) {   // bu nokta herkesten yeterince uzak mı?
    if (h < BI15_SOL || Math.abs(h - px) < 82) return false;
    const B = window.BABAANNE15 && window.BABAANNE15.st;
    if (B && Number.isFinite(B.x) && Math.abs(h - B.x) < 82) return false;
    if (window.KUZU15 && typeof window.KUZU15.liste === 'function') {
      try { const L = window.KUZU15.liste(); if (L && L.length) for (let i = 0; i < L.length; i++) { const k = L[i]; if (k && Number.isFinite(k.x) && Math.abs(h - k.x) < 47) return false; } } catch (e) { /* yut */ }
    }
    return true;
  }
  function bi15Aralik(h, px, d) {
    // istenen noktadan başlayarak yalnız d yönünde (sağa) en yakın boş yeri ara; Feza'nın öbür yanına asla geçmez
    if (bi15Bos(h, px)) return h;
    for (let k = 1; k <= 20; k++) { const a = h + d * k * 15; if (bi15Bos(a, px)) return a; }
    return h;
  }



  function bi15Zemin(zeminY, x, P) {
    if (typeof zeminY === 'function') { const z = zeminY(x); if (Number.isFinite(z)) return z; }
    else if (Number.isFinite(zeminY)) return zeminY;
    return P.y;
  }

  window.BILBO15 = {
    st,
    sifirla(x, y) { st.x = +x || 0; st.y = +y || 0; st.vx = 0; st.yw = st.yon; st.derin = 0; st.gecSure = 0; st.tepkiSure = 0; st.hazir = true; st.sonPX = NaN; st.fV = 0; st.mod = 'onde'; st.bekle = 0; st.zorPoz = null; st.gitX = NaN; st.adimX = st.x; st.adim = st.hiz = 0; },
    git(x) { if (Number.isFinite(x)) { st.gitX = x; st.mod = 'git'; } },
    poz(ad, sn) { st.zorPoz = ad || null; st.zorSure = !ad ? 0 : Number.isFinite(sn) ? sn : (st.sahip ? 1e9 : 2); },   // devralınmışken süresiz verilen poz kalıcıdır
    tasi(nesne) {
      st.tasinan = typeof nesne === 'object' && nesne ? nesne.tur : nesne ? 'yumak' : null;
      st.yumak = (typeof nesne === 'object' && nesne ? nesne.renk : nesne) || null;
    },
    govde() {
      if (!(Math.abs(st.x - GOVDE.ayakX) < 80 && Math.abs(st.y - GOVDE.ayakY) < 36)) {
        GOVDE.x = st.x; GOVDE.y = st.y - 26; GOVDE.rx = 22; GOVDE.ry = 12; GOVDE.yon = st.yon;
      }
      return GOVDE;
    },
    // Dokununca verdiği komik tepkinin adını döndürür.
    // Bir durak Bilbo'yu kalıcı bir pozda tutuyorsa (ör. balon sepeti) tepki vermez ve null döner.
    tepki() {
      if (st.sahip && st.zorSure > 0 && st.zorPoz) return null;
      const r = BI15_TEPKI[st.tepkiSira % BI15_TEPKI.length]; st.tepkiSira++;
      st.tepkiPoz = r[0]; st.tepkiSure = r[1]; st.bosT = 0;
      return r[0];
    },
    // durak ajanları Bilbo'yu yönetir: devral(kim) eşliği durdurur, birak(kim) olduğu yerden eşliğe döner
    devral(kim, cizme) { st.sahip = kim || 'durak'; st.vx = 0; st.cizme = !!cizme; },   // cizme=true: sahip kendisi bilbo15Ciz ile çizer, ciz() çizmez
    birak(kim) { if (kim && st.sahip && st.sahip !== kim) return;   // yalnız sahibi bırakabilir
      st.sahip = null; st.cizme = false; st.gitX = NaN; st.mod = 'onde'; st.zorSure = 0; st.zorPoz = null; st.sonPX = NaN; },
    adim(dt, P, zeminY) {
      try {
        if (!P || !Number.isFinite(P.x) || !Number.isFinite(P.y)) return;
        if (!st.hazir) this.sifirla(P.x + 140, P.y);
        if (!(dt > 0)) return;
        dt = Math.min(dt, 0.05); st.t += dt;
        const px = P.x;
        const dpx = Number.isFinite(st.sonPX) ? px - st.sonPX : 0; st.sonPX = px;
        if (Math.abs(dpx) > 300) st.fV = 0; else st.fV = bi15Kel(st.fV, dpx / dt, 1 - Math.exp(-dt * 9));
        if (!st.sahip && Math.abs(st.x - px) > 2400) { this.sifirla(px + 140, P.y); return; }   // yalnız sahne atlaması
        const hareket = Math.abs(st.fV) > 35;
        if (hareket) { st.fYon = Math.sign(st.fV); st.durSure = 0; } else st.durSure += dt;
        const d = st.fYon;
        let hedef = st.x, istenenPoz = null, bakYon = st.yon;
        if (st.zorSure > 0) st.zorSure -= dt;
        // SIRA HİÇ DEĞİŞMEZ: Bilbo her zaman Feza'nın SAĞINDA (en az 82 birim). Feza sağa giderken önde koşar,
        // sola giderken sağda kalıp ≥ 82 geriden neşeyle izler (yüzü Feza'ya dönük); hiçbir zaman Feza'nın ya da Babaanne'nin
        // yanından/arkasından karşı tarafa geçmez.
        const yakin = Math.abs(st.x - px);
        if (st.sahip) {
          // devralınmış: eşlik durur; yalnız git / poz / tasi ve doğrudan st.x/st.y/st.yon ayarı çalışır
          if (Number.isFinite(st.gitX)) {
            hedef = st.gitX;
            if (Math.abs(st.x - st.gitX) < 6) { st.x = st.gitX; st.vx = 0; st.gitX = NaN; st.gitBitti = 1.5; }
          }
          // durak hedefi (ya da durduğu yer) Feza'ya 80'den yakınsa sağa kayar; kalıcı poz tutulan anlara dokunmaz
          if (!st.cizme && !(st.zorSure > 1e8) && Math.abs(hedef - px) < 80) hedef = px + 84;
        } else if (st.mod === 'git' && Number.isFinite(st.gitX)) {
          hedef = Math.max(st.gitX, px + 82);
          if (Math.abs(st.x - hedef) < 8) { st.x = hedef; st.vx = 0; st.gitX = NaN; st.mod = 'onde'; st.bekle = 1.2; st.gitBitti = 1.5; }
        } else if ((hareket || st.durSure < 0.6) && d > 0) {
          // Feza sağa gidiyor: ÖNDE KOŞ (130'dan yakına gelince 205'e kadar koş; 220'yi geçme; arada dur, geri bak, kuyruk salla)
          const onde = st.x - px;
          if (onde < 130 || st.mod === 'kos') { st.mod = 'kos'; hedef = px + 205; if (onde > 195) st.mod = 'onde'; }
          else { st.mod = 'onde'; hedef = onde > 220 ? px + 215 : st.x; }
        } else if (hareket || st.durSure < 0.6) {
          // Feza sola gidiyor: sağda kalıp izler (82–135 arası rahat; uzaklaşırsa ~100'e yetişir)
          st.mod = 'izle';
          const ara = st.x - px;
          hedef = (ara > 135 || ara < 86) ? px + 100 : st.x;
        } else {
          // Feza durdu: Feza'nın sağında ~84 birimde ona dönük oturur
          st.mod = 'yanina';
          hedef = px + 84;
        }
        if (!st.sahip) {
          // en az aralıklar (Feza 82, Babaanne 82, kuzular 47); boş yer yalnız SAĞA doğru aranır
          hedef = bi15Aralik(Math.max(hedef, px + 82), px, 1);
          // Feza 84'e girdiyse: tepki/boş hareket/kısa zorla poz kesilir, Bilbo neşeyle sağa (öne) kaçar; nokta bir kez seçilir
          if (yakin < 84 || st.x < px + 80) {
            st.tepkiSure = 0; st.bosT = 0; if (st.zorSure > 0 && st.zorSure < 1e8) st.zorSure = 0;
            if (!(st.kac > 0) || !Number.isFinite(st.kacX) || !bi15Bos(st.kacX, px) || st.kacX < px + 82) st.kacX = bi15Aralik(px + 106, px, 1);
            st.kac = 0.9;
          }
          if (st.kac > 0) {
            st.kac -= dt;
            if (Number.isFinite(st.kacX)) { hedef = st.kacX; if (Math.abs(st.x - st.kacX) < 6 && yakin >= 82) st.kac = 0; }
          }
        }
        // ekrandan çıkmasın: Feza'dan en çok 250 birim
        if (hedef > px + 250) hedef = px + 250; if (hedef < px - 250) hedef = px - 250;
        // hız: yumuşak hızlanma; uzaksa koş
        const fark = hedef - st.x, uz = Math.abs(fark);
        let vHedef = 0;
        if (uz > 4) vHedef = Math.sign(fark) * Math.min(uz > 60 ? 360 : 150, uz * 4 + 40);
        if (st.zorSure > 0 && st.zorPoz && !bi15HareketPoz(st.zorPoz)) vHedef = 0;
        if (st.tepkiSure > 0) vHedef = 0;   // dokunma tepkisinde yerinde kalır
        if (st.kac > 0 && uz > 4) vHedef = Math.sign(fark) * 380;   // kaçış: hemen hızlan
        st.vx = bi15Kel(st.vx, vHedef, 1 - Math.exp(-dt * (st.kac > 0 ? 14 : 8)));
        st.x += st.vx * dt;
        // zemin: yumuşak izle (basamakta zıplar gibi)
        // devralınmış ve yürümüyorsa st.y'yi sahibi belirler (balon sepeti, kaydırak); yoksa zemini izler
        const zeminIzle = !st.sahip || Number.isFinite(st.gitX);
        let z = zeminIzle ? bi15Zemin(zeminY, st.x, P) : st.y;
        // zemin değeri saçmaysa (çok yukarı ya da derin boşluk) düz devam eder; en çok kendi boyu kadar (~60) basamak çıkar
        if (!Number.isFinite(z) || (zeminIzle && (z < st.y - 70 || z > st.y + 160))) z = st.y;
        const dz = z - st.y;
        // yumuşak ama hız sınırlı: yukarı en çok 320, aşağı en çok 520 birim/sn
        st.y += Math.max(-320 * dt, Math.min(520 * dt, dz * (1 - Math.exp(-dt * 14))));
        // iniş ezilmesi
        if (Math.abs(dz) > 10) st.havada = true;
        else if (st.havada && Math.abs(dz) < 3) { st.havada = false; st.ezT = 0.22; }
        if (st.ezT > 0) st.ezT -= dt;
        const av = Math.abs(st.vx);
        // Feza'nın yanından geçerken (yön değişince) bir adım geride, Feza'nın ARKASINDAN geçer: derinlik
        const gecer = false;   // derinlikten geçiş kapalı: Bilbo Feza'nın sağında kalır, karşıya hiç geçmez
        st.derin = bi15Kel(st.derin, gecer ? 1 : 0, 1 - Math.exp(-dt * (gecer ? 10 : 4)));
        if (st.sahip && av <= 20) bakYon = st.yon;   // devralınmışken yönü sahibi belirler
        else if (av > 20) bakYon = st.vx > 0 ? 1 : -1;
        else if (st.mod === 'yanina' || st.mod === 'onde' || st.mod === 'izle') bakYon = Math.sign(px - st.x) || st.yon;   // durunca Feza'ya bakar
        if (st.tepkiSure > 0 && st.tepkiPoz !== 'don') bakYon = Math.sign(px - st.x) || bakYon;   // tepkide Feza'ya bakar
        st.yon = bakYon;
        // gerçek dönüş (~0,22 sn): bakış yw hedef yöne yumuşakça akar; ortada önden görünüş çizilir
        const ywEski = st.yw, ywFark = st.yon - st.yw;
        st.yw += Math.sign(ywFark) * Math.min(Math.abs(ywFark), dt * 7.5);   // tam dönüş ~0,27 sn; dışarıdan yazılan st.yon da buradan akar
        st.ywV = (st.yw - ywEski) / dt;
        const dx = Math.abs(st.x - st.adimX); st.adimX = st.x;
        const hizOnce = st.hiz;
        st.hiz = bi15Kel(st.hiz, dx < 48 ? dx / dt : av, 1 - Math.exp(-dt * 15));
        if (dx < 48) st.adim = (st.adim + dx / bi15AdimBoy(st.hiz) * BI15_2PI) % (BI15_2PI * 1000);
        // Kulağın kökü gövdedeki ivmeye, uçlar kökün daha yavaş hareketine cevap verir.
        const ivme = Math.max(-.42, Math.min(.42, (st.hiz - hizOnce) * .012 - st.ywV * .022));
        st.kulV += ((ivme - st.kulK) * 92 - st.kulV * 11) * dt; st.kulK += st.kulV * dt;
        st.kulUV += ((st.kulK - st.kulU) * 78 - st.kulUV * 9) * dt; st.kulU += st.kulUV * dt;
        const sal = Math.sin(st.t * 13 - .7) * st.kuyruk * .31 - st.ywV * .04;
        st.kuyUV += ((sal - st.kuyU) * 90 - st.kuyUV * 9) * dt; st.kuyU += st.kuyUV * dt;
        // poz seçimi
        if (Math.abs(dz) > 10) istenenPoz = 'zipla';
        else if (av > 190) istenenPoz = 'kos';
        else if (av > 25) istenenPoz = 'yuru';
        else if (st.sahip) istenenPoz = 'dur';
        else if (st.mod === 'yanina' && st.durSure > 1) istenenPoz = 'otur';
        else {
          // önde bekler: ara sıra koklar
          st.koklaSay -= dt;
          if (st.koklaSay < 0 && st.koklaSure <= 0) { st.koklaSure = 1.6; st.koklaSay = 4 + (st.t * 7.3 % 3); }
          if (st.koklaSure > 0) { st.koklaSure -= dt; istenenPoz = 'kokla'; st.yon = d; }
          else istenenPoz = 'dur';
        }
        if (st.gitBitti > 0) { st.gitBitti -= dt; if (av < 25) istenenPoz = 'otur'; }
        if (st.zorSure > 0 && st.zorPoz) istenenPoz = st.zorPoz;
        // dokunma tepkisi ve boştayken kendi kendine şaklabanlık (kuyruk kovalama, kaşınma, esneme)
        if (st.tepkiSure > 0) { st.tepkiSure -= dt; istenenPoz = st.tepkiPoz; st.bosT = 0; }
        else if (!st.sahip && !(st.zorSure > 0) && av < 10 && Math.abs(st.x - px) >= 85 && !hareket && (istenenPoz === 'otur' || istenenPoz === 'dur')) {
          st.bosT += dt;
          if (st.bosT > st.bosEsik) {
            st.bosT = 0; st.bosEsik = 6 + (st.t * 3.7) % 3.5;
            st.tepkiPoz = istenenPoz === 'otur' ? (st.bosSira++ % 2 ? 'esne' : 'kasin') : 'kovala';
            st.tepkiSure = st.tepkiPoz === 'kovala' ? 1.8 : 1.6;
          }
        } else st.bosT = 0;
        st.poz = istenenPoz;
        // görünen poz: aileler arasında kısa ara hareket (oturmaya iniş, kalkış, yatma)
        if (st.gecSure > 0) { st.gecSure -= dt; if (st.gecSure <= 0) st.gPoz = st.gecHedef; }
        if (st.gecSure <= 0 && istenenPoz !== st.gPoz) {
          const a = bi15Aile(st.gPoz), b = bi15Aile(istenenPoz);
          let tur = null, sure = 0;
          if (a === 0 && b === 1) { tur = 'otur_in'; sure = 0.28; }
          else if (a === 1 && b === 0) { tur = 'kalk'; sure = 0.22; }
          else if (a === 0 && b === 2) { tur = 'yat_in'; sure = 0.32; }
          else if (a === 2 && b === 0) { tur = 'yat_kalk'; sure = 0.28; }
          if (tur) { st.gecTur = tur; st.gecSure = sure; st.gecTop = sure; st.gecHedef = istenenPoz; } else st.gPoz = istenenPoz;
        }
        st.kuyruk = st.poz === 'uyu' ? 0 : (st.poz === 'otur' || st.poz === 'dur' ? 1 : 0.7);
      } catch (e) { /* Bilbo hatası bölümü durdurmasın */ }
    },
    ciz(c) {
      if (!st.hazir || !c || st.cizme) return;
      const o = st.ciz;
      const gec = st.gecSure > 0;
      o.poz = gec ? st.gecTur : st.gPoz; o.u = gec ? 1 - st.gecSure / st.gecTop : 0;
      o.yon = st.yon; o.yw = st.yw; o.ywV = st.ywV; o.ezil = st.ezT > 0 ? Math.sin((1 - st.ezT / 0.22) * Math.PI) * 0.8 : 0;
      o.kuyruk = st.kuyruk; o.agiz = st.tasinan; o.yumakRenk = st.yumak || '#ff7aa8'; o.sapka = st.sapka;
      o.adim = st.adim; o.hiz = st.hiz; o.kulG = st.kulK * .46 + st.kulU * .54; o.kuyU = st.kuyU;
      // Feza'nın yanından geçerken biraz geride (yukarıda, küçük) çizilir: Feza'yı örtmez
      window.bilbo15Ciz(c, st.x, st.y - st.derin * 7, 1 - st.derin * 0.08, st.t, o);
    }
  };
})();
