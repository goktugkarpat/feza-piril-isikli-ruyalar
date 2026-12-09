/* yerlesim15.js — Bölüm 15 (Babaannemin Yün Ülkesi): karakterler üst üste binmesin.
   Yalnız BOLUM_NO === 15 iken iş yapar. Öteki rüyalara hiçbir etkisi yok.

   Üç iş:
   1) Pırıl'ın bu rüyadaki durma yeri: Feza'nın ÖN-üst tarafı (Babaanne'nin olmadığı yan), kimsenin yüzünü kapatmadan.
      piril.js DEĞİŞMEZ. Yöntem: motorun stepDragon'unu sarıyoruz; Pırıl'ın kendi yay hesabı aynen çalışır, biz yalnız
      onun "takip noktasını" yumuşak bir kaydırma (ofset) kadar öne alıyoruz. Pırıl serbestken (follow/orbit) ofset öne kayar,
      başka bir işteyken (yardım, gösterme, durak sahnesi, uçuş) ofset yumuşakça sıfıra iner → ışınlanma yok.
   2) Ortak yardımcı window.YER15 = { kutular(), bosX(x, yon, genislik), cakisma() } — durak sahipleri boş yer sorabilsin.
   3) Kalıntı çakışmalar için kare başı yumuşak itme (yalnız kimse devralmamışken ve Feza neredeyse dururken; hız sınırlı;
      ışınlama yok). Babaanne/Bilbo/kuzu takip mantıkları kendi dosyalarında (kuzular burada itilmez); bu yalnız son küçük düzeltmedir.

   Kurallar (TASARIM3.md): merkezden merkeze en az Feza–Babaanne 85, Feza–Bilbo 75, Babaanne–Bilbo 80, kuzu–kuzu 45, kuzu–Babaanne 60.
   Sağa yürürken sıra: kuzular → Babaanne → Feza → Bilbo. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15) return;
  if (/[?&]yer15yok\b/.test(location.search)) return;   // test: yerleşim düzeltmesi kapalı (önce/sonra ölçümü için)

  const ARALIK = { fezaBabaanne: 85, fezaBilbo: 75, babaanneBilbo: 80, kuzuKuzu: 45, kuzuBabaanne: 60 };
  const ITME_HIZ = 70;      // itme hız sınırı (birim/sn) — karakter kaymaz, yürür gibi açılır
  const ITME_KAZANC = 3.2;  // eksik aralık × kazanç = istenen hız
  const OLU_BOLGE = 4;      // bu kadarlık eksik görmezden gelinir (titreme olmasın)

  const babaanne = () => (window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null);
  const bilbo = () => (window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null);
  const kuzular = () => { try { return window.KZ15 && KZ15.kuzular ? KZ15.kuzular : []; } catch (e) { return []; } };
  const kuzuPeste = k => k && (k.durum === 'takip' || k.durum === 'bekle');
  const yakinPoz = st => !!(st && /saril|goster|ort/.test(st.poz || ''));   // bilerek yakın anlar (sarılma, yelek giydirme, örtme)

  // ═══════════════ 1) Pırıl: Feza'nın ön-üst tarafı ═══════════════
  // Motorun varsayılanı (piril.js stepDragon): takip noktası Feza'nın ARKASI (P.x − P.f·40, P.y − 112), Feza durunca
  // omzu (P.x − P.f·27, P.y − 72). Arkada Babaanne yürüdüğü için Pırıl onun başının önüne geliyordu.
  // Biz noktayı Babaanne'nin karşı yanına (Feza'nın önüne) ve biraz yukarı kaydırıyoruz.
  const PO = { x: 0, y: 0, kuruldu: false };
  // Pırıl'ın kendi dünyaya bağlı hedefi olan modlar (çiçek koklama, oturma, dans, gösterme…): ofset yumuşakça sıfıra iner.
  // Feza'ya bilerek dokunduğu modlar (itme, taşıma, yardım…): kaçınma da kapalı.
  const PO_SERBEST = { follow: 1, orbit: 1 };
  const PO_DOKUNUR = { push: 1, tasi: 1, dalis: 1, yardim: 1, firlat: 1, nefes: 1 };
  function pirilYan() {
    const b = babaanne();
    return b && Math.abs(P.x - b.x) > 8 ? Math.sign(P.x - b.x) : (P.f || 1);   // Babaanne'nin karşı yanı = Feza'nın önü
  }
  function pirilHedefOfset() {
    if (typeof D === 'undefined' || !D || typeof P === 'undefined' || P.ucus) return [0, 0];
    const yan = pirilYan(), om = D.omuzW || 0;
    if (D.mode === 'follow') {
      const varsX = -(P.f || 1) * (40 + (27 - 40) * om), varsY = -112 + (-72 + 112) * om;   // motorun hedefi (Feza'ya göre)
      const istX = yan * (44 + (40 - 44) * om), istY = -122 + (-112 + 122) * om;            // bizim hedef: önde, başın üstünde
      return [istX - varsX, istY - varsY];
    }
    if (D.mode === 'orbit') return [yan * 46, -14];   // Feza'nın başının üstündeki çember öne kaysın (arkadaki Babaanne'nin başına girmesin)
    if (D.mode === 'ilgi' && (D.ik === 'spor' || D.ik === 'takla')) return [PO.x, PO.y];   // kendi küçük oyunu: olduğu yerde sürsün
    return [0, 0];
  }
  // Kaçınma: (Pırıl'ın kaydırılmış yeri) Feza'nın kutusuna (+20 pay) ya da Babaanne'nin başına (+10 pay) giriyorsa,
  // en kısa yoldan (yukarı ya da Feza'nın önüne doğru) dışarı çıkaran ek kaydırma.
  const PIR_YW = 24, PIR_UST = 22, PIR_ALT = 18;   // Pırıl'ın yaklaşık gövde kutusu (D.x, D.y merkez; kuyruk hariç)
  function kacinma(x, y) {
    let ex = 0, ey = 0;
    const yan = pirilYan();
    // Feza: x ± (18+20+6), y: P.y − 110 … P.y + 26
    {
      const x0 = P.x - 44, x1 = P.x + 44, y0 = P.y - 110, y1 = P.y + 26;   // 6 birim ek güvenlik: kare arası yumuşatmada sınıra değmesin
      if (x + PIR_YW > x0 && x - PIR_YW < x1 && y + PIR_ALT > y0 && y - PIR_UST < y1) {
        const yukari = (y0 - PIR_ALT) - y;                                   // negatif: yukarı
        const yana = yan > 0 ? (x1 + PIR_YW) - x : (x0 - PIR_YW) - x;        // Feza'nın önüne
        if (Math.abs(yukari) <= Math.abs(yana) * 1.3) ey = yukari; else ex = yana;
      }
    }
    // Babaanne'nin başı: x ± 34, y: st.y − 142 … st.y − 74
    const b = babaanne();
    if (b && !b.sahip) {
      const nx = x + ex, ny = y + ey;
      const x0 = b.x - 34, x1 = b.x + 34, y0 = b.y - 142, y1 = b.y - 74;
      if (nx + PIR_YW > x0 && nx - PIR_YW < x1 && ny + PIR_ALT > y0 && ny - PIR_UST < y1) {
        const uzak = Math.sign(nx - b.x) || -Math.sign(b.x - P.x) || 1;
        const yana = uzak > 0 ? (x1 + PIR_YW) - nx : (x0 - PIR_YW) - nx;
        const yukari = (y0 - PIR_ALT) - ny;
        if (Math.abs(yukari) < Math.abs(yana)) ey += yukari; else ex += yana;
      }
    }
    return [ex, ey];
  }
  // Pırıl'ın kendi konumuna bağlı parçaları (kuyruk zinciri, kanat izi, ışık izi, küçük efektler) onunla birlikte kaydırılır;
  // yoksa kuyruk eski yerde (Babaanne'nin başı hizasında) kopuk çizilir.
  function kaydir(dx, dy) {
    D.x += dx; D.y += dy;
    const L = [D.tail, D.trail, D.iz, D.fx];   // D.tail kuyruk zinciri, D.trail kanat izi, D.iz ışık izi, D.fx küçük efektler
    if (D.spo && typeof D.spo.x === 'number') { D.spo.x += dx; D.spo.y += dy; }   // boşta yakaladığı uçuşan spor
    for (let j = 0; j < L.length; j++) { const a = L[j]; if (!a) continue; for (let i = 0; i < a.length; i++) { const n = a[i]; if (n && typeof n.x === 'number') { n.x += dx; n.y += dy; } } }
  }
  function pirilSar() {
    if (PO.kuruldu || typeof window.stepDragon !== 'function') return;
    const asil = window.stepDragon;
    PO.kuruldu = true;
    window.stepDragon = function (dt) {
      if (typeof D === 'undefined' || !D || !isFinite(D.x) || !(dt > 0) || typeof P === 'undefined') return asil(dt);
      // Pırıl'ın kendi hesabı "kaydırılmamış" uzayda çalışsın (yay, mesafe, mod kararları aynen)
      kaydir(-PO.x, -PO.y);
      // Pırıl'ın kendi adımında ortak parçacık dizilerine eklediği kıvılcımlar (kuyruk ucu, hız izi, halkalar) da kaydırılmamış
      // uzayda doğar: önceki sayıyı tut, yeni eklenenleri aşağıda Pırıl'la birlikte kaydır.
      const pa = typeof parts !== 'undefined' && Array.isArray(parts) ? parts : null, ri = typeof ripples !== 'undefined' && Array.isArray(ripples) ? ripples : null;
      const paN = pa ? pa.length : 0, riN = ri ? ri.length : 0;
      try { asil(dt); } finally {
        let nx = 0, ny = 0;
        if (!P.ucus) {
          const h = pirilHedefOfset();
          const k = 1 - Math.exp(-dt * (PO_SERBEST[D.mode] ? 3.2 : 6));
          nx = PO.x + (h[0] - PO.x) * k; ny = PO.y + (h[1] - PO.y) * k;
          const lim = 300 * dt;   // ofset değişimi hız sınırlı (dönüşte Pırıl başın üstünden süzülür)
          nx = PO.x + Math.max(-lim, Math.min(lim, nx - PO.x)); ny = PO.y + Math.max(-lim, Math.min(lim, ny - PO.y));
          // kaçınma: Feza zıplarken / yelek giyerken / kayarken bile kimsenin kutusuna girmesin (hızlı ama ışınlanmadan)
          if (!PO_DOKUNUR[D.mode] && !P.kilit) {
            const e = kacinma(D.x + nx, D.y + ny);
            const lk = 900 * dt;
            nx += Math.max(-lk, Math.min(lk, e[0])); ny += Math.max(-lk, Math.min(lk, e[1]));
          }
        } else {   // uçuşta Pırıl'ı uçuş kodu yönetir: ofset yumuşakça söner
          const k = 1 - Math.exp(-dt * 8); nx = PO.x * (1 - k); ny = PO.y * (1 - k);
        }
        if (!isFinite(nx) || !isFinite(ny)) { nx = 0; ny = 0; }
        PO.x = nx; PO.y = ny;
        kaydir(PO.x, PO.y);
        if (pa) for (let i = Math.min(paN, pa.length); i < pa.length; i++) { const n = pa[i]; if (n && typeof n.x === 'number') { n.x += PO.x; n.y += PO.y; } }
        if (ri) for (let i = Math.min(riN, ri.length); i < ri.length; i++) { const n = ri[i]; if (n && typeof n.x === 'number') { n.x += PO.x; n.y += PO.y; } }
      }
    };
  }
  pirilSar();

  // ═══════════════ 2) Ortak yardımcı: YER15 ═══════════════
  function kutu(ad, x, y, yw, yh, ek) { return Object.assign({ ad, x0: x - yw, x1: x + yw, y0: y - yh, y1: y, cx: x }, ek || {}); }
  function kuzuKutu(k, i) {
    let m = null; try { m = KZ15.topMerkez(k); } catch (e) { m = null; }
    const yw = m && m.r > 56 ? m.r - 18 : 34;
    return kutu('kuzu' + i, k.x, k.y, yw, m ? Math.max(30, k.y - (m.y - yw * 0.9)) : 70, { kuzu: k, peste: kuzuPeste(k) });
  }
  // Bütün karakterlerin yaklaşık kutuları (dünya birimi; y1 = ayak). Pırıl'da y1 = gövdenin altı.
  function kutular() {
    const L = [];
    if (typeof P !== 'undefined') L.push(kutu('feza', P.x, P.y, 18, 84, { yuz: { x0: P.x - 16, x1: P.x + 16, y0: P.y - 72, y1: P.y - 40 } }));
    const b = babaanne(); if (b) L.push(kutu('babaanne', b.x, b.y, 26, 130, { sahip: b.sahip || null, poz: b.poz }));
    const i = bilbo(); if (i) L.push(kutu('bilbo', i.x, i.y, 36, 58, { sahip: i.sahip || null, poz: i.poz }));
    if (typeof D !== 'undefined' && D && isFinite(D.x) && !(typeof P !== 'undefined' && P.ucus)) L.push(kutu('piril', D.x, D.y + 18, 24, 40, { mod: D.mode }));
    kuzular().forEach((k, j) => L.push(kuzuKutu(k, j)));
    return L;
  }
  // x'ten başlayarak yon (1 sağ / −1 sol) yönünde, genislik kadar yerin yerdeki hiçbir karakterle (Feza, Babaanne, Bilbo,
  // peşteki kuzular) çakışmadığı ilk noktayı döndürür. 900 birim içinde bulamazsa en az kalabalık noktayı döndürür.
  function bosX(x, yon, genislik) {
    yon = yon < 0 ? -1 : 1; const yw = Math.max(10, (genislik || 60) / 2);
    const yer = kutular().filter(k => k.ad !== 'piril' && (k.ad.indexOf('kuzu') !== 0 || k.peste));
    let enIyi = x, enAz = 1e9;
    for (let d = 0; d <= 900; d += 8) {
      const cx = x + yon * d; let ust = 0;
      for (const k of yer) { const w = Math.min(cx + yw + 12, k.x1) - Math.max(cx - yw - 12, k.x0); if (w > 0) ust += w; }
      if (ust === 0) return cx;
      if (ust < enAz) { enAz = ust; enIyi = cx; }
    }
    return enIyi;
  }
  // Şu anki kural ihlalleri: [{ kim, tur, mik }] (tur: 'yuz' | 'aralik' | 'bas'); mik = eksik aralık / örtüşme (birim)
  function cakisma() {
    const L = kutular(), A = {}; L.forEach(k => { A[k.ad] = k; });
    const out = [], dikey = (a, b) => Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 10;
    const ara = (a, b, min, kim) => { if (a && b && dikey(a, b)) { const d = Math.abs(a.cx - b.cx); if (d < min) out.push({ kim, tur: 'aralik', mik: Math.round(min - d) }); } };
    const f = A.feza, ba = A.babaanne, bi = A.bilbo, pr = A.piril;
    if (pr && f) { const w = Math.min(pr.x1, f.yuz.x1) - Math.max(pr.x0, f.yuz.x0), h = Math.min(pr.y1, f.yuz.y1) - Math.max(pr.y0, f.yuz.y0); if (w > 0 && h > 0 && w * h > 60) out.push({ kim: 'piril-feza', tur: 'yuz', mik: Math.round(w) }); }
    if (pr && ba) { const w = Math.min(pr.x1, ba.x0 + 50) - Math.max(pr.x0, ba.x0 + 2), h = Math.min(pr.y1, ba.y1 - 84) - Math.max(pr.y0, ba.y0 - 2); if (w > 0 && h > 0 && w * h > 60) out.push({ kim: 'piril-babaanne', tur: 'bas', mik: Math.round(w) }); }
    if (!yakinPoz(babaanne())) ara(f, ba, ARALIK.fezaBabaanne, 'feza-babaanne');
    ara(f, bi, ARALIK.fezaBilbo, 'feza-bilbo');
    ara(ba, bi, ARALIK.babaanneBilbo, 'babaanne-bilbo');
    const kp = L.filter(k => k.peste);
    for (let i = 0; i < kp.length; i++) { for (let j = i + 1; j < kp.length; j++) ara(kp[i], kp[j], ARALIK.kuzuKuzu, 'kuzu-kuzu'); ara(kp[i], ba, ARALIK.kuzuBabaanne, 'kuzu-babaanne'); }
    return out;
  }
  window.YER15 = { kutular, bosX, cakisma, ARALIK, pirilOfset: () => [PO.x, PO.y], itme: true };

  // ═══════════════ 3) Kalıntı çakışmalar için yumuşak itme ═══════════════
  // Yalnız: oyun sürerken, Feza uçuşta değilken, Babaanne ve Bilbo'yu kimse devralmamışken, Feza neredeyse dururken
  // (yürürken takip mantıkları zaten aralığı ayarlıyor; Feza'nın içinden geçtiği dönüş anlarında itme kavga eder → titreme).
  // Her karakter yalnız "doğru" yöne itilir: Babaanne ve kuzular Feza'nın arkasına, Bilbo önüne. Hız sınırlı; ışınlanma yok.
  const iv = { ba: 0, bi: 0 };   // yumuşatılmış itme hızları
  function yumusak(eski, hedef, dt) { return eski + (hedef - eski) * (1 - Math.exp(-dt * 8)); }
  function istenen(eksik) { return eksik > OLU_BOLGE ? Math.min(ITME_HIZ, (eksik - OLU_BOLGE) * ITME_KAZANC + 12) : 0; }
  function it(dt) {
    if (!window.YER15.itme || typeof DURUM === 'undefined' || DURUM !== 'oyun' || typeof P === 'undefined' || P.ucus) { iv.ba = iv.bi = 0; return; }
    const b = babaanne(), i = bilbo();
    if (!b || !i) { iv.ba = iv.bi = 0; return; }
    const baSerbest = !b.sahip, biSerbest = !i.sahip;   // devralınan karakteri sahibi yönetir; ona dokunma
    const durgun = Math.abs(P.vx || 0) < 60 && P.ground;
    const arka = b && Math.abs(b.x - P.x) > 4 ? Math.sign(b.x - P.x) : -(P.f || 1);   // Babaanne'nin bulunduğu yan
    let vBa = 0, vBi = 0;
    if (durgun) {
      // Babaanne ↔ Feza: Babaanne geriye açılır
      if (!yakinPoz(b)) { const e = ARALIK.fezaBabaanne - Math.abs(b.x - P.x); vBa = arka * istenen(e); }
      // Bilbo ↔ Feza: Bilbo öne açılır (Babaanne'nin karşı yanı)
      if (Math.sign(i.x - P.x) !== arka || Math.abs(i.x - P.x) < 4) { /* Bilbo arka taraftaysa itme; kendi takibi öne geçirir */ }
      else { const e = ARALIK.fezaBilbo - Math.abs(i.x - P.x); vBi = -arka * istenen(e); }
    }
    // Babaanne ↔ Bilbo (Feza yürürken de): ikisi zıt yönlere azar azar
    const eBB = ARALIK.babaanneBilbo - Math.abs(b.x - i.x);
    if (eBB > OLU_BOLGE) { const s = Math.sign(i.x - b.x) || -arka; const v = istenen(eBB) * (baSerbest && biSerbest ? 0.5 : 1); vBi += s * v; vBa -= s * v; }
    iv.ba = yumusak(iv.ba, Math.max(-ITME_HIZ, Math.min(ITME_HIZ, vBa)), dt);
    iv.bi = yumusak(iv.bi, Math.max(-ITME_HIZ, Math.min(ITME_HIZ, vBi)), dt);
    if (!baSerbest) iv.ba = 0; if (!biSerbest) iv.bi = 0;
    if (Math.abs(iv.ba) > 0.5) b.x += iv.ba * dt;
    if (Math.abs(iv.bi) > 0.5) i.x += iv.bi * dt;
    // Peşteki kuzuların aralığını KUZU kendi takibinde koruyor (kuzu15.js, ≥48); burada itilmez (ölçümde itme kuzunun
    // sıçrayış hesabınca eziliyordu). Bu işlev kare başına yeni dizi/nesne üretmez.
  }
  if (window.YUN15 && typeof YUN15.sonra === 'function') YUN15.sonra(it);
})();
