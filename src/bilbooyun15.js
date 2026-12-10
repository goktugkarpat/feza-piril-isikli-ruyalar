/* bilbooyun15.js — Bölüm 15 "Babaannemin Yün Ülkesi", Durak 5: Bilbo'nun oyunları (sütun 720–900).
   Cila turu (10 Aralık 2026, BOLUM15.md §C4 D5 + §C2.2 "Bilbo'nun ipi ve yumakları").
   1) Bilbo ipe dolanır: pembe yumağın peşinden koşarken iki ponpon ağaç arasında bükümlü ipe dolanır; gövdesinde 2–3 ip halkası
      (arka yarısı Bilbo'nun arkasında, ön yarısı önünde). Üç tombul düğüm: ikisi ipin Feza tarafında, gövde hizasında (Feza yürüyerek
      değince "pıt" çözülür, ip yaylanır, nota yükselir); üçüncüsü havada (kafayla zıplayarak ya da dokunarak). Feza Bilbo'ya 104 birim
      yaklaşınca kalanlar .15 sn arayla zincirleme kendiliğinden çözülür. Kurtulunca Bilbo topaç gibi döner, ip sarılıp ağzında yumak olur;
      yumağı yolun üstüne (Feza+110) bırakıp davet eder → yumak oyunu KESİN başlar (yürüyen çocuk yumağı tekmeler).
   2) Yumak at, Bilbo getirsin: dokun-sürükle-bırak (savurma hızına göre 150–450 birim; kısa dokunuş 180) ya da yürürken tekmele.
      Yumak yolda iki kez seker; ponpon ağaca çarparsa ağaç silkinip ponpon döker; uçarken açılan ip izi inince geri sarılır.
      Yakalama sırası: havada kapış + takla → kafasına konar → karnı üstü kayar → ipe dolanıp yuvarlanır, kendisi çözülür →
      5. atışta yumak yerine Babaanne'nin terliği (Babaanne şaşırır, sonra kahkaha; terlik yay çizerek ona uçar) → Feza'nın sağında
      küçük daire koşusu. Getirince çekiştirme: ağızdaki yumağa her dokunuşta ip esner, Bilbo geri geri çeker; 3. dokunuşta bırakır,
      popo üstü oturur. Art arda üç getirişte koşturmaca gösterisi.
   Bilbo'yu yalnız BILBO15 arayüzüyle yönetir: devral(kim, true) → kendi cizOn katmanında BILBO15.ciz ile (varsa dn15KarakterCiz
   içinde) çizer; yatay hareketi kendisi yürütür (bilbo15'in "Feza'dan en çok 250" sınırını aşmak için, YUN15.sonra). Bilbo hep
   Feza'nın en az 88 birim sağında. Yalnız BOLUM_NO === 15 iken iş yapar. Zamanlama oyun saatiyle; karede yeni nesne ya da gradyan yok.
   Test kancası: window.BO15.

   SES15 — yeni Pırıl cümleleri (ses.js'e b15-koord ekler; kayıt yoksa sessiz geçilir):
     p_yn_bilbo_dugum   "Düğümlere yürü, pıt pıt çözülsün!"
     p_yn_bilbo_guclu   "Kuvvetli at, uzağa gitsin!"
     p_yn_bilbo_cek     "Yumağı çek! Bilbo bırakmıyor!"
     p_yn_bilbo_terlik  "Bilbo yumak yerine terlik getirdi!"
   (eskiler: p_yn_bilbo_coz, _yardim, _sevinc, _at, _at_yardim, _getir) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;
  if (typeof V15 !== 'undefined') V15.renkler = V15.renkler || [];

  const TAU = Math.PI * 2, ZEMIN = 720, KIM = 'bilbooyun';
  const nxB = c => c * T + T / 2;
  // ── Yerleşim (dünya birimi; ekranda ~860 birim görünür, Feza ~%54'te → sağ kenar ≈ Feza + 400) ──
  const AG1 = 754, AG2 = 766;                          // iki ponpon ağacın sütunu
  const TX1 = nxB(AG1) - 4, TX2 = nxB(AG2) - 4;        // ipin ağaç gövdesine bağlandığı x
  const BX = TX1 + 330;                                 // Bilbo'nun dolandığı yer
  const PEMBE_X = TX2 + 44;                             // ipin çıktığı pembe yumak (sağ ağacın dibinde)
  const IP_RENK = '#ff8fb8';                            // ip = kovaladığı pembe yumağın rengi
  const ALAN0 = 725 * T, ALAN1 = 895 * T;               // yumakların kalabileceği aralık (komşu durakları taşmaz)
  const YUMAK_RENK = ['#6fb6e8', '#f2c14e', '#a77be0']; // arka katmandaki üç yumak (mavi, hardal, mor)
  const YR = 24;                                        // yumak yarıçapı (cila: 16 → 24)
  const TERLIK_RENK = '#c25b7a';                        // Babaanne'nin yün terliği (hırkasına yakın gül kurusu)
  // Bilbo'nun ağzı ve başının üstü (oyundaki boyla, yon=1 için); BILBO15_NOKTA varsa ondan okunur
  const AGIZ_X = 38, AGIZ_Y = -40, KAFA_X = 22, KAFA_Y = -76;
  const ARA = 88;      // Bilbo–Feza en az aralık (kural 75; ölçüm payı)
  const ONDE = 380;    // ipe koşarken Feza'nın en çok bu kadar önüne gider (ekranda kalsın)
  const ISX = .62, ISY = -.78;   // ışık sağ üstten (YD15.ISIK)
  const GOLGE = '#3c2828';
  const ZOOM_X = [235, 115, 235, 104];
  const KAHKAHA = { ifade: 'kahkaha' };
  const PIT = ['#ffffff', '#fff2a8', IP_RENK], PIT_B = ['#ffffff', '#ffd6a0', IP_RENK], PIT_K = ['#ffffff', '#ffe8a0', IP_RENK];
  const KALP = ['#ff8fb8', '#ffffff', '#ffd1e0'], TOZ = ['#ffffff', '#fff4e0'];

  // İki ağacı dünyanın kendi ponpon ağacı türüyle koy (dunya15.js'in k15Agac'ı)
  nesne('k15Agac', AG1, 720, {renk: 1, boy: .95, sira: 41});
  nesne('k15Agac', AG2, 720, {renk: 3, boy: 1.0, sira: 42});
  const AGACLAR = [];   // yumağın çarpabileceği ağaçlar (kur'da toplanır)

  // ── 1. ipe dolanma: durum ──
  const D = {
    asama: 'bekle',   // bekle → kovala → sarma → dolanmis → cozul → birak → bitti | atlandi
    t: 0, sarma: 0, geri: 0, cozulen: 0, sonDokun: 0, yardim: false, yardimT: null, sevinT: 0, halka: 0,
    yumakX: 0, yumakY: 0, yumakDon: 0, agacVurdu: false, soyledi: false, dugumSoyledi: false,
    atSoyledi: false, atilmadi: 0, atYardim: false, havT: 3, zincir: false, zincirT: 0, kendi: false
  };
  // Düğümler: iki gövde düğümü alt kolda (Feza'nın gövde hizası), hava düğümü üst kolda (kafayla zıplanır)
  function dugumYap(kol, x, y, hava, faz) { return {kol, x, y, hava, faz, coz: 0, cozuk: false, gx: x, gy: y, yay: 0, yayT: 0}; }
  const DUGUM = [dugumYap(0, BX - 240, 668, false, 0), dugumYap(0, BX - 180, 686, false, 2.1), dugumYap(1, BX - 132, 602, true, 4.2)];
  // İp kolları: 0 alt (ağaç → iki gövde düğümü → Bilbo'nun karnı), 1 üst (ağacın yukarısı → hava düğümü → sırtı), 2 sağ (Bilbo → sağ ağaç)
  const KOL = [{ax: TX1 + 6, ay: 652, sark: 9}, {ax: TX1 + 4, ay: 586, sark: 7}, {ax: TX2 - 6, ay: 648, sark: 13}];
  const KOLYAY = [0, 0, 0];   // düğüm çözülünce kolun yaylanması (0..1)

  // ── 2. yumaklar ──
  // durum: gizli | arka | yerde | bekliyor (indi, Bilbo'yu bekliyor) | ucuyor | tutuluyor | yakalaniyor | agizda | kafada | yok
  const IZ_N = 20;   // açılan ip izinin en çok nokta sayısı
  function yumakYap(renk, x, durum, faz, tohum) {
    return { renk, x, y: ZEMIN - YR, durum, id: -1, x0: 0, y0: 0, xL: 0, minX: 46, ut: 0, us: 1, tepe: 160, don: 0, sek: 0, sekN: 0,
      faz, tohum, donus: false, tutT: 0, bx: 0, by: 0, sonX: 0, sonT: 0, vx: 0, ez: 0, ezV: 0, hop: 0, hopV: 0, oncekiArka: false, agac: 0,
      iz: new Float32Array(IZ_N * 2), izS: 0, izN: 0, izT: 0, cols: ['#ffffff', renk], tm: {n: 0, t: -9} };
  }
  const YUMAK = YUMAK_RENK.map((r, i) => yumakYap(r, nxB(800 + i * 4), 'arka', i * 1.7, i));
  const PEMBE = yumakYap(IP_RENK, PEMBE_X, 'gizli', 5.1, 2);   // ipten sarılan yumak: kurtulunca yola bırakılır
  YUMAK.push(PEMBE);

  // ── Bilbo'nun oyun durumu ──
  // serbest | kovala | kapis | kafa | kay | kap | dolan | daire | terlik | getir | cekis | popo | sevin | kac | zoom | davet | kisa
  const G = { d: 'serbest', yumak: null, t: 0, faz: 0, atis: 0, varyant: 'kapis', yakaldi: false, h: 58, yerden: false,
    cek: 0, tug: 0, bazX: 0, getirSay: 0, seri: 0, sonBirak: -99, zoomI: 0, bosT: 0, davet: 0, koklaT: 0, cesit: 0,
    havT: 2, durT: 0, terlikOldu: false, terlikT: 0, tasi: null, zayif: 0, guclu: false, cekSoyledi: false, cx: 0, kisaN: 0 };
  const VARYANT = ['kapis', 'kafa', 'kay', 'dolan', 'terlik', 'daire'];   // sırayla (ilk seferde en komiği); terlik yalnız bir kez
  // Yatay hareket: devraldığımda Bilbo'yu ben yürütürüm (YUN15.sonra'da, bilbo15'in adımından SONRA yazılır)
  const KOS = { x: 0, v: 0, hedef: 0, vmax: 380 };
  // Çizim durumu: takla/yuvarlanma dönüşü, gövde halkaları, terlik
  const CZ = { don: 0, halka: 0, halkaRenk: IP_RENK };
  const TER = { aktif: false, t: 0, x0: 0, y0: 0, x: 0, y: 0, don: 0 };   // Babaanne'ye uçan terlik
  const TM = { n: 0, t: -9 };   // Bilbo'ya dokunma tepki merdiveni
  let saat = 0, istPoz = null, bak = 0, cizGeldi = false, cizB = null;

  // ── yardımcılar ──
  const bilbo = () => window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15 : null;
  const babaanne = () => window.BABAANNE15 || null;
  const benim = B => !!B && B.st.sahip === KIM;
  const yeni = B => !!B && typeof B.govde === 'function';   // cila arayüzü (davet, popo, tasi, zoom, fok, kuyruk_kovala pozları)
  const ESKI_POZ = { davet: 'yat', popo: 'otur', tasi: null, zoom: null, fok: 'kokla', kuyruk_kovala: 'kovala' };
  const pz = (B, ad) => (!ad || yeni(B) || !(ad in ESKI_POZ)) ? ad : ESKI_POZ[ad];
  const vwAl = () => typeof VW === 'number' && VW > 0 ? VW : W / S;
  function soyle(k) {
    try { if (typeof SES !== 'undefined' && SES.soyle && SES.LINES && SES.LINES[k]) SES.soyle(k); } catch (e) { /* ses yoksa sessiz geç */ }
  }
  function mz(ad, o) { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} }
  function parilti(x, y, cols, n) { try { if (typeof burst === 'function') burst(x, y, n || 10, cols, 140, .8, 7); } catch (e) {} }
  function kalpler(x, y) { try { if (typeof burst === 'function') burst(x, y, 6, KALP, 90, 1.0, 8); } catch (e) {} }
  function lifPof(x, y, renk, n, guc) { try { if (window.YD15) YD15.pof(x, y, renk, n, guc); } catch (e) {} }
  const kenar = x => Math.max(ALAN0, Math.min(ALAN1, x));
  const ekranda = (x, pay) => x > cam.x + pay && x < cam.x + vwAl() - pay;
  const yumusak = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  function renkEkle(r) {
    if (typeof V15 === 'undefined' || !V15) return;
    V15.renkler = V15.renkler || [];
    if (V15.renkler.indexOf(r) < 0 && V15.renkler.length < 6) V15.renkler.push(r);
  }
  // Bilbo'yu devral / bırak. Başka bir durak tutuyorsa karışmaz.
  function devral(B) {
    if (!B) return false;
    if (B.st.sahip === KIM) return true;
    if (B.st.sahip) return false;
    B.devral(KIM, true); KOS.x = KOS.hedef = B.st.x; KOS.v = 0; istPoz = null; bak = 0;
    return true;
  }
  function birak(B) {
    if (!benim(B)) return;
    B.poz(null); B.tasi(null); B.st.y = ZEMIN; CZ.don = 0; CZ.halka = 0; G.tasi = null;
    B.birak(KIM);
  }
  function kos(x, vmax) { KOS.hedef = x; KOS.vmax = vmax || 380; }
  function dur() { KOS.hedef = KOS.x; }
  // Ağızda taşınan: 'yumak' | 'terlik' | null (eski Bilbo terliği çizemez → bu dosya çizer)
  function tasi(B, tur, renk) {
    G.tasi = tur || null;
    if (!tur) B.tasi(null);
    else if (tur === 'yumak') B.tasi(renk);
    else if (yeni(B)) { try { B.tasi({tur, renk}); } catch (e) { B.tasi(null); } }
    else B.tasi(null);
  }
  const NK = { x: 0, y: 0 };
  function agizN(B) {   // ağzın dünya noktası (bilbo15 yayınlıyorsa onun son çizimi)
    const N = window.BILBO15_NOKTA, st = B.st;
    if (N && Number.isFinite(N.agizX) && Math.abs(N.agizX - st.x) < 90 && !CZ.don) { NK.x = N.agizX; NK.y = N.agizY; return NK; }
    NK.x = st.x + (st.yon || 1) * AGIZ_X; NK.y = st.y + AGIZ_Y; return NK;
  }
  function kafaN(B) {   // başının üstüne konan yumağın merkezi
    const N = window.BILBO15_NOKTA, st = B.st;
    if (N && Number.isFinite(N.basX) && Math.abs(N.basX - st.x) < 90) { NK.x = N.basX; NK.y = N.basY - 10 - YR * .72; return NK; }
    NK.x = st.x + (st.yon || 1) * KAFA_X; NK.y = st.y + KAFA_Y; return NK;
  }
  const GV = { x: 0, y: 0, rx: 21, ry: 13, yon: 1 };
  function govde(B) {   // gövde elipsi (ip halkaları için); BILBO15.govde() yoksa yaklaşık
    if (typeof B.govde === 'function') {
      try { const q = B.govde(); if (q && Number.isFinite(q.x) && Number.isFinite(q.y)) { GV.x = q.x; GV.y = q.y; GV.rx = q.rx || 21; GV.ry = q.ry || 13; GV.yon = q.yon || B.st.yon || 1; return GV; } } catch (e) {}
    }
    GV.x = B.st.x - (B.st.yon || 1) * 2; GV.y = B.st.y - 27; GV.rx = 21; GV.ry = 13; GV.yon = B.st.yon || 1;
    return GV;
  }
  const PAL_YEDEK = new Map();
  function palet(renk) {
    if (window.YD15 && YD15.palet) { try { return YD15.palet(renk); } catch (e) {} }
    let p = PAL_YEDEK.get(renk);
    if (!p) { p = { a: renk, o: renk, k: renk, g: '#8a4a62', l: '#fff6fa' }; PAL_YEDEK.set(renk, p); }
    return p;
  }
  function desen(renk) { try { return window.YD15 && YD15.ipDesen ? YD15.ipDesen(g, renk) : null; } catch (e) { return null; } }
  const T0 = () => { g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };

  // ══════════ 1. ipe dolanma ══════════
  const ipteMi = () => D.asama === 'kovala' || D.asama === 'sarma' || D.asama === 'dolanmis' || D.asama === 'cozul' || D.asama === 'birak';
  function enYakinDugum(x) {
    let en = null;
    for (const d of DUGUM) if (!d.cozuk && (!en || Math.abs(d.x - x) < Math.abs(en.x - x))) en = d;
    return en;
  }
  function dolanmaAdim(dt, B) {
    // düğümlerin yayları ("pıt" yaylanması) ve hafif salınımı
    for (const d of DUGUM) {
      if (d.yay > 0) { d.yayT += dt; d.yay = Math.max(0, d.yay - dt * 1.5); }
      d.gx = d.x; d.gy = d.y + Math.sin(saat * 2.2 + d.faz) * 1.5 - Math.sin(d.yayT * 26) * d.yay * 14;
      if (d.cozuk && d.coz < 1) d.coz = Math.min(1, d.coz + dt * 2.4);
    }
    for (let k = 0; k < 3; k++) if (KOLYAY[k] > 0) KOLYAY[k] = Math.max(0, KOLYAY[k] - dt * 1.4);
    if (D.asama === 'bekle') {
      if (P.x > BX - 200) { D.asama = 'atlandi'; PEMBE.durum = 'arka'; PEMBE.x = TX2 + 150; return; }   // ?b15x ile ileriden başlandıysa
      if (B && (P.x > TX1 - 640 || B.st.x > TX1 - 300) && devral(B)) {
        D.asama = 'kovala'; D.t = 0; D.yumakX = Math.max(B.st.x + 60, TX1 - 200); D.yumakY = ZEMIN - YR;
      }
      return;
    }
    if (D.asama === 'kovala') {
      D.t += dt;
      // pembe yumak ileri yuvarlanır (ipi arkasında), sağ ağaca "tok" diye çarpıp dibinde durur; Bilbo peşinden
      if (D.yumakX < PEMBE_X) {
        const v = 340 * Math.min(1, (PEMBE_X - D.yumakX) / 120 + .25);
        D.yumakX = Math.min(PEMBE_X, D.yumakX + v * dt); D.yumakDon += v * dt / YR; mz('yuvarla', {h: .8});
        if (!D.agacVurdu && D.yumakX > TX2 - 30) { D.agacVurdu = true; agacSalla(TX2); }
      }
      if (!B || !devral(B)) return;
      istPoz = null; kos(Math.min(BX, P.x + ONDE), 440);
      if (Math.abs(KOS.v) < 25 && KOS.x < BX - 20) {   // Feza uzakta duruyorsa: dönüp ona bakar, "hadi!" diye havlar
        bak = -1; D.havT -= dt; if (D.havT < 0) { D.havT = 3; mz('hav', {kez: 1}); }
      } else bak = 0;
      if (Math.abs(KOS.x - BX) < 8 || (D.t > 12 && Math.abs(KOS.x - BX) < 60)) { D.asama = 'sarma'; D.sarma = 0; D.t = 0; mz('vizz', {h: .3}); }
      return;
    }
    if (D.asama === 'sarma' || D.asama === 'dolanmis') {
      if (!B || !devral(B)) return;
      istPoz = 'otur'; bak = -1; kos(BX, 200);   // ipe sarılı oturur, Feza'ya bakar
      if (D.asama === 'sarma') {
        D.sarma = Math.min(1, D.sarma + dt / .38); D.halka = D.sarma * 3;
        if (D.sarma >= 1) { D.asama = 'dolanmis'; D.sonDokun = 0; D.t = 0; D.havT = 2.2; mz('pit', {n: 1}); mz('boing', {g: .3}); }
        return;
      }
      D.t += dt; D.sonDokun += dt;
      if (!D.soyledi && Math.abs(P.x - BX) < 700) { D.soyledi = true; soyle('p_yn_bilbo_coz'); }
      if (!D.dugumSoyledi && D.cozulen === 0 && D.sonDokun > 6 && Math.abs(P.vx || 0) < 40 && Math.abs(P.x - BX) < 700) { D.dugumSoyledi = true; soyle('p_yn_bilbo_dugum'); }
      // yürüyerek çözme: gövde düğümüne Feza'nın gövdesi değince (ya da Feza yanından geçince), hava düğümüne başı değince "pıt"
      for (const d of DUGUM) {
        if (d.cozuk) continue;
        const ust = P.y - 84;
        if (!d.hava && P.x > d.x - 24 && d.gy > ust - 6) coz(d, false);
        else if (d.hava && Math.abs(P.x - d.x) < 26 && ust < d.gy + 14 && P.y > d.gy - 20) coz(d, false);
      }
      // Feza 104 birime gelince kalanlar .15 sn arayla zincirleme kendiliğinden çözülür (çocuk görür); 45 sn hiç ilerleme yoksa da
      if (!D.zincir && D.cozulen < 3 && (BX - P.x < 104 || D.sonDokun > 45)) { D.zincir = true; D.zincirT = 0; D.kendi = D.sonDokun > 45; }
      if (D.zincir && D.asama === 'dolanmis') {
        D.zincirT -= dt;
        if (D.zincirT <= 0) { const en = enYakinDugum(P.x); if (en) coz(en, false); D.zincirT = .15; }
        if (D.asama !== 'dolanmis') return;
      }
      // boşluk kalmasın: ara sıra havlar ("kurtarın beni!" ama neşeli), düğümler kıpırdar
      D.havT -= dt;
      if (D.havT < 0 && Math.abs(P.x - BX) < 700) {
        D.havT = 3.2 + (D.t * 3.7 % 1.5); mz('hav', {kez: 1});
        for (const d of DUGUM) if (!d.cozuk) { d.yay = Math.max(d.yay, .45); d.yayT = 0; }
        parilti(BX - 40, ZEMIN - 72, TOZ, 3);
      }
      // Yardım: 20 sn hiç ilerleme yoksa Babaanne (ekrandaysa) işaret edip bir düğümü çözer (bir kez)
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
          const en = enYakinDugum(ba && ba.st && Number.isFinite(ba.st.x) ? ba.st.x : P.x);
          if (en) coz(en, true);
          try { if (ba && ba.poz) ba.poz('alkis', 1.3); } catch (e) {}
        }
      }
      return;
    }
    if (D.asama === 'cozul') {
      // topaç gibi döner (≈ 2 tur); ipler ağaçlardan çözülüp ona doğru sarılır, pembe yumak ipini sararak ağzına yuvarlanır
      D.t += dt; D.geri = Math.min(1, D.t / 1.25); D.halka = 3 * (1 - yumusak(D.geri));
      const e = yumusak(D.geri);
      if (B && devral(B)) {
        istPoz = pz(B, 'kuyruk_kovala'); bak = 0;
        kos(Math.max(KOS.hedef, P.x + 150), 300);   // Feza yürüyorsa dönerek öne açılır
        const ag = agizN(B);
        D.yumakX = PEMBE_X + (ag.x - PEMBE_X) * e; D.yumakY = (ZEMIN - YR) + (ag.y - (ZEMIN - YR)) * yumusak((D.geri - .7) / .3) - Math.sin(Math.min(1, D.geri / .7) * Math.PI * 3) * 6 * (1 - D.geri);
        D.yumakDon -= dt * 14;
        if (D.geri > .2 && D.t - dt <= .25) mz('vizz', {h: .6});
      }
      if (D.t >= 1.5) {
        D.asama = 'birak'; D.t = 0; D.sevinT = 0; D.halka = 0;
        if (B && benim(B)) { tasi(B, 'yumak', IP_RENK); PEMBE.durum = 'agizda'; }
        else { PEMBE.durum = 'yerde'; PEMBE.x = kenar(Math.max(P.x + 110, D.yumakX)); PEMBE.y = ZEMIN - YR; }
        lifPof(D.yumakX, D.yumakY, IP_RENK, 5, .8); mz('pof', {n: 4});
      }
      return;
    }
    if (D.asama === 'birak') {
      // ağzındaki yumağı yolun üstüne (Feza+110) bırakır, "oynayalım mı?" diye davet eder
      D.t += dt;
      if (!B || !devral(B)) { D.asama = 'bitti'; if (PEMBE.durum === 'agizda') birakYumak(PEMBE, P.x + 110); return; }
      const yuruyor = (P.vx || 0) > 60;
      if (D.sevinT <= 0) {
        const hx = P.x + 110 + AGIZ_X;
        istPoz = pz(B, 'tasi'); bak = 0; kos(hx, 330);
        const ag = agizN(B);
        if ((yuruyor && ag.x > P.x + 96 && B.st.x > P.x + 118) || (Math.abs(KOS.x - hx) < 10 && Math.abs(KOS.v) < 60) || D.t > 5) {
          bak = -1; B.st.yon = -1;
          tasi(B, null); birakYumak(PEMBE, Math.max(P.x + 110, Math.min(yuruyor ? ag.x : P.x + 110, P.x + 240)));
          D.sevinT = .001; mz('pof', {n: 3});
          if (yuruyor) kos(P.x + 230, 400);
        }
      } else {
        D.sevinT += dt;
        if (yuruyor) { istPoz = null; bak = 0; kos(Math.max(KOS.hedef, P.x + 200), 400); }
        else { istPoz = pz(B, 'davet'); bak = -1; dur(); }   // popo havada, kuyruk fırıl fırıl
        if (D.sevinT > .3 && D.sevinT - dt <= .3) { mz('hav', {kez: 2}); kalpler(B.st.x - 20, ZEMIN - 80); }
        // yumak atıldı/tekmelendi ya da davet bitti → oyun başlar
        if (D.sevinT > 1.4 || PEMBE.durum === 'ucuyor' || PEMBE.durum === 'tutuluyor') { D.asama = 'bitti'; G.d = 'serbest'; G.bosT = 0; istPoz = null; }
      }
    }
  }
  function coz(d, babaanneden) {
    if (d.cozuk) return;
    d.cozuk = true; d.coz = 0; d.yay = 1; d.yayT = 0; D.cozulen++; D.sonDokun = 0;
    for (const e of DUGUM) if (e !== d && e.kol === d.kol) { e.yay = Math.max(e.yay, .55); e.yayT = 0; }   // aynı kol da yaylanır
    KOLYAY[d.kol] = 1;
    parilti(d.gx, d.gy, babaanneden ? PIT_B : PIT, 10);
    lifPof(d.gx, d.gy, IP_RENK, 5, .8);
    mz('pit', {n: 1 + D.cozulen * 2}); mz('boing', {g: .2 + D.cozulen * .12});   // her düğümde nota yükselir
    if (D.cozulen >= 3) kurtul();
  }
  function kurtul() {
    D.asama = 'cozul'; D.t = 0; D.geri = 0; D.zincir = false;
    D.yumakX = PEMBE_X; D.yumakY = ZEMIN - YR;
    parilti(BX, ZEMIN - 50, PIT_K, 14);
    lifPof(TX1, 620, IP_RENK, 4, .6); lifPof(TX2, 648, IP_RENK, 3, .6);
    soyle('p_yn_bilbo_sevinc');
    if (!D.kendi && !D.yardim) { try { if (typeof window.YN15ovgu === 'function') window.YN15ovgu(); } catch (e) {} }
    mz('hav', {kez: 2}); mz('vuu', {g: .6});
  }

  // ══════════ 2. yumaklar ══════════
  function birakYumak(y, x) {   // yola bırak (iki küçük sekme)
    y.durum = 'yerde'; y.x = kenar(x); y.y = ZEMIN - YR; y.sek = .62; y.sekN = 0; y.ezV -= 4; y.donus = false; y.id = -1;
  }
  function izSifirla(y) { y.izS = 0; y.izN = 0; y.izT = 0; }
  function izNokta(y, x, yy) {
    let k;
    if (y.izN < IZ_N) { k = (y.izS + y.izN) % IZ_N; y.izN++; } else { k = y.izS; y.izS = (y.izS + 1) % IZ_N; }
    y.iz[k * 2] = x; y.iz[k * 2 + 1] = yy;
  }
  function izAdim(y, dt) {
    if (y.durum === 'ucuyor') { y.izT += dt; if (y.izT >= .045) { y.izT = 0; izNokta(y, y.x, y.y + YR * .4); } }
    else if (y.izN > 0) {   // indi: açılan ip yumağa geri sarılır (yumak sararken döner)
      y.izT += dt;
      while (y.izT >= .03 && y.izN > 0) { y.izT -= .03; y.izS = (y.izS + 1) % IZ_N; y.izN--; }
      if (y.durum === 'yerde' || y.durum === 'bekliyor') y.don -= dt * 7;
    }
  }
  function agacSalla(x) {   // dünyanın ponpon ağacı silkinir ve 1–2 ponpon döker (dunya15'in kendi dokunma tepkisi)
    for (const o of AGACLAR) {
      if (Math.abs(o.x - x) > 60) continue;
      try { if (typeof YUN15.dunyaDokun === 'function') YUN15.dunyaDokun(o.x, o.y - 250 * (o.boy || 1)); else { o.salla = 1; o.sallaT = 0; } } catch (e) {}
      return;
    }
  }
  function agacVur(y) {
    for (let i = 0; i < AGACLAR.length; i++) {
      const o = AGACLAR[i], bit = 1 << i;
      if ((y.agac & bit) || Math.abs(y.x - o.x) > YR + 16) continue;
      y.agac |= bit; agacSalla(o.x); lifPof(o.x, y.y, y.renk, 3, .6);
    }
  }
  // Atış: yumak hep SAĞA fırlar. mesafe 150–450 (savurma hızı); düşeceği yer ALAN1'e ve ekranın sağ kenarına kenetli,
  // fazla güç yüksekliğe gider (kuvvetli atış göğe yükselip kenara düşer). Tekme: yerden alçak yay.
  function atKur(y, mesafe, tekme) {
    mesafe = Math.max(150, Math.min(450, mesafe));
    y.x0 = tekme ? y.x : P.x + 46; y.y0 = tekme ? y.y : P.y - 46; y.minX = tekme ? YR + 8 : 46;
    const sag = Math.min(ALAN1, cam.x + vwAl() - 40);
    y.xL = Math.max(P.x + 140, Math.min(sag, P.x + 40 + mesafe));
    const m = Math.max(40, y.xL - y.x0);
    if (tekme) { y.us = .36 + m / 700; y.tepe = 36 + m * .16; } else { y.us = .48 + m / 520; y.tepe = 60 + mesafe * .44; }
    y.durum = 'ucuyor'; y.donus = false; y.ut = 0; y.sek = 0; y.agac = 0; y.id = -1;
    izSifirla(y); izNokta(y, y.x0, y.y0 + YR * .4);
    D.atilmadi = 0; G.bosT = 0; G.davet = 0;
  }
  function tekme(y) {
    atKur(y, 210 + Math.max(0, P.vx || 0) * .55, true);
    y.ezV -= 5; mz('pof', {n: 4}); lifPof(y.x - 10, ZEMIN - 8, y.renk, 4, .8);
  }
  function yumakAdim(dt) {
    for (const y of YUMAK) {
      y.ezV += (-240 * y.ez - 14 * y.ezV) * dt; y.ez += y.ezV * dt;   // ezilme yayı (§C1.8)
      if (y.hop > 0 || y.hopV > 0) { y.hopV -= 1100 * dt; y.hop += y.hopV * dt; if (y.hop <= 0) { y.hop = 0; y.hopV = 0; } }
      izAdim(y, dt);
      if (y.durum === 'ucuyor') {
        y.ut += dt / y.us;
        const u = Math.min(1, y.ut);
        y.x = Math.max(y.x0 + (y.xL - y.x0) * u, P.x + y.minX);   // Feza koşsa da yumak hep elinin sağında
        y.y = y.y0 + ((ZEMIN - YR) - y.y0) * u - Math.sin(u * Math.PI) * y.tepe;
        y.don += dt * 9;
        agacVur(y);
        if (u >= 1) {
          y.durum = y.donus ? 'yerde' : 'bekliyor'; y.donus = false; y.sek = .62; y.sekN = 0; y.y = ZEMIN - YR; y.ezV -= 7;
          parilti(y.x, ZEMIN - 6, y.cols, 5); lifPof(y.x, ZEMIN - 6, y.renk, 4, .7); mz('pof', {n: 3});
        }
      } else if (y.durum === 'tutuluyor') {
        // parmak kalkışı kaçarsa (ör. parmak ekrandan çıktı) yumak takılı kalmasın: 4 sn sonra yerine döner
        y.tutT += dt;
        if (y.tutT > 4) { y.durum = y.oncekiArka ? 'arka' : 'yerde'; y.id = -1; }
      } else if (y.durum === 'bekliyor' || y.durum === 'yerde') {
        const dx = y.x - P.x;
        // yürüyen Feza ayağıyla değince tekmeler (yumak oyunu yürüyerek de oynanır)
        if (P.ground && !P.ucus && (P.vx || 0) > 40 && dx > -8 && dx < YR + 18) { tekme(y); continue; }
        if (dx < -20) { arkayaCek(y); continue; }   // Feza üstünden zıplayıp geçti: yolda kalmaz
        if (y.sek > 0) {   // iki sekme: önce yüksek, sonra alçak; her değişte ezilir
          y.sek = Math.max(0, y.sek - dt);
          const f = 1 - y.sek / .62, ph = f * 2, n = ph < 1 ? 0 : 1, k = ph - n;
          if (n !== y.sekN) { y.sekN = n; y.ezV -= 5; mz('pof', {n: 2}); }
          y.y = ZEMIN - YR - Math.sin(k * Math.PI) * (n === 0 ? 26 : 9);
          y.x = kenar(y.x + 70 * (1 - f) * dt); y.don += dt * 6 * (1 - f);
          agacVur(y);
          if (y.sek === 0) { y.y = ZEMIN - YR; y.ezV -= 3; }
        } else y.y = ZEMIN - YR;
      }
    }
  }
  // Feza'nın gerisinde kalan yumak arka katmana çekilir: durağın ilerisinde (Feza+300…) yeniden belirir; yer yoksa küçük bir pof'la kaybolur
  function arkayaCek(y) {
    parilti(y.x, y.y - 6, y.cols, 6); mz('pof', {n: 4});
    const i = YUMAK.indexOf(y), nx = P.x + 300 + i * 46;
    if (nx < ALAN1) { y.durum = 'arka'; y.x = nx; y.ezV -= 4; } else y.durum = 'yok';
    y.sek = 0; y.donus = false; izSifirla(y);
    if (G.yumak === y && G.d === 'kovala') serbest();
  }
  const ARKA_Y = ZEMIN - YR * .8 - 20;   // arka katmandaki yumağın merkezi (tabanı ~20 birim yukarıda, %80 boy)
  function etkinVar() {   // yolda / ağızda / havada bir yumak var mı?
    for (const q of YUMAK) {
      const d = q.durum;
      if (d === 'ucuyor' || d === 'bekliyor' || d === 'agizda' || d === 'kafada' || d === 'yakalaniyor' || d === 'yerde' || (d === 'tutuluyor' && !q.oncekiArka)) return true;
    }
    return false;
  }
  function yerdeYumak() {   // Feza'nın önünde atılmayı bekleyen yumak
    for (const q of YUMAK) if (q.durum === 'yerde' && q.x > P.x && q.x < P.x + 320) return q;
    return null;
  }

  // ══════════ 3. Bilbo'nun yumak oyunu ══════════
  function serbest() { G.d = 'serbest'; G.yumak = null; G.t = 0; G.koklaT = 0; CZ.don = 0; if (!ipteMi()) CZ.halka = 0; }
  function siradaki() { const v = VARYANT[G.atis % VARYANT.length]; return v === 'terlik' && G.terlikOldu ? 'kapis' : v; }
  function getirBasla() { G.d = 'getir'; G.t = 0; CZ.don = 0; }
  function kap(B, y) { y.durum = 'agizda'; tasi(B, 'yumak', y.renk); const ag = agizN(B); parilti(ag.x, ag.y, y.cols, 6); mz('pof', {n: 5}); }
  function yakalaBasla(B, y, havada, yon) {
    const v = G.varyant, st = B.st;
    G.t = 0; G.faz = 0; G.yakaldi = false; G.koklaT = 0; bak = yon; st.yon = yon;
    G.atis++;
    if (v === 'terlik') {   // 5. atış: yumağı koklar, "bu değil!" deyip terlik getirmeye koşar (yumak yolda kalır)
      if (y.durum === 'ucuyor') y.donus = true; else y.durum = 'yerde';
      G.d = 'terlik'; G.yumak = null; dur(); return;
    }
    if (v === 'kay') {   // ıskalar, karnının üstünde kayar
      G.d = 'kay'; KOS.v = yon * 330; kos(st.x + yon * 120, 330); mz('kay', {sn: .8}); return;
    }
    if (v === 'kafa') {   // yumak başına konar (yerdeyse burnuyla fırlatır)
      G.d = 'kafa'; G.yerden = y.durum !== 'ucuyor'; y.durum = 'yakalaniyor'; y.x0 = y.x; y.y0 = y.y; dur(); return;
    }
    if (v === 'dolan') { kap(B, y); G.d = 'dolan'; G.cx = Math.max(P.x + ARA + 20, st.x + 70); CZ.halkaRenk = y.renk; mz('vizz', {h: .5}); return; }
    if (v === 'daire') { kap(B, y); G.d = 'daire'; G.cx = Math.max(st.x, P.x + ARA + 62 + 24); mz('zip', {g: .5}); return; }
    // 'kapis': havada kapış + takla (yerdeyse üstüne atlayıp kapar)
    G.d = 'kapis'; G.h = havada ? 64 : 44; y.durum = 'yakalaniyor'; dur(); mz('zip', {g: havada ? .9 : .5});
  }
  function getirSayac(y) {   // bir getiriş tamamlandı (bırakma ya da yola koyma)
    G.getirSay++;
    if (G.getirSay === 1) { renkEkle(y.renk); soyle('p_yn_bilbo_getir'); }
    G.seri = (saat - G.sonBirak < 14) ? G.seri + 1 : 1; G.sonBirak = saat;
  }
  function birakCekis(B, y) {   // çekiştirme bitti: yumak Feza'nın önüne sekerek düşer
    tasi(B, null);
    if (y) {
      const ag = agizN(B);
      y.durum = 'ucuyor'; y.donus = true; y.x0 = ag.x; y.y0 = ag.y; y.minX = 46; y.agac = 0;
      y.xL = kenar(Math.max(P.x + 70, ag.x - 40)); y.ut = 0; y.us = .42; y.tepe = 30; y.sek = 0; izSifirla(y);
      getirSayac(y);
    }
    G.t = 0;
    if (G.cek >= 3) { G.d = 'popo'; mz('boing', {g: .35}); mz('kikir'); }        // popo üstü oturur, dili dışarıda
    else if (G.seri >= 3) { G.seri = 0; G.d = 'zoom'; G.zoomI = 0; mz('hav', {kez: 2}); }   // art arda üç: koşturmaca
    else { G.d = 'sevin'; G.cesit = (G.cesit + 1) % 3; }
  }
  function yolaBirak(B, y) {   // yürüyen çocuk: yumağı ayağının önüne (yola) bırakır, öne hoplar → Feza tekmeler
    if (y && y.durum === 'agizda') { tasi(B, null); birakYumak(y, Math.max(P.x + 50, agizN(B).x)); getirSayac(y); }
    else if (G.tasi === 'terlik') terlikAt(B);
    G.d = 'kac'; G.t = 0; G.yumak = null; kos(P.x + 200, 420); mz('hav', {kez: 1});
  }
  function terlikGeldi() {
    soyle('p_yn_bilbo_terlik'); mz('hav', {kez: 1});
    const ba = babaanne(); try { if (ba && ba.poz) ba.poz('sasir', 1.2); } catch (e) {}
    G.terlikT = 0;
  }
  function terlikAt(B) {   // terlik yay çizerek Feza'nın üstünden Babaanne'ye uçar
    const ag = agizN(B);
    tasi(B, null); G.terlikOldu = true;
    TER.aktif = true; TER.t = 0; TER.x0 = ag.x; TER.y0 = ag.y; TER.x = ag.x; TER.y = ag.y; TER.don = 0;
    mz('vuu', {g: .4});
  }
  function bilboOyunAdim(dt, B) {
    if (!B) { G.d = 'serbest'; return; }
    if (ipteMi() || D.asama === 'bekle') return;   // önce ipten kurtulsun
    const st = B.st, y = G.yumak, fv = P.vx || 0;
    const uzak = P.x < ALAN0 - 400 || P.x > ALAN1 + 300;
    if (uzak) {   // Feza duraktan uzaklaştı: ağzındakini bırakır, eşliğe döner
      if (benim(B)) {
        if (y && (y.durum === 'agizda' || y.durum === 'kafada' || y.durum === 'yakalaniyor')) birakYumak(y, st.x);
        if (G.tasi === 'terlik') terlikAt(B);
        serbest(); birak(B);
      }
      return;
    }
    if (!devral(B)) return;   // başka bir durak tutuyor
    G.t += dt;
    const dx = st.x - P.x, yuruyor = fv > 60;
    if (G.d === 'serbest' || G.d === 'kac' || G.d === 'getir' || G.d === 'kovala' || G.d === 'cekis') st.y = ZEMIN;   // zıplamasız evreler
    if (G.d === 'serbest') {
      for (const q of YUMAK) if ((q.durum === 'ucuyor' && !q.donus) || q.durum === 'bekliyor') {   // atılan yumağın peşine
        G.d = 'kovala'; G.yumak = q; G.t = 0; G.varyant = siradaki(); mz('hav', {kez: 1}); return;
      }
      const bekleyen = yerdeYumak();
      if (bekleyen && Math.abs(fv) < 40) {
        // Feza'nın önünde atılmayı bekleyen yumak: yanına gelir, davet pozunda bekler, ara sıra havlar
        kos(Math.max(bekleyen.x + 90, P.x + 170), 260);
        if (Math.abs(KOS.v) < 30) { istPoz = pz(B, 'davet'); bak = -1; } else { istPoz = null; bak = 0; }
        G.havT -= dt; if (G.havT < 0) { G.havT = 3.4; mz('hav', {kez: 1}); }
        G.durT = 0;
      } else {
        // durak boyunca Feza'nın önünde (sağında) eşlik eder: çok yaklaşırsa öne açılır, çok uzaklaşırsa yanına döner
        if (dx < 112) kos(P.x + 160, 380); else if (dx > 245) kos(P.x + 190, 380);
        if (Math.abs(KOS.v) < 30) { G.durT += dt; bak = -1; istPoz = G.durT > 1.6 ? 'otur' : null; } else { G.durT = 0; bak = 0; istPoz = null; }
      }
      // Davet: Feza 4 sn hiç atmazsa ya da hiç oynamadan yumakların yanından geçerse, Bilbo arkadaki bir yumağı ağzına alıp
      // Feza'nın önüne getirir (en çok 3 kez; Feza atınca yeniden açılır)
      const fezaYuruyor = Math.abs(fv) > 60;
      G.bosT = fezaYuruyor ? G.bosT + dt * .5 : G.bosT + dt;
      const gecerken = fezaYuruyor && G.getirSay === 0 && G.davet === 0 && P.x > YUMAK[0].x - 120;
      if (G.davet < 3 && (G.bosT > 4 || gecerken) && !etkinVar()) {
        let en = null;
        for (const q of YUMAK) if (q.durum === 'arka' && q.x - P.x > 130 && q.x - P.x < 300 && (!en || Math.abs(q.x - P.x) < Math.abs(en.x - P.x))) en = q;
        if (en) { G.d = 'davet'; G.yumak = en; G.t = 0; G.davet++; G.bosT = 0; G.koklaT = 0; }
      }
      return;
    }
    if (G.d === 'kisa') { kisaAdim(dt, B); return; }
    if (G.d === 'davet') {
      // arkadaki yumağa koşar, burnuyla kokla-kap, sonra getir akışına geçer
      if (!y || y.durum !== 'arka') { serbest(); return; }
      const yon = Math.sign(y.x - st.x) || 1;
      if (!G.koklaT && G.t < 3.5 && Math.abs(st.x + yon * AGIZ_X - y.x) > 16) { istPoz = null; bak = 0; kos(Math.max(P.x + ARA + 6, y.x - yon * (AGIZ_X - 4)), 380); return; }
      if (!G.koklaT) { G.koklaT = .001; dur(); bak = yon; mz('hav', {kez: 1}); }
      G.koklaT += dt; istPoz = 'kokla';
      if (G.koklaT > .6) { G.koklaT = 0; kap(B, y); getirBasla(); }
      return;
    }
    if (G.d === 'kovala') {
      if (!y || (y.durum !== 'ucuyor' && y.durum !== 'bekliyor')) { serbest(); return; }
      const hedef = y.durum === 'ucuyor' ? y.xL : y.x, yon = Math.sign(hedef - st.x) || st.yon || 1;
      const kafa = G.varyant === 'kafa';
      let tgt = hedef - yon * (kafa ? KAFA_X : AGIZ_X - 4);
      if (tgt < P.x + ARA + 6) tgt = P.x + ARA + 6;   // hep Feza'nın sağında
      istPoz = null; bak = 0; kos(tgt, 440);
      const ag = agizN(B), uc = kafa ? st.x + yon * KAFA_X : ag.x, yakin = Math.abs(uc - y.x);
      if (G.varyant === 'kay' && yakin < 100 && Math.abs(KOS.v) > 120 && (y.durum !== 'ucuyor' || y.ut > .7)) { yakalaBasla(B, y, false, yon); return; }
      const havada = y.durum === 'ucuyor' && y.ut > .45 && yakin < 70 && y.y > ZEMIN - 170;
      const yerde = y.durum === 'bekliyor' && yakin < 34;
      if (havada || yerde) yakalaBasla(B, y, havada, yon);
      else if (G.t > 9) serbest();   // takılmasın (Feza uzaklaştıysa)
      return;
    }
    if (G.d === 'kapis') {
      // gerçek zıplama: hazırlık (çömel) → yukarı + geriye takla → yaylanarak iniş; yumak ağza çekilir
      const SURE = .8, u = Math.min(1, G.t / SURE);
      const hz = G.t < .08 ? -3 * (G.t / .08) : Math.sin(Math.min(1, (G.t - .08) / (SURE - .08)) * Math.PI) * G.h;
      st.y = ZEMIN - Math.max(-3, hz);
      istPoz = G.t < .08 ? 'dur' : 'yakala'; dur();
      CZ.don = -st.yon * TAU * yumusak((G.t - .16) / .5);
      if (y && !G.yakaldi) {
        const ag = agizN(B), k = Math.min(1, dt * 16);
        y.x += (ag.x - y.x) * k; y.y += (ag.y - y.y) * k; y.don += dt * 8;
        if (G.t > .2) { G.yakaldi = true; kap(B, y); mz('vuu', {g: .5}); }
      }
      if (u >= 1) { st.y = ZEMIN; CZ.don = 0; y && y.durum === 'agizda' ? getirBasla() : serbest(); }
      return;
    }
    if (G.d === 'kafa') {
      if (!y) { serbest(); return; }
      if (G.faz === 0) {   // a) yumak başına konar
        istPoz = G.yerden ? pz(B, 'fok') : 'dur'; dur();
        const kn = kafaN(B), u = Math.min(1, G.t / .42);
        y.x = y.x0 + (kn.x - y.x0) * u; y.y = y.y0 + (kn.y - y.y0) * u - Math.sin(u * Math.PI) * (G.yerden ? 46 : 10); y.don += dt * 6;
        if (u >= 1) { G.faz = 1; G.t = 0; y.durum = 'kafada'; y.ezV -= 7; mz('boing', {g: .5}); mz('kikir'); }
        return;
      }
      if (G.faz === 1) {   // b) "nerede bu?": oturup yukarı bakar; Feza yürüyorsa başında yumakla öne yürür
        if (yuruyor && dx < 210) { istPoz = null; bak = 0; kos(P.x + 200, 320); } else { istPoz = 'otur'; dur(); }
        const kn = kafaN(B);
        y.x = kn.x + Math.sin(saat * 5) * 2; y.y = kn.y - Math.abs(Math.sin(saat * 5)) * 2;
        if (G.t > 1.4) { G.faz = 2; G.t = 0; y.durum = 'yakalaniyor'; y.x0 = y.x; y.y0 = y.y; mz('pof', {n: 2}); }
        return;
      }
      // c) yumak burnundan önüne yuvarlanır, kapar
      istPoz = 'dur'; dur();
      const lx = st.x + st.yon * (AGIZ_X + 14), u = Math.min(1, G.t / .38);
      y.x = y.x0 + (lx - y.x0) * u; y.y = y.y0 + ((ZEMIN - YR) - y.y0) * u - Math.sin(u * Math.PI) * 22; y.don += dt * 9;
      if (u >= 1) { kap(B, y); getirBasla(); }
      return;
    }
    if (G.d === 'kay') {
      // karnının üstünde kayar (hız kendiliğinden söner), silkelenir, sonra koşup kapar
      if (G.t < .8) { istPoz = 'kay'; bak = 0; }
      else if (G.t < 1.4) { istPoz = 'silkelen'; dur(); if (G.t - dt < .8) { mz('pof', {n: 2}); lifPof(st.x, ZEMIN - 12, '#fff4e0', 4, .6); } }
      else { G.d = 'kap'; G.t = 0; G.koklaT = 0; }
      return;
    }
    if (G.d === 'kap') {   // yumağa koşup koklayarak kapar
      if (!y || (y.durum !== 'bekliyor' && y.durum !== 'yerde' && y.durum !== 'ucuyor')) { serbest(); return; }
      const yon = Math.sign(y.x - st.x) || 1;
      if (!G.koklaT) {
        istPoz = null; bak = 0; kos(Math.max(P.x + ARA + 6, y.x - yon * (AGIZ_X - 4)), 400);
        if (y.durum !== 'ucuyor' && Math.abs(agizN(B).x - y.x) < 30 && Math.abs(KOS.v) < 140) { G.koklaT = .001; dur(); bak = yon; }
      } else if (y.durum === 'ucuyor') G.koklaT = 0;   // koklarken Feza tekmeledi: yeniden peşine
      else {
        G.koklaT += dt; istPoz = 'kokla';
        if (G.koklaT > .3) { G.koklaT = 0; kap(B, y); getirBasla(); }
      }
      if (G.t > 6) serbest();
      return;
    }
    if (G.d === 'dolan') {
      // yumağın ipi gövdesine dolanır: bir tam tur yuvarlanır, oturur, silkelenip ipten kendisi kurtulur
      CZ.halkaRenk = y ? y.renk : IP_RENK;
      CZ.halka = Math.min(3, G.t * 6) * (G.t < 1.7 ? 1 : Math.max(0, 1 - (G.t - 1.7) / .25));
      if (G.t < .95) {
        const u = G.t / .95;
        istPoz = 'yat'; bak = 1; CZ.don = TAU * yumusak(u); kos(Math.max(P.x + ARA + 20, G.cx), 140);   // sağa (Feza'dan uzağa) yuvarlanır
        st.y = ZEMIN - Math.sin(u * Math.PI) * 8;
        if (G.t - dt < .45 && G.t >= .45) mz('vizz', {h: .8});
      } else if (G.t < 1.25) { CZ.don = 0; st.y = ZEMIN; istPoz = 'otur'; dur(); }
      else if (G.t < 2.0) {
        istPoz = 'silkelen'; dur();
        if (G.t - dt < 1.7 && G.t >= 1.7) { lifPof(st.x, st.y - 30, CZ.halkaRenk, 8, 1); parilti(st.x, st.y - 30, y ? y.cols : PIT, 6); mz('pof', {n: 5}); }
      } else { CZ.halka = 0; CZ.don = 0; getirBasla(); }
      return;
    }
    if (G.d === 'daire') {
      // Feza'nın sağında küçük daire koşusu (iki tur; en sol noktası Feza+ARA'nın sağında), ağzında yumak
      const R = 62, u = Math.min(1, G.t / 2.4), th = u * 2 * TAU;
      G.cx = Math.max(G.cx, P.x + ARA + R + 24);
      istPoz = pz(B, 'zoom'); bak = 0; kos(G.cx + R * Math.sin(th), 560);
      st.y = ZEMIN - Math.abs(Math.sin(th * 2)) * 4;
      if (u >= 1) { st.y = ZEMIN; getirBasla(); }
      return;
    }
    if (G.d === 'terlik') {
      // yumağı koklar → ekranın sağına koşar → Babaanne'nin terliğiyle döner
      if (G.faz === 0) {
        istPoz = 'kokla'; dur();
        if (G.t > .8 || (yuruyor && dx < 130)) { G.faz = 1; G.t = 0; mz('hav', {kez: 1}); }
      } else if (G.faz === 1) {
        istPoz = pz(B, 'zoom'); bak = 0; kos(cam.x + vwAl() + 90, 460);
        if (st.x > cam.x + vwAl() + 50 || G.t > 2.4) { G.faz = 2; G.t = 0; tasi(B, 'terlik', TERLIK_RENK); }
      } else getirBasla();
      return;
    }
    if (G.d === 'getir') {
      // Feza'nın önüne getirir (Feza'ya dönük, en az 140 birim; Babaanne'nin tarafına asla geçmez)
      const hx = Math.max(P.x + 140, Math.min(KOS.x, P.x + 200));
      kos(hx, 360);
      if (Math.abs(KOS.v) > 30) { istPoz = pz(B, 'tasi'); bak = 0; } else { istPoz = 'dur'; bak = -1; }
      if ((Math.abs(KOS.x - hx) < 10 && Math.abs(KOS.v) < 60) || G.t > 8) {
        dur(); bak = -1; st.yon = -1; G.d = 'cekis'; G.t = 0; G.cek = 0; G.tug = 0; G.bazX = KOS.x;
        if (G.tasi === 'terlik') terlikGeldi();
      }
      return;
    }
    if (G.d === 'cekis') {
      bak = -1;
      if (G.tasi === 'terlik') {   // terlik gösterisi: Babaanne şaşırır, sonra kahkaha; terlik ona uçar
        G.terlikT += dt; istPoz = 'dur'; dur();
        if (G.terlikT > 1.1 && G.terlikT - dt <= 1.1) { const ba = babaanne(); try { if (ba && ba.poz) ba.poz('alkis', 2, KAHKAHA); } catch (e) {} mz('kikir'); }
        if (G.terlikT > 1.8 || (yuruyor && dx < 150)) { terlikAt(B); G.d = 'sevin'; G.t = 0; G.cesit = 1; }
        return;
      }
      if (yuruyor && dx < 150) { yolaBirak(B, y); return; }   // yürüyen çocuk: yola bırakır, öne hoplar
      if (G.bazX - P.x > 232 || G.bazX - P.x < 104) { G.d = 'getir'; G.t = 0; return; }   // Feza geri geri gitti ya da uzaklaştı
      if (!G.cekSoyledi && G.t > .5 && Math.abs(fv) < 30) { G.cekSoyledi = true; soyle('p_yn_bilbo_cek'); }
      if (G.t > 2.4 && G.cek === 0 && G.tug <= 0) { G.cek = .5; G.tug = .8; mz('hav', {kez: 1}); }   // dokunmasa da bir kez kendisi çekiştirir
      if (G.tug > 0) {
        // "vermem!": ip esner, geri geri çeker (popo havada, kuyruk fırıl fırıl)
        G.tug = Math.max(0, G.tug - dt);
        const k = Math.sin((1 - G.tug / .8) * Math.PI);
        KOS.x = KOS.hedef = Math.max(P.x + ARA, G.bazX + k * (10 + G.cek * 5) + Math.sin(saat * 30) * 2 * k); KOS.v = 0;
        istPoz = pz(B, 'davet');
        if (G.tug > .3) mz('vizz', {h: Math.min(1, .3 + G.cek * .22)});
      } else { kos(G.bazX, 200); istPoz = 'dur'; }
      if ((G.cek >= 3 && G.tug <= .2) || G.t > 6.5) birakCekis(B, y);
      return;
    }
    if (G.d === 'popo') {   // popo üstü oturur, dili dışarıda
      istPoz = pz(B, 'popo'); bak = -1; dur();
      if (G.t > 1.4 || (yuruyor && dx < 130)) serbest();
      return;
    }
    if (G.d === 'sevin') {
      // küçük sevinçler: hop-hop / havla / oturup kuyruk
      const c = G.cesit; bak = -1;
      if (yuruyor && dx < 130) { st.y = ZEMIN; serbest(); return; }
      if (c === 0) { const p = (G.t % .45) / .45; st.y = ZEMIN - Math.sin(p * Math.PI) * 20 * (G.t < .9 ? 1 : 0); istPoz = G.t < .9 ? 'zipla' : 'otur'; }
      else if (c === 1) { istPoz = G.t < 1.0 ? 'havla' : 'otur'; if (G.t < dt * 1.5) mz('hav', {kez: 2}); }
      else istPoz = 'otur';
      dur();
      if (G.t > 1.6) { st.y = ZEMIN; serbest(); }
      return;
    }
    if (G.d === 'kac') {   // öne hoplar, sonra serbest
      istPoz = null; bak = 0; kos(Math.max(KOS.hedef, P.x + 180), 420);
      if (G.t > .9 || (dx > 165 && Math.abs(KOS.v - fv) < 80)) serbest();
      return;
    }
    if (G.d === 'zoom') {
      // koşturmaca: Feza'nın önünde ileri-geri tam hız koşar, sonra kocaman zıplar
      if (G.zoomI < 4) {
        const zx = kenar(P.x + ZOOM_X[G.zoomI]);
        istPoz = pz(B, 'zoom'); bak = 0; kos(zx, 460);
        if (Math.abs(KOS.x - zx) < 14) { G.zoomI++; G.t = 0; if (G.zoomI === 2) mz('hav', {kez: 1}); }
        if (G.t > 3) { G.zoomI++; G.t = 0; }
      } else {
        if (G.t < dt * 1.5) { dur(); mz('zip', {g: 1}); }
        bak = -1;
        const u = Math.min(1, G.t / .6);
        st.y = ZEMIN - Math.sin(u * Math.PI) * 50; istPoz = u < 1 ? 'zipla' : 'otur';
        if (G.t > .3 && G.t - dt <= .3) kalpler(st.x, ZEMIN - 90);
        if (G.t > 1.4) { st.y = ZEMIN; serbest(); }
      }
    }
  }
  // Bilbo'ya dokunma tepki merdiveni (4 sn içinde art arda: 1 havla, 2 silkelen, 3 kocaman zıplama, 4 kuyruk kovala, 5 gizli: sırtüstü)
  const KISA = [null, ['havla', .9], ['silkelen', .9], ['zipla', .7], ['kuyruk_kovala', 1.6], ['karin', 1.8]];
  function bilboTepki(B) {
    if (saat - TM.t < 4) TM.n++; else TM.n = 1;
    TM.t = saat;
    if (ipteMi()) {   // ipteyken: havlar, düğümler kıpırdar
      mz('hav', {kez: 1}); for (const d of DUGUM) if (!d.cozuk) { d.yay = Math.max(d.yay, .6); d.yayT = 0; }
      return;
    }
    if (G.d !== 'serbest' && G.d !== 'popo' && G.d !== 'sevin' && G.d !== 'kisa') return;
    G.d = 'kisa'; G.t = 0; G.kisaN = Math.min(5, TM.n);
    if (G.kisaN === 1) mz('hav', {kez: 1});
    else if (G.kisaN === 2) lifPof(B.st.x, B.st.y - 30, '#fff4e0', 4, .7);
    else if (G.kisaN === 3) { mz('zip', {g: .8}); mz('hav', {kez: 2}); }
    else if (G.kisaN === 4) mz('vuu', {g: .4});
    else { mz('kikir'); kalpler(B.st.x, B.st.y - 60); }
  }
  function kisaAdim(dt, B) {
    const st = B.st, k = KISA[G.kisaN] || KISA[1];
    istPoz = pz(B, k[0]); bak = -1; dur();
    if (G.kisaN === 3) { const u = Math.min(1, G.t / .6); st.y = ZEMIN - Math.sin(u * Math.PI) * 44; if (G.t > .3 && G.t - dt <= .3) kalpler(st.x, ZEMIN - 96); }
    if (G.t > k[1] || ((P.vx || 0) > 60 && st.x - P.x < 130)) { st.y = ZEMIN; serbest(); }
  }

  // ══════════ çizimler ══════════
  // Yumuşak ışık lekesi (ışık ipucu): bir kez üretilen önbellek; karede yalnız drawImage + globalAlpha
  let PARLA = null;
  function parla(x, y, r, a) {
    if (!PARLA) {
      PARLA = document.createElement('canvas'); PARLA.width = PARLA.height = 64;
      const c = PARLA.getContext('2d'), q = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      q.addColorStop(0, 'rgba(255,250,215,1)'); q.addColorStop(.5, 'rgba(255,248,208,.5)'); q.addColorStop(1, 'rgba(255,245,200,0)');
      c.fillStyle = q; c.fillRect(0, 0, 64, 64);
    }
    g.globalAlpha = Math.max(0, Math.min(1, a)); g.drawImage(PARLA, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1;
  }
  // Yün yumak: YD15 (iplik sarımı + lif hâlesi + gevşek uç; yuvarlanınca yalnız iplikler döner). Yedek: eski düz çizim.
  const YO = { don: 0, ez: 0, uc: 1, ucFaz: 0, hale: 1, tohum: 0, golgeY: null };
  function golge(x, yy, r, a) {   // yer gölgesi: yumak yükseldikçe küçülür ve solar
    const h = Math.max(0, ZEMIN - (yy + r)), k = Math.max(.25, 1 - h / 220);
    g.globalAlpha = a * k; g.fillStyle = GOLGE; g.beginPath(); g.ellipse(x, ZEMIN + 1, r * .95 * k, 4 * k, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
  }
  function yumakCiz(q, x, yy, r) {
    const ez = Math.max(-.3, Math.min(.4, q.ez));
    if (window.YD15 && YD15.yumak) {
      YO.don = q.don; YO.ez = ez; YO.ucFaz = q.faz; YO.tohum = q.tohum;
      YD15.yumak(g, x, yy, r, q.renk, YO);
      return;
    }
    g.save(); g.translate(x, yy + r); g.scale(1 + ez * .6, 1 - ez); g.translate(0, -r);
    g.fillStyle = q.renk; g.strokeStyle = 'rgba(70,40,50,.45)'; g.lineWidth = 1.6;
    g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.stroke();
    g.beginPath(); g.arc(0, 0, r - 1, 0, TAU); g.clip();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const k = ((q.don / TAU + i / 3) % 1 + 1) % 1, ox = (k * 2 - 1) * r * 1.1;
      g.beginPath(); g.ellipse(ox, 0, r * .28 + Math.abs(ox) * .1, r * 1.05, .35, 0, TAU); g.stroke();
    }
    g.restore();
  }
  // Bükümlü ip: koyu alt vuruş + desenli orta + ince açık çizgi (noktalardan geçen yumuşak eğri)
  const IPN = new Float64Array(64);
  function ipYolu(n, ox, oy) {
    g.beginPath(); g.moveTo(IPN[0] + ox, IPN[1] + oy);
    for (let i = 1; i < n - 1; i++) {
      const mx = (IPN[i * 2] + IPN[i * 2 + 2]) / 2, my = (IPN[i * 2 + 1] + IPN[i * 2 + 3]) / 2;
      g.quadraticCurveTo(IPN[i * 2] + ox, IPN[i * 2 + 1] + oy, mx + ox, my + oy);
    }
    g.lineTo(IPN[n * 2 - 2] + ox, IPN[n * 2 - 1] + oy);
  }
  function ipCizN(n, kal, renk, alfa) {
    if (n < 2) return;
    const PL = palet(renk), d = desen(renk);
    g.lineCap = 'round'; g.lineJoin = 'round';
    ipYolu(n, 0, 0);
    g.globalAlpha = alfa * .8; g.strokeStyle = PL.g; g.lineWidth = kal * 1.4; g.stroke();
    g.globalAlpha = alfa; g.strokeStyle = d || PL.o; g.lineWidth = kal; g.stroke();
    ipYolu(n, ISX * kal * .22, ISY * kal * .22);
    g.globalAlpha = alfa * .6; g.strokeStyle = PL.l; g.lineWidth = Math.max(.6, kal * .24); g.stroke();
    g.globalAlpha = 1;
  }
  // Halka (ağaç gövdesine ya da Bilbo'ya sarılı ip): elipsin bir yayı, aynı üç vuruşla
  function halkaYay(x, y, rx, ry, don, a0, a1, kal, renk, alfa) {
    const PL = palet(renk), d = desen(renk);
    g.save(); g.translate(x, y); g.rotate(don); g.lineCap = 'round';
    g.beginPath(); g.ellipse(0, 0, rx, ry, 0, a0, a1);
    g.globalAlpha = alfa * .85; g.strokeStyle = PL.g; g.lineWidth = kal * 1.4; g.stroke();
    g.globalAlpha = alfa; g.strokeStyle = d || PL.o; g.lineWidth = kal; g.stroke();
    g.beginPath(); g.ellipse(ISX * kal * .2, ISY * kal * .2, rx, ry, 0, a0, a1);
    g.globalAlpha = alfa * .6; g.strokeStyle = PL.l; g.lineWidth = Math.max(.6, kal * .24); g.stroke();
    g.restore(); g.globalAlpha = 1;
  }
  // Bilbo'nun gövdesine sarılı 2–3 halka: arka yarısı Bilbo'dan önce, ön yarısı sonra çizilir
  function halkaCiz(gv, on) {
    const n = Math.ceil(CZ.halka - .001);
    for (let i = 0; i < n && i < 3; i++) {
      const a = Math.min(1, CZ.halka - i);
      if (a <= .02) continue;
      const ox = gv.x + (i - 1) * gv.rx * .55 * gv.yon, a0 = on ? Math.PI * .5 : -Math.PI * .5;
      halkaYay(ox, gv.y, 4.6, gv.ry + 3.5, .22 * gv.yon, a0, a0 + Math.PI * a, 4, CZ.halkaRenk, 1);
    }
  }
  // Tombul ip düğümü: iki yuvarlak kulak + tombul orta + iki kısa uç; çözülürken kulaklar açılır, düğüm büyüyüp söner
  function dugumCiz(d) {
    const c = d.coz, a = 1 - c;
    if (a <= 0) return;
    const nab = Math.sin(saat * 3 + d.faz), sk = D.asama === 'sarma' ? D.sarma : 1;
    const s = (1 + nab * .05) * (d.cozuk ? 1 + c * .6 : 1) * 1.25 * sk;
    if (!d.cozuk) parla(d.gx, d.gy, (34 + nab * 4) * sk, (.5 + nab * .15) * sk);   // ışık ipucu: yumuşak nabız
    const PL = palet(IP_RENK), ds = desen(IP_RENK);
    g.save(); g.translate(d.gx, d.gy); g.scale(s, s); g.lineCap = 'round';
    const ac = d.cozuk ? c * 1.4 : Math.sin(saat * 4 + d.faz) * .06;
    // sarkan iki uç
    for (let yn = -1; yn <= 1; yn += 2) {
      g.globalAlpha = a; g.strokeStyle = PL.g; g.lineWidth = 5;
      g.beginPath(); g.moveTo(yn * 3, 5); g.quadraticCurveTo(yn * 6, 11, yn * 4 + Math.sin(saat * 2 + d.faz + yn) * 2, 17); g.stroke();
      g.strokeStyle = ds || PL.o; g.lineWidth = 3.4; g.stroke();
    }
    for (let yn = -1; yn <= 1; yn += 2) {   // kulaklar (kalın ip halkası)
      g.save(); g.rotate(yn * (.5 + ac)); g.translate(yn * 11, 0);
      g.beginPath(); g.ellipse(0, 0, 9, 6.5, 0, 0, TAU);
      g.globalAlpha = a; g.strokeStyle = PL.g; g.lineWidth = 6.6; g.stroke();
      g.strokeStyle = ds || PL.o; g.lineWidth = 4.6; g.stroke();
      g.beginPath(); g.ellipse(0, 0, 9, 6.5, 0, 3.7, 5.5);
      g.globalAlpha = a * .7; g.strokeStyle = PL.l; g.lineWidth = 1.3; g.stroke();
      g.restore();
    }
    // tombul orta: koyu kenar + bükümlü desen + iki çapraz sarım + yumuşak ışık yayı
    g.globalAlpha = a;
    g.fillStyle = PL.g; g.beginPath(); g.arc(0, 0, 9.6, 0, TAU); g.fill();
    g.fillStyle = ds || PL.o; g.beginPath(); g.arc(0, 0, 8.2, 0, TAU); g.fill();
    g.strokeStyle = PL.k; g.lineWidth = 1.6; g.globalAlpha = a * .7;
    g.beginPath(); g.arc(-3, 0, 7, -1.1, 1.1); g.stroke();
    g.beginPath(); g.arc(3, 0, 7, 2.05, 4.25); g.stroke();
    g.strokeStyle = PL.a; g.lineWidth = 1.5; g.globalAlpha = a * .75;
    g.beginPath(); g.arc(0, 0, 6.6, -1.5, -.2); g.stroke();
    g.restore(); g.globalAlpha = 1;
  }
  // Kolun noktaları IPN'e yazılır (n döner). Sarılırken ağaçtan Bilbo'ya uzar; çözülünce sarkar; kurtulunca Bilbo'ya sarılır.
  const KN = { n: 0, k: 0, u: 1, e: 0, bx: 0, by: 0, tit: 0 };   // kol noktası yazıcısının durumu (karede yeni kapanış yok)
  function kolNokta(x, yy, sark, oynar) {   // ağaç ucundan Bilbo'ya: sarma ve geri sarılma burada uygulanır
    const s = KOL[KN.k];
    let px = x, py = yy + sark;
    if (KN.k < 2) { px = s.ax + (px - s.ax) * KN.u; py = s.ay + (py - s.ay) * KN.u; }
    if (KN.e > 0) { px += (KN.bx - px) * KN.e; py += (KN.by - py) * KN.e; }
    if (KN.n < 31) { IPN[KN.n * 2] = px; IPN[KN.n * 2 + 1] = py + (oynar ? Math.sin(saat * 22 + KN.n * 1.3) * KN.tit : 0); KN.n++; }
  }
  function kolNoktalar(k, gv) {
    const s = KOL[k];
    KN.n = 0; KN.k = k; KN.e = D.asama === 'cozul' ? yumusak(D.geri / .85) : 0; KN.u = D.asama === 'sarma' ? D.sarma : 1; KN.tit = KOLYAY[k] * 9;
    KN.bx = gv.x + (k === 2 ? 10 : -8); KN.by = gv.y + (k === 0 ? gv.ry * .55 : k === 1 ? -gv.ry * .7 : gv.ry * .2);
    let gevsek = 1;
    for (const d of DUGUM) if (d.kol === k && d.coz < 1) gevsek = 0;   // bütün düğümleri çözülen kol sarkar
    const sx = k < 2 ? s.ax : KN.bx, sy = k < 2 ? s.ay : KN.by, ex = k < 2 ? KN.bx : s.ax, ey = k < 2 ? KN.by : s.ay;
    kolNokta(sx, sy, 0, false);
    let px = sx, py = sy;
    for (const d of DUGUM) {
      if (d.kol !== k) continue;
      const dx2 = d.cozuk ? d.x : d.gx, dy2 = d.cozuk ? d.y + 12 * d.coz : d.gy;
      kolNokta((px + dx2) / 2, (py + dy2) / 2, s.sark + gevsek * 14, true);
      kolNokta(dx2, dy2, 0, true);
      px = dx2; py = dy2;
    }
    kolNokta((px + ex) / 2, (py + ey) / 2, s.sark + gevsek * 16, true);
    kolNokta(ex, ey, 0, false);
    return KN.n;
  }
  function ipSahnesi(B) {
    // ip, ağaç halkaları, düğümler ve pembe yumak (Bilbo'dan ÖNCE: Bilbo ipin önünde; Feza da önünde)
    const gv = B && benim(B) ? govde(B) : null;
    const tamam = D.asama === 'sarma' || D.asama === 'dolanmis' || D.asama === 'cozul';
    if (tamam && gv) {
      const ha = D.asama === 'cozul' ? Math.max(0, 1 - D.geri * 4) : (D.asama === 'sarma' ? D.sarma : 1);
      if (ha > 0) {   // ağaç gövdelerine sarılı halkalar
        halkaYay(TX1 + 2, KOL[0].ay, 9, 4.6, -.1, 0, TAU, 3.6, IP_RENK, ha);
        halkaYay(TX1 + 2, KOL[1].ay, 8.5, 4.4, -.1, 0, TAU, 3.6, IP_RENK, ha);
        halkaYay(TX2 - 2, KOL[2].ay, 9, 4.6, .1, 0, TAU, 3.6, IP_RENK, ha);
      }
      for (let k = 0; k < 3; k++) { const n = kolNoktalar(k, gv); ipCizN(n, 4.2, IP_RENK, 1); }
      // sağ ağaçtan yerdeki pembe yumağa inen gevşek ip (kurtulurken yumakla birlikte Bilbo'ya sarılır)
      const e = D.asama === 'cozul' ? yumusak(D.geri / .85) : 0;
      const ax = KOL[2].ax + (gv.x + 10 - KOL[2].ax) * e, ay = KOL[2].ay + (gv.y - KOL[2].ay) * e;
      IPN[0] = ax; IPN[1] = ay; IPN[2] = (ax + D.yumakX) / 2 + 8; IPN[3] = Math.max(ay, D.yumakY) + 10; IPN[4] = D.yumakX - YR * .5; IPN[5] = D.yumakY + YR * .3;
      ipCizN(3, 3.6, IP_RENK, 1);
      for (const d of DUGUM) dugumCiz(d);
    }
    // pembe yumak (henüz atılabilir değil): kovalanırken yuvarlanır, dolanıkken ağacın dibinde, kurtulurken ağza sarılır
    if (PEMBE.durum === 'gizli' && D.asama !== 'bekle' && D.asama !== 'atlandi') {
      PEMBE.don = D.yumakDon; PEMBE.ez = 0;
      golge(D.yumakX, D.yumakY, YR, .2);
      yumakCiz(PEMBE, D.yumakX, D.yumakY, YR);
    }
  }
  // Uçarken açılan ip izi (inince yumağa geri sarılır)
  function izCiz(q) {
    let n = 0;
    for (let i = 0; i < q.izN && n < 30; i++) { const k = ((q.izS + i) % IZ_N) * 2; IPN[n * 2] = q.iz[k]; IPN[n * 2 + 1] = q.iz[k + 1]; n++; }
    IPN[n * 2] = q.x; IPN[n * 2 + 1] = q.y + YR * .4; n++;
    if (n >= 2) ipCizN(n, 2.8, q.renk, .85);
  }
  // Babaanne'nin yün terliği: örgü üst + krem ribana ağız + tepede ponpon (bir kez önbelleğe; karede drawImage)
  let TERLIK = null;
  function terlikResmi() {
    if (TERLIK) return TERLIK;
    const K = 4, c = document.createElement('canvas'); c.width = 40 * K; c.height = 26 * K;
    const x = c.getContext('2d'), PL = palet(TERLIK_RENK);
    x.scale(K, K); x.translate(20, 16);
    x.fillStyle = '#b89474'; x.beginPath(); x.ellipse(0, 5.4, 17, 3.4, 0, 0, TAU); x.fill();     // taban kenarı
    x.fillStyle = '#ead8c0'; x.beginPath(); x.ellipse(0, 4, 17, 3.6, 0, 0, TAU); x.fill();       // taban
    x.fillStyle = PL.o; x.beginPath(); x.moveTo(-15, 4); x.quadraticCurveTo(-14, -6, -2, -7.5); x.quadraticCurveTo(13, -8, 17, 4); x.closePath(); x.fill();
    x.fillStyle = PL.g; x.globalAlpha = .45; x.beginPath(); x.moveTo(-15, 4); x.quadraticCurveTo(0, 1, 17, 4); x.quadraticCurveTo(0, 6, -15, 4); x.fill(); x.globalAlpha = 1;
    // örgü ilmekleri (küçük V'ler)
    x.strokeStyle = PL.k; x.lineWidth = .7; x.lineCap = 'round';
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
      const vx = -9 + i * 4.4 + (r % 2) * 2.2, vy = -4.5 + r * 3;
      if (vx > 14 - r * 1.5) continue;
      x.beginPath(); x.moveTo(vx - 1.4, vy - 1); x.lineTo(vx, vy + 1); x.lineTo(vx + 1.4, vy - 1); x.stroke();
    }
    x.strokeStyle = '#fff3e6'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(-14, 1); x.quadraticCurveTo(-9, -7, -2, -7.4); x.stroke();   // ribana ağız
    x.strokeStyle = PL.a; x.lineWidth = .8; x.globalAlpha = .7; x.beginPath(); x.moveTo(1, -7); x.quadraticCurveTo(10, -6.6, 14, -1); x.stroke(); x.globalAlpha = 1;
    if (window.YD15 && YD15.ponpon) { try { YD15.ponpon(x, 8, -7, 5.2, '#fff3e6', {}); } catch (e) {} }
    else { x.fillStyle = '#fff3e6'; x.beginPath(); x.arc(8, -7, 5, 0, TAU); x.fill(); }
    return (TERLIK = c);
  }
  function terlikCiz(x, y, yon, don) {
    const im = terlikResmi();
    g.save(); g.translate(x, y); if (don) g.rotate(don); if (yon < 0) g.scale(-1, 1);
    g.drawImage(im, -20, -16, 40, 26); g.restore();
  }
  // Devralınan Bilbo: arka halka yarıları → Bilbo (varsa dn15KarakterCiz ile tonlu; takla/yuvarlanma dönüşüyle) → ön yarılar
  function cizFn(c) {   // kalıcı işlev (karede yeni kapanış yok)
    const B = cizB, st = B.st;
    c.save();
    if (CZ.don) { const py = st.y - 30; c.translate(st.x, py); c.rotate(CZ.don); c.translate(-st.x, -py); }
    st.cizme = false;
    try { B.ciz(c); } finally { st.cizme = true; c.restore(); }
  }
  function donukHalka(B, gv, on) {
    const st = B.st;
    g.save();
    if (CZ.don) { const py = st.y - 30; g.translate(st.x, py); g.rotate(CZ.don); g.translate(-st.x, -py); }
    halkaCiz(gv, on); g.restore(); g.globalAlpha = 1;
  }
  function bilboCiz(B) {
    const st = B.st;
    cizB = B;
    const gv = CZ.halka > 0 ? govde(B) : null;
    if (gv) donukHalka(B, gv, false);
    if (typeof window.dn15KarakterCiz === 'function') { try { window.dn15KarakterCiz(cizFn, st.x, st.y); } catch (e) { cizFn(g); } }
    else cizFn(g);
    T0();
    if (gv) donukHalka(B, gv, true);
    if (G.tasi === 'terlik' && !yeni(B)) { const ag = agizN(B); terlikCiz(ag.x + (st.yon || 1) * 10, ag.y + 3, st.yon || 1, 0); }
  }
  function cizArkaYumak() {
    // boşta bekleyen yumaklar yolun GERİSİNDE: biraz küçük, tabanı ~20 birim yukarıda; karakterler önlerinden geçer
    const sol = cam.x - 100, sag = cam.x + vwAl() + 100, r = YR * .8;
    for (const q of YUMAK) {
      if (!(q.durum === 'arka' || (q.durum === 'tutuluyor' && q.oncekiArka))) continue;
      if (q.x < sol || q.x > sag) continue;
      const yy = ARKA_Y - q.hop;
      if ((!ipteMi() && G.d === 'serbest') || q.durum === 'tutuluyor') {   // ışık ipucu
        const nab = Math.sin(saat * 2.6 + q.faz);
        parla(q.x, ARKA_Y, 30 + nab * 3, q.durum === 'tutuluyor' ? .8 : .45 + nab * .15);
      }
      g.globalAlpha = .14; g.fillStyle = GOLGE; g.beginPath(); g.ellipse(q.x, ARKA_Y + r + 2, r * .9, 3, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
      yumakCiz(q, q.x, yy, r);
    }
  }

  // ══════════ kayıt ══════════
  YUN15.durak({
    ad: KIM, x0: 720, x1: 900,
    kur() {
      // yumağın çarpabileceği ponpon ağaçlar (durağın içindekiler) ve yumak önbellekleri
      for (const o of NESNELER) if (o.tip === 'k15Agac' && o.x > ALAN0 - 200 && o.x < ALAN1 + 200 && AGACLAR.length < 30 && AGACLAR.indexOf(o) < 0) AGACLAR.push(o);
      try { if (window.YD15 && YD15.isitIste) for (const q of YUMAK) YD15.isitIste(['yumak', q.renk, 'o', q.tohum]); } catch (e) {}
    },
    adim(dt) {
      if (typeof DURUM !== 'undefined' && DURUM !== 'oyun') return;
      saat += dt;
      const B = bilbo();
      // kendi katmanımda çizebiliyorsam (cizOn geçen karede çağrıldıysa) Bilbo'yu ben çizerim; yoksa dünya çizer
      if (benim(B)) B.st.cizme = cizGeldi;
      cizGeldi = false;
      dolanmaAdim(dt, B);
      yumakAdim(dt);
      bilboOyunAdim(dt, B);
      CZ.halka = ipteMi() ? D.halka : (G.d === 'dolan' ? CZ.halka : 0);
      if (ipteMi()) CZ.halkaRenk = IP_RENK;
      if (G.d !== 'kapis' && G.d !== 'dolan') CZ.don = 0;
      // uçan terlik: Babaanne'nin eline yay çizerek (Feza'nın üstünden)
      if (TER.aktif) {
        TER.t += dt;
        const ba = babaanne(), bs = ba && ba.st && Number.isFinite(ba.st.x) ? ba.st : null;
        const x1 = bs ? bs.x + 16 : P.x - 100, y1 = bs ? bs.y - 70 : ZEMIN - 70, u = Math.min(1, TER.t / .9);
        TER.x = TER.x0 + (x1 - TER.x0) * u; TER.y = TER.y0 + (y1 - TER.y0) * u - Math.sin(u * Math.PI) * 120; TER.don = -u * TAU * 1.5;
        if (u >= 1) { TER.aktif = false; lifPof(x1, y1, TERLIK_RENK, 6, .8); mz('pof', {n: 6}); mz('tikir', {n: 3}); }
      }
      // yumak atma talimatı (bir kez) ve yardım (bir kez, 20 sn sonra Pırıl söyler, Babaanne gösterir, Bilbo havlar)
      const bekleyen = !ipteMi() && D.asama !== 'bekle' ? yerdeYumak() : null;
      if (bekleyen && !D.atSoyledi && Math.abs(P.vx || 0) < 40 && G.d === 'serbest') { D.atSoyledi = true; soyle('p_yn_bilbo_at'); }
      if (bekleyen && !D.atYardim && G.getirSay === 0 && G.d === 'serbest') {
        D.atilmadi += dt;
        if (D.atilmadi > 20) {
          D.atYardim = true; soyle('p_yn_bilbo_at_yardim');
          try { const ba = babaanne(); if (ba && ba.poz) ba.poz('isaret', 1.6); } catch (e) {}
          if (benim(B)) { G.d = 'kisa'; G.t = 0; G.kisaN = 1; mz('hav', {kez: 2}); }
        }
      }
      // Bilbo'nun pozu ve hızı: bilbo15'in adımı yürüyüşü/koşuyu bu hızdan seçer (yatay yeri sonra ben yazarım)
      if (benim(B)) {
        const st = B.st;
        st.gitX = NaN; st.vx = KOS.v;
        B.poz(istPoz || (Math.abs(KOS.v) < 30 ? 'dur' : null));
        if (bak) st.yon = bak;
      }
    },
    cizArka() {
      cizArkaYumak();
      // kovalanırken: sol ağaçtan yere, yuvarlanan pembe yumağa uzanan ip
      if (D.asama === 'kovala' && TX1 < cam.x + vwAl() + 300 && D.yumakX + 100 > cam.x) {
        IPN[0] = TX1 + 4; IPN[1] = KOL[0].ay; IPN[2] = (TX1 + D.yumakX) / 2; IPN[3] = ZEMIN + 6; IPN[4] = D.yumakX - YR * .6; IPN[5] = ZEMIN - 8;
        ipCizN(3, 3.6, IP_RENK, 1);
      }
    },
    ciz() {
      const sol = cam.x - 200, sag = cam.x + vwAl() + 200;
      if (TX2 + 400 > sol && TX1 - 300 < sag && D.asama !== 'bekle' && D.asama !== 'atlandi') ipSahnesi(bilbo());
      for (const q of YUMAK) if (q.izN > 0 && q.x > sol && q.x < sag) izCiz(q);   // açılan ip izleri
      // yerdeki / bekleyen yumaklar (uçan, tutulan, yakalanan, kafadaki yumak ön katmanda)
      for (const q of YUMAK) {
        if (q.durum !== 'yerde' && q.durum !== 'bekliyor') continue;
        if (q.x < sol || q.x > sag) continue;
        if (q.durum === 'yerde' && !ipteMi()) { const nab = Math.sin(saat * 2.6 + q.faz); parla(q.x, q.y, 36 + nab * 3, .45 + nab * .12); }   // ışık ipucu
        golge(q.x, q.y, YR, .2);
        yumakCiz(q, q.x, q.y, YR);
      }
    },
    cizOn() {
      cizGeldi = true;
      const B = bilbo();
      if (benim(B) && B.st.cizme) bilboCiz(B);
      for (const q of YUMAK) {
        const tut = q.durum === 'tutuluyor' && !q.oncekiArka;
        if (q.durum !== 'ucuyor' && q.durum !== 'yakalaniyor' && q.durum !== 'kafada' && !tut) continue;
        if (tut) parla(q.x, q.y, 40, .7);
        if (q.durum === 'ucuyor') golge(q.x, q.y, YR, .2);
        yumakCiz(q, q.x, q.y, YR);
      }
      // çekiştirme: Feza'nın elinden Bilbo'nun ağzındaki yumağa esneyen ip
      if (B && benim(B) && G.d === 'cekis' && G.tasi === 'yumak' && (G.cek > 0 || G.tug > 0) && G.yumak) {
        const ag = agizN(B), hx = P.x + 14, hy = P.y - 44, ger = G.tug > 0 ? Math.sin((1 - G.tug / .8) * Math.PI) : 0;
        const sark = 16 * (1 - ger) + Math.sin(saat * 18) * 3 * ger;
        if (window.YD15 && YD15.ip) YD15.ip(g, hx, hy, (hx + ag.x) / 2, (hy + ag.y) / 2 + sark, ag.x, ag.y + 2, 2.8, G.yumak.renk, null);
        else { IPN[0] = hx; IPN[1] = hy; IPN[2] = (hx + ag.x) / 2; IPN[3] = (hy + ag.y) / 2 + sark; IPN[4] = ag.x; IPN[5] = ag.y; ipCizN(3, 2.8, G.yumak.renk, 1); }
      }
      if (TER.aktif) terlikCiz(TER.x, TER.y, -1, TER.don);
    },
    dokun(x, y, id) {
      const B = bilbo();
      // 1) düğümler (görünen yerinden): "pıt" çözülür — tepki; olay yutulmaz, Feza yine yürüyebilir
      if (D.asama === 'dolanmis') {
        let en = null, ed = 62;
        for (const d of DUGUM) { if (d.cozuk) continue; const m = Math.hypot(x - d.gx, y - d.gy); if (m < ed) { ed = m; en = d; } }
        if (en) { coz(en, false); return false; }
      }
      // 2) Bilbo'nun ağzındaki yumak: çekiştirme şakası (yumak tutulup çekilir → olay yutulur)
      if (B && benim(B) && G.d === 'cekis' && G.tasi === 'yumak') {
        const ag = agizN(B);
        if (Math.hypot(x - ag.x, y - ag.y) < 60) {
          G.cek = Math.max(1, Math.floor(G.cek) + 1); G.tug = .8; G.bazX = Math.min(P.x + 200, G.bazX + 6);
          mz('hav', {kez: 1}); lifPof(ag.x, ag.y, G.yumak ? G.yumak.renk : IP_RENK, 3, .5);
          if (!G.cekSoyledi) { G.cekSoyledi = true; soyle('p_yn_bilbo_cek'); }
          return true;
        }
      }
      // 3) Bilbo'nun ağzındaki terlik: hemen Babaanne'ye uçar (tepki)
      if (B && benim(B) && G.d === 'cekis' && G.tasi === 'terlik') {
        const ag = agizN(B);
        if (Math.hypot(x - ag.x, y - ag.y) < 60) { terlikAt(B); G.d = 'sevin'; G.t = 0; G.cesit = 1; return false; }
      }
      // 4) yumaklar (yerde, bekleyen, arkada): tutulup sürüklenir → yutulur
      let en = null, ed = 58;
      for (const q of YUMAK) {
        const arka = q.durum === 'arka';
        if (!arka && q.durum !== 'yerde' && q.durum !== 'bekliyor') continue;
        const m = Math.hypot(x - q.x, y - (arka ? ARKA_Y : q.y)); if (m < ed) { ed = m; en = q; }
      }
      if (en) {
        if (en.durum === 'arka' && etkinVar()) {
          // yolda zaten bir yumak var: bu yalnız tepki verir (merdiven: 1 kıpır, 3 hop, 5 hop + lif) — yutulmaz
          const tm = en.tm; if (saat - tm.t < 4) tm.n++; else tm.n = 1; tm.t = saat;
          en.ezV -= 5; mz('pof', {n: Math.min(7, tm.n)});
          if (tm.n >= 3) en.hopV = tm.n >= 5 ? 420 : 260;
          if (tm.n >= 5) { en.don += 3; lifPof(en.x, ARKA_Y, en.renk, 5, .8); }
          return false;
        }
        if (G.yumak === en && G.d === 'kovala') serbest();
        en.oncekiArka = en.durum === 'arka';
        en.durum = 'tutuluyor'; en.tutT = 0; en.sonX = x; en.sonT = performance.now(); en.vx = 0; en.id = id; en.bx = x; en.by = y; en.sek = 0;
        return true;
      }
      // 5) Bilbo'ya dokunuş (devraldığım sürece tepki15 karışmaz): tepki merdiveni — yutulmaz, Feza yine yürür
      if (B && benim(B) && Math.abs(x - B.st.x) < 50 && y > B.st.y - 66 && y < B.st.y + 6) bilboTepki(B);
      return false;
    },
    surukle(x, y, id) {
      for (const q of YUMAK) if (q.durum === 'tutuluyor' && q.id === id) {
        // savurma hızı (dünya birimi/sn): son hareketlerin yumuşatılmış ortalaması
        const simdi = performance.now(), dts = Math.max(4, simdi - q.sonT) / 1000;
        q.vx = q.vx * .45 + ((x - q.sonX) / dts) * .55;
        q.don += (x - q.sonX) / YR; q.sonX = x; q.sonT = simdi; q.tutT = 0;
        return true;
      }
      return false;
    },
    birak(x, y, id) {
      for (const q of YUMAK) if (q.durum === 'tutuluyor' && q.id === id) {
        const dx = x - q.bx;
        let mes = 180;   // kısa dokunuş
        if (Math.abs(dx) > 25) {
          const dur = performance.now() - q.sonT > 120;   // parmak durup kalktıysa savurma zayıf
          const hiz = Math.abs(q.vx) * (dur ? .3 : 1);
          mes = 150 + Math.min(1, Math.max(0, (hiz - 200) / 1400)) * 300;
          if (dx < 0) mes = Math.min(mes, 200);   // geriye savurma: yine sağa, kısa
        }
        atKur(q, mes, false);
        if (mes < 230) { G.zayif++; if (G.zayif >= 2 && !G.guclu) { G.guclu = true; soyle('p_yn_bilbo_guclu'); } }
        if (G.yumak === q && G.d !== 'kovala') serbest();
        return true;
      }
      return false;
    }
  });

  // Bilbo'nun yatay yeri: bilbo15'in adımından SONRA (YUN15.sonra) yazılır → "Feza'dan en çok 250" sınırı aşılır,
  // sert sınır her karede: Bilbo Feza'nın 88 biriminden içeri ya da soluna asla geçmez, Feza'dan yavaş kalmaz.
  if (typeof YUN15.sonra === 'function') YUN15.sonra(function bilbooyunSonra(dt) {
    if (typeof DURUM !== 'undefined' && DURUM !== 'oyun') return;
    const B = bilbo();
    if (!benim(B) || !(dt > 0)) return;
    const st = B.st, fv = P.vx || 0;
    const fark = KOS.hedef - KOS.x, uz = Math.abs(fark);
    const vh = uz > 2 ? Math.sign(fark) * Math.min(KOS.vmax, uz * 5 + 25) : 0;
    KOS.v += (vh - KOS.v) * (1 - Math.exp(-dt * 9));
    KOS.x += KOS.v * dt;
    if (uz <= 2 && Math.abs(KOS.v) < 25) { KOS.x = KOS.hedef; KOS.v = 0; }
    if (KOS.x < P.x + ARA) { KOS.x = P.x + ARA; if (KOS.v < fv) KOS.v = Math.max(fv, 0); if (KOS.hedef < KOS.x) KOS.hedef = KOS.x; }
    st.x = KOS.x; st.vx = KOS.v; st.gitX = NaN;
    if (bak) st.yon = bak; else if (Math.abs(KOS.v) > 25) st.yon = KOS.v > 0 ? 1 : -1;
  });

  // Test kancası (yalnız inceleme için)
  window.BO15 = { ZEMIN, D, DUGUM, YUMAK, G, KOS, CZ, TER, BX, TX1, TX2, ALAN0, ALAN1,
    coz: i => coz(DUGUM[i], false), at: (i, yon, m) => atKur(YUMAK[i], m || 200, false), get poz() { return istPoz; } };
})();
