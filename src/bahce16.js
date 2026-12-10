/* bahce16.js — Babaannemin Mutfağı (Bölüm 16), Z0 bahçe kapısı ve küçülme (c0–40) + Z1 sebze bahçesi (c40–150). Sahibi: b16-bahce.
   Sözleşme: src/BOLUM16.md §4.5 (geometri), §5 Z0–Z1 (içerik), §10.1 (MUTFAK16), §12 (ses).
   Z0: küçülme girişi (DEV16.kucul, Pırıl'ın pırıltısı, Babaanne ile Bilbo'nun şaşkınlığı, tarif kartı), üç çiy damlası çanı (dokununca ya da
       kafa değince çınlar), hortum, yan yatmış sulama kabı (su serper, üç dev çiçek açar), Bilbo'nun havladığı dev papatya.
   Z1: saksı merdiveni (tok notaları, sardunya), marul zıplatıcısı, maydanoz (1. malzeme; yedeği rüzgâr), domates bloğu (2. malzeme; Bilbo'nun
       kafasından seker), kabak davulu, filiz → gülen ayçiçeği, kök tümseği, DEV HAVUÇ (P.ucus 'k16Havuc': hep birlikte çekiş, pat diye
       yuvarlanma), çit kapısı.
   Arka planı, saksıları, hortumu, maydanoz raflarını, sırıkları, ayçiçeği diskini ve kök tümseğini DEV16 çizer (stil adları). Burada oyun
   nesneleri ve etkileşimler var. Resimler önbellek tuvallerine bir kez çizilir (karede gradyan ve new yok). Zamanlama oyun saatiyle.
   SES16: p_mt_kucul = "Vay! Minicik olduk! Bahçe kocaman bir orman gibi."
   SES16: p_mt_tarif = "Babaannenin kartına bak. Maydanoz, domates, yumurta ve un lazım."
   SES16: p_mt_maydanoz = "Maydanoz en yukarıda. Raflara zıpla!"
   SES16: p_mt_domates = "Zıpla, domatese kafanla dokun!"
   SES16: p_mt_kabak = "Kabaklar davul gibi! Üstlerinde zıpla."
   SES16: p_mt_havuc = "Kocaman bir havuç! Hep birlikte çekelim. Ekrana dokun, çek!"
   SES16: p_mt_havuc_pat = "Çıktı! Hepimiz yuvarlandık!"
   SES16: p_mt_davul = "Kabak davulunu çaldın! Babaanne de alkışlıyor."          (yeni öneri)
   SES16: p_mt_aycicek = "Ayçiçeği sana gülümsedi! Uzakta Babaannenin evi görünüyor." (yeni öneri)
   Ortak: p_zipla, p_mt_yardim1, p_mt_yardim2. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, TAU = Math.PI * 2, KONTUR = '#5a3d34', KREM = '#fff3d6', ZEMIN = 720;
  const nxc = c => c * T + T / 2;

  // ── yerleşim (dünya birimi; T = 40) ──
  const CIY_C = [16, 26, 36], CIY_Y = 624, CIY_BEKLE = .9;                 // çiy damlası çanları (yaprak ucunda)
  const SULAMA_C = 30, SULAMA_W = 200, SULAMA_H = 56, SULAMA_ARA = 1.8;     // yan yatmış sulama kabı
  const CICEK_X = [1338, 1390, 1438], CICEK_Y = [552, 520, 560];           // c33–36: üç dev çiçek (baş merkezi)
  const PAPATYA_X = 38 * T + 20, PAPATYA_Y = 452;                          // Bilbo'nun havladığı dev papatya
  const SAKSI = [[42, 46, 17], [47, 51, 16], [52, 55, 17]];                // saksı merdiveni (c0, c1, satır)
  const SARDUNYA_X = 1980, SARDUNYA_Y = 642;
  const MARUL_C = 60, MARUL_W = 70, MARUL_H = 14, MARUL_GUC = 900;
  const MAYDANOZ_X = nxc(67), MAYDANOZ_Y = 452, MAYDANOZ_YEDEK_C = 75, MAYDANOZ_SOZ_C = 52, RUZGAR_SN = .75;
  const DOMATES = [{ x: nxc(84), alt: 575, r: 30 }, { x: nxc(92), alt: 455, r: 27 }];   // alçak (yerden), yüksek (s14'ten)
  const DOMATES_VURUS = 3, DOMATES_YEDEK_C = 100, DOMATES_SOZ_C = 78, DUS_SN = .42, YUVARLAN_HIZ = 430;
  const KABAK = [[104, 60], [109, 100], [114, 140]], KABAK_W = 160, KABAK_SOZ_C = 100, KABAK_SES = ['dum', 'tek', 'tok'];
  const DAVUL = [0, 1, 0, 1, 2, 2, 0], DAVUL_ARA = .17;                    // üç kabak sırayla: kısa davul cümlesi
  const FILIZ_X = 4620, FILIZ_Y = 580, FILIZ_W = 60, FILIZ_H = 14, FILIZ_GUC = 900;
  const AYCICEK_C0 = 114, AYCICEK_C1 = 120, AYCICEK_Y = 440, AYCICEK_X = (AYCICEK_C0 + AYCICEK_C1 + 1) * T / 2;
  const KOK_C0 = 124, KOK_C1 = 127;
  const HAVUC_C = 133, HAVUC_BAS = nxc(HAVUC_C), YAPRAK_X = HAVUC_BAS + 150, HAVUC_YATIK_X = 5760, HAVUC_W = 240, HAVUC_H = 36;
  const HAVUC_BOY = 250, HAVUC_KALIN = 38, HAVUC_CEKIS = 4, HAVUC_YUKSEL = 6, HAVUC_ZORLA = 6.6, PIRIL_BEKLE = 3, PIRIL_ARA = 1.2;
  const HAVUC_UCUS_SN = 1.0, HAVUC_OTUR_SN = 1.7, HAVUC_KALK_SN = .42, HAVUC_BITIS_C = 134;
  const BA_ARA = 95, BI_ARA = 80, GIT_HIZLI = { hiz: 420 };
  const CIT_X = 147 * T + 12, CIT_EN = 136;                                // çit kapısı (menteşe solda)
  const YARDIM_SN = 20, MESGUL_SN = 6;
  const TEPKI_NOKTALARI = [16, 20, 26, 30, 36, 44, 52, 60, 67, 84, 92, 104, 109, 114, 124, 133, 143, 148];   // 8 sn kuralı (§2.5)

  // ── geometri (§4.5; yalnız kendi sütunlarım, yükleme anında) ──
  M.zemin(20, 23, 17, 'hortum');
  M.zemin(42, 46, 17, 'saksi'); M.zemin(47, 51, 16, 'saksi'); M.zemin(52, 55, 17, 'saksi');
  M.raf(56, 61, 16, 'yaprak'); M.raf(59, 65, 14, 'yaprak'); M.raf(63, 69, 12, 'yaprak');
  M.raf(86, 90, 16, 'sirik'); M.raf(89, 94, 14, 'sirik');
  M.raf(AYCICEK_C0, AYCICEK_C1, 11, 'aycicek');
  M.zemin(KOK_C0, KOK_C1, 17, 'kok');

  // ── yardımcılar ──
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.bahce.' + ad, e); else console.error(e); }
  function es(ad, a, b, c) {   // ESLER16 yöntemi (yoksa sessizce geçer)
    const e = window.ESLER16; if (!e || typeof e[ad] !== 'function') return undefined;
    try { return e[ad](a, b, c); } catch (err) { hata('esler.' + ad, err); return undefined; }
  }
  function sfx(ad, o) { const z = window.MZ16; if (z && typeof z.sfx === 'function') { try { z.sfx(ad, o); } catch (e) { hata('sfx.' + ad, e); } } }
  function nota(i) { const z = window.MZ16; if (z && typeof z.nota === 'function') { try { z.nota(i); } catch (e) { hata('nota', e); } } else sfx('ting', { n: i }); }
  const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const yayla = u => u >= 1 ? 1 : u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(9 * u);   // yaylanarak 0 → 1 (hafif taşma)
  const titre = u => u < 0 ? 0 : Math.exp(-7 * u) * Math.sin(18 * u);                  // vuruş sonrası sönen sallantı
  const alindi = ad => typeof V16 !== 'undefined' && V16.malz && !!V16.malz[ad];
  const oyunda = () => DURUM === 'oyun' && !P.ucus;
  const ba = () => { const e = window.ESLER16; return e && e.ba && Number.isFinite(e.ba.x) ? e.ba : null; };
  const bi = () => { const e = window.ESLER16; return e && e.bi && Number.isFinite(e.bi.x) ? e.bi : null; };
  let sonEtki0 = -99, sonEtki1 = -99;   // son bilinçli etkileşim (mesgul: Pırıl'ın ışığı karışmasın)

  // oyun saatiyle zamanlama (setTimeout yok; duraklatmayı bilir)
  const ZAM = [];
  function zamanla(sn, fn) { ZAM.push({ t: M.zaman + sn, fn }); }
  function zamanAdim() {
    for (let i = 0; i < ZAM.length; i++) if (M.zaman >= ZAM[i].t) { const f = ZAM[i].fn; ZAM.splice(i--, 1); try { f(); } catch (e) { hata('zaman', e); } }
  }

  // Küçülme sırasında dev dünya Feza'nın ayağı çevresinde ölçeklenir (DEV16.olcek); benim süslerim de aynı ölçekle çizilir
  let kuculX = P.x;
  function devOlcek() { const d = window.DEV16, k = d ? d.olcek : 1; return Number.isFinite(k) && k > 0 ? Math.min(1, k) : 1; }
  function olcekBas() {
    const k = devOlcek(); if (k > .999) return false;
    const p = window.DEV16 && DEV16.pivot, px = p && Number.isFinite(p.x) ? p.x : kuculX, py = p && Number.isFinite(p.y) ? p.y : ZEMIN;
    g.save(); g.translate(px, py); g.scale(k, k); g.translate(-px, -py); return true;
  }
  const ekranda = (x0, x1) => devOlcek() < .999 || (x1 > cam.x - 80 && x0 < cam.x + VW + 80);

  // ── önbellek resimleri: ilk kullanılışta bir kez çizilir (çözünürlük 2 piksel / birim) ──
  const OLC = 2, SPR = Object.create(null);
  function spr(ad, w, h, ox, oy, fn) {
    let s = SPR[ad]; if (s) return s;
    const c = document.createElement('canvas'); c.width = Math.ceil(w * OLC); c.height = Math.ceil(h * OLC);
    const x = c.getContext('2d'); x.scale(OLC, OLC); x.translate(ox, oy);
    x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = KONTUR; x.lineWidth = 2.6;
    try { fn(x); } catch (e) { hata('resim.' + ad, e); }
    return (SPR[ad] = { c, w, h, ox, oy });
  }
  function koy(s, x, y, sx = 1, sy = 1, a = 0) {
    g.save(); g.translate(x, y); if (a) g.rotate(a); if (sx !== 1 || sy !== 1) g.scale(sx, sy);
    g.drawImage(s.c, -s.ox, -s.oy, s.w, s.h); g.restore();
  }
  function elips(x, cx, cy, rx, ry, renk, cizgi, a = 0) { x.beginPath(); x.ellipse(cx, cy, rx, ry, a, 0, TAU); if (renk) { x.fillStyle = renk; x.fill(); } if (cizgi) x.stroke(); }
  // İri gözlü, pembe yanaklı yüz (tur: 'gul' | 'oh' | 'kikir' | 'gayret'); bak: göz kayması (-1..1)
  function yuzCiz(c, x, y, k, tur, bak = 0) {
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = '#f7a3b2'; c.beginPath(); c.ellipse(-9.5, 4, 3.6, 2.3, 0, 0, TAU); c.moveTo(13.1, 4); c.ellipse(9.5, 4, 3.6, 2.3, 0, 0, TAU); c.fill();
    c.strokeStyle = '#3d2a24'; c.fillStyle = '#3d2a24'; c.lineWidth = 2; c.lineCap = 'round';
    const gx = bak * 1.4;
    if (tur === 'kikir') { c.beginPath(); c.moveTo(-8.5, -1); c.quadraticCurveTo(-5.5, -5, -2.5, -1); c.moveTo(2.5, -1); c.quadraticCurveTo(5.5, -5, 8.5, -1); c.stroke(); }
    else if (tur === 'gayret') { c.beginPath(); c.moveTo(-8, -4); c.lineTo(-3.5, -1.5); c.lineTo(-8, 1); c.moveTo(8, -4); c.lineTo(3.5, -1.5); c.lineTo(8, 1); c.stroke(); }
    else {
      c.beginPath(); c.ellipse(-5.5 + gx, -2, 2.5, 3.2, 0, 0, TAU); c.moveTo(8 + gx, -2); c.ellipse(5.5 + gx, -2, 2.5, 3.2, 0, 0, TAU); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(-4.6 + gx, -3.2, .95, 0, TAU); c.moveTo(7.35 + gx, -3.2); c.arc(6.4 + gx, -3.2, .95, 0, TAU); c.fill();
      if (tur === 'oh') { c.strokeStyle = '#3d2a24'; c.beginPath(); c.moveTo(-8, -7.5); c.lineTo(-4, -8.5); c.moveTo(8, -7.5); c.lineTo(4, -8.5); c.stroke(); }
    }
    if (tur === 'oh') { c.fillStyle = '#7a2f2a'; c.beginPath(); c.ellipse(0, 4.5, 2.2, 2.9, 0, 0, TAU); c.fill(); }
    else if (tur === 'kikir') { c.fillStyle = '#8a2f2f'; c.beginPath(); c.moveTo(-4.5, 2); c.quadraticCurveTo(0, 10, 4.5, 2); c.closePath(); c.fill(); c.fillStyle = '#f48a9a'; c.beginPath(); c.ellipse(0, 5.6, 2.2, 1.3, 0, 0, TAU); c.fill(); }
    else if (tur === 'gayret') { c.beginPath(); c.moveTo(-4, 4); c.quadraticCurveTo(-2, 2.5, 0, 4); c.quadraticCurveTo(2, 5.5, 4, 4); c.stroke(); }
    else { c.beginPath(); c.arc(0, 1.5, 3.8, .25, Math.PI - .25); c.stroke(); }
    c.restore();
  }

  // ════════════════════════════ Z0: bahçe kapısı ════════════════════════════
  M.nesne('konusma', 17, ZEMIN, { anahtar: 'p_zipla', r: 140 });

  // ── küçülme girişi (§5 Z0): bolum16Basla + 1,2 sn. ?b16x ile atlanır ──
  const GIRIS = { t0: -1, i: 0, bitti: false };
  OLAY.on('bolum16Basla', () => { if (GIRIS.t0 < 0) GIRIS.t0 = M.zaman; });
  function pirilTakla() {   // Pırıl boştaysa Feza'nın başı üstünde bir takla atar (piril.js'in kendi küçük oyunu)
    if (typeof drFree !== 'function' || typeof drMode !== 'function' || typeof D === 'undefined' || !drFree()) return;
    drMode('ilgi'); D.ik = 'takla'; D.ip = 0; D.tx0 = D.x; D.ty0 = D.y; D.tkDir = D.face;
  }
  const GIRIS_PLAN = [
    [1.2, () => {
      kuculX = P.x;
      if (window.DEV16 && typeof DEV16.kucul === 'function') DEV16.kucul(2.4);
      OLAY.emit('mt16Kucul', {});
      pirilTakla();
      for (let i = 0; i < 10; i++) zamanla(i * .12, () => { const a = i * TAU / 10 + 1; M.fx.yildiz(P.x + Math.cos(a) * 46, P.y - 98 + Math.sin(a) * 16); });
      es('tepki', 'ba', 'sasir', 1.0);
    }],
    [1.35, () => es('tepki', 'bi', 'don', .9)],
    [2.0, () => M.soyle('p_mt_kucul')],
    [2.2, () => es('tepki', 'ba', 'el_salla', 1.2)],
    [2.5, () => { es('bak', 'bi', 1); es('tepki', 'bi', 'havla', 1.1); PAP.titre = 1; }],
    [3.4, () => es('tepki', 'ba', 'goster', 1.3)],
    [3.7, () => es('bak', 'bi', 0)],
    [4.5, () => { es('kart', true, 3); M.soyle('p_mt_tarif'); }]
  ];
  function girisAdim() {
    if (GIRIS.bitti) return;
    if (M.atla || (typeof V16 !== 'undefined' && !V16.kucuk)) { GIRIS.bitti = true; return; }
    if (GIRIS.t0 < 0) { if (M.zaman > .3) GIRIS.t0 = 0; else return; }
    const t = M.zaman - GIRIS.t0;
    while (GIRIS.i < GIRIS_PLAN.length && t >= GIRIS_PLAN[GIRIS.i][0]) { try { GIRIS_PLAN[GIRIS.i][1](); } catch (e) { hata('giris', e); } GIRIS.i++; }
    if (GIRIS.i >= GIRIS_PLAN.length) GIRIS.bitti = true;
  }

  // ── çiy damlası çanları ──
  const CIY = CIY_C.map((c, i) => ({ i, x: c * T + 18, y: CIY_Y - (i === 1 ? 8 : 0), cin: 0, sal: 0, son: -9, icinde: false }));
  const GOKKUSAGI = ['#ff9fb0', '#ffe08a', '#9fd8ff'];
  function ciyCal(d, guc) {
    if (M.zaman - d.son < CIY_BEKLE * .5) return;
    d.son = M.zaman; d.cin = 1; d.sal = Math.min(1.4, d.sal + guc);
    sfx('cin', { n: d.i }); M.fx.damla(d.x, d.y + 6); M.fx.nota(d.x + 10, d.y - 34, d.i);
    OLAY.emit('mt16Dokun', { ad: 'ciy' });
  }
  function sprDamla() {
    return spr('damla', 30, 36, 15, 18, x => {   // cam gibi damla: alt kenarda gökkuşağı kırılması, üstte ışık
      x.beginPath(); x.moveTo(0, -16); x.bezierCurveTo(4, -8, 12, -1, 12, 5); x.arc(0, 5, 12, 0, Math.PI); x.bezierCurveTo(-12, -1, -4, -8, 0, -16); x.closePath();
      x.fillStyle = 'rgba(206,236,255,.86)'; x.fill();
      x.save(); x.clip();
      elips(x, 4, 13, 9, 4, 'rgba(255,205,228,.75)'); elips(x, -4, 14, 6, 3, 'rgba(255,244,185,.8)'); elips(x, 0, -2, 9, 6, 'rgba(255,255,255,.35)');
      x.restore();
      x.strokeStyle = '#6f9fbf'; x.lineWidth = 1.8; x.stroke();
      elips(x, -4.5, 0, 2.6, 4.4, '#ffffff', false, -.4);
    });
  }
  function ciyCiz(d, tm) {
    if (!ekranda(d.x - 40, d.x + 80)) return;
    const w = Math.sin(tm * 9 + d.i * 2) * d.sal * 7 + Math.sin(tm * 1.3 + d.i) * 1.5, ux = d.x + w, uy = d.y - 15;
    // dev çimen yaprağı: yerden kavis çizip damlanın asılı olduğu uca
    g.lineWidth = 2.4; g.strokeStyle = KONTUR; g.fillStyle = '#86c66a';
    g.beginPath(); g.moveTo(d.x + 34, ZEMIN + 2); g.quadraticCurveTo(d.x + 66, d.y + 6, ux, uy);
    g.quadraticCurveTo(d.x + 52, d.y + 34, d.x + 56, ZEMIN + 2); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#b9e39c'; g.lineWidth = 2; g.beginPath(); g.moveTo(d.x + 45, ZEMIN - 4); g.quadraticCurveTo(d.x + 58, d.y + 22, ux + 4, uy + 3); g.stroke();
    const s = 1 + Math.sin(tm * 15) * .07 * d.sal;
    koy(sprDamla(), ux, uy + 15, s, 2 - s);
    if (d.cin > 0) {   // minik gökkuşağı
      g.lineWidth = 3.2; g.globalAlpha = Math.min(1, d.cin * 1.4);
      for (let k = 0; k < 3; k++) { g.strokeStyle = GOKKUSAGI[k]; g.beginPath(); g.arc(ux, uy + 18, 24 + k * 4 + (1 - d.cin) * 14, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); }
      g.globalAlpha = 1;
    }
  }

  // ── sulama kabı ve üç dev çiçek ──
  const SUL = { t: -9, ez: 0, x: nxc(SULAMA_C) };
  const CICEK = CICEK_X.map((x, i) => ({ i, x, y: CICEK_Y[i], acik: false, acT: -9, oynaT: -9 }));
  const CICEK_RENK = [['#f7a6c1', '#e683a6'], ['#ffc590', '#ee9f5c'], ['#d2aef4', '#ad86d8']];
  const SPREY_N = 14, SPREY_SN = 1.15;
  function sulamaSik() {
    if (M.zaman - SUL.t < SULAMA_ARA) return;
    SUL.t = M.zaman; SUL.ez = 1; sonEtki0 = M.zaman; sfx('sirr'); OLAY.emit('mt16Dokun', { ad: 'sulama' });
    for (let i = 0; i < 3; i++) zamanla(.45 + i * .24, () => {
      const c = CICEK[i]; if (!c.acik) { c.acik = true; c.acT = M.zaman; } else c.oynaT = M.zaman;
      nota(i); M.fx.nota(c.x, c.y - 40, i);
    });
    zamanla(1.0, () => es('tepki', 'ba', 'alkis', 1.4));
  }
  TUR.kaydet('k16Sulama', {
    ustune() { sulamaSik(); },
    guncelle(o, dt) { SUL.ez = Math.max(0, SUL.ez - dt * 3); },
    ciz(o) { const b = olcekBas(); const e = titre(M.zaman - SUL.t); koy(sprSulama(), o.x, o.y, 1 + .03 * e, 1 - .06 * e); if (b) g.restore(); }
  });
  M.nesne('k16Sulama', SULAMA_C, ZEMIN, { cisim: { w: SULAMA_W, h: SULAMA_H, tip: 'ustten', aktif: true } });
  function sprSulama() {
    return spr('sulama', 236, 92, 114, 84, x => {
      x.lineWidth = 5; x.strokeStyle = '#5f9f96'; x.beginPath(); x.moveTo(-78, -50); x.bezierCurveTo(-74, -82, -20, -82, -16, -50); x.stroke();   // sap (arkada)
      x.lineWidth = 2.6; x.strokeStyle = KONTUR;
      // emzik: gövdenin sağ altından yukarı-sağa, ucunda süzgeç
      x.fillStyle = '#86c9be'; x.beginPath(); x.moveTo(44, -24); x.lineTo(96, -44); x.lineTo(100, -34); x.lineTo(48, -6); x.closePath(); x.fill(); x.stroke();
      elips(x, 103, -40, 7, 14, '#b6e3da', true, -.45);
      x.fillStyle = '#4f8079'; for (let k = -1; k <= 1; k++) { x.beginPath(); x.arc(104 + k * 1.5, -40 + k * 6, 1.4, 0, TAU); x.fill(); }
      // gövde (yan yatmış): üç tonlu mat nane yeşili, açık krem üst kenar
      x.beginPath(); x.roundRect(-100, -56, 152, 56, 14);
      x.fillStyle = '#93d3c8'; x.fill(); x.save(); x.clip();
      x.fillStyle = '#74b6ab'; x.fillRect(-100, -18, 152, 18);
      x.fillStyle = '#b9e7de'; x.fillRect(-100, -56, 152, 10);
      x.strokeStyle = '#6aa79d'; x.lineWidth = 3; x.beginPath(); x.moveTo(-58, -56); x.quadraticCurveTo(-54, -28, -58, 0); x.moveTo(12, -56); x.quadraticCurveTo(16, -28, 12, 0); x.stroke();
      x.restore(); x.stroke();
      x.strokeStyle = KREM; x.lineWidth = 4; x.beginPath(); x.moveTo(-88, -53); x.lineTo(40, -53); x.stroke();
      // ağız (sola bakar)
      x.strokeStyle = KONTUR; x.lineWidth = 2.6; elips(x, -100, -28, 11, 26, '#e8f6f2', true); elips(x, -99, -28, 6, 19, '#4f7f78');
    });
  }
  function sprCicek(i, acik) {
    return spr('cicek' + i + (acik ? 'a' : 'k'), 104, 104, 52, 52, x => {
      const r1 = CICEK_RENK[i][0], r2 = CICEK_RENK[i][1];
      if (!acik) {   // tomurcuk
        x.fillStyle = '#7cc061'; x.beginPath(); x.moveTo(-11, 14); x.quadraticCurveTo(0, 30, 11, 14); x.lineTo(0, 6); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = r1; x.beginPath(); x.moveTo(0, -26); x.bezierCurveTo(17, -15, 17, 10, 0, 15); x.bezierCurveTo(-17, 10, -17, -15, 0, -26); x.fill(); x.stroke();
        x.strokeStyle = r2; x.lineWidth = 2.2; x.beginPath(); x.moveTo(1, -22); x.quadraticCurveTo(7, -4, 2, 12); x.stroke();
        return;
      }
      for (let k = 0; k < 6; k++) { x.save(); x.rotate(k * TAU / 6); elips(x, 0, -27, 14, 22, k % 2 ? r1 : r2, true); elips(x, 0, -30, 6, 12, 'rgba(255,255,255,.28)'); x.restore(); }
      elips(x, 0, 0, 17, 17, '#ffdd78', true); elips(x, 0, 4, 13, 10, '#f5c95c');
      yuzCiz(x, 0, 1, .82, 'kikir');
    });
  }
  function cicekCiz(c, tm) {
    const k = c.acik ? yayla((M.zaman - c.acT) / .7) : 0, oyna = titre(M.zaman - c.oynaT) + titre(M.zaman - c.acT) * .6;
    const sal = Math.sin(tm * 1.1 + c.i * 1.7) * .05 + oyna * .25, hx = c.x + Math.sin(sal) * 24, hy = c.y;
    g.lineWidth = 9; g.strokeStyle = KONTUR; g.beginPath(); g.moveTo(c.x + 10, ZEMIN + 2); g.quadraticCurveTo(c.x + 16, (hy + ZEMIN) / 2, hx, hy + 16); g.stroke();
    g.lineWidth = 5; g.strokeStyle = '#6fb653'; g.stroke();
    koy(sprYaprak(), c.x + 14, ZEMIN - 52 - c.i * 10, 1, 1, (c.i % 2 ? -1 : 1) * .7);
    if (k < .5) koy(sprCicek(c.i, false), hx, hy + 4, 1, 1, sal);
    if (k > 0) { g.globalAlpha = Math.min(1, k * 2); const s = .35 + .65 * k; koy(sprCicek(c.i, true), hx, hy, s, s, sal); g.globalAlpha = 1; }
  }
  function sprYaprak() {
    return spr('yaprak', 60, 30, 4, 15, x => {
      x.fillStyle = '#7cc061'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(24, -15, 52, 0); x.quadraticCurveTo(24, 13, 0, 0); x.fill(); x.stroke();
      x.strokeStyle = '#b7e29a'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(4, 0); x.lineTo(46, 0); x.stroke();
    });
  }
  function spreyCiz() {
    const u = (M.zaman - SUL.t) / SPREY_SN; if (u < 0 || u >= 1) return;
    const sx = SUL.x + 104, sy = ZEMIN - 42;
    for (let j = 0; j < SPREY_N; j++) {
      const s = u * 1.7 - j * .05; if (s <= 0 || s >= 1) continue;
      const c = CICEK[j % 3], tx = c.x + (j % 5 - 2) * 8, ty = c.y + 18, px = sx + (tx - sx) * s, py = sy + (ty - sy) * s - Math.sin(Math.PI * s) * 70;
      g.fillStyle = '#bfe6ff'; g.beginPath(); g.arc(px, py, 3.2, 0, TAU); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(px - 1, py - 1, 1.1, 0, TAU); g.fill();
    }
  }

  // ── dev papatya (Bilbo girişte ona havlar) ──
  const PAP = { titre: 0, gulT: -9, donT: -9, egT: -9, yakin: false };
  function sprPapatya(gul) {
    return spr('papatya' + (gul ? 1 : 0), 120, 120, 60, 60, x => {
      x.lineWidth = 1.8; x.strokeStyle = '#b9a99a';
      for (let k = 0; k < 16; k++) { x.save(); x.rotate(k * TAU / 16); elips(x, 0, -34, 8, 20, k % 2 ? '#ffffff' : '#fbf6ee', true); x.restore(); }
      x.strokeStyle = KONTUR; x.lineWidth = 2.6; elips(x, 0, 0, 21, 21, '#ffd23f', true); elips(x, 0, 5, 16, 12, '#f2bd2e');
      yuzCiz(x, 0, 1, 1.05, gul ? 'kikir' : 'gul');
    });
  }
  function papatyaCiz(tm) {
    if (!ekranda(PAPATYA_X - 80, PAPATYA_X + 80)) return;
    const gul = M.zaman - PAP.gulT < 1.2, don = M.zaman - PAP.donT < .7 ? sm((M.zaman - PAP.donT) / .7) * TAU : 0;
    const sal = Math.sin(tm * .9) * .04 + Math.sin(tm * 42) * .07 * PAP.titre + titre(M.zaman - PAP.egT) * .3;
    const hx = PAPATYA_X + Math.sin(sal) * 40, hy = PAPATYA_Y;
    g.lineWidth = 11; g.strokeStyle = KONTUR; g.beginPath(); g.moveTo(PAPATYA_X + 6, ZEMIN + 2); g.quadraticCurveTo(PAPATYA_X - 6, 590, hx, hy + 20); g.stroke();
    g.lineWidth = 7; g.strokeStyle = '#6fb653'; g.stroke();
    koy(sprYaprak(), PAPATYA_X + 4, 650, 1.3, 1.3, -.6); koy(sprYaprak(), PAPATYA_X + 2, 600, -1.2, 1.2, .5);
    koy(sprPapatya(gul || PAP.titre > .2), hx, hy, 1, 1, sal + don);
  }

  // ── Z0 durağı ──
  const HEDEF0 = { x: 0, y: 0 };
  let hortumdaydi = false;
  M.durak({
    ad: 'kapi', x0: 0, x1: 40,
    adim(dt) {
      zamanAdim(); girisAdim(); inisAlgila();
      for (const d of CIY) { d.cin = Math.max(0, d.cin - dt / 1.2); d.sal = Math.max(0, d.sal - dt * 1.1); }
      PAP.titre = Math.max(0, PAP.titre - dt * .9);
      if (!oyunda()) return;
      // çiy damlası: kafa değince (yürürken çimen yaprağı başını okşar, zıplayınca kocaman çınlar)
      const bas = P.y - PH;
      for (const d of CIY) {
        const icinde = Math.abs(P.x - d.x) < 22 && bas < d.y + 48 && bas > d.y - 50;
        if (icinde && !d.icinde) ciyCal(d, P.ground ? .5 : 1);
        d.icinde = icinde;
      }
      // hortuma iniş: minik damla
      const c = Math.floor(P.x / T), hortumda = P.ground && c >= 20 && c <= 23 && Math.abs(P.y - 17 * T) < 4;
      if (hortumda && !hortumdaydi) { sfx('pit'); M.fx.damla(P.x + 6, P.y - 4); }
      hortumdaydi = hortumda;
      // papatya: Feza yanından geçerken başını sallar
      const yakin = Math.abs(P.x - PAPATYA_X) < 50;
      if (yakin && !PAP.yakin) PAP.egT = M.zaman;
      PAP.yakin = yakin;
    },
    cizArka(tm) {
      const b = olcekBas();
      for (const c of CICEK) cicekCiz(c, tm);
      papatyaCiz(tm);
      for (const d of CIY) ciyCiz(d, tm);
      if (b) g.restore();
    },
    ciz() { const b = olcekBas(); spreyCiz(); if (b) g.restore(); },
    dokun(x, y) {
      for (const d of CIY) if (Math.abs(x - d.x) < 34 && Math.abs(y - (d.y + 2)) < 38) { ciyCal(d, 1); sonEtki0 = M.zaman; return false; }
      for (const c of CICEK) if (Math.abs(x - c.x) < 40 && Math.abs(y - c.y) < 40) { c.oynaT = M.zaman; nota(c.i); M.fx.nota(c.x, c.y - 40, c.i); sonEtki0 = M.zaman; return false; }
      if (Math.abs(x - PAPATYA_X) < 60 && Math.abs(y - PAPATYA_Y) < 60) { PAP.gulT = PAP.donT = M.zaman; sfx('kikir'); M.fx.yildiz(PAPATYA_X, PAPATYA_Y); sonEtki0 = M.zaman; return false; }
      if (x > SUL.x - 112 && x < SUL.x + 118 && y > ZEMIN - 90 && y < ZEMIN + 10) sulamaSik();
      return false;
    },
    tus() { if (Math.abs(P.x - SUL.x) < 150) { sulamaSik(); return true; } return false; },
    hedef() {
      if (P.x < nxc(20) + 65) { HEDEF0.x = nxc(20); HEDEF0.y = yuzey(20); return HEDEF0; }   // hortum geçilene dek
      if (P.x < nxc(30) + 65) { HEDEF0.x = nxc(30); HEDEF0.y = yuzey(30); return HEDEF0; }
      return null;
    },
    mesgul() { return M.zaman - sonEtki0 < MESGUL_SN; }
  });

  // ── iniş algılama (bütün bölge için tek yerde; her kare 'kapi' durağının adımında) ──
  let yerdeydi = true, indi = false;
  function inisAlgila() { indi = P.ground && !yerdeydi && !P.ucus; yerdeydi = P.ground; }
  const yuzeyde = (c0, c1, y) => { const c = Math.floor(P.x / T); return c >= c0 && c <= c1 && Math.abs(P.y - y) < 4; };

  // ════════════════════════════ Z1: sebze bahçesi ════════════════════════════
  M.kasa(57);

  // ── saksı merdiveni ve sardunya ──
  const SAR = { a: 0, v: 0 };
  function sardunyaSalla(guc) {
    SAR.v += 3.2 * guc; sfx('hisir');
    for (let k = 0; k < 2; k++) M.fx.tuy(SARDUNYA_X - 40 + k * 70, SARDUNYA_Y - 100 + k * 8, k ? '#ff8aa0' : '#f2667c');
  }
  function sprSardunya() {
    return spr('sardunya', 220, 160, 110, 150, x => {
      x.strokeStyle = '#5d9a45'; x.lineWidth = 4;
      for (const [sx, sy] of [[-50, -100], [8, -122], [62, -94]]) { x.beginPath(); x.moveTo(sx * .3, -20); x.quadraticCurveTo(sx * .8, sy * .5, sx, sy); x.stroke(); }
      x.strokeStyle = KONTUR; x.lineWidth = 2.4;
      const YAP = [[-78, -28, 20], [-52, -50, 23], [-20, -36, 22], [12, -58, 24], [44, -40, 22], [76, -26, 19], [-36, -14, 18], [30, -14, 19], [0, -20, 20]];
      for (const [lx, ly, r] of YAP) {   // yuvarlak, dalgalı kenarlı sardunya yaprakları (koyu at nalı halkası)
        x.beginPath(); for (let a = 0; a <= TAU + .01; a += TAU / 28) { const rr = r * (1 + .08 * Math.sin(a * 7)); x.lineTo(lx + Math.cos(a) * rr, ly + Math.sin(a) * rr * .82); }
        x.closePath(); x.fillStyle = '#6aaa4f'; x.fill(); x.stroke();
        x.strokeStyle = '#4c8a3a'; x.lineWidth = 3; x.beginPath(); x.ellipse(lx, ly, r * .55, r * .45, 0, Math.PI * .1, Math.PI * 1.9); x.stroke();
        x.strokeStyle = KONTUR; x.lineWidth = 2.4;
      }
      for (const [fx, fy] of [[-50, -104], [8, -126], [62, -98]]) for (let k = 0; k < 9; k++) {   // çiçek şemsiyeleri
        const a = k * 2.4, rr = k ? 9 + (k % 3) * 4 : 0, px = fx + Math.cos(a) * rr, py = fy + Math.sin(a) * rr * .7;
        x.fillStyle = k % 2 ? '#f2667c' : '#ff8aa0'; x.beginPath();
        for (let p = 0; p < 5; p++) { const pa = p * TAU / 5; x.moveTo(px + Math.cos(pa) * 7.4, py + Math.sin(pa) * 7.4); x.arc(px + Math.cos(pa) * 4, py + Math.sin(pa) * 4, 3.4, 0, TAU); }
        x.fill(); x.lineWidth = 1.4; x.stroke(); elips(x, px, py, 1.6, 1.6, '#ffe48a'); x.lineWidth = 2.4;
      }
    });
  }

  // ── marul (otomatik zıplatıcı) ──
  TUR.kaydet('k16Marul', {
    ustune(o) { M.zipla(o, MARUL_GUC); },
    guncelle(o) { M.zipBak(o, MARUL_GUC); },
    ciz(o, tm) {
      if (!ekranda(o.x - 60, o.x + 60)) return;
      const b = olcekBas(), e = titre(M.zaman - (o.zipT ?? -9)) * 1.3, nefes = Math.sin(tm * 2.2) * .035;
      koy(sprMarul(), o.x, o.y, 1 + .14 * e - nefes * .5, 1 - .35 * e + nefes); if (b) g.restore();
    }
  });
  M.nesne('k16Marul', MARUL_C, ZEMIN, { cisim: { w: MARUL_W, h: MARUL_H, tip: 'ustten', aktif: true } });
  function frilli(x, cx, cy, rx, ry, renk, n) {   // kıvırcık kenarlı yaprak öbeği
    x.beginPath(); for (let a = 0; a <= TAU + .01; a += TAU / (n * 2)) { const k = 1 + .09 * Math.sin(a * n); x.lineTo(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); }
    x.closePath(); x.fillStyle = renk; x.fill(); x.stroke();
  }
  function sprMarul() {
    return spr('marul', 96, 40, 48, 36, x => {
      frilli(x, -22, -8, 22, 12, '#7fc061', 9); frilli(x, 22, -8, 22, 12, '#7fc061', 9); frilli(x, 0, -11, 25, 13, '#9ad56f', 10);
      frilli(x, -11, -4, 18, 9, '#b4e48a', 8); frilli(x, 13, -4, 18, 9, '#b4e48a', 8);
      x.strokeStyle = '#e9f7cf'; x.lineWidth = 2; x.beginPath(); x.moveTo(-12, -21); x.quadraticCurveTo(0, -25, 12, -21); x.stroke();
      x.strokeStyle = '#d6efb8'; x.lineWidth = 1.6; for (const vx of [-24, 0, 24]) { x.beginPath(); x.moveTo(vx * .5, -1); x.lineTo(vx, -14); x.stroke(); }
    });
  }
  OLAY.on('mt16Zipla', e => {   // marul ve filiz: boing + yaprak pofu
    const o = e && e.o; if (!o || (o.tip !== 'k16Marul' && o.tip !== 'k16Filiz')) return;
    sfx('boing', { n: o.tip === 'k16Filiz' ? 1 : 0 }); M.fx.pof(o.x, o.y - 12, 'yaprak', 6); sonEtki1 = M.zaman;
  });

  // ── maydanoz (1. malzeme) ──
  const MAY = { ruzgar: -1, soz: false, tikT: -9, x: MAYDANOZ_X, y: MAYDANOZ_Y };
  function maydanozAl() {
    if (alindi('maydanoz')) return;
    M.malzeme('maydanoz', MAY.x, MAY.y); sfx('hisir'); M.fx.yildiz(MAY.x, MAY.y); sonEtki1 = M.zaman;
    es('tepki', 'ba', 'goster', 1.6); zamanla(.45, () => es('tepki', 'bi', 'kokla', 1.4));
  }
  function sprMaydanoz() {
    return spr('maydanoz', 70, 90, 35, 60, x => {
      const UC = [[-20, -30], [-9, -40], [2, -44], [13, -37], [21, -26]];
      x.strokeStyle = '#4f8f3c'; x.lineWidth = 3;
      for (const [ux, uy] of UC) { x.beginPath(); x.moveTo(0, 16); x.quadraticCurveTo(ux * .3, -4, ux, uy); x.stroke(); }
      x.strokeStyle = KONTUR; x.lineWidth = 1.8;
      for (const [ux, uy] of UC) { elips(x, ux - 5, uy + 2, 6.5, 6, '#5fae49', true); elips(x, ux + 5, uy + 2, 6.5, 6, '#68b851', true); elips(x, ux, uy - 4, 7, 6.5, '#82c964', true); elips(x, ux - 1, uy - 5, 3, 2.4, '#b4e393'); }
      x.fillStyle = '#e04f4a'; x.lineWidth = 1.8;   // kırmızı kurdele
      x.beginPath(); x.moveTo(0, 10); x.quadraticCurveTo(-12, 2, -12, 12); x.quadraticCurveTo(-8, 17, 0, 12); x.quadraticCurveTo(8, 17, 12, 12); x.quadraticCurveTo(12, 2, 0, 10); x.fill(); x.stroke();
      elips(x, 0, 11, 3.2, 3, '#c43c3a', true);
    });
  }
  function sprHale() {
    return spr('hale', 100, 100, 50, 50, x => {
      const gr = x.createRadialGradient(0, 0, 4, 0, 0, 48);   // önbellekte bir kez (karede gradyan yok)
      gr.addColorStop(0, 'rgba(255,243,180,.95)'); gr.addColorStop(.5, 'rgba(255,230,140,.45)'); gr.addColorStop(1, 'rgba(255,230,140,0)');
      x.fillStyle = gr; x.beginPath(); x.arc(0, 0, 48, 0, TAU); x.fill();
    });
  }
  function maydanozCiz(tm) {
    if (alindi('maydanoz') || !ekranda(MAY.x - 60, MAY.x + 60)) return;
    const r = MAY.ruzgar >= 0 ? sm((M.zaman - MAY.ruzgar) / RUZGAR_SN) : 0, tik = titre(M.zaman - MAY.tikT);
    MAY.x = MAYDANOZ_X + 46 * r; MAY.y = MAYDANOZ_Y + Math.sin(tm * 2.1) * 4 - 26 * r;
    g.globalAlpha = .45 + .2 * Math.sin(tm * 3); koy(sprHale(), MAY.x, MAY.y - 8, 1.1, 1.1); g.globalAlpha = 1;
    koy(sprMaydanoz(), MAY.x, MAY.y + 8, 1, 1, Math.sin(tm * 1.7) * .08 + tik * .4 + r * Math.sin(tm * 18) * .3);
    if (r > 0) {   // rüzgâr çizgileri (demeti sepete uçuracak)
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3;
      for (let k = 0; k < 3; k++) {
        const ox = MAYDANOZ_X - 70 + ((M.zaman - MAY.ruzgar) * 260 + k * 40) % 160, oy = MAYDANOZ_Y - 20 + k * 18;
        g.beginPath(); g.moveTo(ox, oy); g.quadraticCurveTo(ox + 30, oy - 14, ox + 54, oy - 2); g.arc(ox + 54, oy - 10, 8, Math.PI / 2, -Math.PI * .6, true); g.stroke();
      }
    }
  }

  // ── domates bloğu (2. malzeme) ──
  const DOM = DOMATES.map((d, i) => ({ i, x: d.x, alt: d.alt, r: d.r, vur: 0, zipT: -9, ohT: -9, faz: 'asili', t: 0, cx: d.x, cy: d.alt - d.r,
    x0: 0, y0: 0, olc: 1, aci: 0, temas: false }));
  let domSoz = false;
  function domatesVur(d) {
    if (d.faz !== 'asili') return;
    d.vur++; d.zipT = d.ohT = M.zaman; sonEtki1 = M.zaman;
    sfx('tok', { n: 3 + d.vur }); M.fx.yildiz(d.x, d.alt); OLAY.emit('mt16Dokun', { ad: 'domates' });
    if (d.vur >= DOMATES_VURUS) { d.faz = 'dus'; d.t = 0; d.x0 = d.x; d.y0 = d.alt - d.r; sfx('tik'); if (d.i === 1) es('tepki', 'bi', 'yakala', 1.0); }
  }
  function domatesSepete(d, x, y) {
    if (!alindi('domates')) M.malzeme('domates', x, y); else M.sepeteAt('domates', x, y, { renk: M.renk.domates, sure: .9 });
    zamanla(.95, () => es('tepki', 'ba', 'alkis', 1.4));
    d.faz = 'bitti';
  }
  function domatesAdim(d, dt) {
    if (d.faz === 'asili') {
      if (P.ground) d.temas = false;
      const bas = P.y - PH;
      if (oyunda() && !d.temas && P.vy < 0 && Math.abs(P.x - d.x) < d.r + PW - 4 && bas <= d.alt + 5 && bas >= d.alt - 36) { d.temas = true; P.vy = Math.max(P.vy, 40); domatesVur(d); }
      // yedek: alçak domates kendiliğinden düşer, yuvarlanıp Babaanne'nin önüne gelir ve sepete hoplar
      if (d.i === 0 && !alindi('domates') && P.x > nxc(DOMATES_YEDEK_C)) { d.faz = 'yuvarlan'; d.t = 0; d.x0 = d.cx; d.y0 = d.cy; d.olc = .75; sfx('tik'); }
      d.cx = d.x; d.cy = d.alt - d.r - 10 * Math.max(0, titre(M.zaman - d.zipT));
    } else if (d.faz === 'dus') {   // düşer: alçak domates Bilbo'nun kafasından seker, yüksek domatesi Bilbo havada yakalar
      d.t += dt;
      const n = es('bilboNokta'), b = bi(), hx = n ? (d.i ? n.agizX : n.basX) : (b ? b.x + 30 : P.x + 110), hy = n ? (d.i ? n.agizY - 18 : n.basY) : 668;
      const k = Math.min(1, d.t / (d.i ? DUS_SN * 1.25 : DUS_SN));
      d.cx = d.x0 + (hx - d.x0) * sm(k); d.cy = d.y0 + (hy - d.r * .5 - d.y0) * k * k; d.olc = 1 - .45 * k; d.aci += dt * 6;
      if (k >= 1) {
        if (d.i === 0) { sfx('boing'); es('tepki', 'bi', 'silkelen', 1.0); M.fx.yildiz(hx, hy - 6); }
        else { sfx('tik'); M.fx.yildiz(hx, hy); }
        domatesSepete(d, d.cx, d.cy - 6);
      }
    } else if (d.faz === 'yuvarlan') {
      d.t += dt;
      const yer = ZEMIN - d.r * d.olc;
      if (d.t < .35) { const k = d.t / .35; d.cy = d.y0 + (yer - d.y0) * k * k; }
      else {
        if (d.cy !== yer) { d.cy = yer; sfx('tik'); M.fx.pof(d.cx, ZEMIN, 'toprak', 4); }
        const b = ba(), hedef = (b ? b.x : P.x - 100) - 34, adim = Math.min(Math.abs(hedef - d.cx), YUVARLAN_HIZ * dt);
        d.cx += Math.sign(hedef - d.cx) * adim; d.aci += adim / (d.r * d.olc);
        if (Math.abs(hedef - d.cx) < 6 || d.t > 4) domatesSepete(d, d.cx, d.cy);
      }
    }
  }
  function sprDomates(oh) {
    return spr(oh ? 'domOh' : 'domGul', 76, 84, 38, 44, x => {
      const r = 30;
      x.beginPath(); x.ellipse(0, 0, r * 1.07, r, 0, 0, TAU); x.fillStyle = '#ea5a42'; x.fill();
      x.save(); x.clip(); elips(x, 4, 14, r * .95, r * .6, '#cf4331'); elips(x, -8, -12, r * .7, r * .42, '#f47d62'); x.restore();
      x.stroke();
      x.strokeStyle = '#c84432'; x.lineWidth = 2; x.beginPath(); x.moveTo(-9, -27); x.quadraticCurveTo(-14, 0, -8, 26); x.moveTo(10, -27); x.quadraticCurveTo(15, 0, 9, 26); x.stroke();
      x.strokeStyle = KONTUR; x.lineWidth = 2.2; x.fillStyle = '#5aa043';   // yeşil çanak yaprakları ve sap
      x.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .62; x.moveTo(0, -r + 2); x.quadraticCurveTo(Math.cos(a) * 10 - 4, -r + 6 + Math.sin(a) * 2, Math.cos(a) * 15, -r + 8 + Math.abs(k - 2) * 3); x.quadraticCurveTo(Math.cos(a) * 6 + 3, -r + 4, 0, -r + 2); }
      x.fill(); x.stroke();
      x.fillStyle = '#4f8f3c'; x.beginPath(); x.roundRect(-2.5, -r - 9, 5, 10, 2); x.fill(); x.stroke();
      yuzCiz(x, 0, 4, 1.25, oh ? 'oh' : 'gul');
    });
  }
  function sprFidan() {   // domates fidesi: sırıkların solundan tırmanan sap, iki dal, yapraklar ve sarı çiçekler (raf yüzeylerine binmez)
    return spr('fidan', 480, 400, 160, 390, x => {
      x.strokeStyle = '#4f8f3c'; x.lineWidth = 7;
      x.beginPath(); x.moveTo(-34, 0); x.bezierCurveTo(-46, -120, -20, -230, -36, -300); x.stroke();                 // ana sap (x ≈ 3366–3346)
      x.beginPath(); x.moveTo(-36, -300); x.quadraticCurveTo(-30, -330, -10, -340); x.quadraticCurveTo(140, -360, 320, -350); x.stroke();   // sağa yüksek dal
      x.lineWidth = 5; x.beginPath(); x.moveTo(-38, -240); x.quadraticCurveTo(-10, -232, 0, -214); x.stroke();          // alçak domatesin sapı
      x.beginPath(); x.moveTo(320, -350); x.lineTo(320, -322); x.stroke();                                            // yüksek domatesin sapı
      x.strokeStyle = KONTUR; x.lineWidth = 2;
      const YAP = [[-46, -60, -.9], [-24, -110, .7], [-50, -170, -.8], [-20, -250, .6], [-56, -280, -1], [20, -350, -.2], [90, -356, .3], [160, -360, -.25], [240, -356, .2], [300, -360, -.3], [356, -346, .4]];
      for (const [lx, ly, a] of YAP) {   // tırtıklı domates yaprakçıkları
        x.save(); x.translate(lx, ly); x.rotate(a);
        for (let k = -1; k <= 1; k++) { x.beginPath(); for (let q = 0; q <= 12; q++) { const u = q / 12, w = Math.sin(u * Math.PI) * (9 - Math.abs(k) * 2) * (1 + .18 * Math.sin(q * 2.6)); x.lineTo(u * 24 + k * 6, -w + k * 10); } for (let q = 12; q >= 0; q--) { const u = q / 12; x.lineTo(u * 24 + k * 6, Math.sin(u * Math.PI) * 5 + k * 10); } x.closePath(); x.fillStyle = k ? '#5fa648' : '#6db755'; x.fill(); x.stroke(); }
        x.restore();
      }
      for (const [fx, fy] of [[-6, -150], [60, -366], [200, -372], [-60, -210]]) {   // sarı yıldız çiçekler
        x.fillStyle = '#ffd84a'; x.beginPath(); for (let p = 0; p < 5; p++) { const a = p * TAU / 5 - Math.PI / 2; x.lineTo(fx + Math.cos(a) * 7, fy + Math.sin(a) * 7); x.lineTo(fx + Math.cos(a + .63) * 3, fy + Math.sin(a + .63) * 3); } x.closePath(); x.fill(); x.stroke();
      }
      elips(x, 120, -338, 7, 7, '#9fd27a', true); elips(x, 134, -334, 6, 6, '#a8d884', true);   // ham yeşil domatesler (süs)
    });
  }
  const FIDAN_X = DOMATES[0].x + 0, FIDAN_Y = ZEMIN;   // fidenin çapası: alçak domatesin altı (sap x = FIDAN_X − 34)
  function domatesCiz(d, tm) {
    if (d.faz === 'bitti' || (d.i === 0 && alindi('domates') && d.faz === 'asili')) return;
    if (!ekranda(d.cx - 60, d.cx + 60)) return;
    const oh = M.zaman - d.ohT < .5, sal = d.faz === 'asili' ? Math.sin(tm * 1.6 + d.i) * .05 + titre(M.zaman - d.zipT) * .35 : d.aci;
    const s = d.r / 30 * d.olc;
    koy(sprDomates(oh || d.faz !== 'asili'), d.cx, d.cy, s * (1 + .05 * titre(M.zaman - d.zipT)), s, sal);
  }

  // ── kabak davulu ──
  const KAB = KABAK.map(([c, h], i) => M.nesne('k16Kabak', c, ZEMIN, { i, h0: h, vurT: -9, cisim: { w: KABAK_W, h, tip: 'ustten', aktif: true, dx: 0, dy: 0 } }));
  const KABAK_RENK = [['#f39a3a', '#d77b23', '#ffc172'], ['#f5bd45', '#d99b28', '#ffdc8a'], ['#a9cf7a', '#86b05a', '#cfe8a6']];
  const davulSira = [];
  let kabakSoz = false, davulSoz = false;
  function kabakVur(o) {
    o.vurT = M.zaman; sonEtki1 = M.zaman;
    sfx(KABAK_SES[o.i]); M.fx.nota(o.x, o.y - o.h0 - 50, o.i); OLAY.emit('mt16Dokun', { ad: 'kabak' });
    es('tepki', 'bi', 'zipla', .45); es('tepki', 'ba', 'alkis', 1.0);
    davulSira.push(o.i, M.zaman); if (davulSira.length > 6) davulSira.splice(0, 2);
    const n = davulSira.length;
    if (n === 6 && davulSira[0] === 0 && davulSira[2] === 1 && davulSira[4] === 2 && davulSira[5] - davulSira[1] < 6) { davulSira.length = 0; davul(); }
  }
  function davul() {   // üç kabak sırayla basıldı: kısa davul cümlesi, Babaanne ritimde alkışlar, Bilbo her vuruşta hoplar
    DAVUL.forEach((k, j) => zamanla(.35 + j * DAVUL_ARA, () => { KAB[k].vurT = M.zaman; sfx(KABAK_SES[k]); M.fx.nota(KAB[k].x, KAB[k].y - KAB[k].h0 - 40, j); es('tepki', 'bi', 'zipla', .3); }));
    zamanla(.4, () => es('tepki', 'ba', 'alkis', 2.0));
    zamanla(.4 + DAVUL.length * DAVUL_ARA, () => { if (!davulSoz) { davulSoz = true; M.soyle('p_mt_davul'); } else M.ovgu(); });
  }
  TUR.kaydet('k16Kabak', {
    ustune(o) { kabakVur(o); },
    guncelle(o) {   // vurulunca kabak ezilip yaylanır; üstündeki Feza da onunla iner-çıkar (cisim yüksekliği değişir)
      const h = o.h0 * (1 - .09 * titre(M.zaman - o.vurT)), eski = o.cisim.h;
      o.cisim.h = h; o.cisim.dy = eski - h;
    },
    ciz(o) {
      if (!ekranda(o.x - 100, o.x + 100)) return;
      const b = olcekBas(), e = titre(M.zaman - o.vurT);
      koy(sprKabak(o.i, o.h0), o.x, o.y, 1 + .06 * e, o.cisim.h / o.h0); if (b) g.restore();
    }
  });
  function sprKabak(i, h) {
    return spr('kabak' + i, 184, h + 34, 92, h + 26, x => {
      const [r0, r1, r2] = KABAK_RENK[i], DIL = [[-56, 34, .9], [56, 34, .9], [-30, 40, .97], [30, 40, .97], [0, 46, 1]];
      for (const [cx, w, k] of DIL) {   // dilimler: dıştakiler önce
        const hh = h * k;
        x.beginPath(); x.roundRect(cx - w, -hh, w * 2, hh, [w * .9, w * .9, w * .6, w * .6]); x.fillStyle = r0; x.fill();
        x.save(); x.clip(); x.fillStyle = r1; x.fillRect(cx - w, -hh * .32, w * 2, hh); x.fillStyle = r2; x.fillRect(cx - w * .55, -hh + 4, w * .7, hh * .4); x.restore();
        x.stroke();
      }
      x.strokeStyle = KREM; x.lineWidth = 3.5; x.beginPath(); x.moveTo(-60, -h * .9 + 5); x.quadraticCurveTo(0, -h - 3, 60, -h * .9 + 5); x.stroke();   // basılır üst kenar
      x.strokeStyle = KONTUR; x.lineWidth = 2.4; x.fillStyle = '#7a8f3c';
      x.beginPath(); x.moveTo(-5, -h + 2); x.quadraticCurveTo(-6, -h - 14, 4, -h - 20); x.lineTo(9, -h - 15); x.quadraticCurveTo(4, -h - 9, 5, -h + 2); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#6aa04a'; x.lineWidth = 2; x.beginPath(); x.moveTo(6, -h - 6); x.bezierCurveTo(22, -h - 18, 30, -h - 2, 20, -h - 6); x.stroke();
    });
  }

  // ── filiz → ayçiçeği ──
  TUR.kaydet('k16Filiz', {
    ustune(o) { M.zipla(o, FILIZ_GUC); },
    guncelle(o) { M.zipBak(o, FILIZ_GUC); },
    ciz(o, tm) {
      if (!ekranda(o.x - 50, o.x + 50)) return;
      const b = olcekBas(), e = titre(M.zaman - (o.zipT ?? -9)) * 1.4, nefes = Math.sin(tm * 2.6) * .05;
      koy(sprFiliz(), o.x, o.y, 1 + .1 * e, 1 - .4 * e + nefes); if (b) g.restore();
    }
  });
  M.nesne('k16Filiz', 0, FILIZ_Y, { x: FILIZ_X, cisim: { w: FILIZ_W, h: FILIZ_H, tip: 'ustten', aktif: true } });
  function sprFiliz() {
    return spr('filiz', 80, 46, 40, 42, x => {
      x.strokeStyle = '#4f8f3c'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -12); x.stroke();
      x.strokeStyle = KONTUR; x.lineWidth = 2.2;
      elips(x, -15, -17, 17, 8, '#8fd067', true, -.4); elips(x, 15, -17, 17, 8, '#8fd067', true, .4); elips(x, 0, -19, 5, 8, '#a8de80', true);
      x.strokeStyle = KREM; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-27, -19); x.quadraticCurveTo(-15, -27, -4, -22); x.moveTo(4, -22); x.quadraticCurveTo(15, -27, 27, -19); x.stroke();
    });
  }
  const AYC = { gulT: -9, soz: false };
  function aycicekGul() {
    if (M.zaman - AYC.gulT < 1) return;
    AYC.gulT = M.zaman; sonEtki1 = M.zaman; sfx('kikir'); OLAY.emit('mt16Dokun', { ad: 'aycicek' });
    for (let k = 0; k < 3; k++) zamanla(k * .15, () => M.fx.yildiz(AYCICEK_X - 60 + k * 60, AYCICEK_Y + 4 - (k % 2) * 6));
    if (!AYC.soz) { AYC.soz = true; M.soyle('p_mt_aycicek'); es('tepki', 'ba', 'el_salla', 1.6); }
  }
  function aycicekYuz(tm) {
    if (!ekranda(AYCICEK_X - 150, AYCICEK_X + 150)) return;
    const gul = M.zaman - AYC.gulT < 2, bak = Math.max(-1, Math.min(1, (P.x - AYCICEK_X) / 140)), ust = P.y < AYCICEK_Y + 10 && Math.abs(P.x - AYCICEK_X) < 200;
    const ox = bak * (ust || gul ? 22 : 8), sal = gul ? Math.sin(tm * 16) * 1.5 : 0;
    yuzCiz(g, AYCICEK_X + ox + sal, AYCICEK_Y + 24, 1.5, gul ? 'kikir' : 'gul', bak);
  }

  // ── çit kapısı (dokununca gıcırdar ve sallanır, Feza geçerken açılır) ──
  const CIT = { a: .25, v: 0, yakin: false };
  function citSalla(guc) { CIT.v += guc; sfx('gicir'); OLAY.emit('mt16Dokun', { ad: 'cit' }); }
  function sprCitKanat() {
    return spr('citKanat', 150, 180, 6, 172, x => {
      x.fillStyle = '#f4ead8';
      for (let k = 0; k < 5; k++) { const px = 6 + k * 25; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, -138); x.lineTo(px + 9, -150); x.lineTo(px + 18, -138); x.lineTo(px + 18, 0); x.closePath(); x.fill(); x.stroke(); }
      x.fillStyle = '#e7dac2'; x.beginPath(); x.roundRect(0, -116, CIT_EN - 4, 14, 4); x.fill(); x.stroke(); x.beginPath(); x.roundRect(0, -42, CIT_EN - 4, 14, 4); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(8, -32); x.lineTo(CIT_EN - 14, -106); x.lineWidth = 7; x.strokeStyle = '#e7dac2'; x.stroke(); x.lineWidth = 2.6; x.strokeStyle = KONTUR;
      elips(x, CIT_EN - 14, -78, 4, 4, '#c9a24a', true);
    });
  }
  function citCiz() {
    if (!ekranda(CIT_X - 30, CIT_X + CIT_EN + 40)) return;
    const k = Math.cos(Math.min(1.35, Math.max(-.6, CIT.a)));
    g.fillStyle = '#d9c4a2'; g.strokeStyle = KONTUR; g.lineWidth = 2.6;
    for (const px of [CIT_X - 14, CIT_X + CIT_EN + 2]) { g.beginPath(); g.roundRect(px, ZEMIN - 190, 16, 192, 4); g.fill(); g.stroke(); g.beginPath(); g.ellipse(px + 8, ZEMIN - 192, 11, 6, 0, 0, TAU); g.fillStyle = '#c7ae86'; g.fill(); g.stroke(); g.fillStyle = '#d9c4a2'; }
    koy(sprCitKanat(), CIT_X, ZEMIN - 6, k, 1);
  }

  // ════════════════════════════ DEV HAVUÇ (P.ucus 'k16Havuc') ════════════════════════════
  const HAV = { durum: 'bekle', t: 0, cek: 0, sonCek: -9, sonDokun: 0, pirilSon: -9, pirilCekT: -9, basOnce: false, basT: 0, surX: null, tus: false,
    egil: 0, yukari: 0, patT: 0, fx0: 0, indi: false, biKalk: false, kalkT: 0, pr: { x: 0, y: 0, yon: -1 }, dokunT: -9, vurT: -9 };
  const HAVUC_O = M.nesne('k16Havuc', 0, ZEMIN, { x: HAVUC_YATIK_X, cisim: { w: HAVUC_W, h: HAVUC_H, tip: 'ustten', aktif: false } });
  const FZ_CEK = { aci: 0, el: { x: 0, y: 0 }, sevinc: 0, ruzgar: .15, vy: 0 }, FZ_OTUR = { aci: 0, ruzgar: .2 };
  const ATKI_DASH = [3, 7], BOS_DASH = [];
  function havucKutu() {
    const b = ba(), sag = HAV.durum === 'cek' ? YAPRAK_X + 70 : HAVUC_YATIK_X + 150;
    if (window.OYUN && OYUN.omDkEkle) OYUN.omDkEkle(Math.min(b ? b.x : P.x - 100, P.x - 100) - 40, 580, sag, 730);
  }
  function havucBasla() {
    HAV.durum = 'cek'; HAV.t = 0; HAV.cek = 0; HAV.sonDokun = 0; HAV.pirilSon = -9; HAV.basOnce = true; HAV.basT = 0; HAV.fx0 = P.x;
    HAV.pr.x = typeof D !== 'undefined' && Number.isFinite(D.x) ? D.x : P.x - 40; HAV.pr.y = typeof D !== 'undefined' && Number.isFinite(D.y) ? D.y : P.y - 110;
    P.ucus = { tip: 'k16Havuc', adim: havucAdim }; P.vx = P.vy = 0;
    es('devral', 'havuc', { kim: 'ikisi' });
    es('git', 'ba', HAVUC_BAS - BA_ARA, GIT_HIZLI); es('git', 'bi', HAVUC_BAS + BI_ARA, GIT_HIZLI);
    es('bak', 'ba', 1); es('bak', 'bi', 1); es('poz', 'ba', 'cek'); es('poz', 'bi', 'kokla');
    M.soyle('p_mt_havuc'); OLAY.emit('mt16Havuc', { asama: 'bas' });
    if (window.OYUN && OYUN.omDikkat) OYUN.omDikkat('havuc', 9, havucKutu, 1, .66);
  }
  function cekis() {
    HAV.cek++; HAV.sonCek = HAV.t; HAV.egil = 1; HAV.yukari = Math.min(HAVUC_YUKSEL * 3, HAV.cek * HAVUC_YUKSEL);
    sfx('cek'); M.fx.pof(YAPRAK_X, ZEMIN - 4, 'toprak', 4); OLAY.emit('mt16Havuc', { asama: 'cek' });
    if (HAV.cek >= HAVUC_CEKIS) patla();
  }
  function patla() {   // PAT: havuç fırlar, herkes yumuşak toprağa yuvarlanır
    HAV.durum = 'pat'; HAV.patT = HAV.t; HAV.indi = false; HAV.biKalk = false;
    sfx('pof'); sfx('kikir'); M.soyle('p_mt_havuc_pat'); OLAY.emit('mt16Havuc', { asama: 'pat' });
    M.fx.pof(YAPRAK_X, ZEMIN - 6, 'toprak', 12); M.fx.pof(YAPRAK_X, ZEMIN - 70, 'yaprak', 10);
    es('poz', 'ba', null); es('tepki', 'ba', 'sasir', .6); zamanla(.6, () => es('tepki', 'ba', 'kahkaha', 1.5));
    es('poz', 'bi', 'karin', HAVUC_OTUR_SN + .1);
  }
  function havucIndi() {
    HAVUC_O.cisim.aktif = true; HAV.vurT = M.zaman;
    sfx('dum'); M.fx.pof(HAVUC_YATIK_X - 110, ZEMIN - 6, 'toprak', 8); M.fx.pof(HAVUC_YATIK_X + 110, ZEMIN - 6, 'toprak', 6);
  }
  function havucAdim(dt, U) {   // motor her fizik adımında çağırır (P.ucus); konumu burada yazılır
    HAV.t += dt; const t = HAV.t;
    if (HAV.durum === 'cek') {
      // çekiş: yeni dokunuş, 0,5 sn basılı tutma, sola sürükleme, Space/←, E/Enter
      const bas = U.basili || U.eksenY < 0 || U.eksenX < 0;
      let cek = false;
      if (bas && !HAV.basOnce) { cek = true; HAV.basT = 0; HAV.surX = U.hedefX; }
      else if (bas) {
        HAV.basT += dt; if (HAV.basT >= .5) { cek = true; HAV.basT = 0; }
        if (U.hedefX != null && HAV.surX != null && HAV.surX - U.hedefX > 45) { cek = true; HAV.surX = U.hedefX; }
      }
      HAV.basOnce = bas;
      if (HAV.tus) { cek = true; HAV.tus = false; }
      if (cek) HAV.sonDokun = t;
      if (!cek && t - HAV.sonDokun >= PIRIL_BEKLE && t - HAV.pirilSon >= PIRIL_ARA) { cek = true; HAV.pirilSon = HAV.pirilCekT = t; }   // Pırıl yardım eder
      if (cek && t - HAV.sonCek > .22) cekis();
      if (HAV.durum === 'cek' && t >= HAVUC_ZORLA) patla();   // iş en geç 9 sn'de biter
      HAV.egil = Math.max(0, HAV.egil - dt * 2.4);
      const e = sm(HAV.egil);
      P.x = HAV.fx0 + (HAVUC_BAS - HAV.fx0) * sm(t / .3) - 6 * e;
      es('git', 'ba', Math.min(HAVUC_BAS - BA_ARA, P.x - 92) - 9 * e, GIT_HIZLI); es('git', 'bi', HAVUC_BAS + BI_ARA - 8 * e, GIT_HIZLI);
    } else if (HAV.durum === 'pat') {
      const u = t - HAV.patT;
      P.x = HAVUC_BAS - 4 - 10 * sm(u / .35);
      es('git', 'ba', P.x - 100, GIT_HIZLI);
      if (u >= HAVUC_UCUS_SN && !HAV.indi) { HAV.indi = true; havucIndi(); }
      if (u >= HAVUC_OTUR_SN && !HAV.biKalk) { HAV.biKalk = true; es('poz', 'bi', null); }
      if (HAV.biKalk) es('git', 'bi', nxc(HAVUC_BITIS_C) + 94, GIT_HIZLI);   // önce Bilbo kalkıp yer açar
      const b = bi();
      if (u >= HAVUC_OTUR_SN + .25 && (!b || b.x >= nxc(HAVUC_BITIS_C) + 84 || u >= HAVUC_OTUR_SN + .6)) { HAV.durum = 'kalk'; HAV.kalkT = t; HAV.fx0 = P.x; sfx('boing', { n: 2 }); }
    } else if (HAV.durum === 'kalk') {
      const u = Math.min(1, (t - HAV.kalkT) / HAVUC_KALK_SN);
      P.x = HAV.fx0 + (nxc(HAVUC_BITIS_C) - HAV.fx0) * sm(u);
      es('git', 'ba', P.x - 100, GIT_HIZLI); es('git', 'bi', Math.max(nxc(HAVUC_BITIS_C) + 94, P.x + 86), GIT_HIZLI);
      if (u >= 1) havucBitir();
    }
    if (P.ucus) { P.y = ZEMIN; P.vx = P.vy = 0; P.f = 1; }
    pirilAdim(dt);
  }
  function havucBitir() {
    P.ucus = null; P.x = nxc(HAVUC_BITIS_C); P.y = ZEMIN; P.vy = 0; P.vx = 0; P.ground = true; P.safeX = P.x; P.safeY = ZEMIN; P.dj = true; P.f = 1;
    if (typeof D !== 'undefined') { D.x = HAV.pr.x; D.y = HAV.pr.y; }   // Pırıl çizdiğim yerden devam eder (sıçrama yok)
    es('poz', 'ba', null); es('poz', 'bi', null); es('bak', 'ba', 0); es('bak', 'bi', 0);
    es('birak', 'havuc');
    HAV.durum = 'bitti'; OLAY.emit('mt16Havuc', { asama: 'bitti' });
    if (window.OYUN && OYUN.omDikkat) OYUN.omDikkat('havuc', .3, havucKutu, 1, .66);
  }
  function havucUcus(u) {   // fırlayan havucun konumu (0..1): topraktan dikey çıkar, Bilbo'nun üstünden takla atıp yatar
    const k = Math.min(1, u), y0 = ZEMIN - 12 - HAV.yukari + HAVUC_BOY / 2, y1 = ZEMIN - HAVUC_KALIN / 2;
    UC.x = YAPRAK_X + (HAVUC_YATIK_X - YAPRAK_X) * sm(k); UC.y = y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * 260; UC.a = Math.PI / 2 - 2.5 * Math.PI * sm(k);
    return UC;
  }
  const UC = { x: 0, y: 0, a: 0 };
  function pirilAdim(dt) {
    const pr = HAV.pr, t = HAV.t; let tx, ty;
    if (HAV.durum === 'cek') {
      const c = t - HAV.pirilCekT;
      if (c < .8) { tx = YAPRAK_X + 6; ty = 624 - HAV.yukari - (c > .3 ? 24 * Math.sin((c - .3) / .5 * Math.PI) : 0); }   // yaprağı kapıp yukarı çeker
      else { tx = YAPRAK_X + 50; ty = 594 + Math.sin(t * 2.4) * 6; }
    } else if (HAV.durum === 'pat' && t - HAV.patT < HAVUC_UCUS_SN) { const h = havucUcus((t - HAV.patT) / HAVUC_UCUS_SN); tx = h.x + 40; ty = Math.min(h.y - 70, 600); }
    else { tx = P.x + 64; ty = 600 + Math.sin(t * 3) * 5; }
    const k = 1 - Math.exp(-dt * 6); pr.x += (tx - pr.x) * k; pr.y += (ty - pr.y) * k;
    pr.yon = HAV.durum === 'cek' ? -1 : (tx > pr.x + 4 ? 1 : tx < pr.x - 4 ? -1 : pr.yon);
  }
  // Feza'nın elleri (binis pozunun tutunma noktası; oturma noktasına göre döndürülmüş)
  function fezaEl(sx, sy, aci, ex, ey) { const c = Math.cos(aci), s = Math.sin(aci); EL.x = sx + ex * c - ey * s; EL.y = sy + ex * s + ey * c; return EL; }
  const EL = { x: 0, y: 0 };
  function atkiYol(ax, ay, bx, by, cx2, cy2, sark1, sark2) {
    g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + sark1, bx, by);
    g.quadraticCurveTo((bx + cx2) / 2, Math.max(by, cy2) + sark2, cx2, cy2);
  }
  function atkiCiz(tm) {   // kırmızı yün atkı: Babaanne'nin elinden Feza'nın ellerine, oradan havucun yapraklarına
    if (HAV.durum !== 'cek' && HAV.durum !== 'pat' && HAV.durum !== 'kalk') return;
    const e = sm(HAV.egil), b = ba(), yerde = !b || Math.abs(b.x - (HAVUC_BAS - BA_ARA)) > 34;
    const sp = !yerde ? es('sepetNoktasi') : null;
    let ax = sp ? sp.x + 4 : P.x - 58, ay = sp ? sp.y - 4 : ZEMIN - 4;
    const sx = P.x, sy = ZEMIN - 20, aci = -.16 - .3 * e, el = fezaEl(sx, sy, aci, 24, -9);
    let bx = el.x, by = el.y, cx2 = YAPRAK_X - 4, cy2 = ZEMIN - 10 - HAV.yukari, gergin = HAV.durum === 'cek' ? .55 + .45 * e : 0;
    if (HAV.durum === 'pat') { const u = sm((HAV.t - HAV.patT) / .3); bx = P.x + 18; by = ZEMIN - 26; cx2 = cx2 + (P.x + 70 - cx2) * u; cy2 = cy2 + (ZEMIN - 3 - cy2) * u; }
    if (HAV.durum === 'kalk') { const u = sm((HAV.t - HAV.kalkT) / HAVUC_KALK_SN); bx += (ax - bx) * u; by += (ay - by) * u; cx2 += (ax - cx2) * u; cy2 += (ay - cy2) * u; }
    const s1 = 4 + 18 * (1 - gergin), s2 = 4 + 16 * (1 - gergin);
    g.lineCap = 'round'; g.lineJoin = 'round';
    atkiYol(ax, ay, bx, by, cx2, cy2, s1, s2); g.lineWidth = 10; g.strokeStyle = KONTUR; g.stroke();
    g.lineWidth = 6.5; g.strokeStyle = '#d8473e'; g.stroke();
    g.setLineDash(ATKI_DASH); g.lineWidth = 2.2; g.strokeStyle = '#f7b3a8'; g.stroke(); g.setLineDash(BOS_DASH);
    g.strokeStyle = '#d8473e'; g.lineWidth = 2.5;   // püsküller
    for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax - 4 + k * 4, ay + 12 + Math.sin(tm * 6 + k) * 1.5); g.stroke(); }
  }
  function sprHavuc() {
    return spr('havuc', 270, 56, 135, 28, x => {
      const L = HAVUC_BOY / 2, R = HAVUC_KALIN / 2;
      x.beginPath(); x.moveTo(-L + R, -R); x.bezierCurveTo(-20, -R - 1, 70, -R + 2, L - 10, -9); x.quadraticCurveTo(L + 4, 0, L - 10, 9);
      x.bezierCurveTo(70, R - 2, -20, R + 1, -L + R, R); x.arc(-L + R, 0, R, Math.PI / 2, Math.PI * 1.5); x.closePath();
      x.fillStyle = '#f58b2c'; x.fill(); x.save(); x.clip();
      x.fillStyle = '#dc6f1d'; x.fillRect(-L, R * .35, L * 2, R); x.fillStyle = '#ffb25e'; x.fillRect(-L + 10, -R, L * 2 - 40, R * .55); x.restore();
      x.stroke();
      x.strokeStyle = '#cf6a1e'; x.lineWidth = 2; for (let k = -2; k <= 2; k++) { const gx = k * 42 + 6; x.beginPath(); x.moveTo(gx, -R * .7 + Math.abs(k) * 2); x.quadraticCurveTo(gx + 4, 0, gx, R * .5); x.stroke(); }
    });
  }
  function sprHavucYaprak() {
    return spr('havucYaprak', 150, 160, 75, 150, x => {
      const DAL = [[-46, -92], [-22, -128], [4, -140], [28, -122], [50, -88]];
      for (const [ux, uy] of DAL) {
        x.strokeStyle = '#4f8f3c'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(ux * .2, uy * .55, ux, uy); x.stroke();
        x.strokeStyle = KONTUR; x.lineWidth = 1.6;
        for (let q = 1; q <= 5; q++) {   // tüylü yaprakçıklar
          const u = .35 + q * .13, px = ux * u * (.2 + .8 * u), py = uy * u, a = Math.atan2(uy, ux);
          elips(x, px + Math.cos(a + 1.3) * 7, py + Math.sin(a + 1.3) * 7, 7, 3.6, q % 2 ? '#6db755' : '#7cc463', true, a + 1.3);
          elips(x, px + Math.cos(a - 1.3) * 7, py + Math.sin(a - 1.3) * 7, 7, 3.6, q % 2 ? '#7cc463' : '#6db755', true, a - 1.3);
        }
        elips(x, ux, uy, 6, 6, '#86cc6a', true);
      }
    });
  }
  function sprToprak() {
    return spr('toprak', 120, 34, 60, 20, x => {
      x.fillStyle = '#9c7350'; x.beginPath(); x.moveTo(-56, 4); x.quadraticCurveTo(-40, -14, 0, -15); x.quadraticCurveTo(40, -14, 56, 4); x.closePath(); x.fill(); x.stroke();
      for (let k = 0; k < 7; k++) elips(x, -36 + k * 12, -6 + (k % 3) * 3, 4, 3, k % 2 ? '#b98e66' : '#7f5c40');
    });
  }
  // Toprağa gömülü havuç: yükseldikçe omzu ve gözleri topraktan görünür; yapraklar Bilbo'nun ağzına doğru eğilir
  function havucGomuluCiz(tm) {
    if (HAV.durum !== 'bekle' && HAV.durum !== 'cek') return;
    if (!ekranda(YAPRAK_X - 120, YAPRAK_X + 120)) return;
    const ust = ZEMIN - 12 - HAV.yukari, e = sm(HAV.egil), sal = titre(HAV.t - HAV.sonCek) * .5;
    g.save(); g.beginPath(); g.rect(YAPRAK_X - 120, ust - 200, 240, ZEMIN + 2 - (ust - 200)); g.clip();
    koy(sprHavuc(), YAPRAK_X + sal * 4, ust + HAVUC_BOY / 2, 1, 1, Math.PI / 2);
    if (HAV.yukari > 8) yuzCiz(g, YAPRAK_X, ust + 26, 1.05, 'gayret');
    g.restore();
    const yA = HAV.durum === 'cek' ? -.55 - .1 * e : -.08 + Math.sin(tm * 1.4) * .06;
    koy(sprHavucYaprak(), YAPRAK_X, ust + 4, 1, 1 + .1 * e, yA + sal * .3);
    koy(sprToprak(), YAPRAK_X, ZEMIN + 2);
  }
  function havucUcanCiz() {
    if (HAV.durum !== 'pat') return;
    const u = (HAV.t - HAV.patT) / HAVUC_UCUS_SN; if (u >= 1) return;
    const h = havucUcus(u), kirp = u < .35;
    if (kirp) { g.save(); g.beginPath(); g.rect(cam.x - 10, cam.y - 10, VW + 20, ZEMIN + 4 - cam.y + 10); g.clip(); }
    g.save(); g.translate(h.x, h.y); g.rotate(h.a);
    koy(sprHavucYaprak(), -HAVUC_BOY / 2 + 6, 0, 1, 1, -Math.PI / 2 - .2);
    koy(sprHavuc(), 0, 0); yuzCiz(g, -HAVUC_BOY / 2 + 44, 0, 1.1, 'oh');
    g.restore();
    if (kirp) g.restore();
  }
  TUR.kaydet('k16Havuc', {
    ciz(o, tm) {   // yatan havuç: basılabilir (krem üst kenar), dokununca kıkırdar ve sallanır
      if (!o.cisim.aktif || !ekranda(o.x - 160, o.x + 160)) return;
      const e = titre(M.zaman - HAV.vurT), cy = o.y - HAVUC_KALIN / 2;
      koy(sprHavucYaprak(), o.x - HAVUC_BOY / 2 + 8, cy - 4, .9, .9 + .05 * Math.sin(tm * 2), -1.15 + Math.sin(tm * 1.3) * .06 + e * .3);
      koy(sprHavuc(), o.x, cy, 1, 1 - .06 * e, e * .03);
      g.strokeStyle = KREM; g.lineWidth = 3.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(o.x - 100, cy - HAVUC_KALIN / 2 + 3); g.quadraticCurveTo(o.x, cy - HAVUC_KALIN / 2 + 2, o.x + 92, cy - 9); g.stroke();
      yuzCiz(g, o.x - HAVUC_BOY / 2 + 46, cy + 2, 1.1, M.zaman - HAV.dokunT < 1.2 ? 'kikir' : 'gul', Math.max(-1, Math.min(1, (P.x - o.x) / 200)));
    }
  });
  function fezaHavucCiz(tm) {   // havuç sırasında Feza'yı ve Pırıl'ı BAHCE çizer
    if (!P.ucus || P.ucus.tip !== 'k16Havuc' || typeof fezaCizPoz !== 'function') return;
    const t = HAV.t;
    try {
      if (HAV.durum === 'cek') {   // atkıyı tutup geriye yaslanmış, çömelerek çekiyor
        const e = sm(HAV.egil); FZ_CEK.aci = -.16 - .3 * e; FZ_CEK.el.x = 24; FZ_CEK.el.y = -9;
        fezaCizPoz(g, P.x, ZEMIN - 20 + 2 * e, 1, 'binis', tm, null, FZ_CEK);
      } else if (HAV.durum === 'pat') {
        const u = t - HAV.patT;
        if (u < .35) { const k = sm(u / .35); FZ_CEK.aci = -.46 - .7 * k; fezaCizPoz(g, P.x, ZEMIN - 20 + 12 * k, 1, 'binis', tm, null, FZ_CEK); }   // geriye devrilir
        else { FZ_OTUR.aci = -.5 * (1 - sm((u - .35) / .25)); fezaCizPoz(g, P.x, ZEMIN - 2 - Math.abs(Math.sin(t * 9)) * 2, 1, 'kayma', t, null, FZ_OTUR); }   // oturup kıkırdar
      } else if (HAV.durum === 'kalk') {
        const u = Math.min(1, (t - HAV.kalkT) / HAVUC_KALK_SN);
        if (u < .8) fezaCizPoz(g, P.x, ZEMIN - Math.sin(Math.PI * u / .8) * 22, 1, 'sevinc', u * .36);
        else fezaCizPoz(g, P.x, ZEMIN, 1, 'ayakta_yan', t);
      }
    } catch (e) { hata('fezaCiz', e); }
    if (typeof pirilCizPoz === 'function') {
      try { g.save(); g.translate(HAV.pr.x, HAV.pr.y); if (HAV.pr.yon < 0) g.scale(-1, 1); pirilCizPoz(g, 0, 0, 1, 'ucus', tm); } catch (e) { hata('pirilCiz', e); }
      g.restore();
    }
  }
  function havucDokun(x, y) {
    const o = HAVUC_O;
    if (o.cisim.aktif && Math.abs(x - o.x) < HAVUC_BOY / 2 + 20 && y > ZEMIN - 90 && y < ZEMIN + 10) {
      HAV.dokunT = HAV.vurT = M.zaman; sfx('kikir'); M.fx.yildiz(o.x - 80, ZEMIN - 50); sonEtki1 = M.zaman; return true;
    }
    return false;
  }

  // ── Z1 durağı ──
  const HEDEF1 = { x: 0, y: 0 };
  const HEDEF_Z1 = [{ c: 42 }, { c: 60 }, { c: 84, kosul: () => !alindi('domates') }, { c: 104 }, { c: HAVUC_C, kosul: () => HAV.durum !== 'bitti' }]
    .map(h => Object.assign(h, { x: nxc(h.c), y: yuzey(h.c) }));
  const YARDIM = [{ c0: 52, c1: 76, ad: 'maydanoz', sure: 0, oldu: false, k: 'p_mt_yardim1' }, { c0: 78, c1: 100, ad: 'domates', sure: 0, oldu: false, k: 'p_mt_yardim2' }];
  let havucYakin = false;
  M.durak({
    ad: 'bahce', x0: 40, x1: 150,
    kur() {
      // ?b16x ile atlanan bölümler: havuç çekilmiş yatar
      if (M.atla && M.bas > HAVUC_C) { HAV.durum = 'bitti'; HAVUC_O.cisim.aktif = true; }
    },
    adim(dt) {
      for (const d of DOM) domatesAdim(d, dt);
      // sardunya yay gibi sallanır; çit kapısı yaylı menteşe
      SAR.v += (-40 * SAR.a - 5 * SAR.v) * dt; SAR.a += SAR.v * dt;
      const citHedef = CIT.yakin ? 1.15 : .25; CIT.v += ((citHedef - CIT.a) * 30 - 6 * CIT.v) * dt; CIT.a += CIT.v * dt;
      if (!oyunda()) return;
      const c = P.x / T;
      // iniş tepkileri: saksı notası, ayçiçeği, kök tümseği
      if (indi) {
        for (let i = 0; i < 3; i++) if (yuzeyde(SAKSI[i][0], SAKSI[i][1], SAKSI[i][2] * T)) { sfx('tok', { n: i }); M.fx.nota(P.x, P.y - 74, i); M.fx.pof(P.x, P.y, 'toprak', 3); if (i === 1) sardunyaSalla(.5); }
        if (yuzeyde(AYCICEK_C0, AYCICEK_C1, AYCICEK_Y)) aycicekGul();
        if (yuzeyde(KOK_C0, KOK_C1, 17 * T)) { sfx('tok', { n: 5 }); M.fx.pof(P.x, P.y, 'toprak', 5); }
      }
      // maydanoz: değince sepete; geçip gidince rüzgâr uçurur
      if (!alindi('maydanoz')) {
        if (MAY.ruzgar < 0 && Math.abs(P.x - MAY.x) < 34 && P.y - PH < MAY.y + 22 && P.y > MAY.y - 26) maydanozAl();
        else if (MAY.ruzgar < 0 && P.x > nxc(MAYDANOZ_YEDEK_C)) { MAY.ruzgar = M.zaman; sfx('vuu'); M.fx.pof(MAY.x, MAY.y, 'yaprak', 6); }
        else if (MAY.ruzgar >= 0 && M.zaman - MAY.ruzgar > RUZGAR_SN) maydanozAl();
        if (!MAY.soz && P.x > nxc(MAYDANOZ_SOZ_C)) { MAY.soz = true; M.soyle('p_mt_maydanoz'); }
      }
      if (!domSoz && P.x > nxc(DOMATES_SOZ_C) && !alindi('domates')) { domSoz = true; M.soyle('p_mt_domates'); }
      if (!kabakSoz && P.x > nxc(KABAK_SOZ_C)) { kabakSoz = true; M.soyle('p_mt_kabak'); }
      // 20 sn ilerleme yoksa Pırıl yardım eder, Babaanne yukarıyı gösterir
      for (const y of YARDIM) if (!y.oldu && !alindi(y.ad) && c >= y.c0 && c < y.c1 && (y.sure += dt) > YARDIM_SN) { y.oldu = true; M.soyle(y.k); es('tepki', 'ba', 'isaret', 1.5); }
      // dev havuç: Feza c133'e yerde varınca
      if (HAV.durum === 'bekle' && P.ground && P.x >= HAVUC_BAS - 4 && P.x < HAVUC_BAS + 170 && Math.abs(P.y - ZEMIN) < 3) havucBasla();
      // yatan havucun yanından geçerken yaprakları hışırdar; çit kapısı Feza geçerken açılır
      const hy = HAVUC_O.cisim.aktif && Math.abs(P.x - HAVUC_O.x) < HAVUC_BOY / 2;
      if (hy && !havucYakin) { HAV.vurT = M.zaman; sfx('hisir'); }
      havucYakin = hy;
      const cy = Math.abs(P.x - (CIT_X + CIT_EN / 2)) < 130;
      if (cy && !CIT.yakin) sfx('gicir');
      CIT.yakin = cy;
    },
    cizArka(tm) {
      const b = olcekBas();
      if (ekranda(SARDUNYA_X - 110, SARDUNYA_X + 110)) koy(sprSardunya(), SARDUNYA_X, SARDUNYA_Y, 1, 1, SAR.a * .5);
      if (ekranda(FIDAN_X - 170, FIDAN_X + 330)) koy(sprFidan(), FIDAN_X, FIDAN_Y);
      if (HAV.durum !== 'bekle' && HAV.durum !== 'cek' && ekranda(YAPRAK_X - 60, YAPRAK_X + 60)) { g.fillStyle = '#6e4e36'; g.beginPath(); g.ellipse(YAPRAK_X, ZEMIN + 2, 26, 6, 0, 0, TAU); g.fill(); koy(sprToprak(), YAPRAK_X - 34, ZEMIN + 4, .5, .6); koy(sprToprak(), YAPRAK_X + 36, ZEMIN + 4, .45, .55); }
      citCiz();
      if (b) g.restore();
    },
    ciz(tm) {
      const b = olcekBas();
      aycicekYuz(tm);
      for (const d of DOM) if (d.faz === 'asili') domatesCiz(d, tm);
      maydanozCiz(tm);
      havucGomuluCiz(tm);
      atkiCiz(tm);
      if (b) g.restore();
    },
    cizOn(tm) {
      for (const d of DOM) if (d.faz === 'dus' || d.faz === 'yuvarlan') domatesCiz(d, tm);
      havucUcanCiz();
      fezaHavucCiz(tm);
    },
    dokun(x, y) {   // süsler ve malzemeler tepki verir, olayı ASLA yutmaz (Feza yürümeye devam eder)
      if (Math.abs(x - SARDUNYA_X) < 100 && y > SARDUNYA_Y - 150 && y < SARDUNYA_Y) { sardunyaSalla(1); sonEtki1 = M.zaman; return false; }
      if (!alindi('maydanoz') && Math.abs(x - MAY.x) < 44 && Math.abs(y - MAY.y) < 50) { MAY.tikT = M.zaman; sfx('hisir'); M.fx.yildiz(MAY.x, MAY.y - 10); sonEtki1 = M.zaman; return false; }
      for (const d of DOM) if (d.faz === 'asili' && !(d.i === 0 && alindi('domates')) && Math.hypot(x - d.cx, y - d.cy) < d.r + 16) { domatesVur(d); return false; }
      for (const o of KAB) if (Math.abs(x - o.x) < KABAK_W / 2 + 6 && y > o.y - o.h0 - 20 && y < o.y + 6) { kabakVur(o); return false; }
      if (Math.abs(x - AYCICEK_X) < 150 && Math.abs(y - (AYCICEK_Y + 10)) < 50) { aycicekGul(); return false; }
      if (havucDokun(x, y)) return false;
      if (x > CIT_X - 20 && x < CIT_X + CIT_EN + 20 && y > ZEMIN - 200 && y < ZEMIN + 6) { citSalla(-4); sonEtki1 = M.zaman; return false; }
      return false;
    },
    tus() {
      if (P.ucus && P.ucus.tip === 'k16Havuc') { if (HAV.durum === 'cek') HAV.tus = true; return true; }
      if (Math.abs(P.x - SARDUNYA_X) < 120) { sardunyaSalla(1); return true; }
      if (Math.abs(P.x - (CIT_X + CIT_EN / 2)) < 140) { citSalla(-4); return true; }
      return false;
    },
    hedef() {
      for (const h of HEDEF_Z1) { if (h.kosul && !h.kosul()) continue; if (h.x >= P.x - 65) { HEDEF1.x = h.x; HEDEF1.y = h.y; return HEDEF1; } }
      return null;
    },
    mesgul() { return M.zaman - sonEtki1 < MESGUL_SN; }
  });

  // test ve DOGRULA için salt okunur durum
  window.BAHCE16 = { tepki: TEPKI_NOKTALARI, get havuc() { return HAV.durum; }, get cekis() { return HAV.cek; },
    get domates() { return DOM.map(d => d.faz + ':' + d.vur); }, get maydanoz() { return MAY.ruzgar >= 0 ? 'ruzgar' : alindi('maydanoz') ? 'alindi' : 'bekliyor'; },
    get cicek() { return CICEK.map(c => c.acik); } };
})();
