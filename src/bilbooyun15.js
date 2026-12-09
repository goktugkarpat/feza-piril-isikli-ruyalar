/* bilbooyun15.js — Bölüm 15 "Babaannemin Yün Ülkesi", Durak 5: Bilbo'nun oyunları (sütun 720–900).
   1) Bilbo ipe dolanır: Bilbo pembe yumağın peşinden koşarken iki ponpon ağaç arasında ipe dolanır (BILBO15.poz('dolanmis')).
      İpte 3 iri, parlak düğüm var; Feza her düğüme dokununca "pıt" diye çözülür ve ip yaylanır (sıra önemsiz). Feza bir düğümün
      tam önünde durursa o düğüm ip yaylanarak başının üstüne kalkar (Feza onu kapatmaz). Üçü de çözülünce Bilbo silkelenir, Feza'nın
      önüne koşup zıplar. 20 sn hiç ilerleme yoksa Babaanne (ekrandayken) işaret eder ve bir düğümü çözer (bir kez).
      Feza yürüyüp geçerse Bilbo bir süre sonra kendi kurtulur ve yetişir (asla kapı değil).
   2) Yumak at, Bilbo getirsin: yerde 3 küçük renkli yumak (+ kurtulunca kovaladığı pembe yumak). Dokun + sürükle-bırak (ya da yalnız dokun)
      → yumak yay çizerek uçar (hep sürüklenen yöne; yer azsa daha kısa). Bilbo fırlar; yakalama anları sırayla:
      büyük havada kapış / yumak kafasına konar, şaşırır, yuvarlanıp düşeni kapar / ıskalar, karnının üstünde kayar, silkelenip kapar.
      Getirince yumağı hemen bırakmaz: Feza ağzındaki yumağa dokununca oyunbaz çekiştirir, sonra bırakır. Art arda 3 atışta koşturmaca gösterisi.
      İlk getirilen yumağın rengi V15.renkler'e eklenir.
   Bilbo'yu yalnız BILBO15 arayüzüyle yönetir (devral/birak, git, poz, tasi, st.x/st.y/st.yon); kendi Bilbo'sunu çizmez.
   Yalnız BOLUM_NO === 15 iken iş yapar. Test kancası: window.BO15. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;
  if (typeof V15 !== 'undefined') V15.renkler = V15.renkler || [];

  const TAU = Math.PI * 2, ZEMIN = 720, KIM = 'bilbooyun';
  const nxB = c => c * T + T / 2;
  // ── Yerleşim (dünya birimi; ekranda ~780 birim görünür → sahne dar) ──
  const AG1 = 754, AG2 = 766;                          // iki ponpon ağacın sütunu
  const TX1 = nxB(AG1) - 4, TX2 = nxB(AG2) - 4;        // ipin gövdeye bağlandığı nokta
  const BX = TX1 + 330;                                 // Bilbo'nun dolandığı yer
  const IP_Y = 646;                                     // ipin gövdeye bağlandığı yükseklik
  const IP_RENK = '#ff8fb8', IP_KOYU = '#e0668f';       // ip = kovaladığı yumağın rengi
  const ALAN0 = 725 * T, ALAN1 = 895 * T;               // yumakların kalabileceği aralık (komşu durakları taşmaz)
  const YUMAK_RENK = ['#6fb6e8', '#f2c14e', '#a77be0']; // yerdeki üç küçük yumak (mavi, hardal, mor)
  const YR = 16;                                        // yumak yarıçapı
  // Bilbo'nun ağzı ve başı (oyundaki boyla, yon=1 için; bkz. rapor/BILBO.md)
  const AGIZ_X = 38, AGIZ_Y = -40, KAFA_X = 26, KAFA_Y = -74;

  // İki ağacı dünyanın kendi ponpon ağacı türüyle koy (dunya15.js'in k15Agac'ı)
  nesne('k15Agac', AG1, 720, {renk: 1, boy: .95, sira: 41});
  nesne('k15Agac', AG2, 720, {renk: 3, boy: 1.0, sira: 42});

  // ── Durum ──
  const D = {
    asama: 'bekle',    // bekle → kovala → sarma → dolanmis → silkele → yanina → bitti | atlandi
    t: 0, sarma: 0, cozulen: 0, sonDokun: 0, yardim: false, yardimT: null, gecti: 0, sevinT: 0, yumakX: 0, yumakDon: 0,
    soyledi: false, atSoyledi: false, atilmadi: 0, atYardim: false, havT: 3
  };
  // Düğümler: sol parçada iki, sağda bir. kalk: Feza önündeyken yukarı kalkma (0..1), yay: "pıt" yaylanması
  const DUGUM = [
    {seg: 0, u: .45, coz: 0, cozuk: false, x: 0, y: 0, faz: 0, kalk: 0, kalkV: 0, yay: 0, yayT: 0, gx: 0, gy: 0},
    {seg: 0, u: .78, coz: 0, cozuk: false, x: 0, y: 0, faz: 2.1, kalk: 0, kalkV: 0, yay: 0, yayT: 0, gx: 0, gy: 0},
    {seg: 1, u: .52, coz: 0, cozuk: false, x: 0, y: 0, faz: 4.2, kalk: 0, kalkV: 0, yay: 0, yayT: 0, gx: 0, gy: 0}
  ];
  // İp parçaları: 0 sol ağaç → Bilbo, 1 Bilbo → sağ ağaç
  const SEG = [
    {ax: TX1, ay: IP_Y, bx: BX - 14, by: 690, sark: 12},
    {ax: BX + 18, ay: 688, bx: TX2, by: IP_Y, sark: 14}
  ];
  function segNokta(s, u) {   // kuadratik eğri noktası (sarkmalı)
    const mx = (s.ax + s.bx) / 2, my = (s.ay + s.by) / 2 + s.sark;
    const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
    return [a * s.ax + b * mx + c * s.bx, a * s.ay + b * my + c * s.by];
  }
  for (const d of DUGUM) { const p = segNokta(SEG[d.seg], d.u); d.x = d.gx = p[0]; d.y = d.gy = p[1]; }

  // Yumaklar: durum gizli | yerde | tutuluyor | ucuyor | bekliyor (indi, Bilbo'yu bekliyor) | agizda | kafada
  function yumakYap(renk, x, durum, faz) {
    return { renk, x, y: ZEMIN - YR, durum, id: -1, x0: 0, y0: 0, xL: 0, ut: 0, us: 1, tepe: 210, don: 0, sek: 0, faz,
      donus: false, tutT: 0, bx: 0, by: 0, sonX: 0, ez: 0 };
  }
  const YUMAK = YUMAK_RENK.map((r, i) => yumakYap(r, nxB(800 + i * 4), 'arka', i * 1.7));
  const PEMBE = yumakYap(IP_RENK, TX2 + 150, 'gizli', 5.1);   // kurtulunca atılabilir dördüncü yumak
  YUMAK.push(PEMBE);
  // Bilbo'nun oyun durumu: serbest | kovala | yakala | kafada | kay | getir | cekis | sevin | zoom
  const G = { kacYon: 1, kacGeri: false, bosT: 0, davet: 0, koklaT: 0, d: 'serbest', yumak: null, t: 0, cesit: 0, atis: 0, seri: 0, sonBirak: -99, zorla: null, varyant: 'buyuk',
    yakaldi: false, h: 50, cek: 0, tug: 0, bazX: 0, yan: 1, getirSay: 0, zoomI: 0, zoomX: [0, 0, 0, 0], kayV: 0 };
  const VARYANT = ['buyuk', 'kafa', 'buyuk', 'kay', 'buyuk', 'kafa', 'kay'];
  let saat = 0, sahip = false;

  // ── yardımcılar ──
  const bilbo = () => window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15 : null;
  const babaanne = () => window.BABAANNE15 || null;
  function soyle(k) {
    try { if (typeof SES !== 'undefined' && SES.soyle && SES.LINES && SES.LINES[k]) SES.soyle(k); } catch (e) { /* ses yoksa sessiz geç */ }
  }
  function mz(ad, o) { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} }
  function parilti(x, y, cols, n) { try { if (typeof burst === 'function') burst(x, y, n || 10, cols, 140, .8, 7); } catch (e) {} }
  function kalpler(x, y) { try { if (typeof burst === 'function') burst(x, y, 6, ['#ff8fb8', '#ffffff', '#ffd1e0'], 90, 1.0, 8); } catch (e) {} }
  const kenar = x => Math.max(ALAN0, Math.min(ALAN1, x));
  const ekranda = (x, pay) => x > cam.x + pay && x < cam.x + W / S - pay;
  function renkEkle(r) {
    if (typeof V15 === 'undefined' || !V15) return;
    V15.renkler = V15.renkler || [];
    if (V15.renkler.indexOf(r) < 0 && V15.renkler.length < 6) V15.renkler.push(r);
  }
  const yumusak = u => u * u * (3 - 2 * u);
  // Bilbo'yu devral / bırak (eşlik davranışı durur ya da kaldığı yerden döner)
  function devral(B) { if (!sahip && B) { B.devral(KIM); sahip = true; } }
  function birak(B) { if (sahip && B) { B.poz(null); B.tasi(null); B.st.y = ZEMIN; B.birak(KIM); } sahip = false; }
  // Bilbo'yu durdur (yürüyorsa olduğu yerde): git hedefini kendi yerine çeker
  function durdur(B) { B.git(B.st.x); }
  const agizX = B => B.st.x + (B.st.yon || 1) * AGIZ_X;

  // ── 1. ipe dolanma ──
  const ipteMi = () => D.asama === 'kovala' || D.asama === 'sarma' || D.asama === 'dolanmis' || D.asama === 'silkele' || D.asama === 'yanina';
  function dolanmaAdim(dt, B) {
    const bx = B ? B.st.x : NaN;
    // düğümlerin yayları: Feza önündeyse yukarı kalkar; çözülünce "pıt" yaylanır
    for (const d of DUGUM) {
      const hedef = (!d.cozuk && D.asama === 'dolanmis' && Math.abs(P.x - d.x) < 46) ? 1 : 0;
      d.kalkV += ((hedef - d.kalk) * 90 - d.kalkV * 11) * dt; d.kalk += d.kalkV * dt;
      if (d.yay > 0) { d.yayT += dt; d.yay = Math.max(0, d.yay - dt * 1.6); }
      d.gx = d.x; d.gy = d.y - d.kalk * 66 - Math.sin(d.yayT * 26) * d.yay * 18;
      if (d.cozuk && d.coz < 1) d.coz = Math.min(1, d.coz + dt * 2.6);
    }
    if (D.asama === 'bekle') {
      if (P.x > BX - 200) { D.asama = 'atlandi'; PEMBE.durum = 'arka'; return; }   // ?b15x ile ileriden başlandıysa
      if (B && (P.x > TX1 - 640 || bx > TX1 - 300)) {
        D.asama = 'kovala'; D.t = 0; D.yumakX = Math.max(bx + 60, TX1 - 200);
        devral(B); B.poz(null);
      }
      return;
    }
    if (D.asama === 'kovala') {
      D.t += dt;
      // pembe yumak ileri yuvarlanır (ipi arkasında), Bilbo peşinden
      const hedef = TX2 + 150;
      if (D.yumakX < hedef) { const v = 330 * Math.min(1, (hedef - D.yumakX) / 120 + .25); D.yumakX = Math.min(hedef, D.yumakX + v * dt); D.yumakDon += v * dt / YR; mz('yuvarla', {h: .8}); }
      if (B) {
        devral(B); B.poz(null); B.git(BX);   // poz(null): başka bir dosyanın verdiği kalıcı poz koşmayı durdurmasın
        if (Math.abs(bx - BX) < 10 || (D.t > 12 && Math.abs(bx - BX) < 60)) { D.asama = 'sarma'; D.sarma = 0; D.t = 0; }
      }
      PEMBE.x = D.yumakX;
      return;
    }
    if (D.asama === 'sarma' || D.asama === 'dolanmis') {
      if (B) { devral(B); B.poz('dolanmis'); B.st.yon = Math.sign(P.x - BX) || -1; }   // ipe sarılı, Feza'ya bakar
      if (D.asama === 'sarma') {
        D.sarma = Math.min(1, D.sarma + dt * 2.2);
        if (D.sarma >= 1) { D.asama = 'dolanmis'; D.sonDokun = 0; mz('pit', {n: 1}); }
        return;
      }
      D.t += dt; D.sonDokun += dt;
      if (!D.soyledi && Math.abs(P.x - BX) < 700) { D.soyledi = true; soyle('p_yn_bilbo_coz'); }
      // boşluk kalmasın: ara sıra havlar ("kurtarın beni!" ama neşeli)
      D.havT -= dt;
      if (D.havT < 0 && Math.abs(P.x - BX) < 700) { D.havT = 3.2 + (D.t * 3.7 % 1.5); mz('hav', {kez: 1}); for (const d of DUGUM) if (!d.cozuk) { d.yay = Math.max(d.yay, .45); d.yayT = 0; } parilti(BX + (B ? B.st.yon : -1) * 40, ZEMIN - 72, ['#ffffff'], 3); }
      // Yardım: 20 sn hiç ilerleme yoksa Babaanne (ekrandaysa) gülerek bir düğümü çözer (bir kez)
      const ba = babaanne();
      const baGorunur = ba && ba.st && Number.isFinite(ba.st.x) && ekranda(ba.st.x, 40);
      if (!D.yardim && D.cozulen < 3 && Math.abs(P.x - BX) < 800 && ((D.sonDokun > 20 && baGorunur) || D.sonDokun > 32)) {
        D.yardim = true; D.yardimT = 0; soyle('p_yn_bilbo_yardim');
        try { if (ba && ba.poz) ba.poz('isaret', 1.4); } catch (e) {}
      }
      if (D.yardimT != null) {
        D.yardimT += dt;
        if (D.yardimT > 1.1) {
          D.yardimT = null;
          let en = null; const ex = (ba && ba.st && Number.isFinite(ba.st.x)) ? ba.st.x : P.x;
          for (const d of DUGUM) if (!d.cozuk && (!en || Math.abs(d.x - ex) < Math.abs(en.x - ex))) en = d;
          if (en) coz(en, true);
          try { if (ba && ba.poz) ba.poz('alkis', 1.3); } catch (e) {}
        }
      }
      // Feza yürüyüp geçerse: bir süre sonra Bilbo kendi kurtulur ve yetişir
      if (P.x > TX2 + 260) D.gecti += dt; else D.gecti = Math.max(0, D.gecti - dt * .5);
      if (D.gecti > 3.5 || P.x > TX2 + 900) { for (const d of DUGUM) if (!d.cozuk) { d.cozuk = true; d.coz = .99; } D.cozulen = 3; kurtul(true); }
      return;
    }
    if (D.asama === 'silkele') {
      D.t += dt;
      if (B) { devral(B); B.poz('silkelen'); }
      if (D.t > 1.0) { D.asama = 'yanina'; D.t = 0; D.sevinT = 0; if (B) B.poz(null); }
      return;
    }
    if (D.asama === 'yanina') {
      // Feza'nın önüne koşar (en az 82 birim), zıplar, kalpler
      D.t += dt;
      if (!B) { D.asama = 'bitti'; return; }
      devral(B);
      const yan = 1, hx = P.x + 104;
      if (D.sevinT <= 0) {
        B.poz(null); B.git(hx);
        if ((Math.abs(bx - hx) < 10 && Math.abs(B.st.vx) < 80) || D.t > 6) { D.sevinT = .001; durdur(B); B.st.yon = -yan; mz('zip', {g: .6}); }
      } else {
        D.sevinT += dt;
        const u = Math.min(1, D.sevinT / .55);
        B.st.y = ZEMIN - Math.sin(u * Math.PI) * 34;   // gerçek zıplama: yukarı-aşağı
        B.poz(D.sevinT < .55 ? 'zipla' : 'otur');
        if (D.sevinT > .25 && D.sevinT - dt <= .25) { kalpler(P.x + yan * 30, P.y - 80); mz('hav', {kez: 2}); }
        if (D.sevinT > 1.5) { B.st.y = ZEMIN; D.asama = 'bitti'; birak(B); }
      }
    }
  }
  function coz(d, babaanneden) {
    if (d.cozuk) return;
    d.cozuk = true; d.coz = 0; d.yay = 1; d.yayT = 0; D.cozulen++; D.sonDokun = 0;
    for (const e of DUGUM) if (e !== d && e.seg === d.seg) { e.yay = Math.max(e.yay, .55); e.yayT = 0; }   // aynı ip parçası da yaylanır
    parilti(d.gx, d.gy, babaanneden ? ['#ffffff', '#ffd6a0', IP_RENK] : ['#ffffff', '#fff2a8', IP_RENK], 12);
    mz('pit', {n: 2 + D.cozulen});
    if (D.cozulen >= 3) kurtul(false);
  }
  function kurtul(kendi) {
    D.t = 0;
    parilti(BX, ZEMIN - 50, ['#ffffff', '#ffe8a0', IP_RENK], 16);
    PEMBE.durum = 'arka'; PEMBE.x = kenar(D.yumakX); PEMBE.y = ZEMIN - YR;
    if (!kendi) { soyle('p_yn_bilbo_sevinc'); mz('hav', {kez: 2}); D.asama = 'silkele'; }
    else { D.asama = 'yanina'; D.sevinT = 0; }   // Feza uzaktaysa doğrudan peşinden koşar
  }

  // ── 2. yumak at, Bilbo getirsin ──
  function yumakAdim(dt) {
    for (const y of YUMAK) {
      if (y.ez > 0) y.ez = Math.max(0, y.ez - dt * 3);
      if (y.durum === 'ucuyor') {
        y.ut += dt / y.us;
        const u = Math.min(1, y.ut);
        y.x = Math.max(y.x0 + (y.xL - y.x0) * u, P.x + 46);   // Feza koşsa da yumak hep elinin sağında
        y.y = y.y0 + ((ZEMIN - YR) - y.y0) * u - Math.sin(u * Math.PI) * y.tepe;
        y.don += dt * 9 * Math.sign(y.xL - y.x0 || 1);
        if (u >= 1) {
          y.durum = y.donus ? 'yerde' : 'bekliyor'; y.donus = false; y.sek = .45; y.y = ZEMIN - YR; y.ez = 1;
          parilti(y.x, ZEMIN - 6, ['#ffffff', y.renk], 5); mz('pof', {n: 3});
        }
      } else if (y.durum === 'tutuluyor') {
        // parmak kalkışı kaçarsa (ör. parmak ekrandan çıktı) yumak takılı kalmasın: 4 sn sonra yere bırakılır
        y.tutT += dt;
        if (y.tutT > 4) { y.durum = y.oncekiArka ? 'arka' : 'yerde'; y.id = -1; }
      } else if ((y.durum === 'bekliyor' || y.durum === 'yerde') && y.x < P.x + 96) {
        arkayaCek(y);   // Feza yetişti/geçti: yolda kalmaz, "pof" diye arka katmana (durağın ilerisine) çekilir
      } else if (y.durum === 'bekliyor' || y.durum === 'yerde') {
        // indikten sonra kısa sekip yuvarlanma
        if (y.sek > 0) {
          y.sek = Math.max(0, y.sek - dt);
          const k = y.sek / .45, yon = Math.sign(y.xL - y.x0) || 1;
          y.y = ZEMIN - YR - Math.abs(Math.sin(k * Math.PI * 2)) * 22 * k;
          y.x = kenar(Math.max(P.x - 240, Math.min(P.x + 240, y.x + yon * 70 * k * dt))); y.don += dt * 6 * yon * k;
          mz('yuvarla', {h: k * .6});
        } else y.y = ZEMIN - YR;
      }
    }
  }
  // Yolda kalan yumak arka katmana çekilir: durağın ilerisinde (Feza+300…) yeniden belirir; yer yoksa küçük bir pof'la kaybolur
  function arkayaCek(y) {
    parilti(y.x, y.y - 6, ['#ffffff', y.renk], 6); mz('pof', {n: 4});
    const i = YUMAK.indexOf(y), nx = P.x + 300 + i * 46;
    if (nx < ALAN1) { y.durum = 'arka'; y.x = nx; y.ez = 1; } else y.durum = 'yok';
    y.sek = 0; y.donus = false;
    if (G.yumak === y && G.d === 'kovala') { G.d = 'serbest'; G.yumak = null; }
  }
  const ARKA_Y = ZEMIN - YR * .8 - 20;   // arka katmandaki yumağın merkezi (tabanı ~20 birim yukarıda, %80 boy)
  const etkinVar = () => YUMAK.some(q => q.durum === 'ucuyor' || q.durum === 'bekliyor' || q.durum === 'agizda' || q.durum === 'kafada' || q.durum === 'yerde' || (q.durum === 'tutuluyor' && !q.oncekiArka));
  function bilboOyunAdim(dt, B) {
    if (!B) { G.d = 'serbest'; return; }
    if (ipteMi() || D.asama === 'bekle') return;   // önce ipten kurtulsun
    const bx = B.st.x, y = G.yumak;
    const uzak = P.x < ALAN0 - 400 || P.x > ALAN1 + 300;
    if (uzak && G.d !== 'serbest') {   // Feza duraktan uzaklaştı: ağzındakini bırakır, eşliğe döner
      if (y && (y.durum === 'agizda' || y.durum === 'kafada')) { y.durum = 'yerde'; y.x = kenar(bx); y.y = ZEMIN - YR; }
      G.d = 'serbest'; G.yumak = null; birak(B); return;
    }
    if (G.d === 'serbest') {
      if (uzak) { if (sahip) birak(B); return; }
      for (const q of YUMAK) if (q.durum === 'ucuyor' && !q.donus || q.durum === 'bekliyor') { G.d = 'kovala'; G.yumak = q; G.t = 0; G.bosT = 0; devral(B); B.poz(null); mz('hav', {kez: 1}); break; }
      if (G.d === 'serbest') {
        // durak boyunca Bilbo Feza'nın önünde (sağında) eşlik eder: çok yaklaşırsa öne açılır, çok uzaklaşırsa yanına döner
        devral(B);
        const dx = bx - P.x;
        if (dx < 112) { B.poz(null); B.git(P.x + 160); }
        else if (dx > 245) { B.poz(null); B.git(P.x + 190); }
      }
      // Davet ("oynayalım mı?"): Feza 4 sn boyunca hiç atmazsa ya da atmadan yumakların yanından geçerse,
      // Bilbo en yakın yumağı ağzına alıp Feza'nın önüne getirir (en çok 3 kez; Feza atınca yeniden açılır)
      const fezaYuruyor = Math.abs(P.vx || 0) > 60;
      G.bosT = fezaYuruyor ? G.bosT + dt * .5 : G.bosT + dt;
      const gecerken = fezaYuruyor && G.getirSay === 0 && G.davet === 0 && P.x > YUMAK[0].x - 120;
      if (G.d === 'serbest' && G.davet < 3 && (G.bosT > 4 || gecerken)) {
        let en = null;
        if (!etkinVar()) for (const q of YUMAK) if (q.durum === 'arka' && q.x - P.x > 130 && q.x - P.x < 235 && (!en || Math.abs(q.x - P.x) < Math.abs(en.x - P.x))) en = q;
        if (en) { G.d = 'davet'; G.yumak = en; G.t = 0; G.davet++; G.bosT = 0; devral(B); B.poz(null); }
      }
      return;   // kovalama bir sonraki karede başlar
    }
    if (G.d === 'davet') {
      // yumağa koşar, burnuyla kokla-kap, sonra getir akışına geçer
      G.t += dt;
      if (!y || y.durum !== 'arka') { G.d = 'serbest'; G.yumak = null; return; }
      const yon = Math.sign(y.x - bx) || 1;
      if (G.t < 3.5 && Math.abs(bx + yon * AGIZ_X - y.x) > 16) { B.poz(null); B.git(y.x - yon * (AGIZ_X - 4)); return; }
      if (!G.koklaT) { G.koklaT = .001; durdur(B); B.st.yon = yon; mz('hav', {kez: 1}); }
      G.koklaT += dt; B.poz('kokla');
      if (G.koklaT > .6) { G.koklaT = 0; y.durum = 'agizda'; B.tasi(y.renk); G.d = 'getir'; G.t = 0; parilti(y.x, ZEMIN - 20, ['#ffffff', y.renk], 5); }
      return;
    }
    G.t += dt;
    if (G.d === 'kovala') {
      if (!y || (y.durum !== 'ucuyor' && y.durum !== 'bekliyor')) { G.d = 'serbest'; G.yumak = null; return; }
      const hedef = y.durum === 'ucuyor' ? y.xL : y.x, yon = Math.sign(hedef - bx) || B.st.yon || 1;
      let tgt = hedef - yon * (AGIZ_X - 4);
      const tyan = Math.sign(tgt - P.x) || Math.sign(bx - P.x) || 1;
      const sigmaz = Math.abs(tgt - P.x) < 84;
      if (sigmaz || tgt < P.x + ARA) tgt = Math.max(tgt, P.x + ARA + 6);   // hep Feza'nın sağında, yaklaşmaz
      B.poz(null); B.git(tgt);
      if (sigmaz && y.durum === 'bekliyor' && G.t > 2.2) { y.durum = 'yerde'; G.d = 'serbest'; G.yumak = null; B.poz('otur', 1.2); return; }
      const agiz = bx + yon * AGIZ_X;
      const havada = y.durum === 'ucuyor' && y.ut > .5 && Math.abs(agiz - y.xL) < 80;
      const yerde = y.durum === 'bekliyor' && y.sek <= 0 && Math.abs(agiz - y.x) < 34;
      if (havada || yerde) {
        G.varyant = G.zorla || (havada ? VARYANT[G.atis % VARYANT.length] : 'buyuk'); G.zorla = null;
        G.d = 'yakala'; G.t = 0; G.yakaldi = false; G.h = havada ? 58 : 26;
        durdur(B); B.st.yon = yon; mz('zip', {g: havada ? .9 : .4});
      } else if (G.t > 9) { G.d = 'serbest'; G.yumak = null; }   // takılmasın (Feza uzaklaştıysa)
      return;
    }
    if (G.d === 'yakala') {
      // gerçek zıplama: hazırlık (çömel) → yukarı → yaylanarak iniş
      const SURE = .62, u = Math.min(1, G.t / SURE);
      const hz = G.t < .08 ? -3 * (G.t / .08) : Math.sin(Math.min(1, (G.t - .08) / (SURE - .08)) * Math.PI) * G.h;
      B.st.y = ZEMIN - Math.max(-3, hz);
      B.poz(G.t < .08 ? 'dur' : 'yakala');
      // yumak ağza doğru çekilir (yakalama ânı)
      if (!G.yakaldi && y.durum === 'ucuyor' && G.varyant !== 'kay') {
        const k = Math.min(1, dt * 14), hx = agizX(B), hy = B.st.y + (G.varyant === 'kafa' ? KAFA_Y : AGIZ_Y);
        const tx = G.varyant === 'kafa' ? B.st.x + B.st.yon * KAFA_X : hx;
        y.x += (tx - y.x) * k; y.y += (hy - y.y) * k;
      }
      if (!G.yakaldi && G.t > .24) {
        G.yakaldi = true;
        if (G.varyant === 'buyuk') { y.durum = 'agizda'; B.tasi(y.renk); parilti(agizX(B), B.st.y - 45, ['#ffffff', y.renk], 8); mz('pof', {n: 5}); }
        else if (G.varyant === 'kafa') { y.durum = 'kafada'; y.ez = 1; mz('pof', {n: 1}); }
        // 'kay': ıskaladı, yumak uçmaya / yerde durmaya devam eder
      }
      if (u >= 1) {
        B.st.y = ZEMIN; G.t = 0;
        if (G.varyant === 'buyuk') { G.d = 'getir'; G.atis++; }
        else if (G.varyant === 'kafa') { G.d = 'kafada'; G.atis++; }
        else { G.d = 'kay'; G.atis++; G.kayV = 240; }
      }
      return;
    }
    if (G.d === 'kafada') {
      // yumak kafasında: oturur, gözleriyle yukarı bakar ("nerede bu?"), sonra yumak önüne yuvarlanır → atılıp kapar
      B.poz(G.t < 1.3 ? 'otur' : 'dur');
      y.x = B.st.x + B.st.yon * (KAFA_X - 6) + Math.sin(saat * 5) * 2; y.y = ZEMIN + KAFA_Y + 6 - Math.abs(Math.sin(saat * 5)) * 3;
      if (G.t > 1.5) {
        y.durum = 'ucuyor'; y.donus = false; y.x0 = y.x; y.y0 = y.y; y.xL = kenar(Math.max(P.x + 150, B.st.x + B.st.yon * 85)); y.ut = 0; y.us = .5; y.tepe = 30; y.sek = 0;
        G.d = 'kovala'; G.t = 0; G.zorla = 'buyuk'; mz('hav', {kez: 1});
      }
      return;
    }
    if (G.d === 'kay') {
      // ıskaladı: karnının üstünde kayar (Bilbo kendi hızıyla yavaşlar), sonra silkelenip yumağı kapar
      if (G.t < .75) { B.poz('kay'); if (G.t < dt * 1.5) B.st.vx = B.st.yon * G.kayV; }
      else B.poz('silkelen');
      if (G.t > 1.4) { G.d = 'kovala'; G.t = 0; G.zorla = 'buyuk'; B.poz(null); }
      return;
    }
    if (G.d === 'getir') {
      // Feza'nın önüne getirir (en az 90 birim; Babaanne'nin tarafına geçmez)
      B.poz(null);
      G.yan = 1;   // hep Feza'nın sağı
      const hx = Math.max(P.x + 130, Math.min(bx, P.x + 200));   // geri getirmez: Feza'nın sağında, uzaktaysa biraz yaklaşır
      B.git(hx);
      if ((Math.abs(bx - hx) < 10 && Math.abs(B.st.vx) < 70) || G.t > 10) {
        durdur(B); B.st.yon = -G.yan; G.d = 'cekis'; G.t = 0; G.cek = 0; G.tug = 0; G.bazX = B.st.x;
      }
      return;
    }
    if (G.d === 'cekis') {
      // "vermem!" şakası: Feza ağzındaki yumağa dokununca geri geri çekiştirir; sonra bırakır
      if (G.bazX - P.x < 120 || G.bazX - P.x > 215) { G.d = 'getir'; G.t = 0; B.poz(null); return; }   // Feza yürüdüyse peşinden yine önüne gelir
      if (G.t > 1.6 && G.cek === 0 && G.tug <= 0) { G.cek = .5; G.tug = .7; mz('hav', {kez: 1}); }   // dokunmasa da bir kez kendisi çekiştirir
      if (G.tug > 0) {
        G.tug = Math.max(0, G.tug - dt);
        const k = Math.sin((1 - G.tug / .7) * Math.PI);
        B.st.x = G.bazX + G.yan * (k * 12 + Math.sin(saat * 30) * 2.5 * k);
        B.poz('yat');   // ön patiler yerde, popo havada: oyun daveti
      } else { B.st.x += (G.bazX - B.st.x) * Math.min(1, dt * 8); B.poz('dur'); }
      if ((G.cek >= 2 && G.tug <= 0) || G.t > 4.2) {
        // bırakır: yumak Feza'nın önüne sekerek düşer
        B.tasi(null);
        y.durum = 'ucuyor'; y.donus = true; y.x0 = agizX(B); y.y0 = ZEMIN + AGIZ_Y; y.xL = kenar(Math.max(P.x + 96, agizX(B) - 4)); y.ut = 0; y.us = .4; y.tepe = 26;
        G.getirSay++;
        if (G.getirSay === 1) { renkEkle(y.renk); soyle('p_yn_bilbo_getir'); }
        G.seri = (saat - G.sonBirak < 14) ? G.seri + 1 : 1; G.sonBirak = saat;
        G.t = 0;
        if (G.seri >= 3) {   // art arda üç: koşturmaca gösterisi
          G.seri = 0; G.d = 'zoom'; G.zoomI = 0;
          G.zoomX[0] = P.x + G.yan * 235; G.zoomX[1] = P.x + G.yan * 115; G.zoomX[2] = P.x + G.yan * 235; G.zoomX[3] = P.x + G.yan * 92;
          mz('hav', {kez: 2});
        } else { G.d = 'sevin'; G.cesit = (G.cesit + 1) % 3; }
      }
      return;
    }
    if (G.d === 'sevin') {
      // küçük sevinçler: hop-hop / havla / oturup kuyruk
      const c = G.cesit;
      if (c === 0) {
        const p = (G.t % .45) / .45; B.st.y = ZEMIN - Math.sin(p * Math.PI) * 20 * (G.t < .9 ? 1 : 0); B.poz(G.t < .9 ? 'zipla' : 'otur');
      } else if (c === 1) { B.poz(G.t < 1.0 ? 'havla' : 'otur'); if (G.t < dt * 1.5) mz('hav', {kez: 2}); }
      else B.poz('otur');
      if (G.t > 1.6) { B.st.y = ZEMIN; G.d = 'serbest'; G.yumak = null; }
      return;
    }
    if (G.d === 'kac') {
      // öne hoplar (ya da çekiştirmede geri geri kaçar): Feza'ya dönük kalır, 104 birime varınca oturur
      const hedef = P.x + G.kacYon * 104;
      const v = Math.max(G.kacGeri ? 170 : 260, (P.vx || 0) + 80);   // Feza'dan hızlı
      if (B.st.x - P.x < 112 && G.t < 2.5) {
        B.st.x += G.kacYon * v * dt; B.st.vx = 0; B.st.yon = -G.kacYon;
        if (G.kacGeri) B.poz('yuru'); else { B.poz('zipla'); B.st.y = ZEMIN - Math.abs(Math.sin(G.t * 9)) * 16; }
      } else { B.st.y = ZEMIN; B.poz('otur', 1); G.d = 'serbest'; G.yumak = null; G.bosT = 0; }
      if (!Number.isFinite(hedef)) G.d = 'serbest';
      return;
    }
    if (G.d === 'zoom') {
      // koşturmaca: Feza'nın önünde ileri-geri tam hız koşar, sonra kocaman zıplar
      if (G.zoomI < 4) {
        const zx = kenar(P.x + [235, 115, 235, 104][G.zoomI]);
        B.poz(null); B.git(zx);
        if (Math.abs(B.st.x - zx) < 14) { G.zoomI++; G.t = 0; if (G.zoomI === 2) mz('hav', {kez: 1}); }
        if (G.t > 3) { G.zoomI++; G.t = 0; }
      } else {
        if (G.t < dt * 1.5) { durdur(B); B.st.yon = -G.yan; mz('zip', {g: 1}); }
        const u = Math.min(1, G.t / .6);
        B.st.y = ZEMIN - Math.sin(u * Math.PI) * 50; B.poz(u < 1 ? 'zipla' : 'otur');
        if (G.t > .3 && G.t - dt <= .3) kalpler(B.st.x, ZEMIN - 90);
        if (G.t > 1.4) { B.st.y = ZEMIN; G.d = 'serbest'; G.yumak = null; }
      }
    }
  }
  // ── Aralık bekçisi (ORTAK KURAL): soldan sağa kuzular → Babaanne → Feza → Bilbo hiç değişmez.
  // Bilbo'yu devraldığım her karede BILBO15.st.x − P.x ≥ 88 (ölçüt 80; pay bırakıldı). Feza sağa yürürse Bilbo en az onun hızıyla öne kaçar.
  const ARA = 88;
  function aralikBekci(dt, B) {
    if (!sahip) return;
    const st = B.st, dx = st.x - P.x, fv = P.vx || 0;
    // çekiştirirken Feza ona doğru koşarsa: yumağı bırakıp geri geri (sağa) kaçar
    if (G.d === 'cekis' && dx < 150 && fv > 60) kacBasla(B, 1, true);
    if (dx < 104 && fv > 40) {
      // Feza sağa geliyor: ipteyse ipi koparıp öne koşar; durağansa öne hoplar
      if (D.asama === 'dolanmis' || D.asama === 'sarma') { for (const d of DUGUM) if (!d.cozuk) { d.cozuk = true; d.coz = .99; } D.cozulen = 3; kurtul(true); }
      else if (D.asama === 'silkele') { D.asama = 'yanina'; D.t = 0; D.sevinT = 0; B.poz(null); }
      else if (D.asama === 'yanina') { D.sevinT = 0; st.y = ZEMIN; }
      else if (G.d !== 'kac' && G.d !== 'kovala' && G.d !== 'zoom' && G.d !== 'davet' && G.d !== 'getir') kacBasla(B, 1, false);
    }
    // sert sınır: hiçbir karede Feza'nın 88 biriminden içeri ya da soluna geçmez; Feza'dan yavaş kalmaz
    if (st.x < P.x + ARA) { st.x = P.x + ARA; if (st.vx < fv) st.vx = Math.max(fv, 0); }
    if (Number.isFinite(st.gitX) && st.gitX < P.x + ARA) st.gitX = P.x + ARA + 16;
  }
  function kacBasla(B, yan, geriGeri) {
    const y = G.yumak;
    if (y && (y.durum === 'agizda' || y.durum === 'kafada' || y.durum === 'ucuyor')) {   // ağzındakini / kafasındakini yere bırakır
      B.tasi(null); y.durum = 'yerde'; y.donus = false; y.x = kenar(B.st.x + (geriGeri ? -yan * 20 : 0)); y.y = ZEMIN - YR; y.sek = 0;
    }
    B.st.y = ZEMIN;
    G.d = 'kac'; G.t = 0; G.kacYon = 1; G.kacGeri = geriGeri; G.yumak = null;
    durdur(B);
    if (!geriGeri) mz('hav', {kez: 1});
  }
  function at(y, yon, mesafe) {
    // Yumak Feza'nın ELİNDEN hep SAĞA fırlar ve Feza+140 … +230'a düşer (yay kimsenin başının üstünden geçmez).
    y.x0 = P.x + 46; y.y0 = P.y - 46;
    const ileri = yon > 0 ? mesafe : 150;
    y.xL = Math.max(P.x + 140, Math.min(P.x + 230, P.x + 60 + ileri * .55));
    const m = y.xL - y.x0;
    y.durum = 'ucuyor'; y.donus = false; y.ut = 0; y.us = .5 + m / 420; y.tepe = 60 + m * .45;
    D.atilmadi = 0; G.bosT = 0; G.davet = 0;
    if (G.yumak === y) { G.d = 'serbest'; G.yumak = null; }
  }

  // ── çizimler ──
  // küçük yün yumağı: dolgu + akan sarım yayları (dönüşle kayar) + parlak nokta; iniş anında ezilip yaylanır
  function yumakCiz(x, y, r, renk, don, ez) {
    g.fillStyle = 'rgba(60,40,40,.18)'; g.beginPath(); g.ellipse(x, ZEMIN + 1, r * .95, 4, 0, 0, TAU); g.fill();
    yumakCizUst(x, y, r, renk, don, ez);
  }
  function yumakCizUst(x, y, r, renk, don, ez) {
    const e = ez ? Math.sin(ez * Math.PI) * .22 : 0;
    g.save(); g.translate(x, y + e * r); g.scale(1 + e, 1 - e);
    g.fillStyle = renk; g.strokeStyle = 'rgba(70,40,50,.45)'; g.lineWidth = 1.6;
    g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.stroke();
    // sarım çizgileri: dönüş açısına göre yüzeyde akar (yumak hacimli yuvarlanır, kâğıt gibi dönmez)
    g.save(); g.beginPath(); g.arc(0, 0, r - 1, 0, TAU); g.clip();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const k = ((don / TAU + i / 3) % 1 + 1) % 1, ox = (k * 2 - 1) * r * 1.1;
      g.beginPath(); g.ellipse(ox, 0, r * .28 + Math.abs(ox) * .1, r * 1.05, .35, 0, TAU); g.stroke();
    }
    g.restore();
    g.restore();
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - r * .38, y - r * .42, r * .22, 0, TAU); g.fill();
  }
  // yuvarlak kalın ip (iki katman: koyu kenar + açık iç) — noktalardan geçen yumuşak eğri
  const IPN = new Float64Array(16);
  function ipYolu(n) {
    g.beginPath(); g.moveTo(IPN[0], IPN[1]);
    for (let i = 1; i < n - 1; i++) {
      const mx = (IPN[i * 2] + IPN[i * 2 + 2]) / 2, my = (IPN[i * 2 + 1] + IPN[i * 2 + 3]) / 2;
      g.quadraticCurveTo(IPN[i * 2], IPN[i * 2 + 1], mx, my);
    }
    g.lineTo(IPN[n * 2 - 2], IPN[n * 2 - 1]);
  }
  function ipCizN(n, kal) {
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = IP_KOYU; g.lineWidth = kal + 2.4; ipYolu(n); g.stroke();
    g.strokeStyle = IP_RENK; g.lineWidth = kal; ipYolu(n); g.stroke();
  }
  function ipCiz(ax, ay, mx, my, bx, by, kal) {
    IPN[0] = ax; IPN[1] = ay; IPN[2] = mx; IPN[3] = my; IPN[4] = bx; IPN[5] = by;
    g.lineCap = 'round';
    g.strokeStyle = IP_KOYU; g.lineWidth = kal + 2.4; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(mx, my, bx, by); g.stroke();
    g.strokeStyle = IP_RENK; g.lineWidth = kal; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(mx, my, bx, by); g.stroke();
  }
  // gergin parça: ağaçtan düğümlerin (kalkmış/yaylanan) yerinden geçerek Bilbo'ya
  function segGergin(i) {
    const s = SEG[i];
    let n = 0, yay = 0;
    IPN[n++] = s.ax; IPN[n++] = s.ay;
    // ara noktalar: eğri üstünde örnekler + bu parçanın düğümleri (u sırasıyla)
    const ORN = [.2, .4, .6, .8];
    const dugumler = DUGUM.filter(d => d.seg === i);   // en çok 2 öğe; yalnız çizimde
    for (const d of dugumler) yay = Math.max(yay, d.yay);
    const titre = Math.sin(saat * 24) * yay * 10;
    const pts = [];
    for (const u of ORN) { const p = segNokta(s, u); pts.push([u, p[0], p[1] + titre * Math.sin(u * Math.PI)]); }
    for (const d of dugumler) { if (!d.cozuk || d.coz < 1) pts.push([d.u, d.gx, d.gy]); }
    pts.sort((a, b) => a[0] - b[0]);
    // düğüme yakın örnekleri at (ip düğümden geçsin)
    for (const p of pts) {
      let yakin = false;
      for (const d of dugumler) if (p[1] !== d.gx && Math.abs(p[0] - d.u) < .12 && (!d.cozuk || d.coz < 1)) yakin = true;
      if (!yakin && n < 14) { IPN[n++] = p[1]; IPN[n++] = p[2]; }
    }
    IPN[n++] = s.bx; IPN[n++] = s.by;
    ipCizN(n / 2, 4);
  }
  // gevşek parça: yere düşmüş ip (yaylanarak düşer)
  function segGevsek(i, g0) {
    const s = SEG[i];
    const mx = (s.ax + s.bx) / 2, my = Math.min(ZEMIN + 4, (s.ay + s.by) / 2 + s.sark + g0 * 60 + Math.sin(saat * 18) * (1 - g0) * 8);
    ipCiz(s.ax, s.ay, mx, my, s.bx, Math.min(ZEMIN - 3, s.by + g0 * 30), 4);
  }
  // gövdeye sarılı ip halkası
  function govdeHalka(x, y) {
    g.strokeStyle = IP_KOYU; g.lineWidth = 6.4; g.beginPath(); g.ellipse(x, y, 12, 5, 0, 0, TAU); g.stroke();
    g.strokeStyle = IP_RENK; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, 12, 5, 0, 0, TAU); g.stroke();
  }
  // İri, parlak düğüm (ilmek): iki yuvarlak kulak + tombul orta + ışık halkası. Çözülürken kulaklar açılır, düğüm büyüyüp söner.
  function dugumCiz(d) {
    const c = d.coz, a = 1 - c;
    if (a <= 0) return;
    const nab = Math.sin(saat * 3 + d.faz);
    const s = (1 + nab * .06) * (d.cozuk ? 1 + c * .7 : 1) * 1.3;
    g.save(); g.translate(d.gx, d.gy); g.globalAlpha = a;
    if (!d.cozuk) {   // ışık ipucu: yumuşak nabız halkası
      g.fillStyle = 'rgba(255,250,210,' + (.24 + nab * .1).toFixed(3) + ')';
      g.beginPath(); g.arc(0, 0, 34 + nab * 4, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,255,240,.35)'; g.beginPath(); g.arc(0, 0, 25, 0, TAU); g.fill();
    }
    g.scale(s, s);
    const ac = d.cozuk ? c * 1.3 : Math.sin(saat * 4 + d.faz) * .06;
    for (const yn of [-1, 1]) {
      g.save(); g.rotate(yn * (.5 + ac)); g.translate(yn * 12, 0);
      g.fillStyle = IP_KOYU; g.beginPath(); g.ellipse(0, 0, 12, 9, 0, 0, TAU); g.fill();
      g.fillStyle = IP_RENK; g.beginPath(); g.ellipse(0, 0, 10, 7, 0, 0, TAU); g.fill();
      g.fillStyle = IP_KOYU; g.beginPath(); g.ellipse(yn * 1, 0, 4.5, 2.8, 0, 0, TAU); g.fill();
      g.restore();
    }
    g.fillStyle = IP_KOYU; g.beginPath(); g.arc(0, 0, 10.5, 0, TAU); g.fill();
    g.fillStyle = '#ffa6c6'; g.beginPath(); g.arc(0, 0, 8.5, 0, TAU); g.fill();
    g.strokeStyle = IP_KOYU; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 1, 5, 3.6, 5.8); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-3.5, -4, 2.6, 0, TAU); g.fill();
    g.restore();
  }

  function cizArkaYumak() {
      // boşta bekleyen yumaklar yolun GERİSİNDE: biraz küçük, tabanı ~20 birim yukarıda; karakterler önlerinden geçer
      const sol = cam.x - 100, sag = cam.x + W / S + 100;
      for (const y of YUMAK) {
        if (!(y.durum === 'arka' || (y.durum === 'tutuluyor' && y.oncekiArka))) continue;
        if (y.x < sol || y.x > sag) continue;
        if (y.ez > 0) y.ez = Math.max(0, y.ez - .02);
        if (!ipteMi() && G.d === 'serbest' || y.durum === 'tutuluyor') {   // ışık ipucu
          const nab = Math.sin(saat * 2.6 + y.faz), a = y.durum === 'tutuluyor' ? .32 : .18 + nab * .07;
          g.fillStyle = 'rgba(255,250,215,' + a.toFixed(3) + ')'; g.beginPath(); g.arc(y.x, ARKA_Y, 22 + nab * 2, 0, TAU); g.fill();
        }
        g.save(); g.translate(y.x, ARKA_Y); g.scale(.8, .8); g.translate(-y.x, -ARKA_Y);
        g.fillStyle = 'rgba(60,40,40,.12)'; g.beginPath(); g.ellipse(y.x, ARKA_Y + YR + 2, YR * .9, 3, 0, 0, TAU); g.fill();
        yumakCizUst(y.x, ARKA_Y, YR, y.renk, y.don, y.ez);
        g.restore();
      }
  }
  YUN15.durak({
    ad: KIM, x0: 720, x1: 900,
    adim(dt) {
      if (typeof DURUM !== 'undefined' && DURUM !== 'oyun') return;
      saat += dt;
      const B = bilbo();
      dolanmaAdim(dt, B);
      yumakAdim(dt);
      bilboOyunAdim(dt, B);
      if (B) aralikBekci(dt, B);
      // yumak atma talimatı (bir kez) ve yardım (bir kez, 20 sn sonra Pırıl söyler, Babaanne gösterir, Bilbo havlar)
      const yakin = Math.abs(P.x - YUMAK[1].x) < 360 && !ipteMi() && D.asama !== 'bekle';
      if (yakin && !D.atSoyledi && G.d === 'serbest') { D.atSoyledi = true; soyle('p_yn_bilbo_at'); }
      if (yakin && !D.atYardim && G.getirSay === 0 && G.d === 'serbest') {
        D.atilmadi += dt;
        if (D.atilmadi > 20) {
          D.atYardim = true; soyle('p_yn_bilbo_at_yardim');
          try { const ba = babaanne(); if (ba && ba.poz) ba.poz('isaret', 1.6); } catch (e) {}
          if (B) { B.poz('havla', 1.2); mz('hav', {kez: 2}); }
        }
      }
    },
    cizArka() {
      cizArkaYumak();
      // kovalanırken ve dolanıkken: sol ağaçtan yere, pembe yumağa uzanan ip
      if (TX1 > cam.x + W / S + 300 || TX2 + 400 < cam.x) return;
      if (D.asama === 'kovala') ipCiz(TX1, IP_Y, (TX1 + D.yumakX) / 2, ZEMIN + 10, D.yumakX - 10, ZEMIN - 10, 3);
      else if ((D.asama === 'sarma' || D.asama === 'dolanmis') && PEMBE.durum === 'gizli') ipCiz(TX2, IP_Y + 20, TX2 + 40, ZEMIN + 4, D.yumakX - 10, ZEMIN - 10, 3);
    },
    ciz() {
      const sol = cam.x - 200, sag = cam.x + W / S + 200;
      // ip ve düğümler (Bilbo'dan önce: Bilbo ipin önünde)
      if (TX2 + 400 > sol && TX1 - 300 < sag && D.asama !== 'bekle' && D.asama !== 'atlandi') {
        govdeHalka(TX1, IP_Y);
        if (D.asama !== 'kovala') govdeHalka(TX2, IP_Y);
        if (D.asama === 'sarma') {
          // ip sarılıyor: sol ağaçtan Bilbo'ya, oradan sağ ağaca uzar
          const k = D.sarma, s0 = SEG[0], s1 = SEG[1];
          const u0 = Math.min(1, k * 2), u1 = Math.max(0, k * 2 - 1);
          if (u0 > 0) { const p = segNokta(s0, u0); ipCiz(s0.ax, s0.ay, (s0.ax + p[0]) / 2, (s0.ay + p[1]) / 2 + s0.sark * u0, p[0], p[1], 4); }
          if (u1 > 0) { const p = segNokta(s1, u1); ipCiz(s1.ax, s1.ay, (s1.ax + p[0]) / 2, (s1.ay + p[1]) / 2 + s1.sark * u1, p[0], p[1], 4); }
        } else if (D.asama !== 'kovala') {
          for (let i = 0; i < 2; i++) {
            let hepsi = true, en = 1;
            for (const d of DUGUM) if (d.seg === i) { if (!d.cozuk) hepsi = false; else en = Math.min(en, d.coz); }
            if (D.asama === 'dolanmis' && !hepsi) segGergin(i); else segGevsek(i, D.asama === 'dolanmis' ? en : 1);
          }
          for (const d of DUGUM) dugumCiz(d);
        }
        // kovalanan pembe yumak (henüz atılabilir değil)
        if (PEMBE.durum === 'gizli' && D.yumakX > sol && D.yumakX < sag) yumakCiz(D.yumakX, ZEMIN - YR, YR, IP_RENK, D.yumakDon, 0);
      }
      // yerdeki / bekleyen yumaklar (uçan, tutulan, kafadaki yumak ön katmanda)
      for (const y of YUMAK) {
        if (y.durum !== 'yerde' && y.durum !== 'bekliyor') continue;
        if (y.x < sol || y.x > sag) continue;
        if (y.durum === 'yerde' && G.d === 'serbest' && !ipteMi()) {   // ışık ipucu: Bilbo hazırken hafifçe parlar
          const nab = Math.sin(saat * 2.6 + y.faz);
          g.fillStyle = 'rgba(255,250,215,' + (.2 + nab * .08).toFixed(3) + ')'; g.beginPath(); g.arc(y.x, y.y, 26 + nab * 3, 0, TAU); g.fill();
        }
        yumakCiz(y.x, y.y, YR, y.renk, y.don, y.ez);
      }
    },
    cizOn() {
      for (const y of YUMAK) {
        if (y.durum !== 'ucuyor' && !(y.durum === 'tutuluyor' && !y.oncekiArka) && y.durum !== 'kafada') continue;
        if (y.durum === 'tutuluyor') { g.fillStyle = 'rgba(255,250,215,.3)'; g.beginPath(); g.arc(y.x, y.y, 28, 0, TAU); g.fill(); }
        yumakCiz(y.x, y.y, YR, y.renk, y.don, y.ez);
      }
    },
    dokun(x, y, id) {
      // 1) düğümler (kalkmış/yaylanan görünen yerinden)
      if (D.asama === 'dolanmis') {
        let en = null, ed = 62;
        for (const d of DUGUM) { if (d.cozuk) continue; const m = Math.hypot(x - d.gx, y - d.gy); if (m < ed) { ed = m; en = d; } }
        if (en) { coz(en, false); return true; }
      }
      // 2) Bilbo'nun ağzındaki yumak: çekiştirme şakası
      const B = bilbo();
      if (B && G.d === 'cekis' && Math.hypot(x - agizX(B), y - (ZEMIN + AGIZ_Y)) < 60) {
        G.cek += 1; G.tug = .7; mz('hav', {kez: 1}); return true;
      }
      // 3) yerdeki yumaklar
      let en = null, ed = 58;
      for (const q of YUMAK) {
        const arka = q.durum === 'arka';
        if (!arka && q.durum !== 'yerde' && q.durum !== 'bekliyor') continue;
        const m = Math.hypot(x - q.x, y - (arka ? ARKA_Y : q.y)); if (m < ed) { ed = m; en = q; }
      }
      if (en) {
        if (en.durum === 'arka' && etkinVar()) { en.ez = 1; mz('pof', {n: 1}); return true; }   // yolda zaten bir yumak var: bu yalnız kıpırdar
        if (G.yumak === en && G.d === 'kovala') { G.d = 'serbest'; G.yumak = null; }
        en.oncekiArka = en.durum === 'arka';
        en.durum = 'tutuluyor'; en.tutT = 0; en.sonX = x; en.id = id; en.bx = x; en.by = y; en.sek = 0;
        return true;
      }
      return false;
    },
    surukle(x, y, id) {
      for (const q of YUMAK) if (q.durum === 'tutuluyor' && q.id === id) {
        // parmağı izler (yere yakın kalır; Feza'dan çok uzağa taşınmaz)
        q.don += (x - q.sonX) / YR; q.sonX = x; q.tutT = 0;
        return true;
      }
      return false;
    },
    birak(x, y, id) {
      for (const q of YUMAK) if (q.durum === 'tutuluyor' && q.id === id) {
        const dx = x - q.bx;
        let yon, mes;
        if (Math.abs(dx) > 25) { yon = Math.sign(dx); mes = 150 + Math.min(220, Math.abs(dx)) * .45; }
        else { yon = P.f === -1 ? -1 : 1; mes = 200; }   // yalnız dokunuş: Feza'nın baktığı yöne at
        at(q, yon, mes);
        q.id = -1;
        return true;
      }
      return false;
    }
  });

  // Test kancası (yalnız inceleme için)
  window.BO15 = { ZEMIN, D, DUGUM, YUMAK, G, BX, TX1, TX2, coz: i => coz(DUGUM[i], false), at: (i, yon, m) => at(YUMAK[i], yon || 1, m || 200) };
})();
