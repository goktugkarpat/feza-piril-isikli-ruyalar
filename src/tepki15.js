/* tepki15.js — Bölüm 15 (Babaannemin Yün Ülkesi): "eğlence" katmanı (sahibi: TEPKI).
   Ebeveynin isteği: "oynanış çok eğlenceli olsun" → rüyanın her anında çocuğun elinin altında eğlenceli bir şey olsun.
   1) Karakterlere dokununca kısa tepki: Feza (hop / sevinç), Bilbo (BILBO15.tepki ya da havla-silkelen-zıpla-hapşır),
      Babaanne (BABAANNE15.tepki), Pırıl (takla / sevinç zıplaması), peşteki kuzular (hop + mee).
      Bir etkinlik karakteri devralmışsa (st.sahip) karışmaz. Durakların dokunuşları ÖNCE gelir (bu durak en son kaydolur).
   2) Yol boyu toplanabilir PONPONLAR: durakların boş yerlerinde havada yay çizen 3–5'li diziler. Feza değince "pof" + yükselen nota,
      ponpon Babaanne'nin sepetine süzülür; dizi bitince minik sevinç (Bilbo havlar ya da ponpon yağmuru). Sayaç/yazı yok.
   3) Küçük sürprizler (her biri bir kez, aynı anda tek): kaçak düğme (Bilbo peşinden), örgü mantar-minderler ("gıy"),
      ponpon ağaçtan sarkan ip salıncak (dokununca / çarpınca sallanır), yün top ailesi, sepetten fırlayan yumak.
   Yalnız BOLUM_NO===15 iken iş yapar. Karede yeni nesne üretilmez (sabit havuzlar); ekran dışı çizilmez; gradyan yalnız önbellekte. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const ZEMIN = 720;
  const sut = c => c * T + T / 2;
  const PI2 = Math.PI * 2;
  const yumusak = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ses = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} };
  const gorunur = (x, pay) => { const vw = typeof VW === 'number' ? VW : 1400; return x > cam.x - pay && x < cam.x + vw + pay; };
  const oyunda = () => typeof DURUM !== 'undefined' && DURUM === 'oyun';
  const parilti = (x, y, n, renkler) => { try { if (typeof burst === 'function') burst(x, y, n || 5, renkler || ['#fff6d8', '#ffd6f2', '#ffffff'], 90, .55, 5); } catch (e) {} };

  // Sıcak pastel renkler (yün dünyasıyla aynı aile)
  const RENK = ['#f4a58f', '#8fd6b4', '#b9a2e6', '#f2c45e', '#f59bbd', '#8cc8ee'];
  const koyu = (hex, k) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r * (1 - k)) + ',' + Math.round(gg * (1 - k)) + ',' + Math.round(b * (1 - k)) + ')'; };
  const acik = (hex, k) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r + (255 - r) * k) + ',' + Math.round(gg + (255 - gg) * k) + ',' + Math.round(b + (255 - b) * k) + ')'; };

  // ══════════ Önbellek: pofuduk ponpon (her renk bir kez çizilir; gradyan yalnız burada) ══════════
  const PP_R = 17, PP_OLC = 3, PP_BOY = Math.ceil((PP_R + 8) * 2 * PP_OLC);
  const PP_IM = [];
  function ponponResmi(i) {
    if (PP_IM[i]) return PP_IM[i];
    const cv2 = document.createElement('canvas'); cv2.width = cv2.height = PP_BOY;
    const c = cv2.getContext('2d'); c.scale(PP_OLC, PP_OLC); c.translate(PP_BOY / PP_OLC / 2, PP_BOY / PP_OLC / 2);
    const R = PP_R, col = RENK[i];
    // tüylü kenar: küçük tombul kabarıklar (gölgeli alt, açık üst)
    for (let k = 0; k < 18; k++) {
      const a = k / 18 * PI2 + (k % 2) * .12, rr = R * (.86 + (k % 3) * .05);
      c.fillStyle = Math.sin(a) > .2 ? koyu(col, .16) : col;
      c.beginPath(); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, R * .3, 0, PI2); c.fill();
    }
    // gövde: ışık sol üstten (hacim)
    const gr = c.createRadialGradient(-R * .35, -R * .4, R * .1, 0, 0, R * 1.05);
    gr.addColorStop(0, acik(col, .55)); gr.addColorStop(.55, col); gr.addColorStop(1, koyu(col, .2));
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, R * .92, 0, PI2); c.fill();
    // yün lifleri: kısa kıvrık çizgiler (az, okunur)
    c.strokeStyle = acik(col, .4); c.lineWidth = 1.1; c.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const a = k * 2.3, rr = R * (.3 + (k % 3) * .18);
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      c.beginPath(); c.arc(x, y, R * .22, a, a + 1.6); c.stroke();
    }
    // parlak nokta
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-R * .38, -R * .42, R * .2, R * .13, -.6, 0, PI2); c.fill();
    PP_IM[i] = cv2; return cv2;
  }
  // ponpon çiz: (x,y) merkez, olcek, ezilme (sx, sy)
  function ponponCiz(x, y, renk, olc, sx, sy) {
    const im = ponponResmi(renk), b = PP_BOY / PP_OLC * olc;
    g.drawImage(im, x - b * sx / 2, y - b * sy / 2, b * sx, b * sy);
  }

  // ══════════ 2) Yol boyu ponpon dizileri ══════════
  // [baş sütunu, adet, tepe yüksekliği (zeminden; ~150 zıplamayla, ~110 yürüyerek kafayla değer)]
  // Duraklarla çakışmayan boş yerler (BOLUM15.md + durak dosyalarındaki sütunlar): köprü yumakları 284–318/354–368/408–422 arası,
  // kuzu çayırında kuzu evlerinin arası, yelek koltuğundan (975) sonra, çiçek bahçesi bitişi. KAYDIRAK, BALON ve FINAL'de YOK.
  const DIZI_TANIM = [
    [263, 4, 150], [330, 5, 160], [383, 4, 150], [438, 3, 120],
    [528, 4, 155], [646, 5, 165], [671, 3, 130], [928, 4, 150], [1004, 4, 150], [1050, 5, 160], [1262, 4, 150]
  ];
  const DIZILER = [], PONPON = [];
  DIZI_TANIM.forEach(([c0, n, h], di) => {
    const d = { i: di, n, kalan: n, bitti: false, sevT: 0 };
    DIZILER.push(d);
    for (let k = 0; k < n; k++) {
      const u = n === 1 ? .5 : k / (n - 1);
      const x = sut(c0) + k * 52;
      const yuk = 62 + (h - 62) * Math.sin(u * Math.PI);   // uçlar yürürken alınır, tepe zıplayınca
      PONPON.push({ d, x, y: ZEMIN - yuk, renk: (di + k) % RENK.length, faz: di * 1.3 + k * .9,
        durum: 0,           // 0 havada, 1 hazırlık (ezilme), 2 sepete uçuyor, 3 bitti
        t: 0, x0: 0, y0: 0, ez: 0, ezV: 0 });
    }
  });
  let notaN = 0, notaT = 9, yagmurT = 0, kutlamaSira = 0, renkKatki = 0;

  // sepetin yeri (Babaanne'nin önündeki el; yoksa Feza'nın üstü)
  const HEDEF = { x: 0, y: 0, yon: 1 };
  function sepetYeri() {
    const B = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
    // kol sepeti Babaanne'nin önde kalan elinde, bel hizasında (yüzünü kapatmamak için hep alttan/önden girer)
    if (B) { HEDEF.x = B.x + (B.yon || 1) * 16; HEDEF.y = B.y - 50; HEDEF.yon = B.yon || 1; }
    else { HEDEF.x = P.x; HEDEF.y = P.y - 120; }
    return HEDEF;
  }

  // ponpon yağmuru havuzu (dizi bitince; 12 tane, yeniden kullanılır)
  const YAGMUR = [];
  for (let k = 0; k < 12; k++) YAGMUR.push({ aktif: false, x: 0, y: 0, vx: 0, vy: 0, r: 0, renk: 0, don: 0, t: 0 });
  function yagmurBaslat(x) {
    let k = 0;
    for (const p of YAGMUR) {
      p.aktif = true; p.t = 0; p.x = x + (k - 5.5) * 26 + (Math.random() - .5) * 14; p.y = cam.y - 30 - Math.random() * 120;
      p.vx = (Math.random() - .5) * 30; p.vy = 60 + Math.random() * 60; p.r = .45 + Math.random() * .25; p.renk = k % RENK.length; p.don = 0; k++;
    }
    yagmurT = 2.6;
  }

  function diziBitti(d) {
    d.bitti = true; d.sevT = 1;
    const B = window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null;
    kutlamaSira++;
    if (kutlamaSira % 2 === 1 && B && !B.sahip && Math.abs(B.x - P.x) < 500) {
      try { BILBO15.poz('zipla', .7); } catch (e) {}
      setTimeout(() => { try { if (!BILBO15.st.sahip) BILBO15.poz('havla', 1); } catch (e) {} ses('hav', { kez: 2 }); }, 650);
    } else yagmurBaslat(P.x + (P.f || 1) * 60);
    // renk katkısı: rüya boyunca en çok iki kez, yalnız yer varsa
    if (renkKatki < 2 && (d.i === 2 || d.i === 8) && typeof V15 !== 'undefined') {
      V15.renkler = V15.renkler || [];
      const r = RENK[(d.i + 1) % RENK.length];
      if (V15.renkler.length < 6 && V15.renkler.indexOf(r) < 0) { V15.renkler.push(r); renkKatki++; }
    }
  }

  function ponponAdim(dt) {
    notaT += dt; if (notaT > 2.2) notaN = 0;
    const px = P.x, py = P.y;
    for (const p of PONPON) {
      if (p.durum === 3) continue;
      // yay: dokunulan/çarpılan ponpon yaylanır
      p.ezV += (-p.ez * 220 - p.ezV * 9) * dt; p.ez += p.ezV * dt;
      if (p.durum === 0) {
        if (Math.abs(p.x - px) > 600) continue;
        // Feza'nın gövdesi (ayak → baş ~86 birim) ponpona değdi mi
        const dx = p.x - px;
        if (Math.abs(dx) < 38 && p.y > py - 106 && p.y < py + 16 && !P.ucus) {
          p.durum = 1; p.t = 0; p.ez = .35; p.ezV = 0;
          if (notaT < 2.2) notaN = Math.min(7, notaN + 1); else notaN = 0;
          notaT = 0;
          ses('pof', { n: notaN });
          parilti(p.x, p.y, 5, [RENK[p.renk], '#ffffff', acik(RENK[p.renk], .5)]);
        }
      } else if (p.durum === 1) {        // hazırlık: ezilip kabarır (0,12 sn), sonra sepete fırlar
        p.t += dt;
        if (p.t > .12) { p.durum = 2; p.t = 0; p.x0 = p.x; p.y0 = p.y; }
      } else if (p.durum === 2) {        // sepete süzülür: yukarı yay, yavaşlayarak oturur, küçülür
        p.t += dt / .75;
        const h = sepetYeri(), u = yumusak(Math.min(1, p.t));
        const tx = h.x, ty = h.y, cx = (p.x0 + tx) / 2 + h.yon * 50, cy = Math.min(p.y0 - 50, ty - 30);   // önden, alçak yay: Babaanne'nin yüzünden geçmez
        p.x = (1 - u) * (1 - u) * p.x0 + 2 * u * (1 - u) * cx + u * u * tx;
        p.y = (1 - u) * (1 - u) * p.y0 + 2 * u * (1 - u) * cy + u * u * ty;
        if (p.t >= 1) {
          p.durum = 3; p.d.kalan--;
          if (p.d.kalan <= 0 && !p.d.bitti) diziBitti(p.d);
        }
      }
    }
    for (const d of DIZILER) if (d.sevT > 0) d.sevT = Math.max(0, d.sevT - dt);
    if (yagmurT > 0) {
      yagmurT -= dt;
      for (const p of YAGMUR) {
        if (!p.aktif) continue;
        p.t += dt; p.vy = Math.min(150, p.vy + 90 * dt); p.x += (p.vx + Math.sin(p.t * 3 + p.renk) * 24) * dt; p.y += p.vy * dt; p.don += dt * 2;
        if (p.y > ZEMIN - 10 || yagmurT <= 0) { p.aktif = false; if (p.y > ZEMIN - 14) parilti(p.x, ZEMIN - 12, 2, [RENK[p.renk], '#fff']); }
      }
    }
  }

  function ponponCizHepsi(tm, uctu) {
    for (const p of PONPON) {
      if (p.durum === 3) continue;
      // uçan ponpon Feza'dan ayrılana dek karakterlerin ARKASINDA çizilir (Feza'nın yüzünü kapatmasın)
      const onde = p.durum === 2 && p.t > .35;
      if (onde !== uctu) continue;
      if (!gorunur(p.x, 60)) continue;
      const nefes = Math.sin(tm * 2.1 + p.faz);
      let y = p.y + (p.durum === 0 ? nefes * 4 : 0);
      let sx = 1 + p.ez * .5 + nefes * .03, sy = 1 - p.ez * .45 - nefes * .03, olc = 1;
      if (p.durum === 1) { const u = p.t / .12; sx = 1 + .3 * (1 - u) - .1 * u; sy = 1 - .3 * (1 - u) + .2 * u; }
      if (p.durum === 2) { olc = 1 - .55 * yumusak(Math.min(1, p.t)); const sp = Math.sin(Math.min(1, p.t) * Math.PI); sx = 1 - .12 * sp; sy = 1 + .14 * sp; }
      // yerdeki soluk gölge: yüksekliği okutur
      if (p.durum === 0) {
        const yuk = ZEMIN - y, a = Math.max(.05, .16 - yuk * .0006);
        g.fillStyle = 'rgba(90,60,70,' + a.toFixed(3) + ')';
        g.beginPath(); g.ellipse(p.x, ZEMIN - 3, 13 - yuk * .02, 3.5, 0, 0, PI2); g.fill();
      }
      ponponCiz(p.x, y, p.renk, olc * 1.15, sx, sy);
    }
    if (uctu && yagmurT > 0) for (const p of YAGMUR) {
      if (!p.aktif || !gorunur(p.x, 40)) continue;
      const sw = Math.sin(p.don * 2) * .08;
      ponponCiz(p.x, p.y, p.renk, p.r, 1 + sw, 1 - sw);
    }
  }

  // ══════════ 1) Karakterlere dokununca tepki ══════════
  const TP = { fezaI: 0, bilboI: 0, pirilI: 0, son: 0, fezaT: 0 };
  const BILBO_SIRA = [['havla', 1.0, 'hav'], ['silkelen', 1.1, null], ['zipla', .8, 'hav'], ['hapsir', 1.25, null], ['otur', .9, null]];

  function fezaTepki() {
    if (P.ucus || !P.ground) return false;
    const i = TP.fezaI++ % 3;
    if (i === 1 && P.a_pose) {                       // sevinç: kollar havada küçük "ta-da"
      P.a_cheerT = .6; P.a_cheerO = { x: P.x + (P.f || 1) * 60, y: P.y - 40 }; P.a_cheerDir = P.f || 1; P.a_sit = 0; P.a_act = '';
      P.vy = -330; P.ground = false; P.jumpT = 0;
    } else {                                         // kıkırdayıp hoplar (ikinci tur biraz daha yüksek)
      P.vy = i === 2 ? -560 : -420; P.ground = false; P.jumpT = 0; P.coyote = 0; P.bounce = false;
    }
    ses('zip', { g: .25 + i * .1 });
    parilti(P.x, P.y - 90, 4);
    return true;
  }
  function bilboTepki() {
    const B = BILBO15.st;
    if (!B.hazir || B.sahip) return false;
    if (typeof BILBO15.tepki === 'function') {
      const r = BILBO15.tepki();
      if (!r) return false;                         // bir durak Bilbo'yu tutuyor: karışma
      if (r === 'havla') ses('hav', { kez: 1 }); else if (r === 'silkelen' || r === 'karin') ses('zip', { g: .2 });
      parilti(B.x + (B.yon || 1) * 26, B.y - 60, 3, ['#ffe9b0', '#ffffff', '#8cc8ee']);
      return true;
    }
    const [poz, sn, s] = BILBO_SIRA[TP.bilboI++ % BILBO_SIRA.length];
    try { BILBO15.poz(poz, sn); } catch (e) {}
    if (s) ses(s, { kez: 1 });
    parilti(B.x + (B.yon || 1) * 26, B.y - 60, 3, ['#ffe9b0', '#ffffff', '#8cc8ee']);
    return true;
  }
  function babaanneTepki() {
    const s = BABAANNE15.st;
    if (!s.hazir || s.sahip || typeof BABAANNE15.tepki !== 'function') return false;
    const r = BABAANNE15.tepki();
    if (!r) return false;
    ses('tikir', { n: TP.son++ % 8 });
    parilti(s.x, s.y - 138, 3, ['#ffd6e0', '#ffffff', '#f59bbd']);
    return true;
  }
  function pirilTepki() {
    if (typeof D === 'undefined' || typeof drFree !== 'function' || typeof drMode !== 'function' || !drFree()) return false;
    const i = TP.pirilI++ % 2;
    // takla çemberi (R 20, ileri-yukarı) Feza'nın kutusuna (P.x±40, baş P.y-100) girmesin: yakınsa yerinde değil, Feza'dan uzakta sevinir
    const yon = D.face || 1, tx = D.x + yon * 20, yakin = Math.abs(D.x - P.x) < 70 && D.y > P.y - 150;
    if (i === 0 && !yakin && !(Math.abs(tx - P.x) < 60 && D.y - 40 < P.y)) { drMode('ilgi'); D.ik = 'takla'; D.ip = 0; D.tx0 = D.x; D.ty0 = D.y; D.tkDir = yon; }
    else {
      const yan = Math.sign(D.x - P.x) || -(P.f || 1);
      drMode('sevin'); D.sx0 = yakin ? P.x + yan * 72 : D.x; D.sy0 = Math.min(D.y - 16, P.y - 150); D.sevDur = .8;
    }
    ses('yildiz', { n: 2 + i * 2 });
    if (typeof drSparkle === 'function') drSparkle(D.x, D.y, 5, 70);
    return true;
  }
  // dünya noktası ekranda zıplama düğmesinin (oyun.js dugmede) üstüne mi düşüyor
  function dugmeArkasi(wx, wy) {
    try {
      if (typeof dugmede !== 'function' || typeof cv === 'undefined') return false;
      const r = cv.getBoundingClientRect();
      return !!dugmede((wx - cam.x) * S / DPR + r.left, (wy - cam.y) * S / DPR + r.top);
    } catch (e) { return false; }
  }
  function kuzuTepki(x, y) {
    if (!window.KZ15 || !KZ15.kuzular) return false;
    for (const k of KZ15.kuzular) {
      if (k.durum !== 'takip' && k.durum !== 'bekle') continue;
      const m = KZ15.topMerkez ? KZ15.topMerkez(k) : { x: k.x, y: k.y - 50, r: 50 };
      if (Math.hypot(x - m.x, y - m.y) > m.r) continue;
      if (dugmeArkasi(m.x, m.y)) continue;                  // düğmenin arkasındaki kuzu: dokunuş düğmenindir, yanlışlıkla zıplatma olmasın
      if (typeof KZ15.tepki === 'function') return !!KZ15.tepki(k.i);   // KUZU'nun kendi hop + mee'si (sesi de o çalar)
      if (k.sic) return false;
      k.meleT = .9; k.keyif = 1;
      k.sic = { u: 0, T: .45, x0: k.x, y0: k.y, x1: k.x, y1: k.y, h: 30 };
      ses('mee', { n: k.i % 3 });
      return true;
    }
    return false;
  }

  // Dönüş: true yalnız Feza'ya dokununca (olay yutulur). Bilbo, Babaanne, Pırıl ve kuzular tepki verir ama dokunuş YUTULMAZ:
  // çocuk yürümek için parmağını öndeki Bilbo'ya ya da arkadaki Babaanne'ye bastığında Feza yine o yöne yürür.
  function karakterDokun(x, y) {
    // önce küçük olanlar ve öndekiler: Pırıl → Feza → Bilbo → kuzular → Babaanne
    if (typeof D !== 'undefined' && Number.isFinite(D.x) && Math.hypot(x - D.x, y - D.y) < 42 && pirilTepki()) return false;
    if (Math.abs(x - P.x) < 36 && y > P.y - 96 && y < P.y + 6 && fezaTepki()) return true;
    if (window.BILBO15 && BILBO15.st && BILBO15.st.hazir && !BILBO15.st.cizme) {
      const B = BILBO15.st;
      if (Math.abs(x - B.x) < 50 && y > B.y - 66 && y < B.y + 6 && bilboTepki()) return false;
    }
    if (kuzuTepki(x, y)) return false;
    if (window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir) {
      const s = BABAANNE15.st;
      if (Math.abs(x - s.x) < 38 && y > s.y - 140 && y < s.y + 6 && babaanneTepki()) return false;
    }
    return false;
  }

  // ══════════ 3) Küçük sürprizler ══════════
  let surprizAktif = null;   // aynı anda tek sürpriz

  // a) Kaçak düğme: Feza köprüyü geçince arkadan yuvarlanıp önden kaçar; Bilbo peşinden koşar, sonra döner.
  const DUGME = { tetik: sut(462), durum: 0, x: 0, y: ZEMIN, aci: 0, v: 0, t: 0, hop: 0, hopV: 0, renk: '#e8735f' };
  function dugmeAdim(dt) {
    const d = DUGME;
    if (d.durum === 0) {
      const bilboBos = window.BILBO15 && BILBO15.st && BILBO15.st.hazir && !BILBO15.st.sahip;
      if (!surprizAktif && P.x > d.tetik && P.x < d.tetik + 600 && (bilboBos || P.x > d.tetik + 30 * T)) { d.durum = 1; d.t = 0; d.x = P.x - 260; d.v = 0; surprizAktif = d; }
      return;
    }
    if (d.durum !== 1) return;
    d.t += dt;
    d.v = Math.min(520, d.v + 700 * dt);
    d.x += d.v * dt; d.aci += d.v * dt / 26;
    // küçük taşlara çarpmış gibi seğirtmeler (hacimli zıplama)
    d.hopV -= 1500 * dt; d.hop += d.hopV * dt; if (d.hop < 0) { d.hop = 0; d.hopV = d.t < 3 && Math.random() < .5 ? 220 : 0; }
    if (d.t > .6 && !d.bilbo && window.BILBO15 && BILBO15.st && BILBO15.st.hazir && !BILBO15.st.sahip) {
      d.bilbo = true; try { BILBO15.devral('tepki15'); BILBO15.git(d.x + 900); } catch (e) {} ses('hav', { kez: 2 });
    }
    if (d.bilbo && BILBO15.st.sahip === 'tepki15') { try { BILBO15.git(Math.min(d.x - 40, P.x + 250)); } catch (e) {} }
    if (d.x > cam.x + (typeof VW === 'number' ? VW : 1400) + 120 || d.t > 5) {
      d.durum = 2; surprizAktif = null;
      if (d.bilbo) try { BILBO15.birak('tepki15'); BILBO15.poz('silkelen', 1); } catch (e) {}
    }
  }
  function dugmeCiz() {
    const d = DUGME; if (d.durum !== 1 || !gorunur(d.x, 60)) return;
    const R = 24, y = d.y - R - d.hop;
    // gölge
    g.fillStyle = 'rgba(90,60,70,.14)'; g.beginPath(); g.ellipse(d.x, ZEMIN - 3, R * .9, 4, 0, 0, PI2); g.fill();
    // kalınlık (arka kenar, biraz kaydırılmış): dönerken hacim görünür
    g.fillStyle = koyu(d.renk, .32); g.beginPath(); g.arc(d.x - 4, y + 1, R, 0, PI2); g.fill();
    g.fillStyle = d.renk; g.beginPath(); g.arc(d.x, y, R, 0, PI2); g.fill();
    g.strokeStyle = koyu(d.renk, .18); g.lineWidth = 3; g.beginPath(); g.arc(d.x, y, R * .72, 0, PI2); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(d.x - 8, y - 10, 7, 4, -.6, 0, PI2); g.fill();
    g.fillStyle = koyu(d.renk, .45);
    for (let k = 0; k < 4; k++) { const a = d.aci + k * Math.PI / 2 + .785; g.beginPath(); g.arc(d.x + Math.cos(a) * 7, y + Math.sin(a) * 7, 3.2, 0, PI2); g.fill(); }
  }

  // b) Örgü mantar-minderler: üstüne basınca ezilip "gıy"; yaylanarak kabarır. (yolu kapatmaz; cisim değil)
  const MANTAR = [[704, '#f59bbd'], [711, '#f2c45e'], [1072, '#8fd6b4']].map(([c, r]) => ({ x: sut(c), renk: r, ez: 0, ezV: 0, ustte: false }));
  function mantarAdim(dt) {
    for (const m of MANTAR) {
      if (Math.abs(m.x - P.x) > 700) { m.ez = 0; continue; }
      const ust = Math.abs(P.x - m.x) < 28 && P.y > ZEMIN - 30 && !P.ucus;
      // basınca ince, komik "gıy": MUZIK_ADLAR'daki en tiz 'pit'
      if (ust && !m.ustte) { m.ezV -= 6; ses('pit', { n: 7 }); parilti(m.x, ZEMIN - 30, 3, [m.renk, '#ffffff']); }
      m.ustte = ust;
      const hedef = ust ? .45 : 0;
      m.ezV += ((hedef - m.ez) * 260 - m.ezV * 11) * dt; m.ez += m.ezV * dt;
    }
  }
  function mantarCiz(tm) {
    for (const m of MANTAR) {
      if (!gorunur(m.x, 50)) continue;
      const ez = m.ez, sx = 1 + ez * .45, sy = 1 - ez * .55, x = m.x, y = ZEMIN;
      // sap (kısa, tombul)
      g.fillStyle = '#fbefe0'; g.beginPath(); g.ellipse(x, y - 9 * sy, 10 * sx, 10 * sy, 0, 0, PI2); g.fill();
      // şapka: yarım kubbe + ilmek kabarıkları + benekler (ponpon)
      const sh = 22 * sy, sw = 27 * sx, ty = y - 16 * sy;
      g.fillStyle = koyu(m.renk, .15); g.beginPath(); g.ellipse(x, ty + 2, sw, 6 * sy + 2, 0, 0, PI2); g.fill();
      g.fillStyle = m.renk; g.beginPath(); g.ellipse(x, ty, sw, sh, 0, Math.PI, PI2); g.fill();
      g.strokeStyle = koyu(m.renk, .12); g.lineWidth = 1.6;
      for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(x + k * sw * .32, ty - sh * .45, sw * .13, sh * .4, 0, 0, Math.PI); g.stroke(); }
      g.fillStyle = '#fff8ec';
      g.beginPath(); g.arc(x - sw * .4, ty - sh * .5, 3.6, 0, PI2); g.arc(x + sw * .15, ty - sh * .78, 3.2, 0, PI2); g.arc(x + sw * .5, ty - sh * .35, 2.8, 0, PI2); g.fill();
      g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(x - sw * .3, ty - sh * .7, sw * .22, sh * .16, -.4, 0, PI2); g.fill();
      // tepe ponponu (bere gibi; ezilince kafa sallar)
      ponponCiz(x + ez * 6 * Math.sin(tm * 9), ty - sh - 4, (MANTAR.indexOf(m) + 3) % RENK.length, .38, 1 + ez * .3, 1 - ez * .3);
    }
  }

  // c) İp salıncak: ponpon ağaçtan (sütun 898) sarkan ip ve yün minder oturak. Dokununca ya da Feza çarpınca sallanır.
  const SAL = { x: sut(898) + 34, ust: ZEMIN - 196, boy: 140, a: 0, av: 0, ilk: true };
  function salincakAdim(dt) {
    if (Math.abs(SAL.x - P.x) > 900) return;
    // Feza oturağa çarparsa (yürürken) yumuşak itme
    const ox = SAL.x + Math.sin(SAL.a) * SAL.boy, oy = SAL.ust + Math.cos(SAL.a) * SAL.boy;
    if (Math.abs(P.x - ox) < 26 && P.y - 70 < oy && P.y > oy - 10 && Math.abs(P.vx || 0) > 40) SAL.av += Math.sign(P.vx) * 3.2 * dt * 8;
    SAL.av += (-Math.sin(SAL.a) * 7.5 - SAL.av * .55) * dt; SAL.a += SAL.av * dt;
    if (Math.abs(SAL.a) > .75) { SAL.a = Math.sign(SAL.a) * .75; SAL.av *= -.3; }   // yumuşak sınır
  }
  function salincakDokun(x, y) {
    const ox = SAL.x + Math.sin(SAL.a) * SAL.boy, oy = SAL.ust + Math.cos(SAL.a) * SAL.boy;
    if (Math.abs(x - ox) > 50 || y < SAL.ust + 30 || y > oy + 30) return false;
    SAL.av += (x < ox ? 1 : -1) * 1.5 + (SAL.av >= 0 ? .35 : -.35);   // her dokunuş biraz daha sallar
    ses('tikir', { n: 4 }); parilti(ox, oy, 3, ['#f2c45e', '#ffffff']);
    if (SAL.ilk && window.BILBO15 && BILBO15.st && !BILBO15.st.sahip) { SAL.ilk = false; try { BILBO15.poz('havla', .9); } catch (e) {} ses('hav', { kez: 1 }); }
    return true;
  }
  function salincakCiz(tm) {
    if (!gorunur(SAL.x, 200)) return;
    const a = SAL.a, s = Math.sin(a), c = Math.cos(a), L = SAL.boy;
    const ox = SAL.x + s * L, oy = SAL.ust + c * L;
    // iki ip (hafif sarkık, dalga gecikmeli)
    g.strokeStyle = '#e8d0b0'; g.lineWidth = 2.4; g.lineCap = 'round';
    for (const k of [-16, 16]) {
      const x0 = SAL.x + k, x1 = ox + k * c, y1 = oy - k * s * .3;
      g.beginPath(); g.moveTo(x0, SAL.ust); g.quadraticCurveTo((x0 + x1) / 2 - SAL.av * 6, (SAL.ust + y1) / 2, x1, y1); g.stroke();
    }
    // düğüm ponponları (dalın altında)
    ponponCiz(SAL.x - 16, SAL.ust, 4, .3, 1, 1); ponponCiz(SAL.x + 16, SAL.ust, 4, .3, 1, 1);
    // oturak: kalın yün minder (yuvarlak köşe, sarım çizgileri)
    g.save(); g.translate(ox, oy); g.rotate(a * .6);
    g.fillStyle = '#c98a5a'; g.beginPath(); g.ellipse(0, 4, 26, 6, 0, 0, PI2); g.fill();
    g.fillStyle = '#f2c45e'; g.beginPath(); g.ellipse(0, 0, 26, 7, 0, 0, PI2); g.fill();
    g.strokeStyle = '#d9a640'; g.lineWidth = 1.4;
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 9 - 3, -6); g.quadraticCurveTo(k * 9, 0, k * 9 - 3, 6); g.stroke(); }
    g.restore();
  }

  // d) Yün top ailesi: büyük-orta-küçük üç yumak arka planda sağdan sola hoplayarak geçer (Feza'ya bakar gibi).
  const AILE = { tetik: sut(1030), durum: 0, t: 0, x: 0, uyeler: [{ r: 24, renk: '#9d7fe0', faz: 0 }, { r: 17, renk: '#4fb88a', faz: .35 }, { r: 12, renk: '#ee7f62', faz: .7 }] };
  function aileAdim(dt) {
    const a = AILE;
    if (a.durum === 0) {
      if (!surprizAktif && P.x > a.tetik && P.x < a.tetik + 800) { a.durum = 1; a.t = 0; a.x = cam.x + (typeof VW === 'number' ? VW : 1400) + 60; surprizAktif = a; }
      return;
    }
    if (a.durum !== 1) return;
    a.t += dt; a.x -= 110 * dt;
    if (a.t > .3 && !a.sesli) { a.sesli = true; ses('pof', { n: 5 }); }
    if (a.x < cam.x - 200 || a.t > 16) { a.durum = 2; surprizAktif = null; }
  }
  function aileCiz(tm) {
    const a = AILE; if (a.durum !== 1) return;
    const yer = ZEMIN - 30;   // yolun gerisindeki çim şeridi (arka katman)
    a.uyeler.forEach((u, i) => {
      const x = a.x + i * 40 + u.r * .8;
      if (!gorunur(x, 40)) return;
      const ph = (a.t * 2.4 + u.faz) % 1, hop = Math.sin(ph * Math.PI) * (22 + u.r * .8);
      const yer2 = ph < .12 || ph > .9 ? 1 : 0;     // yere değince ezilir
      const sx = 1 + yer2 * .18 - (1 - yer2) * .05 * Math.sin(ph * Math.PI), sy = 1 - yer2 * .2 + (1 - yer2) * .07 * Math.sin(ph * Math.PI);
      const cx = x, cy = yer - u.r * .8 * sy - hop * .8;
      g.fillStyle = 'rgba(90,60,70,.12)'; g.beginPath(); g.ellipse(cx, yer, u.r * (1 - hop / 120), 3, 0, 0, PI2); g.fill();
      g.save(); g.translate(cx, cy); g.scale(sx * .8, sy * .8);
      g.fillStyle = u.renk; g.beginPath(); g.arc(0, 0, u.r, 0, PI2); g.fill();
      g.strokeStyle = koyu(u.renk, .32); g.lineWidth = 2; g.stroke();   // kenar: pastel tepelerin önünde okunsun
      // sarım çizgileri yuvarlandıkça akar (sola giderken saat yönünün tersine)
      g.strokeStyle = koyu(u.renk, .18); g.lineWidth = 1.6;
      const ak = -a.t * 3.2;
      for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(0, 0, u.r * .85, u.r * (.3 + k * .22), ak + k * .9, 0, PI2); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-u.r * .35, -u.r * .4, u.r * .28, u.r * .17, -.5, 0, PI2); g.fill();
      // minik gözler (Feza'ya bakar) + gülümseme
      const bak = Math.sign(P.x - cx) * u.r * .12;
      g.fillStyle = '#4a3040'; g.beginPath(); g.arc(-u.r * .28 + bak, -u.r * .05, u.r * .1, 0, PI2); g.arc(u.r * .22 + bak, -u.r * .05, u.r * .1, 0, PI2); g.fill();
      g.strokeStyle = '#4a3040'; g.lineWidth = 1.3; g.beginPath(); g.arc(bak - u.r * .03, u.r * .12, u.r * .18, .2, Math.PI - .2); g.stroke();
      g.restore();
      // yumaktan arkaya uzanan ip (ailenin izi)
      g.strokeStyle = koyu(u.renk, .1); g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx + u.r * .95, cy + u.r * .3); g.quadraticCurveTo(cx + u.r + 6, yer - 2, cx + u.r + 16, yer - 1); g.stroke();
    });
  }

  // e) Sepetten fırlayan yumak: Babaanne'nin sepetinden bir yumak zıplayıp havada takla atar ve geri atlar (Bilbo başını kaldırır).
  const FIRLA = { tetik: sut(560), bekle: 0, durum: 0, t: 0, x0: 0, y0: 0, x: 0, y: 0, renk: '#f59bbd' };
  function firlaAdim(dt) {
    const f = FIRLA;
    if (f.durum === 0) {
      const B = window.BABAANNE15 && BABAANNE15.st;
      const vw = typeof VW === 'number' ? VW : 1400;
      f.bekle = P.ground && Math.abs(P.vx || 0) < 20 && !P.ucus ? f.bekle + dt : 0;
      if (!surprizAktif && B && B.hazir && !B.sahip && P.x > f.tetik && P.x < sut(1470) && f.bekle > 4 && B.x > cam.x + 140 && B.x < cam.x + vw - 140) {
        f.durum = 1; f.t = 0; surprizAktif = f; ses('zip', { g: .5 });
        if (window.V15 && V15.renkler && V15.renkler.length) f.renk = V15.renkler[V15.renkler.length - 1];
      }
      return;
    }
    if (f.durum !== 1) return;
    f.t += dt;
    const h = sepetYeri(); f.x0 = h.x; f.y0 = h.y;
    if (f.t > 1.5) {
      f.durum = 2; surprizAktif = null; ses('pof', { n: 1 });
      if (window.BABAANNE15 && !BABAANNE15.st.sahip) try { BABAANNE15.poz('sasir', .9); } catch (e) {}
    }
  }
  function firlaCiz(tm) {
    const f = FIRLA; if (f.durum !== 1) return;
    const u = Math.min(1, f.t / 1.5);
    // hazırlık (sepette titrer) → yukarı yay → geri düşer → sepette oturur
    let x = f.x0, y = f.y0, sx = 1, sy = 1, don = 0;
    if (u < .15) { const k = u / .15; y -= 4 * Math.sin(k * 20); sx = 1 + .2 * k; sy = 1 - .2 * k; }
    else if (u < .9) {
      const k = (u - .15) / .75;
      x += Math.sin(k * Math.PI) * 46 * (window.BABAANNE15 ? BABAANNE15.st.yon || 1 : 1); y -= Math.sin(k * Math.PI) * 130; don = k * PI2;
      const v = Math.cos(k * Math.PI); sx = 1 - .1 * Math.abs(v); sy = 1 + .14 * Math.abs(v);
    } else { const k = (u - .9) / .1; sx = 1 + .25 * (1 - k); sy = 1 - .25 * (1 - k); }
    const r = 13;
    g.save(); g.translate(x, y); g.scale(sx, sy);
    g.fillStyle = f.renk; g.beginPath(); g.arc(0, 0, r, 0, PI2); g.fill();
    g.strokeStyle = 'rgba(80,40,60,.25)'; g.lineWidth = 1.3;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(0, 0, r * .85, r * (.3 + k * .22), don + k * .9, 0, PI2); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(-4, -4, 3.2, 0, PI2); g.fill();
    g.fillStyle = '#4a3040'; g.beginPath(); g.arc(-3.5, 0, 1.6, 0, PI2); g.arc(3.5, 0, 1.6, 0, PI2); g.fill();   // minik gözler: kaçmaya çalışan yaramaz yumak
    g.restore();
    // ip: sepete bağlı kalır
    g.strokeStyle = f.renk; g.lineWidth = 1.3; g.beginPath(); g.moveTo(f.x0, f.y0); g.quadraticCurveTo((f.x0 + x) / 2 - 10, (f.y0 + y) / 2 + 20, x, y); g.stroke();
  }

  // ══════════ Kayıt ══════════
  let t = 0;
  YUN15.durak({
    ad: 'tepki', x0: 0, x1: 2040,
    adim(dt) {
      if (!oyunda() || !(dt > 0)) return;
      t += dt;
      ponponAdim(dt);
      dugmeAdim(dt); mantarAdim(dt); salincakAdim(dt); aileAdim(dt); firlaAdim(dt);
    },
    cizArka(tm) { g.globalAlpha = 1; aileCiz(t); },   // yumak ailesi yolun GERİSİNDE: karakterlerin önünden hiç geçmez
    ciz(tm) {
      g.globalAlpha = 1; salincakCiz(t); mantarCiz(t); ponponCizHepsi(t, false); dugmeCiz();
    },
    cizOn(tm) { ponponCizHepsi(t, true); firlaCiz(t); },
    // Durakların dokunuşlarından SONRA gelir (bu durak en son kaydolur); yalnız kimse tüketmediyse çağrılır.
    dokun(x, y) {
      if (salincakDokun(x, y)) return true;
      return karakterDokun(x, y);
    }
  });

  // Test kancası
  window.TP15 = {
    get ponponlar() { return PONPON; }, get diziler() { return DIZILER; }, dugme: DUGME, aile: AILE, firla: FIRLA, sal: SAL, mantar: MANTAR,
    get surpriz() { return surprizAktif; }, karakterDokun
  };
})();
