/* muzik15.js — Bölüm 15 "Babaannemin Yün Ülkesi": müzik ve küçük sesler (MZ15).

   Motor muzik.js'tedir (AU). Bu dosya yalnız besteyi ve efektleri yazar (MZ13/MZ14 kalıbı):
   AU kurulunca MZ15.bagla(kit) çalgıları (zil = müzik kutusu, arp = kalimba/telli, tus = yumuşak piyano/çelesta, flut, bas, pad...)
   ve otobüsleri alır; AU her ölçüde MZ15.cubuk(t, d) (dönüş: ölçünün süresi), ~0,3 sn'de bir MZ15.karisim(t, d) çağırır.
   Böylece ?sessiz (hiç ses yok), iPad'de ilk dokunuşta açılma, gizli sekme, konuşma sırasında kısılma ve ses sınırı AYNEN geçerlidir.
   Yeni ses bağlamı açılmaz; sayfa yüklenince kendiliğinden ses başlamaz.

   Müzik (Fa majör, 3/4 vals salınımı): "Babaannemin kucağı" teması — 16 ölçülük A · B cümlesi, 32 ölçüde bir nefes.
   Gün ilerledikçe 4 hâl (dn15Gun(x): 0 öğleden sonra · .33 altın saat · .66 gün batımı · 1 yıldızlı gece); hâller ağırlıkla
   karışır, tempo ve katman düzeyleri yavaşça kayar → kesintisiz geçiş:
     ogle  (durak 1–4)  müzik kutusu ezgi, kalimba "um-pa-pa", parmakla bas; canlı ve oynak (120 vuruş)
     altin (durak 5–7)  yumuşak piyano ezgi, sıcak yaylı pad, uzun bas; biraz daha yavaş (102)
     batim (durak 8–9)  flüt ezgi, akan kalimba arpejleri, geniş pad, ışıltılar; ferah (106). Balonda/kaydırakta hafif heyecan (+8)
     gece  (durak 10)   çok sakin müzik kutusu ninnisi (74); sarılma anında en yumuşak hâl
   Sabah (DURUM 'final'): kısa bir kadans çalar, "bitti" der; AU'nun müzik kutusu ninnisi devralır.

   Küçük sesler: window.MZ15.cal(ad, o) — adlar: pof pit tikir nota zip yuvarla mee hav kay puf yildiz sarilma.
   Bilinmeyen ad sessizce yok sayılır; ses kapalıyken/açılmamışken hiçbir şey yapmaz. Ayrıntı: scratchpad/yun/MUZIK_ADLAR.md.
   AU.sfx('k15Pof' ...) biçimi de çalışır.

   Deneme (OfflineAudioContext, AU._dene): senaryo d.m15 = { gun:0..1, ucus:bool, saril:bool, sabah:bool } verirse oyun durumu yerine o okunur. */
