/* kopru15.js — Bölüm 15 (Babaannemin Yün Ülkesi), Durak 3 "Örgü Köprü" (sütun 260–470). Sahibi: KOPRU ajanı.
   Üç yumuşak vadi var; içleri pamuk bulutlarıyla dolu. Her vadinin kıyısında bir yumak durur ve hafifçe ışıldar.
   Feza yumağa yürüyerek dayanırsa, yumağa dokunursa ya da onu parmakla ileri sürüklerse yumak yuvarlanır;
   yuvarlandıkça ipi açılır ve arkasında ilmek ilmek tombul bir örgü köprü belirir ("pıt pıt" yerine oturur).
   Yumak karşıya varınca biraz küçülmüş olur; köprü kalıcıdır, üstünde yürünür ve hafifçe yaylanır.
   - Görünen nesne = hareket: yalnız yumağa temas ilerletir. Bırakılan yumak durur, köprü o kadar kalır.
   - Yol ASLA kapanmaz: zemin katıdır (BOLUM15.md › zemin kuralı); köprüsüz yerde Feza pamuk bulutların üstünde yürür
     ve bulutlar onu yavaşça karşı kıyıya taşır. Feza vadiyi geçip giderse yumak arkada kendi kendine köprüyü tamamlar.
   - 20 sn gerçek ilerleme olmazsa (her vadide en çok bir kez) Bilbo yumağı burnuyla birkaç adım iter.
   - Babaanne büyük köprü örülürken yürürken örer ('or'), karşıya geçince alkışlar ('alkis').
   Kalıp kaynakları (DEĞİŞTİRİLMEDİ): kardan.js (top yuvarlama), ipek13.js (büyüyen platform). Önek: KP15_ / kp15.
   Olaylar: 'yunIlmek' {x,y,renk} (her ilmek oturunca; müzik sahibi "pıt" sesi için), 'yunKopruTamam' {no}, 'yunKopruIt' {no} (ilk itiş). */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const TAU = Math.PI * 2, ZEMIN = 720;
  const KP15_ITV = 175;        // Feza yumağı iterken en çok bu hızla yürür (yumak ağır ama kolay)
  const KP15_SURV = 210;       // parmakla sürüklerken yumağın en çok hızı
  const KP15_IW = 28;          // bir ilmek sütununun genişliği
  const KP15_BULUTV = 95;      // köprüsüz yerde bulutların Feza'yı taşıma hızı

  // Yumak renkleri: [açık, ana, koyu, sarım çizgisi]
  const KP15_RENK = [
    ['#fff0bf', '#ffcf5a', '#d39a32', '#c78a2a'],   // 0 Babaanne'nin altın sarısı ana yumağı (parlak ip ile aynı)
    ['#e3fbef', '#8fdcb8', '#55a886', '#4b9878'],   // 1 nane
    ['#ffe6ee', '#f49ab4', '#c8607f', '#b75573']    // 2 pembe
  ];
  // Vadiler: sütun aralığı, yumak yarıçapı, renk
  const KP15_VADI = [
    { c0: 284, c1: 318, r: 62, renk: 0, buyuk: true },
    { c0: 354, c1: 368, r: 44, renk: 1 },
    { c0: 408, c1: 422, r: 44, renk: 2 }
  ];

  // ───────── yardımcılar ─────────
  const sn = (v, a, b) => v < a ? a : v > b ? b : v;
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function elips(c, x, y, rx, ry, col, rot) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot || 0, 0, TAU); c.fill(); }
  const ON = {};
  const al = (ad, f) => ON[ad] || (ON[ad] = f());
  let saat = 0;
  const gorunur = (x0, x1) => x1 > cam.x - 80 && x0 < cam.x + (typeof VW === 'number' ? VW : W / S) + 80;

  // ───────── önbellek çizimleri (bir kez) ─────────
  // Vadinin içi: sıcak, yumuşak, derin bir pembe-şeftali (gökyüzünün devamı gibi)
  function kp15VadiArka() {
    const im = tuval(8, 256), c = im.getContext('2d');
    const q = c.createLinearGradient(0, 0, 0, 256);
    q.addColorStop(0, '#ffeedd'); q.addColorStop(.35, '#ffd9c8'); q.addColorStop(1, '#f2bcc8');
    c.fillStyle = q; c.fillRect(0, 0, 8, 256);
    return im;
  }
  // Pamuk bulut kümesi (beyaz, altı şeftali gölgeli; hacimli)
  function kp15Bulut(k) {
    const im = tuval(260, 130), c = im.getContext('2d');
    const top = [[60, 78, 44], [112, 62, 54], [170, 70, 48], [212, 84, 36], [36, 92, 30], [140, 92, 50]];
    // gölge katı
    for (const [x, y, r] of top) elips(c, x + 4, y + 10, r, r * .86, k ? '#f6d3d2' : '#ffd9c6');
    for (const [x, y, r] of top) {
      const q = c.createRadialGradient(x - r * .35, y - r * .45, 2, x, y, r * 1.05);
      q.addColorStop(0, '#ffffff'); q.addColorStop(.7, k ? '#fff4f2' : '#fff8f0'); q.addColorStop(1, k ? '#fbe2e0' : '#ffe9dc');
      c.fillStyle = q; c.beginPath(); c.ellipse(x, y, r, r * .86, 0, 0, TAU); c.fill();
    }
    return im;
  }
  // Ayak altı küçük bulut (Feza / Babaanne / Bilbo bulutta yürürken önlerinde)
  function kp15Puf() {
    const im = tuval(120, 60), c = im.getContext('2d');
    for (const [x, y, r] of [[30, 36, 20], [60, 30, 25], [92, 37, 19]]) elips(c, x + 2, y + 5, r, r * .8, '#ffe3d4');
    for (const [x, y, r] of [[30, 36, 20], [60, 30, 25], [92, 37, 19]]) {
      const q = c.createRadialGradient(x - r * .3, y - r * .4, 1, x, y, r);
      q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#fff1e6');
      c.fillStyle = q; c.beginPath(); c.ellipse(x, y, r, r * .8, 0, 0, TAU); c.fill();
    }
    return im;
  }
  // Yumak gövdesi (hacim: açık üst-sol, koyu alt-sağ); sarım çizgileri karede döner
  function kp15Top(k) {
    const im = tuval(140, 140), c = im.getContext('2d'), p = KP15_RENK[k], m = 70, R = 64;
    const q = c.createRadialGradient(m - R * .38, m - R * .42, 4, m, m, R * 1.02);
    q.addColorStop(0, p[0]); q.addColorStop(.55, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(m, m, R, 0, TAU); c.fill();
    // kenarda iplik tüyü hissi: çok hafif kısa kıvrımlar
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2; c.lineCap = 'round';
    for (let j = 0; j < 26; j++) { const a = j / 26 * TAU; c.beginPath(); c.arc(m + Math.cos(a) * (R - 3), m + Math.sin(a) * (R - 3), 5, a + 1.2, a + 2.4); c.stroke(); }
    return im;
  }
  // Yumağın ışıltısı (hafif hâle)
  function kp15Hale() {
    const im = tuval(128, 128), c = im.getContext('2d');
    const q = c.createRadialGradient(64, 64, 6, 64, 64, 64);
    q.addColorStop(0, 'rgba(255,244,200,.75)'); q.addColorStop(.5, 'rgba(255,226,150,.3)'); q.addColorStop(1, 'rgba(255,220,140,0)');
    c.fillStyle = q; c.fillRect(0, 0, 128, 128);
    return im;
  }
  // Bir ilmek sütunu (2× çözünürlük): üstte tombul yuvarlak kenar, altında iki sıra iri "V" örgü ilmeği, en altta kıvrık kenar.
  // Yerel y=0 köprünün üst yüzü; yükseklik ≈ 54 birim.
  const KP15_SH = 60;
  function kp15Ilmek(k) {
    const Z = 2, im = tuval(KP15_IW * Z + 16, KP15_SH * Z), c = im.getContext('2d'), p = KP15_RENK[k], m = (KP15_IW * Z + 16) / 2;
    c.scale(Z, Z); const cx = m / Z;
    const bacak = (x, y, rot) => {
      const q = c.createLinearGradient(x - 7, y - 12, x + 7, y + 12);
      q.addColorStop(0, p[0]); q.addColorStop(.5, p[1]); q.addColorStop(1, p[2]);
      c.fillStyle = q; c.beginPath(); c.ellipse(x, y, 6.6, 12, rot, 0, TAU); c.fill();
      c.strokeStyle = p[3]; c.globalAlpha = .9; c.lineWidth = 1.6; c.stroke(); c.globalAlpha = 1;
      // ipin bükümü: tek ince parlak çizgi
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.6; c.lineCap = 'round';
      c.beginPath(); c.ellipse(x, y, 3.2, 8.5, rot, Math.PI * 1.1, Math.PI * 1.55); c.stroke();
    };
    // ilmeklerin arasından görünen koyu iplik (V'ler belirgin olsun)
    c.fillStyle = p[3]; c.fillRect(cx - 15.5, 6, 31, 40);
    c.fillStyle = 'rgba(80,40,30,.18)'; c.fillRect(cx - 15.5, 6, 31, 40);
    // alt kıvrık kenar
    elips(c, cx, 47, 13, 7, p[2]);
    // iki sıra V ilmek (aşağıdan yukarı: üstteki öndedir)
    for (const y of [38, 20]) { bacak(cx - 5.6, y, -.48); bacak(cx + 5.6, y, .48); }
    // üst kenar: yürünen yüzün tombul ilmek sırası
    const q = c.createLinearGradient(0, -2, 0, 12);
    q.addColorStop(0, p[0]); q.addColorStop(1, p[1]);
    c.fillStyle = q; c.beginPath(); c.ellipse(cx, 5, 14.5, 7.5, 0, 0, TAU); c.fill();
    c.strokeStyle = p[3]; c.globalAlpha = .5; c.lineWidth = 1.2; c.stroke(); c.globalAlpha = 1;
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.8; c.beginPath(); c.ellipse(cx, 4, 9, 3.5, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    return im;
  }

  // ───────── durum ─────────
  const KP15 = KP15_VADI.map((v, no) => {
    const x0 = v.c0 * T, x1 = v.c1 * T, a = x0 - 14, n = Math.ceil((x1 + 14 - a) / KP15_IW);
    return {
      no, renk: v.renk, buyuk: !!v.buyuk, x0, x1, a, n,
      dog: new Float32Array(n).fill(-1),     // her ilmeğin doğduğu an (saat); -1 = henüz yok
      on: 0,                                 // doğmuş ilmek sayısı (köprünün ucu: a + on*IW)
      r0: v.r, r: v.r, yx: x0 - v.r - 6, ang: 0, hiz: 0, tamam: false, tamT: -1,
      tut: null, tutX: 0, parmakX: NaN, surdu: false, itme: 0, oto: false,
      bos: 0, yardim: 0, yardimOldu: false, ilkIt: false,
      yayA: 0, yayV: 0, alkis: false,
      popS: new Float32Array(n).fill(.28), itV: 115, ez: 0, ezV: 0, zipY: 0, zipV: 0, itmeGec: 0, dalga: [], notaSon: -99, yardimItti: false, kac: 0, park: 0
    };
  });
  V15.kopru = V15.kopru || 0;
  const kp15Uc = b => b.tamam ? Infinity : b.a + b.on * KP15_IW;               // köprünün örülmüş ucu
  const kp15BitX = b => b.x1 + b.r0 * .95;                                      // yumağın karşı kıyıda duracağı yer
  const KP15_SOYLENDI = {};   // her cümle oyun başına en çok bir kez çağrılır
  const kp15Ses = (k, o) => { if (KP15_SOYLENDI[k]) return; KP15_SOYLENDI[k] = true; try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, { o }); } catch (e) {} };
  // Ses nesneleri (SES_ANAHTAR.md: o.gec = Feza bu x'i geçtiyse söylenmez; o.bitti = durak bitti)
  const KP15_DUR = { gec: 470 * T, bitti: false };
  const KP15_SO = { it: { gec: KP15[0].x1 }, iki: { gec: KP15[1].x1 }, yardim: { gec: KP15[0].x1 }, bilbo: { gec: KP15[2].x1 }, sevinc: {} };

  // Köprünün x noktasındaki esneme (aşağı +): hafif sarkma + Feza'nın ağırlığı + yaylanma
  function kp15Esne(b, x, fz) {
    const u = sn((x - b.x0) / (b.x1 - b.x0), 0, 1);
    let d = Math.sin(u * Math.PI) * (b.buyuk ? 4 : 2.5);
    if (fz) { const e = (x - P.x) / 110; d += (5 + b.yayA) * Math.exp(-e * e); }
    else d += b.yayA * .35 * Math.sin(u * Math.PI);
    return sn(d, -5, 13);
  }
  // Yumağı d kadar ileri yuvarla; geçtiği yerde ilmekler doğar (hızlı itince ilmekler daha çabuk "pıt" eder)
  function kp15Ilerlet(b, d) {
    if (!(d > 0) || b.tamam) return;
    const yeni = Math.min(b.yx + d, kp15BitX(b));
    d = yeni - b.yx; if (d <= 0) return;
    b.yx = yeni; b.ang += d / b.r; b.hiz = Math.max(b.hiz, d);
    if (!b.ilkIt) { b.ilkIt = true; OLAY.emit('yunKopruIt', { no: b.no }); }
    b.bos = 0;
    const pr = sn((b.yx - b.x0) / (b.x1 - b.x0), 0, 1);
    b.r = b.r0 * (1 - .28 * pr);
    const cep = b.yx + b.r * .25;
    while (b.on < b.n && b.a + (b.on + .5) * KP15_IW <= cep) {
      const cx = b.a + (b.on + .5) * KP15_IW;
      if (cx > b.x0 - 14) {
        b.dog[b.on] = saat; b.popS[b.on] = b.itV > 190 ? .17 : .28;   // hızlı itişte ilmek daha çabuk oturur
        OLAY.emit('yunIlmek', { x: cx, y: ZEMIN, renk: b.renk, no: b.no });
        if (b.itV > 200 && b.on % 4 === 0 && typeof burst === 'function') burst(cx, ZEMIN - 4, 3, ['#ffffff', KP15_RENK[b.renk][0]], 70, .5, 4);
      }
      b.on++;
    }
    if (b.yx >= b.x1 + b.r * .2) kp15Bitir(b);
  }
  function kp15Bitir(b) {
    if (b.tamam) return;
    for (let i = b.on; i < b.n; i++) { b.dog[i] = saat + (i - b.on) * .06; b.popS[i] = .22; }   // kalan ilmekler sırayla
    b.on = b.n; b.tamam = true; b.tamT = saat; b.tut = null; b.itme = 0;
    b.yayV += 30; b.ezV += 3; b.kac = 0;
    b.uc = { u: 0, x0: b.yx, y0: ZEMIN - b.r + 4, r0: b.r, ek: 0 }; b.ucX = b.yx; b.ucY = ZEMIN - b.r + 4; b.ucR = b.r;   // yumak Babaanne'nin sepetine uçar
    V15.kopru = (V15.kopru || 0) + 1;
    OLAY.emit('yunKopruTamam', { no: b.no });
    if (b.buyuk) kp15Ses('p_yn_kopru_sevinc', KP15_SO.sevinc);
    if (typeof burst === 'function') burst(b.yx, ZEMIN - b.r, 10, ['#ffffff', KP15_RENK[b.renk][0], KP15_RENK[b.renk][1]], 130, .9, 6);
    if (KP15_DUR) KP15_DUR.bitti = KP15.every(v => v.tamam);
    kp15BilboSaka(b);
  }
  // Bitmiş yumağın uçuşu: önce dikine kalkar (Feza'dan uzaklaşır), küçülerek yüksek bir kavisle Babaanne'nin sepetine iner.
  // Her karede karakter kutularıyla kesişme denetlenir: kesişecekse yumak ilerlemez, yalnız yükselir.
  function kp15Kutular() {
    const L = [[P.x, ZEMIN - 84, 18]];                                   // [orta x, üst y, yarı genişlik]
    const ba = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
    const bi = window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null;
    if (ba) L.push([ba.x, ZEMIN - 132, 22]);
    if (bi) L.push([bi.x, Math.min(ZEMIN, bi.y) - 64, 40]);
    return L;
  }
  function kp15Kesisir(x, y, r) {
    for (const [kx, ky, kw] of kp15Kutular()) if (Math.abs(x - kx) < kw + r && y + r > ky) return true;
    return false;
  }
  function kp15Ucur(b, dt, ba) {
    const U = b.uc, hx = ba ? ba.x + 16 * (ba.yon || 1) : b.yx - 300, hy = ba ? ZEMIN - 150 : ZEMIN - 420;   // Babaanne'nin başının üstünde "pof" olup sepetine ışıltı yağar
    const yeniU = Math.min(1, U.u + dt / 1.5);
    const konum = u => {
      const ex = u * u * (3 - 2 * u), kx = u < .25 ? 0 : (u - .25) / .75, exx = kx * kx * (3 - 2 * kx);   // önce yukarı, sonra geriye
      const r = U.r0 * (1 - .78 * ex);
      return [U.x0 + (hx - U.x0) * exx, U.y0 + (hy - U.y0) * ex - Math.sin(u * Math.PI) * 160 - U.ek, r];
    };
    let [x, y, r] = konum(yeniU);
    if (yeniU < .92 && kp15Kesisir(x, y, r)) { U.ek += 700 * dt; [x, y, r] = konum(U.u); }   // değecekse bekle ve yüksel
    else U.u = yeniU;
    b.ucX = x; b.ucY = y; b.ucR = r; b.ang -= dt * 6;
    if (U.u >= 1) {
      b.gitti = true;
      kp15Mz('pof', { n: 4 });
      if (typeof burst === 'function') burst(x, y, 6, ['#ffffff', KP15_RENK[b.renk][0], KP15_RENK[b.renk][1]], 80, .6, 5);
      if (ba && !b.buyuk) { try { BABAANNE15.poz('el_salla', 1.2); } catch (e) {} }
    }
  }
  // Köprüsüz (bulutlu) vadide mi? → o vadiyi döndürür
  function kp15Bulutta(x) {
    for (const b of KP15) if (x > b.x0 + 4 && x < b.x1 - 4 && x > kp15Uc(b) + 6) return b;
    return null;
  }
  const kp15Mz = (ad, o) => { try { if (window.MZ15) MZ15.cal(ad, o); } catch (e) {} };

  // ───────── Bilbo'nun köprü koreografisi (devral ile; üst üste binmesin) ─────────
  //  yol: yumak itilirken Bilbo yumağın ÖNÜNDE (karşı tarafta) bekler, yumağın içinden geçmez
  //  atla: yardım için yumağın üstünden kavisle atlar (hazırlık çömelmesi → uçuş → iniş), arkasına geçer
  //  it: yüzü itiş yönüne dönük, burnuyla birkaç adım iter · saka: yumak karşıya varınca Bilbo'ya çarpar, Bilbo hapşırır, silkelenir, havlar
  const KB = { mod: null, b: null, t: 0, xs: 0, xe: 0, h: 0, sonGit: 0, sonra: null };
  function kbSt() { return window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null; }
  const kbAlanda = () => P.x > 260 * T - 300 && P.x < 470 * T;
  function kbAl() {
    const s = kbSt(); if (!s || !kbAlanda()) return false;
    if (s.sahip && s.sahip !== 'kopru') return false;   // başka durak almış: dokunma
    if (s.sahip !== 'kopru') { try { BILBO15.devral('kopru'); } catch (e) { return false; } }
    return true;
  }
  function kbBirak() { const s = kbSt(); if (s && s.sahip === 'kopru') { try { BILBO15.poz(null); BILBO15.birak('kopru'); } catch (e) {} } KB.mod = null; KB.b = null; }
  function kbAtla(b, xe, sonra) {
    const s = kbSt(); if (!s || !kbAl()) return;
    s.gitX = NaN; s.vx = 0;
    KB.mod = 'atla'; KB.b = b; KB.t = 0; KB.xs = s.x; KB.xe = xe; KB.h = b.r * 2 + 40; KB.sonra = sonra;
  }
  function kp15BilboSaka(b) {
    const s = kbSt(); if (!s || !kbAl()) return;
    const xe = kp15BitX(b) + 97 + b.r + 40;
    if (P.x > xe - 110 || P.x < b.x0) { if (s.sahip === 'kopru') kbBirak(); return; }   // Feza başka yerdeyse şaka yok
    KB.mod = 'saka'; KB.b = b; KB.t = 0; KB.xs = s.x; KB.xe = xe; KB.bek = 0; KB.carpti = false;
  }
  // Bilbo'yu doğrudan yürüt/koştur (devralınmışken): yumuşak hızlanma, hıza göre poz; durunca verilen yöne (Feza'ya) bakar
  function kbYuru(s, hedef, dt, bakYon) {
    s.gitX = NaN; s.y = ZEMIN;
    const fark = hedef - s.x, isV = sn(fark * 4, -330, 330);
    s.vx = (s.vx || 0) + (isV - (s.vx || 0)) * Math.min(1, dt * 6);
    if (Math.abs(fark) < 3 && Math.abs(s.vx) < 20) s.vx = 0;
    s.x += s.vx * dt;
    const v = Math.abs(s.vx);
    if (v > 5) s.yon = s.vx > 0 ? 1 : -1; else if (bakYon) s.yon = bakYon;
    try { BILBO15.poz(v > 150 ? 'kos' : v > 12 ? 'yuru' : 'dur'); } catch (e) {}
  }
  function kbAdim(dt) {
    const s = kbSt(); if (!s) return;
    if (KB.mod && s.sahip !== 'kopru') { KB.mod = null; KB.b = null; return; }   // başkası aldıysa bırak
    if (!kbAlanda()) { if (s.sahip === 'kopru') kbBirak(); KB.mod = null; return; }
    // etkin vadi: Feza yumağın arkasında ve yakınında, köprü bitmemiş
    let akt = null; for (const b of KP15) if (!b.tamam && P.x > b.x0 - 520 && P.x < b.yx) { akt = b; break; }
    if (!KB.mod && akt) { if (kbAl()) { KB.mod = 'yol'; KB.b = akt; } }
    if (!KB.mod) return;
    const b = KB.b; KB.t += dt;
    if (KB.mod === 'yol') {
      if (b.tamam || P.x > b.yx + 20 || P.x < b.x0 - 700) { kbBirak(); return; }
      const hedef = b.yx + b.r + 105;                                          // yumağın önünde, Feza'dan uzak
      if (s.x < b.yx + b.r + 20 && s.x > b.yx - b.r - 20 && Math.abs(s.x - hedef) > 60) { kbAtla(b, hedef, 'yol'); return; }   // yumağın içindeyse üstünden atlasın
      kbYuru(s, hedef, dt, -1);
      if (b.yardim > 0 && !b.yardimItti) kbAtla(b, b.yx - b.r - 30, 'it');
    } else if (KB.mod === 'atla') {
      // 0–0,18 sn hazırlık (çömelme pozu), sonra yumuşak kavis; yön atlayış yönüne
      const yon = KB.xe > KB.xs ? 1 : -1; s.yon = yon;
      if (KB.t < .18) { try { BILBO15.poz('kokla'); } catch (e) {} s.y = ZEMIN; return; }
      const u = sn((KB.t - .18) / .75, 0, 1), e = u * u * (3 - 2 * u);
      try { BILBO15.poz('zipla'); } catch (e2) {}
      s.x = KB.xs + (KB.xe - KB.xs) * e; s.y = ZEMIN - Math.sin(u * Math.PI) * KB.h;
      if (u >= 1) { s.y = ZEMIN; KB.t = 0; KB.mod = KB.sonra || 'yol'; if (KB.mod === 'it') { s.yon = 1; } else { try { BILBO15.poz(null); } catch (e3) {} } }
    } else if (KB.mod === 'it') {
      // yüzü itiş yönüne (sağa): burnuyla yumağı iter, yumakla birlikte yürür
      s.yon = 1; s.y = ZEMIN;
      if (KB.t < .25) { try { BILBO15.poz('kokla'); } catch (e) {} return; }   // kısa hazırlık
      if (!b.yardimItti) { b.yardimItti = true; b.itme = 130; kp15Mz('hav', { kez: 1 }); kp15Ses('p_yn_kopru_bilbo', KP15_SO.bilbo); }
      try { BILBO15.poz(b.itme > 0 ? 'kokla' : 'dur'); } catch (e) {}
      s.x += ((b.yx - b.r - 26) - s.x) * Math.min(1, dt * 10);
      if (P.x > s.x - 85 && !b.tamam) { b.itme = Math.min(b.itme, 0); }   // Feza geldi: Bilbo yer açar
      if (b.itme <= 0 || b.tamam) { b.yardim = 0; if (b.tamam) { kbBirak(); return; } kbAtla(b, b.yx + b.r + 85, 'yol'); }
    } else if (KB.mod === 'saka') {
      // yumak karşıya varır, Bilbo'ya tatlıca çarpar: Bilbo hoplar → hapşırır → silkelenir → eşliğe döner
      s.gitX = NaN;
      const hedef = Math.max(KB.xe, P.x + 90);
      if (!KB.carpti) { KB.bek += dt; if (KB.bek > 2) { kbBirak(); return; } }
      if (!KB.carpti && KB.t < .3) { kbYuru(s, hedef, dt, -1); KB.t = Math.min(KB.t, .3); return; }   // yumağa bakarak bekler
      if (!KB.carpti) { KB.t = .3; KB.carpti = true; KB.xs = s.x; b.ezV += 4; kp15Mz('hav', { kez: 2 }); if (typeof burst === 'function') burst(s.x - 20, ZEMIN - 40, 6, ['#ffffff', KP15_RENK[b.renk][0]], 90, .6, 5); }
      if (KB.t < .95) {   // tatlı çarpma: Bilbo şaşkın küçük bir hoplamayla geri sekip ileri düşer
        const u = (KB.t - .3) / .65; s.yon = -1; s.x = Math.max(KB.xs + 70 * u, P.x + 85); s.y = ZEMIN - Math.sin(u * Math.PI) * 30;
        try { BILBO15.poz('zipla'); } catch (e) {} return;
      }
      s.y = ZEMIN; s.vx = 0;
      if (s.x < P.x + 80) s.x += Math.min(P.x + 80 - s.x, 260 * dt);   // Feza'nın içinden geçmesin
      if (KB.t < 2.25) { try { BILBO15.poz('hapsir'); } catch (e) {} return; }   // yumağın tüyü burnunu gıdıklar: hapşırır
      if (KB.t < 3.0) { try { BILBO15.poz('silkelen'); } catch (e) {} return; }
      KB.carpti = false; kbBirak();
    }
  }

  // ───────── her kare ─────────
  function kp15Adim(dt) {
    saat += dt;
    if (typeof DURUM === 'undefined' || DURUM !== 'oyun') return;
    // durak alanı dışında hiçbir ses/poz/çağrı yok (Bilbo bizdeyse yalnız geri bırakılır)
    if (P.x < 260 * T - 700 || P.x > 470 * T + 200) { const s = kbSt(); if (s && s.sahip === 'kopru') kbBirak(); KB.mod = null; return; }
    const ba = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
    // talimat: büyük yumağa yaklaşınca bir kez; ikinci yumakta bir kez kısa hatırlatma
    if (P.x > KP15[0].x0 - 620) kp15Ses('p_yn_kopru_it', KP15_SO.it);
    if (KP15[0].tamam && P.x > KP15[1].x0 - 520 && !KP15[1].ilkIt) kp15Ses('p_yn_kopru2', KP15_SO.iki);

    for (const b of KP15) {
      const once = b.hiz; b.hiz = 0;
      b.yayV += (-140 * b.yayA - 5 * b.yayV) * dt; b.yayA += b.yayV * dt;                 // köprü esnemesi
      b.ezV += (-220 * b.ez - 11 * b.ezV) * dt; b.ez = sn(b.ez + b.ezV * dt, -.18, .18);   // yumağın ezilip uzaması
      if (b.zipY < 0 || b.zipV) { b.zipV += 1500 * dt; b.zipY += b.zipV * dt; if (b.zipY >= 0) { b.zipY = 0; b.zipV = b.zipV > 220 ? -b.zipV * .35 : 0; b.ezV += 2.5; } }
      for (let i = b.dalga.length - 1; i >= 0; i--) if (saat - b.dalga[i].t > 2.6) b.dalga.splice(i, 1);
      if (b.tamam) {
        if (b.uc && !b.gitti) kp15Ucur(b, dt, ba);
        if (b.buyuk && !b.alkis && ba && ba.x > b.x1 + 30) { b.alkis = true; try { BABAANNE15.poz('alkis', 2.6); } catch (e) {} }
        // bitmiş köprüde yürürken ilmekler ksilofon gibi çınlar (her 3 ilmekte bir nota)
        if (P.ground && P.y >= ZEMIN - 3 && P.x > b.a && P.x < b.a + b.n * KP15_IW) {
          const i = Math.floor((P.x - b.a) / KP15_IW);
          if (Math.floor(i / 3) !== Math.floor(b.notaSon / 3)) { kp15Mz('nota', { n: Math.floor(i / 3) % 8 }); b.dalga.push({ x: P.x, t: saat, a: 3 }); if (b.dalga.length > 5) b.dalga.shift(); }
          b.notaSon = i;
        } else b.notaSon = -99;
        continue;
      }
      // 1) Feza yürüyerek yumağa dayanıyor: dayanınca yavaş başlar, ittikçe hızlanır (köprü de hızlanır)
      const temas = b.yx - b.r - 9;                                   // Feza'nın elleri yumağın kenarında; gövdesi yumağa girmez
      let itiyor = false;
      if (P.x < b.yx && P.x > temas - 140 && P.y > ZEMIN - b.r * .7 && P.x > temas) {
        itiyor = true;
        kp15Ilerlet(b, Math.min(P.x - temas, b.itV * dt));
        if (!b.tamam) { P.x = Math.min(P.x, b.yx - b.r - 9); if (P.vx > b.itV) P.vx = b.itV; }
      }
      b.itV = itiyor ? Math.min(235, b.itV + 70 * dt) : Math.max(115, b.itV - 260 * dt);
      // 2) parmakla sürükleme (yalnız ileri) ve dokunuş itmesi (önce küçük ezilme = hazırlık)
      if (b.tut !== null && Number.isFinite(b.parmakX) && b.parmakX > b.yx + 4) kp15Ilerlet(b, Math.min(b.parmakX - b.yx, KP15_SURV * dt));
      if (b.itmeGec > 0) { b.itmeGec -= dt; if (b.itmeGec <= 0) b.itme += b.r * 1.4; }
      if (b.itme > 0) { const s = Math.min(b.itme, (b.yardim > 0 ? 80 : 175) * dt); b.itme -= s; kp15Ilerlet(b, s); }
      // 3) Feza vadiyi başka yoldan geçtiyse yumak arkada kendi kendine tamamlar
      if (P.x > b.x1 + 40) b.oto = true;
      if (b.oto) kp15Ilerlet(b, 300 * dt);
      // yuvarlanma: kalkışta uzar, durunca yaylanıp oturur; hışırtı sesi
      if (b.hiz > 0 && !(once > 0)) b.ezV -= 1.6;
      if (!(b.hiz > 0) && once > 0) b.ezV += 2.2;
      if (b.hiz > 0) kp15Mz('yuvarla', { h: sn(b.hiz / dt / 240, 0, 1) });
      // 4) yardım: 20 sn gerçek ilerleme yok → Pırıl bir kez söyler; Bilbo yumağın üstünden atlayıp burnuyla iter (vadi başına bir kez)
      if (!b.tamam && !b.yardimOldu && b.hiz === 0 && P.x > b.yx - 900 && P.x < b.yx + 40) {
        b.bos += dt;
        if (b.bos > 20) {
          b.yardimOldu = true; b.yardim = 9;
          kp15Ses('p_yn_kopru_yardim', KP15_SO.yardim);
          if (!kbSt()) { b.yardimItti = true; b.itme = 170; }       // Bilbo yoksa yumak kendisi birkaç tur yuvarlanır
        }
      } else if (b.hiz > 0 && !b.yardim) b.bos = 0;
      if (b.yardim > 0) { b.yardim -= dt; if (b.yardim <= 0 && !b.yardimItti) { b.yardimItti = true; b.itme = 170; } }
      if (b.buyuk && b.hiz > 0 && ba) { try { BABAANNE15.poz('or', .8); } catch (e) {} }
    }
    kbAdim(dt);
    { const s = kbSt(); if (KB.mod === 'saka' && s && s.x < P.x + 78) s.x = P.x + 78; }   // şakada Bilbo Feza'nın en az 78 önünde
    // 5) köprüsüz yerde: Feza pamuk bulutların üstünde; bulutlar onu yavaşça karşı kıyıya taşır (asla takılmaz)
    if (P.ground && P.y >= ZEMIN - 2 && (typeof ustundeki === 'undefined' || !ustundeki) && kp15Bulutta(P.x)) P.x += KP15_BULUTV * dt;
  }

  // Köprüye inişte yaylanma + bitmiş köprüde dalga ve nota (zıpla-in: her yerde başka nota)
  OLAY.on('inis', e => {
    if (!e || !Number.isFinite(e.x)) return;
    for (const b of KP15) if (e.x > b.a && e.x < kp15Uc(b) && e.x < b.x1 + 14) {
      b.yayV += 26 + Math.min(30, (+e.siddet || 0) * 20);
      if (b.tamam) {
        b.dalga.push({ x: e.x, t: saat, a: 14 }); if (b.dalga.length > 5) b.dalga.shift();
        const i = Math.floor((e.x - b.a) / KP15_IW);
        kp15Mz('nota', { n: Math.floor(i / 3) % 8 });
        if (typeof burst === 'function') burst(e.x, ZEMIN, 4, ['#ffffff', KP15_RENK[b.renk][0]], 90, .5, 4);
      }
    }
  });

  // ───────── çizim ─────────
  // Arka katman: vadi (pamuk bulut dolu), kıyıların yuvarlak yün kenarı
  function kp15VadiCiz(b) {
    const yb = cam.y + H / S + 20;
    g.save(); g.beginPath(); g.rect(b.x0, ZEMIN - 80, b.x1 - b.x0, yb - ZEMIN + 80); g.clip();   // bulutlar kıyıya taşmasın
    g.drawImage(al('vadi', kp15VadiArka), b.x0, ZEMIN - 6, b.x1 - b.x0, Math.max(10, yb - (ZEMIN - 6)));
    // derinde soluk bulutlar
    const B1 = al('bulut1', () => kp15Bulut(1)), B0 = al('bulut0', () => kp15Bulut(0));
    g.globalAlpha = .8;
    for (let x = b.x0 - 60, j = 0; x < b.x1; x += 150, j++) g.drawImage(B1, x + (j % 2) * 40, ZEMIN + 70 + Math.sin(saat * .7 + j) * 4, 220, 110);
    g.globalAlpha = 1;
    // yüzeydeki pamuk bulut denizi (üstü yürünen çizgiye kadar; Feza'nın ayakları hafifçe gömülür)
    for (let x = b.x0 - 60, j = 0; x < b.x1; x += 105, j++) {
      const by = ZEMIN - 26 + Math.sin(saat * 1.1 + j * 1.7) * 3 + (j % 2) * 6;
      g.drawImage(B0, x, by, 200, 100);
    }
    g.restore();
    // kıyılarda yuvarlak yün kenar (zemin ilmeklerinin bitişi; Düğme Deresi'yle aynı dil)
    for (const [x, d] of [[b.x0, 1], [b.x1, -1]]) {
      elips(g, x - d * 6, ZEMIN + 170, 20, 170, '#5d9f79');           // kıyının yuvarlak yün yüzü
    }
    // kıyı ağzına taşan birkaç pamuk bulut: keskin kenar görünmesin
    const PF = al('puf', kp15Puf);
    for (const [x, d] of [[b.x0, 1], [b.x1, -1]]) {
      g.drawImage(PF, x - 62 + d * 6, ZEMIN - 18 + Math.sin(saat * 1.3 + x) * 2, 124, 62);
      g.drawImage(PF, x - 40 + d * 34, ZEMIN + 14, 90, 45);
    }
  }
  // Köprü (ilmekler) — Feza'nın arkasında
  function kp15KopruCiz(b) {
    if (b.on <= 0) return;
    const im = al('ilmek' + b.renk, () => kp15Ilmek(b.renk)), w = KP15_IW + 8, h = KP15_SH;
    const son = Math.min(b.n, b.on), fz = P.ground && P.y >= ZEMIN - 3 && P.x > b.a && P.x < b.a + son * KP15_IW;
    const L = cam.x - 40, R = cam.x + W / S + 40;
    // köprü boyunca parlak ip (yürünen yüzün hemen üstü) — çizgi önce, ilmekler üstüne
    for (let i = 0; i < son; i++) {
      const cx = b.a + (i + .5) * KP15_IW; if (cx < L || cx > R) continue;
      const yas = saat - b.dog[i]; if (b.dog[i] < 0 || yas < 0) continue;
      // "pıt": yukarıdan düşüp hafif taşarak yerine oturur
      const k = sn(yas / b.popS[i], 0, 1), e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);   // geri taşmalı yumuşak giriş
      let dal = 0;
      for (const w of b.dalga) {   // zıplayınca ilmeklerden yayılan dalga
        const wt = saat - w.t, uz = Math.abs(cx - w.x), on = wt * 430;
        if (uz < on) dal += w.a * Math.exp(-wt * 2.4) * Math.exp(-uz / 520) * Math.sin((on - uz) / 46);
      }
      const sc = (.4 + .6 * e) * (1 + Math.max(0, dal) * .012), dy = (1 - k) * -16 + kp15Esne(b, cx, fz) - dal;
      g.drawImage(im, cx - w * sc / 2, ZEMIN - 6 + dy, w * sc, h * sc);
    }
  }
  // Yumak — hacimli, sarım çizgileri yuvarlandıkça döner
  function kp15YumakCiz(b) {
    if (b.gitti) return;   // Babaanne'nin sepetine girdi
    const uc = !!b.uc, fz = P.ground && P.x > b.a && P.x < kp15Uc(b);
    const r = uc ? b.ucR : b.r, x = uc ? b.ucX : b.yx;
    const zemin = uc ? b.ucY + r - 4 : (b.yx > b.x0 ? ZEMIN + kp15Esne(b, x, fz) - 4 : ZEMIN);
    const y = uc ? b.ucY : zemin - r + 4 + b.zipY, p = KP15_RENK[b.renk];
    if (x + r < cam.x - 40 || x - r > cam.x + W / S + 40) return;
    // ışıltı (itilmeyi bekleyen yumak hafifçe nefes alır gibi parlar)
    if (!b.tamam) { g.globalAlpha = .55 + .25 * Math.sin(saat * 2.4 + b.no); const hr = r * 2.3; g.drawImage(al('hale', kp15Hale), x - hr, y - hr, hr * 2, hr * 2); g.globalAlpha = 1; }
    if (!uc) elips(g, x, zemin + 2, r * .85, 8, 'rgba(70,90,70,.22)');
    // yumaktan köprüye inen parlak ip
    if (b.on > 0 && !b.tamam) {
      g.lineCap = 'round'; g.strokeStyle = p[2]; g.lineWidth = 7;
      g.beginPath(); g.moveTo(x - r * .55, y + r * .78); g.quadraticCurveTo(x - r * .4, zemin + 2, x - r * .95, zemin + 4); g.stroke();
      g.strokeStyle = p[1]; g.lineWidth = 4; g.stroke();
    }
    // ezilme-uzama: alt noktası yerde kalır (kalkışta uzar, durunca yaylanıp oturur)
    g.save(); g.translate(x, y + r); g.scale(1 + b.ez, 1 - b.ez); g.translate(-x, -(y + r));
    g.drawImage(al('top' + b.renk, () => kp15Top(b.renk)), x - r * 70 / 64, y - r * 70 / 64, r * 140 / 64, r * 140 / 64);
    // sarım çizgileri: iki aile, yuvarlanma açısıyla kayar (yalnız ön yarı)
    g.save(); g.beginPath(); g.arc(x, y, r - 1.5, 0, TAU); g.clip();
    g.lineCap = 'round';
    for (let aile = 0; aile < 2; aile++) {
      const egim = aile ? -.95 : .4;
      for (let j = 0; j < 5; j++) {
        const ph = b.ang * (aile ? .8 : 1) + j * Math.PI / 5, cz = Math.cos(ph);
        const rx = Math.abs(Math.sin(ph)) * r * .95; if (rx < 2) continue;
        g.strokeStyle = cz > 0 ? 'rgba(255,255,255,.42)' : p[3]; g.globalAlpha = cz > 0 ? .9 : .55;
        g.lineWidth = Math.max(2, r * .06);
        g.beginPath(); g.ellipse(x, y, rx, r * .97, egim, cz > 0 ? -Math.PI / 2 : Math.PI / 2, cz > 0 ? Math.PI / 2 : Math.PI * 1.5); g.stroke();
      }
    }
    g.globalAlpha = 1; g.restore();
    // sabit parlama (ışık hep sol üstten)
    elips(g, x - r * .36, y - r * .42, r * .22, r * .13, 'rgba(255,255,255,.5)', -.6);
    g.restore();
  }
  // Ön: bulut üstünde yürüyenlerin ayaklarında küçük pamuk bulut (Feza, Babaanne, Bilbo)
  function kp15PufCiz(x, k) {
    const im = al('puf', kp15Puf), bob = Math.sin(saat * 3 + k) * 2;
    g.drawImage(im, x - 40, ZEMIN - 22 + bob, 80, 40);
  }

  YUN15.durak({
    ad: 'kopru', x0: 260, x1: 470,
    adim(dt) { if (dt > 0 && dt < .5) kp15Adim(dt); },
    cizArka() { for (const b of KP15) if (gorunur(b.x0 - 60, b.x1 + 60)) kp15VadiCiz(b); },
    ciz() {
      for (const b of KP15) if (gorunur(b.a - 80, kp15BitX(b) + 80)) { kp15KopruCiz(b); kp15YumakCiz(b); }
    },
    cizOn() {
      if (kp15Bulutta(P.x) && P.y >= ZEMIN - 6) kp15PufCiz(P.x, 0);
      const ba = window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.hazir ? BABAANNE15.st : null;
      const bi = window.BILBO15 && BILBO15.st && BILBO15.st.hazir ? BILBO15.st : null;
      if (ba && kp15Bulutta(ba.x)) kp15PufCiz(ba.x, 1);
      if (bi && kp15Bulutta(bi.x)) kp15PufCiz(bi.x, 2);
    },
    dokun(x, y, id) {
      for (const b of KP15) {
        if (b.gitti || b.uc) continue;   // bitmiş yumak sepete uçuyor
        const rr = b.r, cy = ZEMIN - rr;
        if (Math.hypot(x - b.yx, y - cy) > rr + 46) continue;
        if (b.tamam) {   // karşıdaki yumağa dokununca hoplar
          if (b.zipY > -2) { b.zipV = -420; b.zipY = -1; b.ezV -= 3; kp15Mz('pof', { n: b.no + 2 }); }
          return true;
        }
        b.tut = id; b.tutX = x; b.parmakX = x; b.surdu = false;
        return true;
      }
      return false;
    },
    surukle(x, y, id) {
      for (const b of KP15) if (b.tut === id) { b.parmakX = x; if (Math.abs(x - b.tutX) > 14) b.surdu = true; return true; }
      return false;
    },
    birak(x, y, id) {
      for (const b of KP15) if (b.tut === id) {
        if (!b.surdu && !b.tamam) { b.itmeGec = .12; b.ezV += 3; }   // dokunup bırakmak: önce ezilir (hazırlık), sonra birkaç tur yuvarlanır
        b.tut = null; b.parmakX = NaN; return true;
      }
      return false;
    }
  });
  // Test kancası (yalnız okuma/deneme için)
  window.KP15T = { vadi: KP15, uc: kp15Uc, bulutta: kp15Bulutta, KB };
})();
