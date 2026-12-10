/* mutfak-aile16.js — Babaannemin Mutfağı (Bölüm 16): aile. Sahibi: b16-mutfak. Sözleşme: src/BOLUM16.md §6.1, §6.4, §7, §10.4.
   - Gerçek tabureler (her tezgâhta dört iç içe 'ustten' basamak; Feza yürüyerek çıkar). ayakYuksekligi() artık 0.
   - Tezgâh koreografisi: Babaanne tezgâhın SOLUNDA (Feza−150), Bilbo SAĞINDA (Feza+150) — ESLER16.devral('tezgah') + git/poz;
     "Babaanne bitirir" yürüyüşü (devral 'tamamla') ve tabakla yetişme; sofra bitince kahvaltı tepsisini taşıma.
   - Sofra tezgâhı ve Bilbo'nun masa altı saklambacı mutfak-oyun16.js'te kalır. Aile çizimleri aynı resim önbelleğini kullanır.
   - Final "Hep birlikte kahvaltı": oturma soldan sağa Babaanne → Feza → Bilbo → bahçe dostları; Pırıl sehpanın sağ üstünde.
     Final sürerken bolum16 yönlendiricisi karışmaz; dokunuşları bu dosyanın kendi dinleyicisi alır (zamanlamayı değiştirmez).
   Dışa: MutfakAile16 = { kur adim ciz cizOn finalBasla elPoz onluk ayakYuksekligi final finalT }
   SES16: p_mt_afiyet = "Afiyet olsun!"
   SES16: p_mt_cin = "Çay bardakları çın çın!"
   SES16: p_mt_sevgi = "Babaanne seni çok seviyor, Feza!" */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16 || !window.MutfakOyun16?.aileCizim) return;
  const M = MUTFAK16, X = M.X, O = MutfakOyun16, CIZIM = O.aileCizim, ZEMIN = 720, PI2 = Math.PI * 2;
  const {uc, parca, zamanla, sfx, soyle, baEl, koy, resim, kofteR, pisiR, tabakR, biskuviR, tepsiR, bardakR,
    oval, cizgi, kalp, yildiz, yumus, zipU, sinir, P_NOKTA, P_YILDIZ, R_YILDIZ, KONTUR, KREM} = CIZIM;
  const kar = (a, b, u) => a + (b - a) * u;
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.aile.' + ad, e); else console.error(e); }

  // ══════════════ sabitler ══════════════
  const TABURE_KAT = [[176, 14.5], [136, 29], [100, 43.5], [64, 58]];   // §6.1: en/boy (alt orta (bx, 720))
  const BA_OFS = [-110, -110, -150], BI_OFS = [190, 190, 202], BI_SAKA = 165;   // tezgâha göre: Babaanne = Feza−150, Bilbo = Feza+150
  const TEZGAH_YAKIN = 230, TEZGAH_UZAK = 300, BA_HIZ = 300, BI_HIZ = 340, BA_AZ = 100, BI_AZ = 100;
  // final (§7)
  const F_OTUR = 2.5, F_YEME0 = 2.6, F_YEME_ARA = 1.3, F_EYLEM = 1.1, F_SERCE = 5.6, F_KART = 8, F_DON = 8.2, F_SARIL = 11.5, F_KALP = 14, F_SON = 18;
  const F_BA = -105, F_BI = 95, F_PI = {x: 40, y: 600}, F_KAP = 50, F_BA_ARALIK = 85, F_BI_ARALIK = 75, F_HOP = .45, DON_SN = .32;
  const BA_OLCEK = .98, BA_Y = -6;

  // ══════════════ tabureler (yalnız cisim; çizim tezgâhın önünde, ciz'de) ══════════════
  TUR.kaydet('k16Tabure', {});
  for (let i = 0; i < 3; i++) {
    const bx = O.tabureX(i);
    for (const [w, h] of TABURE_KAT) M.nesne('k16Tabure', Math.floor(bx / T), ZEMIN, {x: bx, cisim: {w, h, tip: 'ustten', aktif: true}});
  }
  function tabureCizim() {
    const c = CIZIM.C;
    c.save(); c.translate(0, 29);
    oval(0, 0, 92, 5, 'rgba(83,55,43,.16)');
    for (let i = 0; i < 4; i++) {
      const [w, h] = TABURE_KAT[i], ust = -h, alt = i ? -TABURE_KAT[i - 1][1] : 0;
      c.fillStyle = ['#c98f5c', '#bd8453', '#b0784a', '#a56f44'][i]; c.strokeStyle = KONTUR; c.lineWidth = 2.6;
      c.beginPath(); c.roundRect(-w / 2, ust, w, alt - ust + 2, 4); c.fill(); c.stroke();
      c.fillStyle = KREM; c.fillRect(-w / 2 + 3, ust + 1.5, w - 6, 3.5);
      cizgi(-w / 2 + 8, ust + 9, w / 2 - 8, ust + 9, '#9a6a45', 1.2);
    }
    for (const yon of [-1, 1]) { c.save(); c.translate(yon * 10, -58.5); oval(0, 0, 4.6, 1.7, '#e0b780'); oval(yon * 5, -.4, 1.8, 1.2, '#e0b780'); c.restore(); }   // çorap izi: çıkılabilir
    c.restore();
  }
  const tabureR = () => resim('tabure', 184, 66, tabureCizim);

  // ══════════════ tezgâh koreografisi (ESLER16) ══════════════
  const KOR = {sahip: null, i: -1, biBende: false, otoT: 0, tabakT: 0, tepsi: false};
  function kordanBirak() {
    const E = window.ESLER16; if (!E) return;
    if (KOR.sahip) { try { E.birak(KOR.sahip); } catch (e) { hata('birak', e); } }
    KOR.sahip = null; KOR.i = -1; KOR.biBende = false;
  }
  function koreografi(dt) {
    const E = window.ESLER16, s = O.durum; if (!E || !s || typeof E.devral !== 'function') return;
    // Babaanne bitirir: tezgâha yürür, 3 sn'lik gösteri, sonra tabakla yetişir (Bilbo Feza'yla kalır)
    const oto = O.oto;
    if (oto) {
      if (KOR.sahip !== 'tamamla') { kordanBirak(); E.devral('tamamla', {kim: 'ba'}); KOR.sahip = 'tamamla'; KOR.otoT = 0; }
      const hx = Math.min(O.yer(oto.i) + BA_OFS[oto.i], P.x - BA_AZ);
      E.git('ba', hx, {hiz: BA_HIZ}); KOR.otoT += dt;
      if (!oto.basladi && (Math.abs(E.ba.x - hx) < 16 || KOR.otoT > 4)) O.otoBasla();
      if (oto.basladi) E.bak('ba', 1);
      KOR.tabakT = 6;
      return;
    }
    if (KOR.sahip === 'tamamla') kordanBirak();
    KOR.tabakT = Math.max(0, KOR.tabakT - dt); if (KOR.tabakT && Math.abs(E.ba.x - (P.x - 100)) < 60) KOR.tabakT = Math.min(KOR.tabakT, .6);
    const i = O.etkin;
    const yakin = i >= 0 && Math.abs(P.x - O.tabureX(i)) < TEZGAH_YAKIN && P.y > ZEMIN - 130;
    if (yakin) {
      if (KOR.sahip !== 'tezgah' || KOR.i !== i) { kordanBirak(); E.devral('tezgah', {kim: O.biMesgul ? 'ba' : 'ikisi'}); KOR.sahip = 'tezgah'; KOR.i = i; KOR.biBende = !O.biMesgul; }
      const d = O.yer(i), baX = Math.min(d + BA_OFS[i], P.x - 150);
      E.git('ba', baX, {hiz: BA_HIZ}); E.bak('ba', 1);
      if (!s.bosalt[i] && Math.abs(E.ba.x - baX) < 18) O.vardi(i);
      if (O.biMesgul) KOR.biBende = false;
      else {
        if (!KOR.biBende) { E.devral('tezgah', {kim: 'bi'}); KOR.biBende = true; }
        const biX = Math.max(d + (O.saka ? BI_SAKA : BI_OFS[i]), P.x + 150);
        E.git('bi', biX, {hiz: BI_HIZ}); E.bak('bi', -1);
        if (Math.abs(E.bi.v || 0) < 12) E.poz('bi', 'otur', .3);
      }
      const c = O.calisma;
      if (c.aktif) E.poz('ba', c.tur === 'kofte' ? 'mutfak_yogur' : 'mutfak_cevir', .3);
    } else if (KOR.sahip === 'tezgah' && (i !== KOR.i || Math.abs(P.x - O.tabureX(KOR.i)) > TEZGAH_UZAK || P.y < ZEMIN - 160)) kordanBirak();
    // sofra bitti: Babaanne kahvaltı tepsisini terasa taşır (Feza'nın arkasında, sıra korunur)
    const R = window.MutfakResim16 && MutfakResim16.teras;
    KOR.tepsi = O.tamam && !F.basladi && !(R && Math.abs(E.ba.x - R.sehpaX) < 220);
  }
  function eldekiCiz(tm) {   // Babaanne'nin elindeki tabak ya da kahvaltı tepsisi (ön katman; Feza'dan ≥ 85 uzakta)
    if (F.basladi || (!KOR.tabakT && !KOR.tepsi)) return;
    const e = baEl(); if (!e) return;
    const x = (e.onX + (Number.isFinite(e.arkaX) ? e.arkaX : e.onX)) / 2, y = Math.min(e.onY, Number.isFinite(e.arkaY) ? e.arkaY : e.onY) - 4;
    if (KOR.tepsi) {
      koy(tepsiR(), x, y, 1.15, 1.15);
      koy(pisiR(O.durum.kalip, true), x - 12, y - 8, .45, .4); koy(kofteR(true), x + 4, y - 8, .36, .36);
      g.save(); g.translate(x + 18, y - 9); g.scale(.7, .7); koy(bardakR(true), 0, 0); g.restore();
    } else { koy(tabakR(), x, y, .5, .5); koy(kofteR(true), x - 5, y - 6, .34, .34); koy(pisiR(O.durum.kalip, true), x + 7, y - 6, .34, .3); }
  }

  // ══════════════ FİNAL: "Hep birlikte kahvaltı" (§7; X.final, ≈ 18 sn) ══════════════
  const koltuk = {tip: 'k16AileSofrasi', adim() { P.vx = 0; P.vy = 0; P.ground = true; }};
  OLAY.on('durum', durum => { if (durum === 'son' && P.ucus === koltuk) P.ucus = null; });
  const F = {basladi: false, bitti: false, t: 0, x0: 0, afiyet: false, sevgi: false, cinSoz: false, sira: 0, siraT: -9,
    ba: {x: 0, yon: 1, don: 1, yonEski: 1, poz: 'dur', pozB: 'dur', gecis: 1, faz: 0, pozT: 0, ifade: 'gulum', mmmT: -9, opT: -9},
    bi: {x: 0, yw: -1, poz: 'dur', faz: 0, tepki: '', tepkiT: -9},
    pi: {x: 0, y: 0, taklaT: -9, dalT: -9},
    fe: {yon: -1, donT: -9, donSonT: -9, el: null, kirinti: false},
    serce: {x: 0, y: 0}, hayvan: [], bisT: -9, bisAtildi: false, yer: {sedir: 0, oturak: 684, sehpa: 0, sehpaY: 686, korkuluk: 584}};
  const BA_O = {mutfak: true, sepet: false, poz: 'dur', pozB: 'dur', gecis: 1, faz: 0, ifade: 'gulum', yon: 1, don: 1, yonEski: 1, pozT: 0, u: 0, opucukYasi: -1};
  const BI_F = {poz: 'otur', yon: -1, yw: -1, ywV: 0, kuyruk: .9, faz: 0, ezil: 0};
  const FZ_OPT = {el: {x: 0, y: 0}, ruzgar: 0, sevinc: 0, mutfakOnluk: true}, FZ_SAR = {u: 0, r: 17, d: 29, h: 49, mutfakOnluk: true}, FZ_ON = {mutfakOnluk: true, isik: 0};
  let zaman = 0, hazir = false;
  const baPozVar = ad => typeof window.babaanne15PozVar === 'function' ? !!babaanne15PozVar(ad) : false;   // b15-karakter'den istek (§11.2)
  function kur() {
    zaman = 0; hazir = true; KOR.sahip = null; KOR.i = -1; KOR.biBende = false; KOR.tabakT = 0; KOR.tepsi = false;
    if (P.ucus === koltuk) P.ucus = null;
    F.basladi = false; F.bitti = false; F.t = 0; F.afiyet = false; F.sevgi = false; F.cinSoz = false; F.sira = 0; F.siraT = -9;
    F.bisT = -9; F.bisAtildi = false; F.ba.mmmT = F.ba.opT = F.bi.tepkiT = F.pi.taklaT = F.pi.dalT = -9;
    F.fe.donSonT = -9; F.fe.kirinti = false; F.fe.el = null;
  }
  function finalBasla() {
    if (!hazir) kur();
    if (F.basladi || DURUM !== 'oyun' || P.ucus || P.ground === false) return false;
    const R = window.MutfakResim16 && MutfakResim16.teras, E = window.ESLER16;
    F.yer.sedir = R ? R.sedirX : X.final + F_BA; F.yer.oturak = R ? R.oturakY : 684; F.yer.sehpa = R ? R.sehpaX : X.final - 40; F.yer.sehpaY = R ? R.sehpaY : 686;
    F.yer.korkuluk = R ? R.korkulukY : 584;
    F.basladi = true; F.t = 0; F.x0 = P.x; F.fe.yon = -1; F.fe.donT = -9; F.sira = 0; F.siraT = -9;
    F.ba.x = Math.min(P.x - F_BA_ARALIK, E ? E.ba.x : P.x - 100); F.ba.yon = E ? E.ba.yon : 1; F.ba.don = 1; F.ba.yonEski = F.ba.yon; F.ba.poz = F.ba.pozB = 'yuru'; F.ba.gecis = 1;
    F.bi.x = Math.max(P.x + F_BI_ARALIK, E ? E.bi.x : P.x + 90); F.bi.yw = 1; F.bi.poz = 'yuru'; F.pi.x = D.x; F.pi.y = D.y;
    F.hayvan = [{tur: 'pitpit', x: X.final + 205, y: ZEMIN, hop: -9}, {tur: 'civciv', x: X.final + 160, y: ZEMIN, hop: -9},
      {tur: 'sapka', x: X.final + 240, y: ZEMIN, hop: -9}, {tur: 'civciv', x: X.final + 272, y: ZEMIN, hop: -9},
      {tur: 'serce', x: X.final + 175, y: F.yer.korkuluk, hop: -9}, {tur: 'serce', x: X.final + 290, y: F.yer.korkuluk, hop: -9}];
    F.serce.x = X.final + 230; F.serce.y = F.yer.korkuluk;
    if (typeof omHepsiniBirak === 'function') omHepsiniBirak();
    P.ucus = koltuk; P.vx = P.vy = 0; P.buf = 0; P.ground = true;
    if (typeof V16 !== 'undefined') V16.final = true;
    if (E && typeof E.sus === 'function' && V16.bere) E.sus('bi', 'bere', true);
    if (typeof omDikkat === 'function' && typeof omDkEkle === 'function') {
      omDikkat('mutfak16Final', F_SON + 1, () => omDkEkle(Math.min(F.ba.x - 36, X.final - 158), 525, X.final + 315, ZEMIN + 16), 1, .46);
    }
    kordanBirak();
    return true;
  }
  function baPoz(p, ifade) { const b = F.ba; if (p !== b.poz) { b.pozB = b.poz; b.poz = p; b.gecis = 0; b.pozT = 0; } b.ifade = ifade || 'gulum'; }
  function baYuru(hx, hiz, dt) {   // Babaanne gerçek dönüşle yürür (don/yonEski)
    const b = F.ba, dx = hx - b.x, v = Math.sign(dx) * Math.min(hiz, Math.abs(dx) * 5);
    b.x += v * dt; b.faz = (b.faz + Math.abs(v) * dt / 64) % 1;
    const yon = Math.abs(v) > 20 ? Math.sign(v) : 1;
    if (yon !== b.yon) { b.yonEski = b.yon; b.yon = yon; b.don = 0; }
    return Math.abs(v) > 20;
  }
  function eylemBaslat() {   // yeme anı: sıradaki hareket (dokunuşla ya da kendiliğinden)
    if (F.sira >= 5 || F.t - F.siraT < .9) return;
    const k = F.sira++; F.siraT = F.t;
    if (k === 0) sfx('kikir');
    else if (k === 1) { F.ba.mmmT = F.t + .55; }
    else if (k === 2) { F.pi.dalT = F.t; }
    else if (k === 3) { F.fe.donT = F.t; F.bisT = F.t + DON_SN + .35; }
    else { if (window.MutfakResim16 && typeof MutfakResim16.cin === 'function') MutfakResim16.cin(); sfx('cin', {dolu: true}); M.fx.nota(F.yer.sehpa, F.yer.sehpaY - 40); }
  }
  function finalAdim(dt) {
    const t = F.t += dt, b = F.ba, E = window.ESLER16;
    // Feza minderine hoplar ve oturur
    const hu = Math.min(1, t / F_HOP); P.x = kar(F.x0, X.final, yumus(hu)); P.y = ZEMIN; P.vx = P.vy = 0; P.ground = true; P.f = F.fe.yon;
    if (!F.afiyet && t > .8) { F.afiyet = true; soyle('p_mt_afiyet'); }
    // Babaanne: köşeye yürür, oturur; sarılmada kalkıp gelir
    b.don = Math.min(1, b.don + dt / .45); b.gecis = Math.min(1, b.gecis + dt * 3.5); b.pozT += dt;
    if (t < F_SARIL - .4) {
      const yuruyor = baYuru(Math.min(F.yer.sedir, P.x - F_BA_ARALIK), 200, dt);
      if (yuruyor) baPoz('yuru');
      else if (t < F_KART) baPoz(baPozVar('otur') ? 'otur' : 'otur_saril', t > b.mmmT && t < b.mmmT + 1.3 ? 'sevgi' : 'mutlu');
      else baPoz(baPozVar('otur') ? 'otur' : 'otur_saril', 'sevgi');
    } else {
      const yuruyor = baYuru(P.x - F_BA_ARALIK, 160, dt);
      baPoz(yuruyor ? 'yuru' : 'saril', 'sevgi');
    }
    b.x = Math.min(b.x, P.x - F_BA_ARALIK);
    BA_O.u = b.poz === 'saril' ? yumus((t - F_SARIL - .4) / 1.2) : 0;
    BA_O.opucukYasi = t - b.opT;
    // Bilbo: mama kabının yanına gelir, döner, oturur
    const bx = X.final + F_BI, bdx = bx - F.bi.x, bv = Math.sign(bdx) * Math.min(260, Math.abs(bdx) * 5);
    F.bi.x = Math.max(P.x + F_BI_ARALIK, F.bi.x + bv * dt); F.bi.faz = (F.bi.faz + Math.abs(bv) * dt / 30) % 1;
    const yonHedef = Math.abs(bv) > 18 ? Math.sign(bv) : -1, ywE = F.bi.yw;
    F.bi.yw = kar(F.bi.yw, yonHedef, 1 - Math.exp(-dt * 8)); BI_F.ywV = (F.bi.yw - ywE) / dt;
    const biTepki = t < F.bi.tepkiT ? F.bi.tepki : '';
    F.bi.poz = Math.abs(bv) > 18 ? 'yuru' : biTepki || (t > F.bisT + .8 && t < F.bisT + 2 ? 'kokla' : t > F.bisT + 2 && t < F.bisT + 3.2 ? 'pati' : 'otur');
    if (t > F.bisT + .8 && t < F.bisT + 2 && Math.floor((t - F.bisT) * 6) !== Math.floor((t - dt - F.bisT) * 6)) sfx('tik');   // kıtır kıtır
    if (E && typeof E.git === 'function') { E.git('ba', Math.min(b.x, P.x - 85), {hiz: 900}); E.git('bi', Math.max(F.bi.x, P.x + 75), {hiz: 900}); }
    // Pırıl: sehpanın sağ üstünde; kırıntı tadarken sehpaya iner
    const dal = F.pi.dalT != null ? t - F.pi.dalT : 9, du = dal < 1.2 ? Math.sin(Math.PI * dal / 1.2) : 0;
    const phx = X.final + F_PI.x - 70 * du, phy = F_PI.y + Math.sin(t * 1.8) * 5 + 70 * du;
    F.pi.x = kar(F.pi.x, phx, 1 - Math.exp(-dt * 4)); F.pi.y = kar(F.pi.y, phy, 1 - Math.exp(-dt * 4));
    D.x = F.pi.x; D.y = F.pi.y;
    if (dal > .6 && dal < .6 + dt * 1.5) { parca(F.pi.x, F.pi.y - 20, 6, P_YILDIZ, R_YILDIZ, 70, true, 3); sfx('ting', {n: 4}); }
    // yeme anı: 2,5–9 sn, dokunulmazsa kendiliğinden
    if (t >= F_YEME0 && F.sira < 5 && t >= F_YEME0 + F.sira * F_YEME_ARA) eylemBaslat();
    if (F.bisT > 0 && t >= F.bisT && !F.bisAtildi) {   // bisküvi SAĞA, Bilbo'nun kabına
      F.bisAtildi = true; const el = F.fe.el || {x: P.x + 10, y: ZEMIN - 40};
      uc('biskuvi', el.x, el.y, X.final + F_KAP, ZEMIN - 12, .55, 50, () => { sfx('tik'); parca(X.final + F_KAP, ZEMIN - 16, 4, P_YILDIZ, R_YILDIZ, 60, true, 3); }, {don: 1.4});
    }
    if (t > F_DON && F.fe.yon === 1 && F.fe.donT < F_DON - 1) F.fe.donT = F_DON;   // sarılmaya dönüş
    if (F.fe.donT > 0 && t >= F.fe.donT + DON_SN / 2 && F.fe.donSonT !== F.fe.donT) { F.fe.donSonT = F.fe.donT; F.fe.yon = -F.fe.yon; }
    if (t >= F_SARIL && !F.sevgi) { F.sevgi = true; soyle('p_mt_sevgi'); }
    for (const h of F.hayvan) if (h.tur === 'serce' && Math.random() < dt * .25) h.hop = t;
    if (t >= F_SON && !F.bitti) { F.bitti = true; P.safeX = P.x; P.safeY = P.y; OLAY.emit('mutfakSabah16'); }
  }
  // final dokunuşları (yönlendirici karışmaz; zamanlamayı değiştirmez)
  function dunyaNokta(e) { const r = cv.getBoundingClientRect(); return {x: cam.x + (e.clientX - r.left) * W / (r.width * S), y: cam.y + (e.clientY - r.top) * H / (r.height * S)}; }
  addEventListener('pointerdown', e => {
    if (!F.basladi || F.bitti || DURUM !== 'oyun' || e.target !== cv || (e.pointerType === 'mouse' && e.button !== 0)) return;
    try {
      const p = dunyaNokta(e), t = F.t;
      if (Math.abs(p.x - F.yer.sehpa) < 60 && p.y > F.yer.sehpaY - 40 && p.y < F.yer.sehpaY + 12) {
        if (window.MutfakResim16 && typeof MutfakResim16.cin === 'function') MutfakResim16.cin();
        sfx('cin', {dolu: true}); if (!F.cinSoz) { F.cinSoz = true; soyle('p_mt_cin'); }
      } else if (Math.abs(p.x - F.bi.x) < 44 && p.y > ZEMIN - 64 && p.y < ZEMIN + 8) { F.bi.tepki = 'karin'; F.bi.tepkiT = t + 1.5; BI_F.kuyruk = 1; sfx('kikir'); }
      else if (Math.abs(p.x - F.ba.x) < 36 && p.y > ZEMIN - 140 && p.y < ZEMIN + 8) { F.ba.opT = t; zamanla(.6, () => M.fx.kalp(F.ba.x + 20, ZEMIN - 110)); }
      else if (Math.hypot(p.x - F.pi.x, p.y - F.pi.y) < 34) { F.pi.taklaT = t; sfx('vuu'); }
      else for (const h of F.hayvan) if (Math.abs(p.x - h.x) < 22 && Math.abs(p.y - (h.y - 14)) < 22) { h.hop = t; sfx(h.tur === 'pitpit' ? 'gidak' : 'cik'); break; }
      if (t >= F_OTUR && t < 9) eylemBaslat();
    } catch (err) { hata('finalDokun', err); }
  });
  // ── final çizimi ──
  function feza(tm) {
    const t = F.t, fe = F.fe, hu = Math.min(1, t / F_HOP), y = ZEMIN - 12 - Math.sin(Math.PI * hu) * 24 * (hu < 1 ? 1 : 0);
    if (typeof fezaCizPoz !== 'function') return;
    const donU = (t - fe.donT) / DON_SN;
    if (donU >= 0 && donU < 1) { fezaCizPoz(g, P.x, y + 6, 1, 'sarilma', 0, null, FZ_ON); return; }   // gerçek dönüş: önden görünüşten geçer
    if (t >= F_SARIL) { FZ_SAR.u = sinir(.16 + (t - F_SARIL) / 2.6 * .68, 0, .84) + .02 * Math.sin(t * 2); fezaCizPoz(g, P.x, ZEMIN, -1, 'sarilYumurta', tm, null, FZ_SAR); return; }
    const yon = fe.yon, e = t - F.siraT, k = F.sira - 1, u = e >= 0 && e < F_EYLEM ? Math.sin(Math.PI * e / F_EYLEM) : 0;
    let ex = 9, ey = -3;
    if (k === 0) { ex = kar(9, 5, u); ey = kar(-3, -30, u); }   // ısırık: el ağzına
    else if (k === 1) { ex = kar(9, 26, u); ey = kar(-3, -18, u); }   // Babaanne'ye lokma uzatır
    else if (k === 3 && yon === 1) { const a = sinir((t - F.bisT + .35) / .5, 0, 1); ex = kar(9, 22, Math.sin(Math.PI * a)); ey = kar(-3, -30, Math.sin(Math.PI * a)); }
    FZ_OPT.el.x = yon * ex; FZ_OPT.el.y = ey; FZ_OPT.sevinc = k === 4 && u > 0 ? u : t > F_KALP ? .6 : 0;
    const el = fezaCizPoz(g, P.x, y, yon, 'binis', tm, null, FZ_OPT);
    if (el) { fe.el = fe.el || {x: 0, y: 0}; fe.el.x = el.x; fe.el.y = el.y; }
    if (el && (k === 0 || k === 1) && u > 0) {   // elindeki lokma; ısırınca kırıntılar dökülür
      koy(pisiR(O.durum.kalip, true), el.x, el.y - 2, .28, .25);
      if (k === 0 && e > F_EYLEM * .45 && !fe.kirinti) { fe.kirinti = true; parca(el.x, el.y, 5, P_NOKTA, ['#d99a5a', '#f2c27a'], 60, false, 2, 300); }
    }
    if (el && k === 3 && t < F.bisT && t > F.bisT - .6) koy(biskuviR(), el.x, el.y - 2, .55, .55);
  }
  function babaanne(tm) {
    if (typeof babaanne15Ciz !== 'function') return;
    const b = F.ba, oturuyor = b.poz === 'otur' || b.poz === 'otur_saril', mmm = F.t > b.mmmT && F.t < b.mmmT + 1.3;
    Object.assign(BA_O, {poz: b.poz, pozB: b.pozB, gecis: b.gecis, faz: b.faz, ifade: b.ifade, yon: b.yon, don: b.don, yonEski: b.yonEski, pozT: b.pozT});
    const sars = mmm ? Math.sin(F.t * 37.7) * 1 : 0;   // abartılı "mmm": omuzlar titrer
    babaanne15Ciz(g, b.x + sars, (oturuyor ? F.yer.oturak + 14 : ZEMIN) + BA_Y, BA_OLCEK, tm, BA_O);
    g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1;
    if (mmm) { const u = (F.t - b.mmmT) / 1.3; g.globalAlpha = Math.sin(Math.PI * u); kalp(b.x + 26, ZEMIN - 130 - 20 * u, 6, '#ff8fa8'); g.globalAlpha = 1; }
  }
  function bilbo(tm) {
    if (typeof bilbo15Ciz !== 'function') return;
    const b = F.bi;
    BI_F.poz = b.poz; BI_F.yw = b.yw; BI_F.yon = b.yw < 0 ? -1 : 1; BI_F.faz = b.faz; BI_F.kuyruk = b.poz === 'otur' ? .9 : 1;
    bilbo15Ciz(g, b.x, ZEMIN, 1, tm, BI_F);
    g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1;
    if (typeof V16 !== 'undefined' && V16.bere) bere(tm);
  }
  function bere(tm) {   // Bilbo'nun beresi (ESLER'in süs çizeri varsa o)
    const basY = F.bi.poz === 'kokla' ? -38 : F.bi.poz === 'karin' ? -24 : -58;
    const n = window.BILBO15_NOKTA && Math.abs(BILBO15_NOKTA.basX - F.bi.x) < 90 ? BILBO15_NOKTA : {basX: F.bi.x + BI_F.yon * 24, basY: ZEMIN + basY};
    const E = window.ESLER16;
    if (E && typeof E.susleriCiz === 'function') { try { E.susleriCiz('bi', n.basX, n.basY, BI_F.yon, tm); } catch (e) { hata('bere', e); } return; }
    g.save(); g.translate(n.basX, n.basY - 4); g.rotate(-.15 * BI_F.yon);
    g.beginPath(); g.ellipse(0, 0, 13, 7, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#f08aa0'; g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.6; g.stroke();
    cizgi(-12, 1, 12, 1, '#c95f7a', 3); oval(0, -8, 3.4, 3.4, '#ffd6e0', KONTUR, 1.2);
    g.restore();
  }
  function piril(tm) {
    if (typeof pirilCizPoz !== 'function') return;
    const tk = F.t - F.pi.taklaT;
    g.save(); g.translate(F.pi.x, F.pi.y);
    if (tk >= 0 && tk < .8) g.rotate(-yumus(tk / .8) * PI2);   // takla
    pirilCizPoz(g, 0, 0, -.78, 'ucus', tm);
    g.restore(); g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S);
  }
  function hayvanCiz(tm) {   // bahçe dostları Bilbo'nun da SAĞINDA: Pıtpıt, civcivler (kabuk şapkalı da), serçeler
    for (const h of F.hayvan) {
      const hop = zipU(F.t - h.hop, .35) * 10, y = h.y - hop;
      if ((h.tur === 'civciv' || h.tur === 'sapka') && typeof window.civciv16Ciz === 'function') { try { civciv16Ciz(g, h.x, y, 1, tm, {sapka: h.tur === 'sapka', yon: -1}); } catch (e) { hata('civciv', e); } g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); continue; }
      if (h.tur === 'pitpit') {
        oval(h.x, y - 18, 18, 15, '#d9483f', KONTUR, 2.2); oval(h.x - 15, y - 34, 9, 9, '#d9483f', KONTUR, 2);
        for (const [a, b] of [[-6, -22], [4, -14], [8, -24], [-2, -10]]) oval(h.x + a, y + b, 2.4, 2, '#ffffff');
        g.beginPath(); g.moveTo(h.x - 18, y - 44); g.quadraticCurveTo(h.x - 15, y - 50, h.x - 12, y - 44); g.quadraticCurveTo(h.x - 9, y - 50, h.x - 6, y - 44);
        g.fillStyle = '#e8423f'; g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.2; g.stroke();
        g.beginPath(); g.moveTo(h.x - 24, y - 34); g.lineTo(h.x - 30, y - 32); g.lineTo(h.x - 24, y - 30); g.closePath(); g.fillStyle = '#f2b23a'; g.fill();
        oval(h.x - 17, y - 36, 1.4, 1.6, '#2f2a33'); cizgi(h.x - 4, y - 3, h.x - 4, y, '#e0a030', 2); cizgi(h.x + 4, y - 3, h.x + 4, y, '#e0a030', 2);
      } else if (h.tur === 'serce') {
        const k = Math.sin(tm * 9 + h.x) * .8;
        oval(h.x, y - 6, 8, 6, '#a0765a', KONTUR, 1.6); oval(h.x - 6, y - 11, 4.6, 4.4, '#8a5f45', KONTUR, 1.4); oval(h.x - 7, y - 12, .9, 1, '#2f2a33');
        g.beginPath(); g.moveTo(h.x - 10, y - 11); g.lineTo(h.x - 13, y - 10 + k); g.lineTo(h.x - 10, y - 9); g.fillStyle = '#e0a030'; g.fill();
      } else {
        oval(h.x, y - 9, 9, 8.5, '#ffe066', KONTUR, 1.8); oval(h.x - 3, y - 11, 1.2, 1.4, '#2f2a33');
        g.beginPath(); g.moveTo(h.x - 8, y - 9); g.lineTo(h.x - 12, y - 8); g.lineTo(h.x - 8, y - 6); g.fillStyle = '#f2a03a'; g.fill();
        if (h.tur === 'sapka') { g.beginPath(); g.moveTo(h.x - 8, y - 14); g.lineTo(h.x - 5, y - 21); g.lineTo(h.x - 2, y - 16); g.lineTo(h.x + 1, y - 22); g.lineTo(h.x + 4, y - 16); g.lineTo(h.x + 7, y - 21); g.lineTo(h.x + 8, y - 14); g.closePath(); g.fillStyle = '#fff6e2'; g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.2; g.stroke(); }
      }
    }
  }
  function serceCiz(tm) {   // ~6. sn'de serçe Babaanne'nin başına konar; Babaanne kıpırdamadan yukarı bakıp kıkırdar
    const t = F.t; if (t < F_SERCE || t > 11.2) return;
    const bx = F.ba.x + 4, by = (F.ba.poz === 'otur' || F.ba.poz === 'otur_saril' ? F.yer.oturak + 14 : ZEMIN) - 128;
    const gel = yumus((t - F_SERCE) / .6), git = yumus((t - 10.6) / .6);
    const x = kar(kar(F.serce.x, bx, gel), bx + 120, git), y = kar(kar(F.serce.y, by, gel), by - 80, git) - Math.sin(Math.PI * gel) * 40 * (gel < 1 ? 1 : 0);
    oval(x, y - 6, 8, 6, '#a0765a', KONTUR, 1.6); oval(x - 6, y - 11, 4.6, 4.4, '#8a5f45', KONTUR, 1.4); oval(x - 7, y - 12, .9, 1, '#2f2a33');
    if (gel < 1 || git > 0) { const k = Math.sin(t * 40) * 6; cizgi(x, y - 8, x + 6, y - 14 + k, '#8a5f45', 3); }
    if (gel >= 1 && git <= 0 && Math.floor(t * 2) % 2) { g.globalAlpha = .8; yildiz(bx + 22, by + 4, 3, '#fff3b4'); g.globalAlpha = 1; }
  }
  function kartCizF(tm) {   // tarif kartı Babaanne'nin eline uçar: 4 malzeme, seçilen kalıp, katık, bal; kalbine bastırır
    const t = F.t; if (t < F_KART || t > F_SARIL) return;
    const e = window.mutfakBabaanne16Eller;
    const hx = e && Number.isFinite(e.onX) ? (e.onX + e.arkaX) / 2 + 18 : F.ba.x + 30;
    const hy = Math.max(F.yer.oturak - 14, e && Number.isFinite(e.onY) ? Math.min(e.onY, e.arkaY) + 12 : ZEMIN - 50);
    const u = yumus((t - F_KART) / .8), x = kar(F.pi.x - 10, hx, u), y = kar(F.pi.y + 10, hy, u) - Math.sin(Math.PI * u) * 25, al = 1 - yumus((t - F_SARIL + .5) / .5);
    g.save(); g.globalAlpha = al; g.translate(x, y); g.rotate(-.12 + .1 * Math.sin(t * 2)); const k = .9 + .25 * u; g.scale(k, k);
    g.fillStyle = '#fff6e2'; g.strokeStyle = KONTUR; g.lineWidth = 2; g.beginPath(); g.roundRect(-30, -20, 60, 40, 6); g.fill(); g.stroke();
    const malz = ['maydanoz', 'domates', 'yumurta', 'un'];
    for (let i = 0; i < 4; i++) M.ikon(malz[i], -21 + i * 14, -9, .8);
    const s = O.durum; koy(pisiR(s.kalip || 'halka', true), -14, 9, .3, .28);
    if (s.imza) M.ikon(s.imza, 4, 9, .8);
    if (typeof V16 !== 'undefined' && V16.bal) M.ikon('bal', 20, 9, .8);
    g.restore();
    if (u >= 1 && al > .5 && Math.floor(t * 3) !== Math.floor((t - .016) * 3)) M.fx.kalp(hx, hy - 20);
  }
  const ISIN_R = () => resim('isinlar', 220, 220, () => {   // güneş ışınları (önbellek; karede gradyan yok)
    const c = CIZIM.C; c.fillStyle = '#fff3c4';
    for (let i = 0; i < 12; i++) { c.save(); c.rotate(i / 12 * PI2); c.globalAlpha = i % 2 ? .35 : .55; c.beginPath(); c.moveTo(-8, -20); c.lineTo(0, -108); c.lineTo(8, -20); c.closePath(); c.fill(); c.restore(); }
  });
  function sonCiz(tm) {   // 14–18 sn: yukarı süzülen kalp ve güneş ışınları
    const t = F.t; if (t < F_KALP) return;
    const u = yumus((t - F_KALP) / 1.2), cx = X.final - 40, cy = ZEMIN - 170 - (t - F_KALP) * 14;
    g.globalAlpha = .7 * u; koy(ISIN_R(), cx, ZEMIN - 210, 1 + u * .5, 1 + u * .5, t * .2); g.globalAlpha = 1;
    const k = 14 + 8 * u + Math.sin(t * 5) * 1.5; g.globalAlpha = Math.min(1, u * 1.5); kalp(cx, cy, k, '#ff7f98'); kalp(cx - k * .25, cy - k * .25, k * .3, '#ffc2d0'); g.globalAlpha = 1;
  }
  function finalCiz(tm) {
    sonCiz(tm);
    hayvanCiz(tm);
    babaanne(tm);
    if (F.t < F_SARIL) { const x = X.final + F_KAP, y = ZEMIN;   // Bilbo'nun mama kabı
      oval(x, y + 1, 18, 3.6, 'rgba(87,48,41,.18)'); g.beginPath(); g.moveTo(x - 13, y - 10); g.lineTo(x - 17, y - 2); g.quadraticCurveTo(x, y + 3, x + 16, y - 2); g.lineTo(x + 13, y - 10); g.closePath();
      g.fillStyle = '#548a88'; g.fill(); g.strokeStyle = '#3d6465'; g.lineWidth = 1.6; g.stroke(); oval(x, y - 9, 13, 3.4, '#b5dbbd'); oval(x, y - 9, 9.5, 2, '#525457');
      if (F.bisAtildi && F.t < F.bisT + 1.8) koy(biskuviR(), x, y - 11, .5, .5); }
    bilbo(tm);
    feza(tm);
    piril(tm);
    serceCiz(tm);
    kartCizF(tm);
  }

  // ══════════════ ana döngü kancaları ══════════════
  OLAY.on('mutfakIs16', e => { if (e && !F.basladi) { eller.sure = .7; eller.tur = e.tur; } });
  const eller = {tur: '', sure: 0, w: 0}, calismaPozu = {};
  function adim(dt) {
    if (!Number.isFinite(dt) || dt <= 0 || DURUM !== 'oyun') return;
    if (!hazir) kur();
    dt = Math.min(dt, .08); zaman += dt;
    if (F.basladi) { if (!F.bitti) finalAdim(dt); return; }
    try { koreografi(dt); } catch (e) { hata('koreografi', e); }
    eller.sure = Math.max(0, eller.sure - dt);
    const c = O.calisma, i = O.etkin, taburede = i >= 0 && Math.abs(P.x - O.tabureX(i)) < 50 && P.y < ZEMIN - 20;
    eller.w = kar(eller.w, (c.aktif || eller.sure > 0) && taburede ? 1 : 0, 1 - Math.exp(-dt * 10));
    if (taburede && (c.aktif || eller.sure > 0) && Math.abs(P.vx) < 15) { const isX = O.yer(i) + (i === 1 ? 98 : i === 0 ? -62 : 0); if (Math.abs(isX - P.x) > 8) P.f = Math.sign(isX - P.x); }
  }
  function ciz(tm) {
    if (!hazir || (F.bitti && DURUM === 'son')) return;
    for (let i = 0; i < 3; i++) { const bx = O.tabureX(i); if (bx > cam.x - 120 && bx < cam.x + VW + 120) koy(tabureR(), bx, ZEMIN - 29); }   // tabure tezgâhın önünde
    if (F.basladi) { try { finalCiz(tm); } catch (e) { hata('final', e); } }
  }
  function cizOn(tm) { eldekiCiz(tm); }
  // Feza'nın elleri parmakla birlikte yoğurur / açar (feza.js kancası)
  function elPoz(R, tm) {
    if (eller.w < .02 || P.ucus || DURUM !== 'oyun') return R;
    const c = O.calisma, w = eller.w, f = c.aktif ? c.faz * PI2 : tm * 9, s = Math.sin(f), co = Math.cos(f), p = Object.assign(calismaPozu, R);
    const sofra = O.etkin === 2;
    p.la1 = kar(R.la1, sofra ? 1.5 : 1.14 + .2 * s, w); p.ba1 = kar(R.ba1, 1.07 - .18 * s, w);
    p.la2 = kar(R.la2, sofra ? .5 : 1.12 + .21 * co, w); p.ba2 = kar(R.ba2, 1.14 - .23 * co, w);
    p.hOpen = kar(R.hOpen, .86, w); p.head += .10 * w; p.lean += .065 * w;
    return p;
  }
  function ayakYuksekligi() { return 0; }   // gerçek tabure var (feza.js kancası kalır)
  // Önlük: yalnız V16.onluk (salonda giyildi) ya da sahne pozunda (fezaCizPoz opt.mutfakOnluk) çizilir
  function onluk(c, on, R, tm) {
    const poz = typeof fzQ !== 'undefined' && fzQ !== P;
    if (poz ? !fzQ.a_mutfak16 : !(typeof V16 !== 'undefined' && V16.onluk)) return;
    if (DURUM !== 'oyun' && DURUM !== 'mola' && !(DURUM === 'final' && F.basladi)) return;
    const es = R.breath || 0, etek = Math.sin(tm * 6) * Math.min(.7, Math.abs(P.vx || 0) / 230);
    c.save(); c.scale(on ? 1 : .88, 1); c.translate(on ? 0 : 1, es * -.13);
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#f8ce99'; c.lineWidth = .82;
    c.beginPath(); c.moveTo(-2.35, -14.0); c.quadraticCurveTo(-2, -11, -2.8, -9.6); c.moveTo(2.3, -14); c.lineTo(3.2, -9.6); c.stroke();
    if (!on) { c.strokeStyle = '#a54c55'; c.lineWidth = .85; c.beginPath(); c.moveTo(-3.3, -3.8); c.quadraticCurveTo(-6.9, -5.3, -7.6, -3.1 + etek); c.quadraticCurveTo(-6.2, -2.8, -4.4, -3.85); c.lineTo(-6.7, -1.5 + etek); c.stroke(); }
    c.beginPath(); c.moveTo(-3, -10.7); c.quadraticCurveTo(0, -9.8, 3.2, -10.7); c.lineTo(4.55, -4.6); c.lineTo(5.9 + etek, 3.0);
    c.quadraticCurveTo(.4 + etek, 5.0, -5.7 + etek, 3.2); c.lineTo(-4.2, -4); c.closePath();
    c.fillStyle = '#458e91'; c.fill(); c.strokeStyle = '#37676c'; c.lineWidth = .38; c.stroke();
    c.strokeStyle = '#ffe1ba'; c.lineWidth = .72; c.beginPath(); c.moveTo(-4.4, -3.9); c.quadraticCurveTo(0, -3.2, 4.5, -4); c.moveTo(-5.3 + etek, 2.3); c.quadraticCurveTo(.5 + etek, 3.7, 5.5 + etek, 2.1); c.stroke();
    c.fillStyle = '#fff1ce'; c.beginPath(); c.moveTo(-1.9, -2.2); c.lineTo(2.6, -2.2); c.lineTo(2.3, -.2); c.quadraticCurveTo(.3, 1.3, -1.55, -.2); c.closePath(); c.fill();
    c.fillStyle = '#d26567'; c.beginPath(); c.arc(.15, -.95, .78, 0, PI2); c.fill(); c.restore();
  }
  window.MutfakAile16 = {kur, adim, ciz, cizOn, finalBasla, elPoz, onluk, ayakYuksekligi, get final() { return F.basladi; }, get finalT() { return F.t; }};
})();