'use strict';
window.MZ15 = (() => {
  let K = null, bar = 0, finishAt = Infinity, finished = false, focusUntil = -Infinity, sarilUntil = -Infinity, dTest = null;
  const cd = Object.create(null);
  const cl = (v, a, b) => v < a ? a : v > b ? b : v;
  const active = () => typeof BOLUM_NO !== 'undefined' && BOLUM_NO === 15;

  // ───────── akorlar (Fa majör): kök + sıcak diziliş ─────────
  const AK = {
    F:  { r: 41, n: [53, 57, 60, 65, 69] },
    Bb: { r: 46, n: [53, 58, 62, 65, 70] },
    Dm: { r: 38, n: [53, 57, 62, 65, 69] },
    Gm: { r: 43, n: [55, 58, 62, 67, 70] },
    C:  { r: 36, n: [52, 55, 60, 64, 67] },
    Am: { r: 45, n: [52, 57, 60, 64, 69] },
  };
  const PROG = ['F', 'F', 'Bb', 'F', 'Dm', 'Gm', 'C', 'C', 'F', 'Am', 'Bb', 'F', 'Gm', 'C', 'F', 'F'];
  // Ezgi: [sekizlik konumu 0..5, MIDI, sekizlik uzunluğu]. A sallanan bir soru, B sıcak bir cevap (Fa'ya iner).
  const MEL = [
    [[0, 72, 2], [2, 69, 2], [4, 72, 2]], [[0, 77, 3], [3, 76, 1], [4, 74, 2]], [[0, 74, 2], [2, 70, 2], [4, 74, 2]], [[0, 72, 6]],
    [[0, 69, 2], [2, 72, 2], [4, 74, 2]], [[0, 74, 3], [3, 72, 1], [4, 70, 2]], [[0, 67, 2], [2, 72, 2], [4, 70, 2]], [[0, 67, 6]],
    [[0, 72, 2], [2, 77, 2], [4, 76, 2]], [[0, 76, 3], [3, 74, 1], [4, 72, 2]], [[0, 74, 2], [2, 77, 2], [4, 74, 2]], [[0, 72, 4], [4, 69, 2]],
    [[0, 70, 2], [2, 74, 2], [4, 72, 2]], [[0, 70, 3], [3, 69, 1], [4, 67, 2]], [[0, 65, 2], [2, 69, 2], [4, 72, 2]], [[0, 65, 6]],
  ];
  const PENTA = [65, 67, 69, 72, 74, 77, 79, 81];   // Fa pentatonik (çiçek bahçesi, ponponlar): hep uyumlu
  const BPM = [120, 102, 106, 74];                  // ogle, altin, batim, gece (dörtlük vuruş)

  // ───────── o anki durum ─────────
  function oku() {
    if (dTest) return dTest;
    const sabah = typeof DURUM !== 'undefined' && DURUM === 'final';
    const x = typeof P !== 'undefined' && P ? P.x : 0;
    const gun = typeof window.dn15Gun === 'function' ? window.dn15Gun(x) : cl((x / 40 - 680) / 1300, 0, 1);
    const u = typeof P !== 'undefined' && P && P.ucus;
    const ucus = !!(u && /^k15/.test(u.tip || ''));
    const fin = typeof V15 !== 'undefined' && V15 && V15.final;
    return { gun: fin ? Math.max(gun, 1) : gun, ucus, saril: false, sabah };
  }
  // dört hâlin ağırlıkları (toplam 1; komşu hâller üçgen biçimde karışır)
  function agirlik(g) {
    const m = [0, 1 / 3, 2 / 3, 1], w = m.map(c => Math.max(0, 1 - Math.abs(g - c) * 3));
    const s = w.reduce((a, b) => a + b, 0) || 1; return w.map(v => v / s);
  }

  function bagla(kit) { K = kit; bar = 0; finishAt = Infinity; finished = false; focusUntil = sarilUntil = -Infinity; for (const k in cd) delete cd[k]; ruloAc = null; rulo = null; }

  // sıcak pad (yaylı gibi): akorun üç notası, yavaş açılıp sönen sinüsler
  function pad(ch, t, d, v) {
    if (!K || !K.ac || v < 0.002) return;
    for (let j = 0; j < 3; j++) {
      if (!K.yerVar(1, t, t + d + 1.6, false, 1)) continue;
      const out = K.zarf(t, Math.min(0.9, d * 0.4), v * (j === 0 ? 0.8 : 0.6), d + 1.2, K.panla(K.B.pad, (j - 1) * 0.25));
      K.osc('sine', K.NOTE(ch.n[j + 1]), t, t + d + 1.6, out, j % 2 ? 4 : -4);
    }
  }

  // ───────── bir ölçü (3/4) ─────────
  function cubuk(t, d) {
    if (!K || !active()) return 2;
    if (d && d.m15) dTest = d.m15;
    const s = oku();
    if (s.sabah && finishAt === Infinity) finishAt = t + 6;
    if (t >= finishAt) { finished = true; return 2.4; }
    const saril = s.saril || t < sarilUntil;
    let w = agirlik(cl(s.gun, 0, 1));
    if (s.sabah) w = [0, 0, 0, 1];
    const bpm = w.reduce((a, v, i) => a + v * BPM[i], 0) + (s.ucus ? 8 : 0) - (saril ? 8 : 0);
    const e = 30 / bpm, dur = e * 6;                                  // sekizlik, ölçü
    const pi = bar % 16, ch = AK[PROG[pi]], nefes = bar % 32 === 31;
    const odak = t < focusUntil ? 0.8 : 1, yum = saril ? 0.6 : 1;    // küçük ses çalınca ezgi biraz çekilir; sarılmada en yumuşak
    const [wo, wa, wb, wg] = w;

    // bas: öğlede parmakla "um", altın/batımda uzun, gecede çok yumuşak uzun
    if (wo > 0.08) K.bas(ch.r + 12, t, 0.05 * wo * yum, 'pizz', 0);
    if (wa + wb + wg > 0.08 && (bar % 2 === 0 || wg > 0.5)) K.bas(ch.r, t, 0.03 * (wa + wb + wg * 0.7) * yum, 'uzun', dur * (wg > 0.5 ? 1.2 : 1.9));
    // pad: altın saatten itibaren
    const padV = (wa * 0.022 + wb * 0.026 + wg * 0.02 + wo * 0.008) * yum;
    if (bar % 2 === 0 || wb > 0.5) pad(ch, t, dur * (bar % 2 === 0 ? 2 : 1), padV);

    // vals eşliği "pa-pa" (kalimba): 2. ve 3. vuruş
    const eslik = wo * 0.034 + wa * 0.024 + wg * 0.012;
    if (eslik > 0.004) {
      K.arp(ch.n[2] + 12, t + 2 * e, eslik * yum, -0.25, 0.9, K.B.arp);
      if (wg < 0.6) K.arp(ch.n[3] + 12, t + 4 * e, eslik * 0.85 * yum, 0.25, 0.9, K.B.arp);
    }
    // öğlede oynak süsler: ara sekizliklerde minik kalimba sıçramaları
    if (wo > 0.3 && bar % 2 === 1 && !nefes) { K.arp(ch.n[4] + 12, t + 3 * e, 0.02 * wo, 0.35, 0.6, K.B.arp); K.arp(ch.n[3] + 12, t + 5 * e, 0.016 * wo, -0.35, 0.6, K.B.arp); }
    // batımda akan arpej (ferah); uçuşta bir oktav yukarı
    if (wb > 0.15) {
      const sira = [0, 2, 3, 4, 3, 2], up = s.ucus ? 12 : 0;
      for (let i = 0; i < 6; i++) K.arp(ch.n[sira[i]] + 12 + up, t + i * e, (i === 0 ? 0.03 : 0.022) * wb * yum, (i % 2 ? 1 : -1) * 0.3, 1.6, K.B.arp);
    }
    // gecede yavaş, seyrek ninni arpeji
    if (wg > 0.15 && !s.sabah) { K.arp(ch.n[1] + 12, t, 0.022 * wg * yum, -0.2, 2.2, K.B.arp); if (!saril) K.arp(ch.n[3] + 12, t + 3 * e, 0.016 * wg, 0.2, 2.2, K.B.arp); }

    // ezgi
    if (!nefes) {
      const mel = MEL[pi], cevap = Math.floor(bar / 16) % 2 === 1;   // ikinci tur: başka çalgı cevap verir
      for (let i = 0; i < mel.length; i++) {
        const [o, n, u] = mel[i], at = t + o * e, uz = u * e;
        if (saril && i > 0) break;                                    // sarılma: yalnız ölçü başı notası
        // müzik kutusu (öğle + gece; ikinci turda öğlede kalimba-piyano cevaplar)
        const kutu = (wo * (cevap ? 0.45 : 1) + wg * 0.9) * odak * yum;
        if (kutu > 0.05) K.zil(K.NOTE(n + 12), at, 0.05 * kutu, wg > 0.5 ? 2.4 : 1.5, 0.1, K.B.zil, true);
        if (cevap && wo > 0.3) K.tus(n, at, 0.04 * wo * odak, 1.2, -0.12, true, K.B.tus);
        // altın saat: yumuşak piyano
        if (wa > 0.08) K.tus(n, at, 0.045 * wa * odak * yum, uz + 1.2, 0.08, false, K.B.tus);
        // batım: flüt (uçuşta biraz daha parlak)
        if (wb > 0.08) K.flut(n + (cevap ? 12 : 0), at, uz * 0.92, 0.036 * wb * odak * yum, cevap ? -0.15 : 0.15, K.B.flut, true);
      }
    }
    // ışıltılar: batım ve gece (yıldızlar)
    if ((wb > 0.3 || wg > 0.3) && bar % 4 === 2 && !saril) K.zil(K.NOTE(ch.n[4] + 24), t + 3 * e, 0.012 * Math.max(wb, wg), 2.2, 0.3, K.B.zil, true);
    if (s.sabah) K.tus(77, t + e, 0.025, 2.8, 0, false, K.B.tus);
    bar++;
    return dur;
  }

  // ───────── katman düzeyleri (yavaş kayar) ─────────
  function karisim(t, d) {
    if (!K || !active()) return;
    if (d && d.m15) dTest = d.m15;
    const s = oku(), w = s.sabah ? [0, 0, 0, 1] : agirlik(cl(s.gun, 0, 1)), saril = s.saril || t < sarilUntil;
    const odak = t < focusUntil, yum = saril ? 0.75 : 1;
    const lv = {
      zil: (0.8 * w[0] + 0.55 * w[1] + 0.65 * w[2] + 0.8 * w[3]) * yum,
      arp: (0.9 * w[0] + 0.8 * w[1] + 0.85 * w[2] + 0.7 * w[3]) * (odak ? 0.88 : 1) * yum,
      tus: 0.85 * (odak ? 0.78 : 1) * yum, flut: 0.9 * (odak ? 0.78 : 1) * yum,
      pad: 0.82 * yum, bas: 0.55 * yum, soprano: 0, hop: 0.6,
    };
    for (const n in K.TEMEL) if (K.B[n]) K.hedefle(K.B[n].gain, K.TEMEL[n] * (lv[n] || 0), t, 1.4);
    if (K.revMuzik) K.hedefle(K.revMuzik.gain, 0.45 + 0.15 * (w[2] + w[3]), t, 2);
    if (K.dly && K.dly.fbG) K.hedefle(K.dly.fbG.gain, 0.16 + 0.08 * w[3], t, 2);
    if (K.ruzgarG) K.hedefle(K.ruzgarG.gain, s.ucus ? 0.006 : 0, t, 1.5);
  }

  // ───────── küçük sesler ─────────
  const ARA = { pof: 0.08, pit: 0.07, tikir: 0.06, nota: 0.05, zip: 0.12, yuvarla: 0, mee: 0.9, hav: 0.7, kay: 0.6, puf: 0.35, yildiz: 0.08, sarilma: 3, bulut: 0.5, kalkis: 2, senlik: 1.5, parilti: 1.5 };
  let pofSira = 0, ruloAc = null, rulo = null;
  const nIdx = (o, def) => { const v = o && Number.isFinite(o.n) ? o.n : def; return Math.max(0, Math.min(7, Math.floor(v))); };

  // yumak yuvarlanırken: tek, sürekli hışırtı; her çağrı onu canlı tutar, çağrı kesilince ~0,3 sn'de söner
  function yuvarla(t, h) {
    const ac = K.ac;
    if (!rulo || ruloAc !== ac) {
      if (!K.gurBuf) return;
      ruloAc = ac;
      const s = ac.createBufferSource(); s.buffer = K.gurBuf; s.loop = true; s.playbackRate.value = 0.6;
      const bp = K.suzgec('bandpass', 520, 0.9, null), lp = K.suzgec('lowpass', 1400, 0.5, null), g = K.kazanc(0, null);
      const am = K.kazanc(0.7, null), lf = ac.createOscillator(); lf.frequency.value = 5; lf.connect(K.kazanc(0.3, am.gain)); lf.start(t);
      s.connect(bp); bp.connect(lp); lp.connect(am); am.connect(g); g.connect(K.sfxG); s.start(t);
      rulo = { g, bp, lf };
    }
    const v = 0.05 * (0.35 + 0.65 * h);
    rulo.g.gain.cancelScheduledValues(t);
    rulo.g.gain.setTargetAtTime(v, t, 0.05);
    rulo.g.gain.setTargetAtTime(0, t + 0.25, 0.08);
    rulo.bp.frequency.setTargetAtTime(380 + 500 * h, t, 0.1);
    rulo.lf.frequency.setTargetAtTime(3 + 6 * h, t, 0.1);
  }
  // kuzu melemesi: titreşimli, yumuşak "mee" (testere dişi → iki ünlü süzgeci)
  function mee(t, i) {
    const ac = K.ac, dur = 0.48 + i * 0.04, f = [560, 640, 500][i], v = 0.055;
    if (!K.yerVar(2, t, t + dur + 0.2, true)) return;
    const g = ac.createGain(); g.gain.value = 0.0001; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.04);
    g.gain.setTargetAtTime(v * 0.7, t + 0.06, 0.15); g.gain.setTargetAtTime(0.0001, t + dur * 0.8, 0.05);
    const tr = K.kazanc(0.75, K.panla(K.sfxG, 0.1)); g.connect(tr);
    const o = ac.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(f * 1.1, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.08); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + dur);
    const lf = ac.createOscillator(); lf.frequency.value = 7.5; const lg = K.kazanc(30, o.detune); lf.connect(lg); lf.connect(K.kazanc(0.25, tr.gain));
    const lp = K.suzgec('lowpass', 2600, 0.5, g);
    for (const [fa, q, gv] of [[750, 5, 1.6], [1850, 7, 0.8]]) { const bp = K.suzgec('bandpass', fa, q, null); o.connect(bp); bp.connect(K.kazanc(gv, lp)); }
    o.start(t); o.stop(t + dur + 0.15); lf.start(t); lf.stop(t + dur + 0.15);
  }
  // Bilbo: kısa, tombul, neşeli "vuf" (alçak süzgeçli; havlama değil sevimli bir ses)
  function vuf(t, k) {
    const ac = K.ac, dur = 0.16, v = 0.06;
    if (!K.yerVar(2, t, t + dur + 0.1, true)) return;
    const g = ac.createGain(); g.gain.value = 0.0001; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur); g.connect(K.panla(K.sfxG, -0.1));
    const o = ac.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(260 * k, t); o.frequency.exponentialRampToValueAtTime(360 * k, t + 0.03); o.frequency.exponentialRampToValueAtTime(200 * k, t + dur);
    const lp = K.suzgec('lowpass', 1700, 0.6, g);
    for (const [fa, q, gv] of [[520, 3, 1.5], [1250, 4, 0.6]]) { const bp = K.suzgec('bandpass', fa, q, null); o.connect(bp); bp.connect(K.kazanc(gv, lp)); }
    o.start(t); o.stop(t + dur + 0.05);
    K.gur(t, 0.09, 'lowpass', 900, 500, 0.7, 0.012, 0.008, -0.1, 0, K.sfxG);
  }

  function cal(ad, o) {
    try {
      if (!active() || !K || !K.ac || !K.calabilir() || !Object.prototype.hasOwnProperty.call(ARA, ad)) return;
      const t = K.zaman(), bus = K.sfxG;
      let key = ad;
      if (ad === 'nota' || ad === 'pit' || ad === 'yildiz' || ad === 'pof') key = ad + nIdx(o, 0);
      if (t - (cd[key] ?? -100) < ARA[ad]) return;
      cd[key] = t;
      if (ad !== 'yuvarla' && ad !== 'sarilma') focusUntil = t + 2.5;
      if (ad === 'pof') {                                    // ponpon/çiçek açılır: yumuşak "pof" + tatlı nota
        const n = PENTA[o && Number.isFinite(o.n) ? nIdx(o, 0) : (pofSira++ % 5) + 2];
        K.ton(t, 'sine', 260, 520, 0.14, 0.045, 0.006, 0, 0.1, bus);
        K.gur(t, 0.16, 'bandpass', 1500, 700, 0.9, 0.018, 0.005, 0, 0.1, bus);
        K.arp(n + 12, t + 0.04, 0.034, 0.1, 1.1, bus);
      } else if (ad === 'pit') {                             // ilmek oturur / düğüm çözülür: minik tatlı "pit"
        const n = PENTA[nIdx(o, 3)];
        K.ton(t, 'sine', 1500, 1900, 0.06, 0.03, 0.002, 0, 0, bus);
        K.arp(n + 12, t + 0.01, 0.032, 0, 0.55, bus);
      } else if (ad === 'tikir') {                           // iki şiş birbirine değer: "tık-tık"
        const k = 1 + nIdx(o, 0) * 0.03;
        for (const [dt, f, v] of [[0, 2300, 0.07], [0.085, 2650, 0.056]]) {
          K.gur(t + dt, 0.035, 'bandpass', f * k, f * k, 6, v, 0.001, 0.15, 0, bus);
          K.ton(t + dt, 'triangle', 1800 * k, 1750 * k, 0.04, v * 0.5, 0.001, 0.15, 0, bus);
        }
      } else if (ad === 'nota') {                            // çiçek bahçesi: kalimba + çok hafif müzik kutusu
        const n = PENTA[nIdx(o, 0)];
        K.arp(n, t, 0.045, (nIdx(o, 0) - 3.5) * 0.08, 1.4, bus);
        K.zil(K.NOTE(n + 12), t, 0.014, 1.2, 0, bus, true);
      } else if (ad === 'zip') {                             // ponponda zıplama: yumuşak yaylı "boing"
        const g = o && Number.isFinite(o.g) ? cl(o.g, 0, 1) : 0.6;
        const tn = K.ton(t, 'sine', 210, 470 + 200 * g, 0.28, 0.05, 0.006, 0, 0.1, bus);
        if (tn && tn.frequency) { const lf = K.ac.createOscillator(); lf.frequency.value = 14; lf.connect(K.kazanc(18, tn.frequency)); lf.start(t); lf.stop(t + 0.3); }
        K.gur(t, 0.12, 'lowpass', 700, 300, 0.7, 0.014, 0.004, 0, 0, bus);
      } else if (ad === 'yuvarla') {
        yuvarla(t, o && Number.isFinite(o.h) ? cl(o.h, 0, 1) : 0.6);
      } else if (ad === 'mee') {
        mee(t, o && Number.isFinite(o.n) ? Math.abs(Math.floor(o.n)) % 3 : Math.floor(Math.random() * 3));
      } else if (ad === 'hav') {
        const kez = o && o.kez === 2 ? 2 : 1;
        vuf(t, 1); if (kez === 2) vuf(t + 0.21, 1.07);
      } else if (ad === 'kay') {                             // kurdelede kayış: inen yumuşak vınlama + süzülen hışırtı + kalimba glissando
        const sn = o && Number.isFinite(o.sn) ? cl(o.sn, 0.4, 3) : 1.2;
        K.ton(t, 'sine', 880, 330, sn, 0.03, 0.05, 0, 0.15, bus);
        K.gur(t, sn, 'bandpass', 1800, 600, 1.2, 0.02, 0.08, 0, 0.1, bus);
        [7, 6, 5, 4, 3, 2].forEach((p, j) => K.arp(PENTA[p] + 12, t + j * sn / 7, 0.02, (j - 2.5) * 0.1, 0.8, bus));
      } else if (ad === 'puf') {                             // ponpon yığınına gömülme: tok, yumuşak "puf" + ışıltı
        K.gur(t, 0.45, 'lowpass', 1100, 260, 0.6, 0.07, 0.01, 0, 0.12, bus);
        K.ton(t, 'sine', 170, 85, 0.32, 0.05, 0.008, 0, 0, bus);
        K.arp(PENTA[5] + 12, t + 0.18, 0.02, 0.2, 1.2, bus); K.arp(PENTA[7] + 12, t + 0.28, 0.016, -0.2, 1.2, bus);
      } else if (ad === 'yildiz') {                          // yıldız çıngırağı
        const n = PENTA[nIdx(o, 5)];
        K.zil(K.NOTE(n + 12), t, 0.04, 1.8, 0.2, bus, true);
        K.cam(K.NOTE(n + 24), t + 0.05, 0.016, 1.4, -0.2, bus, true);
        K.zil(K.NOTE(n + 19), t + 0.1, 0.014, 1.2, 0, bus, true);
      } else if (ad === 'bulut') {                           // balon bulutun içinden geçer: yumuşak hava fısıltısı
        K.gur(t, 0.9, 'bandpass', 900, 1600, 0.8, 0.018, 0.3, 0, 0.15, bus);
        K.arp(PENTA[4] + 12, t + 0.2, 0.012, 0.2, 1.4, bus);
      } else if (ad === 'kalkis') {                          // bere balon şişip kalkar: yükselen hışırtı + sıcak yukarı arpej
        K.gur(t, 1.4, 'bandpass', 400, 1400, 0.7, 0.03, 0.4, 0, 0.12, bus);
        K.ton(t, 'sine', 140, 260, 1.3, 0.025, 0.35, 0, 0.1, bus);
        [0, 2, 3, 5].forEach((p, j) => K.arp(PENTA[p] + 12, t + 0.5 + j * 0.14, 0.024, (j - 1.5) * 0.12, 1.6, bus));
      } else if (ad === 'senlik') {                          // bir iş bitti (köprü örüldü): küçük, neşeli yukarı müzik kutusu süslemesi
        [0, 2, 3, 4, 5].forEach((p, j) => K.zil(K.NOTE(PENTA[p] + 12), t + j * 0.11, 0.03, 1.3, (j - 2) * 0.12, bus, true));
        K.arp(PENTA[5], t + 0.55, 0.03, 0, 1.8, bus); K.arp(PENTA[2], t + 0.55, 0.024, 0, 1.8, bus);
      } else if (ad === 'parilti') {                         // battaniye tamam: aşağı süzülen yumuşak ışıltı
        [7, 6, 5, 4, 3, 2, 1].forEach((p, j) => K.zil(K.NOTE(PENTA[p] + 12), t + j * 0.09, 0.022, 1.6, (3 - j) * 0.1, bus, true));
      } else if (ad === 'sarilma') {                         // sarılma: sıcak, yumuşak Fa majör akoru; müzik 14 sn en yumuşak hâle iner
        sarilUntil = t + 14;
        K.kabar([41, 53, 57, 60, 65, 69], t, 1.1, 1.6, 2.6, 0.036, bus, false);
        [53, 57, 60, 65, 69, 72].forEach((n, j) => K.arp(n + 12, t + 0.3 + j * 0.16, 0.026, (j - 2.5) * 0.1, 2.4, bus));
      }
    } catch (e) { /* ses asla oyunu durdurmasın */ }
  }
  // AU.sfx('k15Pof', o) biçimi de çalışsın
  function sfx(name, v) {
    if (!active() || !/^k15/.test(name)) return false;
    cal(name.slice(3).toLowerCase(), v);
    return true;
  }

  // Durak olayları (istek/MUZIK.txt): balon durağı kendisi ses çağırmaz, olaylarını burada dinleriz
  if (typeof OLAY !== 'undefined' && OLAY.on) {
    const nOf = e => e && Number.isFinite(e.n) ? { n: e.n % 8 } : e && Number.isFinite(e.i) ? { n: (e.i + 3) % 8 } : null;
    OLAY.on('yunBalonBin', () => cal('pit', { n: 2 }));
    OLAY.on('yunBalonKalkis', () => cal('kalkis'));
    OLAY.on('yunBalonPonpon', e => cal('pof', nOf(e)));
    OLAY.on('yunBalonBulut', () => cal('bulut'));
    OLAY.on('yunBalonYildiz', e => cal('yildiz', nOf(e)));
    OLAY.on('yunBalonInis', () => cal('puf'));
    // Örgü Köprü (istek KOPRU): ilmek oturur → pit (sıra sıra yükselen perde), ilk itiş → pof, köprü bitti → şenlik
    OLAY.on('yunIlmek', e => cal('pit', { n: e && Number.isFinite(e.no) ? 1 + (e.no % 6) : 3 }));
    OLAY.on('yunKopruIt', () => cal('pof', { n: 2 }));
    OLAY.on('yunKopruTamam', () => cal('senlik'));
    // Final (istek FINAL): kare oturur → pit, battaniye tamam → ışıltı, anlar: örtme/sarılma/uyuma → müzik en yumuşak ninni
    OLAY.on('yunKareOturdu', e => cal('pit', { n: e && Number.isFinite(e.kalan) ? 2 + (e.kalan % 5) : 4 }));
    OLAY.on('yunBattaniyeTamam', () => cal('parilti'));
    OLAY.on('yunFinalAn', e => {
      const an = e && e.an; if (!K || !K.ac) return;
      const t = K.zaman();
      if (an === 'saril') cal('sarilma');
      else if (an === 'ort') sarilUntil = Math.max(sarilUntil, t + 14);
      else if (an === 'yildiz') cal('yildiz', { n: 6 });
      else if (an === 'kalp') cal('yildiz', { n: 4 });
      else if (an === 'uyudu') sarilUntil = Math.max(sarilUntil, t + 60);
    });
  }

  return {
    bagla, cubuk, karisim, sfx, cal,
    birak() { finished = true; },
    get bitti() { return finished; },
    get durum() { const s = K ? oku() : null; return { bar, durum: s, agirlik: s ? agirlik(cl(s.gun, 0, 1)) : null, sarilma: K ? K.zaman() < sarilUntil : false }; },
    _test(v) { dTest = v || null; },
  };
})();
