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
   Kaydırakta (P.ucus 'k15Kaydirak') her ölçü yukarıdan aşağı akan kalimba motifi; balonda (P.ucus 'k15Balon') temanın geniş flüt
   varyasyonu (uzun soluklu notalar + alttan ikinci ses). Çocuğun çaldığı ezgi (köprü ilmekleri, MZ15.tema) çalarken arka ezgi çekilir.
   Sabah (DURUM 'final'): kısa bir kadans çalar, "bitti" der; AU'nun müzik kutusu ninnisi devralır.

   Küçük sesler: window.MZ15.cal(ad, o). Bilinmeyen ad sessizce yok sayılır; ses kapalıyken/açılmamışken hiçbir şey yapmaz;
   her adın kendi bekleme süresi (ARA) vardır. AU.sfx('k15Pof' ...) biçimi de çalışır. Seçenekler (hepsi isteğe bağlı):
     x            dünya x'i → hafif sağ/sol (yeni seslerde)
     n | m        notalılarda (nota pit pof yildiz cin tak): n = Fa pentatonik basamak 0..7; m = doğrudan MIDI (ör. MZ15.tema(i)), n'nin yerine;
                  m verilince (çocuk temayı çalıyor) arka ezgi 1,6 sn çekilir
     pof pit tikir nota zip yuvarla{h} mee hav{kez} kay{sn} puf yildiz sarilma bulut kalkis senlik parilti   (eski adlar)
     hav{kez, bogu}          bogu:true → battaniyenin altından boğuk "hav" (final)
     boing{g 0..1 güç}       yaylı ezilme/sekme (Mario yumağı, yay bulut, file)
     kikir{n}                5 hızlı yükselen pentatonik "pıt" (kıkırdama)
     hapsu{n 0 ince..1 kalın, al}   "hap-ŞU!"; al:true → önce "ha… ha…" nefesi, ŞU ≈ .62 sn sonra
     vuu{g}                  rüzgâr / takla vınlaması
     cin{n|m}                minik çan (yün kuş, bardak)
     vizz{h 0..1}            ip sarılırken titreşen vınlama; perdesi h ile yükselir (art arda çağrılınca kesintisiz)
     tak{n|m}                tahta tokmak "tak"
     zincir{n adım}          domino zinciri: her adımda bir basamak yukarıdan başlayan hızlı arpej
     tirr                    yukarıdan aşağı glissando
     kayis{v | h}            kurdelede hıza bağlı sürekli hışırtı: HER KARE çağrılır; v = hız (dünya birimi/sn; ≤ 1,2 ise 0..1 sayılır),
                             {v:0} durdurur, çağrı kesilirse ~.3 sn'de kendisi söner
     ezgi{notalar | n, ara}  ezginin hızlı çalınışı (verilen MIDI notaları ya da temanın ilk n notası)
   MZ15.tema(i) → Babaanne temasının i. notası (MIDI 65–77, döner); köprü ilmekleri ve çiçek ezgileri bundan türer.

   SES15: bu dosyanın yeni Pırıl cümlesi yok (yalnız müzik ve efekt).

   Deneme (OfflineAudioContext, AU._dene): senaryo d.m15 = { gun:0..1, ucus, balon, kay, saril, sabah } verirse oyun durumu yerine o okunur.
   MZ15.durum.hata: yakalanan ses hatası sayısı (deneme için; ses asla oyunu durdurmaz); MZ15.durum.say: ad → gerçekten çalınan sayısı.
   Bir durak tek seferlik bir sesi yanlışlıkla her karede isterse (saniyede > 24) o ses 2 sn boyunca en çok 1,5 sn'de bir çalar. */
'use strict';
window.MZ15 = (() => {
  let K = null, bar = 0, finishAt = Infinity, finished = false, focusUntil = -Infinity, sarilUntil = -Infinity, ezgiUntil = -Infinity, dTest = null;
  let hataSay = 0, sonHata = '';
  const cd = Object.create(null), yagmur = Object.create(null);   // yagmur: ad → istek sayacı (karede bir çağrı koruması)
  const calSay = Object.create(null);                               // deneme için: ad → gerçekten çalınan sayısı (MZ15.durum.say)
  const cl =(v, a, b) => v < a ? a : v > b ? b : v;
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
  const PEN5 = [65, 67, 69, 72, 74];
  const pent = i => { i = Math.max(0, Math.floor(i)); return PEN5[i % 5] + 12 * Math.floor(i / 5); };   // pentatonik merdiven (8'den yukarı da sürer)
  const BPM = [120, 102, 106, 74];                  // ogle, altin, batim, gece (dörtlük vuruş)
  // Babaanne teması düz nota dizisi (42 nota): MZ15.tema(i)
  const TEMA = [];
  for (const olcu of MEL) for (const n of olcu) TEMA.push(n[1]);
  function tema(i) { const L = TEMA.length, k = Number.isFinite(i) ? Math.floor(i) : 0; return TEMA[((k % L) + L) % L]; }

  // ───────── o anki durum ─────────
  function oku() {
    if (dTest) return { gun: dTest.gun || 0, ucus: !!(dTest.ucus || dTest.balon || dTest.kay), balon: !!dTest.balon, kay: !!dTest.kay, saril: !!dTest.saril, sabah: !!dTest.sabah };
    const sabah = typeof DURUM !== 'undefined' && DURUM === 'final';
    const x = typeof P !== 'undefined' && P ? P.x : 0;
    const gun = typeof window.dn15Gun === 'function' ? window.dn15Gun(x) : cl((x / 40 - 680) / 1300, 0, 1);
    const u = typeof P !== 'undefined' && P && P.ucus, tip = u && u.tip || '';
    const balon = tip === 'k15Balon', kay = tip === 'k15Kaydirak';   // final'in 'k15Final' tutuşu heyecan sayılmaz
    const fin = typeof V15 !== 'undefined' && V15 && V15.final;
    return { gun: fin ? Math.max(gun, 1) : gun, ucus: balon || kay, balon, kay, saril: false, sabah };
  }
  // dört hâlin ağırlıkları (toplam 1; komşu hâller üçgen biçimde karışır)
  function agirlik(g) {
    const m = [0, 1 / 3, 2 / 3, 1], w = m.map(c => Math.max(0, 1 - Math.abs(g - c) * 3));
    const s = w.reduce((a, b) => a + b, 0) || 1; return w.map(v => v / s);
  }

  function bagla(kit) {
    K = kit; bar = 0; finishAt = Infinity; finished = false; focusUntil = sarilUntil = ezgiUntil = -Infinity;
    for (const k in cd) delete cd[k];
    for (const k in yagmur) delete yagmur[k];
    for (const k in calSay) delete calSay[k];
    ruloAc = null; rulo = null; hisirAc = null; hisir = null; ilmekNota.length = 0; ilmekT = -1;
  }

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
    // küçük ses çalınca ezgi biraz çekilir; çocuk ezgi çalarken (köprü ilmekleri) daha çok; sarılmada en yumuşak
    const odak = (t < focusUntil ? 0.8 : 1) * (t < ezgiUntil ? 0.55 : 1), yum = saril ? 0.6 : 1;
    const [wo, wa, wb, wg] = w;
    const cevap = Math.floor(bar / 16) % 2 === 1;                     // ikinci tur: başka çalgı cevap verir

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
    // kaydırak: yukarıdan aşağı akan kalimba (akorun notaları, sağdan sola süzülür); batım arpejinin yerine
    if (s.kay) {
      for (let i = 0; i < 6; i++) K.arp((i < 3 ? ch.n[4 - i] + 24 : ch.n[7 - i] + 12), t + i * e, 0.024 * (1 - i * 0.08) * yum, 0.45 - i * 0.18, 1.2, K.B.arp);
    } else if (wb > 0.15) {
      // batımda akan arpej (ferah); balonda bir oktav yukarı
      const sira = [0, 2, 3, 4, 3, 2], up = s.ucus ? 12 : 0;
      for (let i = 0; i < 6; i++) K.arp(ch.n[sira[i]] + 12 + up, t + i * e, (i === 0 ? 0.03 : 0.022) * wb * yum, (i % 2 ? 1 : -1) * 0.3, 1.6, K.B.arp);
    }
    // gecede yavaş, seyrek ninni arpeji
    if (wg > 0.15 && !s.sabah) { K.arp(ch.n[1] + 12, t, 0.022 * wg * yum, -0.2, 2.2, K.B.arp); if (!saril) K.arp(ch.n[3] + 12, t + 3 * e, 0.016 * wg, 0.2, 2.2, K.B.arp); }

    // ezgi
    if (!nefes) {
      const mel = MEL[pi];
      for (let i = 0; i < mel.length; i++) {
        const [o, n, u] = mel[i], at = t + o * e, uz = u * e;
        if (saril && i > 0) break;                                    // sarılma: yalnız ölçü başı notası
        // müzik kutusu (öğle + gece; ikinci turda öğlede kalimba-piyano cevaplar); balonda geniş flütün altında biraz geri
        const kutu = (wo * (cevap ? 0.45 : 1) + wg * (s.balon ? 0.6 : 0.9)) * odak * yum;
        if (kutu > 0.05) K.zil(K.NOTE(n + 12), at, 0.05 * kutu, wg > 0.5 ? 2.4 : 1.5, 0.1, K.B.zil, true);
        if (cevap && wo > 0.3) K.tus(n, at, 0.04 * wo * odak, 1.2, -0.12, true, K.B.tus);
        // altın saat: yumuşak piyano
        if (wa > 0.08) K.tus(n, at, 0.045 * wa * odak * yum, uz + 1.2, 0.08, false, K.B.tus);
        // batım: flüt (balonda aşağıdaki geniş varyasyon çalar)
        if (wb > 0.08 && !s.balon) K.flut(n + (cevap ? 12 : 0), at, uz * 0.92, 0.036 * wb * odak * yum, cevap ? -0.15 : 0.15, K.B.flut, true);
      }
      // balon: temanın geniş flüt varyasyonu — ölçünün ilk notası uzun soluklu, son notası bir sonraki ölçüye bağlanır;
      // çift ölçülerde akorun ezginin altındaki notası ikinci ses olarak iki ölçü boyunca tutulur (ferah, "geniş" tını)
      if (s.balon) {
        const ilk = mel[0], son = mel[mel.length - 1], ust = cevap ? 12 : 0, m = ilk[1] + ust;
        const fv = 0.034 * cl(wb + wg * 0.8, 0.45, 1) * odak * yum;
        K.flut(m, t, (mel.length > 1 ? son[0] : 6) * e * 0.96, fv, -0.15, K.B.flut, true);
        if (mel.length > 1) K.flut(son[1] + ust, t + son[0] * e, (6 - son[0]) * e + 0.15, fv * 0.85, -0.1, K.B.flut, true);
        if (pi % 2 === 0) {
          let alt = 0;
          for (let j = 0; j < 5; j++) { const a = ch.n[j], b = ch.n[j] + 12; if (a < m - 2 && a > alt) alt = a; if (b < m - 2 && b > alt) alt = b; }
          if (alt) K.flut(alt, t + e * 0.5, dur * 1.85, fv * 0.42, 0.25, K.B.flut, false);
        }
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
    try { surekliBak(t, s); } catch (e) { hataSay++; }
  }

  // ───────── küçük sesler ─────────
  const ARA = {
    pof: 0.08, pit: 0.07, tikir: 0.06, nota: 0.05, zip: 0.12, yuvarla: 0, mee: 0.9, hav: 0.7, kay: 0.6, puf: 0.35, yildiz: 0.08, sarilma: 3, bulut: 0.5, kalkis: 2, senlik: 1.5, parilti: 1.5,
    // cila turu (§C4 Müzik)
    boing: 0.08, kikir: 0.5, hapsu: 0.6, vuu: 0.8, cin: 0.05, vizz: 0.3, tak: 0.1, zincir: 0.2, tirr: 0.4, kayis: 0, ezgi: 1.2,
  };
  const NOTALI = { nota: 1, pit: 1, yildiz: 1, pof: 1, cin: 1 };        // bekleme nota başına
  const SUREKLI = { yuvarla: 1, sarilma: 1, kayis: 1, vizz: 1 };        // ezgiyi geri çekmeyen (sürekli/uzun) sesler
  const BOS = Object.freeze({});
  let pofSira = 0, ruloAc = null, rulo = null, hisirAc = null, hisir = null;
  const ilmekNota = []; let ilmekT = -1;
  const nIdx = (o, def) => { const v = o && Number.isFinite(o.n) ? o.n : def; return Math.max(0, Math.min(7, Math.floor(v))); };
  const nota = (o, def) => o && Number.isFinite(o.m) ? cl(Math.round(o.m), 48, 96) : PENTA[nIdx(o, def)];   // m (MIDI) varsa o, yoksa PENTA[n]
  const panX = o => (!o || !Number.isFinite(o.x) || typeof P === 'undefined' || !P) ? 0 : cl((o.x - P.x) / 700, -0.45, 0.45);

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
      rulo = { s, g, bp, lf, son: t };
    }
    rulo.son = t + 0.3;
    const v = 0.05 * (0.35 + 0.65 * h);
    rulo.g.gain.cancelScheduledValues(t);
    rulo.g.gain.setTargetAtTime(v, t, 0.05);
    rulo.g.gain.setTargetAtTime(0, t + 0.25, 0.08);
    rulo.bp.frequency.setTargetAtTime(380 + 500 * h, t, 0.1);
    rulo.lf.frequency.setTargetAtTime(3 + 6 * h, t, 0.1);
  }
  // kurdelede kayış: tek, sürekli hışırtı (yuvarla kalıbı). tut = canlı kalma süresi; her kare çağrılsa da parametreler
  // yalnız hız belirgin değişince ya da .1 sn'de bir yenilenir (ucuz). 'kay' başlatınca kayış süresince kendisi tutar (oto).
  function hisirAyar(t, h, tut, oto) {
    if (h <= 0.001) {
      if (hisir) { hisir.g.gain.cancelScheduledValues(t); hisir.g.gain.setTargetAtTime(0, t, 0.06); hisir.h = 0; hisir.oto = false; hisir.son = t + 0.3; }
      return;
    }
    const ac = K.ac;
    if (!hisir || hisirAc !== ac) {
      if (!K.gurBuf) return;
      hisirAc = ac;
      const s = ac.createBufferSource(); s.buffer = K.gurBuf; s.loop = true; s.playbackRate.value = 0.8;
      const bp = K.suzgec('bandpass', 1200, 0.8, null), lp = K.suzgec('lowpass', 3200, 0.5, null), g = K.kazanc(0, null);
      const am = K.kazanc(0.75, null), lf = ac.createOscillator(); lf.frequency.value = 7; lf.connect(K.kazanc(0.25, am.gain));
      s.connect(bp); bp.connect(lp); lp.connect(am); am.connect(g); g.connect(K.sfxG); s.start(t); lf.start(t);
      hisir = { s, g, bp, lf, h: -1, tT: -1, son: t, oto: false };
    }
    if (!oto && Math.abs(h - hisir.h) < 0.04 && t - hisir.tT < 0.1) return;
    hisir.h = h; hisir.tT = t; hisir.son = t + tut; hisir.oto = !!oto;
    const G = hisir.g.gain, v = 0.032 * (0.3 + 0.7 * h);
    G.cancelScheduledValues(t); G.setTargetAtTime(v, t, 0.06); G.setTargetAtTime(0, t + tut, 0.09);
    hisir.bp.frequency.setTargetAtTime(700 + 1500 * h, t, 0.08);
    hisir.lf.frequency.setTargetAtTime(5 + 9 * h, t, 0.1);
  }
  // sürekli seslerin bakımı (karisim, ~.3 sn): 'kay'ın kendi tuttuğu hışırtı kayış bitince söner; uzun süre susan
  // sürekli kaynaklar durdurulur (arka planda boşuna dönmesin, gerekince yeniden kurulur)
  function surekliBak(t, s) {
    if (hisir && hisir.oto && !s.kay && t < hisir.son) hisirAyar(t, 0);
    if (hisir && t - hisir.son > 3) { try { hisir.s.stop(t + 0.05); hisir.lf.stop(t + 0.05); } catch (e) {} hisir = null; }
    if (rulo && t - rulo.son > 3) { try { rulo.s.stop(t + 0.05); rulo.lf.stop(t + 0.05); } catch (e) {} rulo = null; }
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
  // Bilbo: kısa, tombul, neşeli "vuf" (alçak süzgeçli; havlama değil sevimli bir ses).
  // bogu: battaniyenin altından gelen boğuk "hav" (final): üst sesler kesilir, biraz daha uzun ve yumuşak
  function vuf(t, k, bogu) {
    const ac = K.ac, dur = bogu ? 0.2 : 0.16, v = bogu ? 0.042 : 0.06;
    if (!K.yerVar(2, t, t + dur + 0.1, true)) return;
    const g = ac.createGain(); g.gain.value = 0.0001; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (bogu ? 0.025 : 0.012));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur); g.connect(K.panla(K.sfxG, -0.1));
    const o = ac.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(260 * k, t); o.frequency.exponentialRampToValueAtTime(360 * k, t + 0.03); o.frequency.exponentialRampToValueAtTime(200 * k, t + dur);
    const lp = K.suzgec('lowpass', bogu ? 620 : 1700, 0.6, g);
    for (const [fa, q, gv] of [[520, 3, bogu ? 1.7 : 1.5], [1250, 4, bogu ? 0.25 : 0.6]]) { const bp = K.suzgec('bandpass', fa, q, null); o.connect(bp); bp.connect(K.kazanc(gv, lp)); }
    o.start(t); o.stop(t + dur + 0.05);
    K.gur(t, bogu ? 0.12 : 0.09, 'lowpass', bogu ? 480 : 900, bogu ? 300 : 500, 0.7, bogu ? 0.016 : 0.012, 0.008, -0.1, 0, K.sfxG);
  }
  // iki şiş birbirine değer: "tık-tık" (k: perde çarpanı)
  function tikirAt(t, k, bus) {
    for (const [dt, f, v] of [[0, 2300, 0.07], [0.085, 2650, 0.056]]) {
      K.gur(t + dt, 0.035, 'bandpass', f * k, f * k, 6, v, 0.001, 0.15, 0, bus);
      K.ton(t + dt, 'triangle', 1800 * k, 1750 * k, 0.04, v * 0.5, 0.001, 0.15, 0, bus);
    }
  }
  // tek ezgi notası (köprü ilmeği, MZ15.tema): kalimba + çok hafif müzik kutusu üst sesi
  function notaM(t, m, p, bus) {
    K.arp(m + 12, t, 0.04, p, 1.3, bus);
    K.zil(K.NOTE(m + 24), t + 0.004, 0.011, 1.0, p, bus, true);
  }

  // Ses tablosu: SES[ad](t, o, bus). o hiç boş gelmez (BOS).
  const SES = {
    pof(t, o, bus) {                                     // ponpon/çiçek açılır: yumuşak "pof" + tatlı nota
      const n = Number.isFinite(o.m) || Number.isFinite(o.n) ? nota(o, 0) : PENTA[(pofSira++ % 5) + 2];
      K.ton(t, 'sine', 260, 520, 0.14, 0.045, 0.006, 0, 0.1, bus);
      K.gur(t, 0.16, 'bandpass', 1500, 700, 0.9, 0.018, 0.005, 0, 0.1, bus);
      K.arp(n + 12, t + 0.04, 0.034, 0.1, 1.1, bus);
    },
    pit(t, o, bus) {                                     // ilmek oturur / düğüm çözülür: minik tatlı "pit"
      const n = nota(o, 3);
      K.ton(t, 'sine', 1500, 1900, 0.06, 0.03, 0.002, 0, 0, bus);
      K.arp(n + 12, t + 0.01, 0.032, 0, 0.55, bus);
    },
    tikir(t, o, bus) { tikirAt(t, 1 + nIdx(o, 0) * 0.03, bus); },
    nota(t, o, bus) {                                    // çiçek bahçesi: kalimba + çok hafif müzik kutusu
      const n = nota(o, 0), p = Number.isFinite(o.m) ? cl((o.m - 72) * 0.025, -0.3, 0.3) : (nIdx(o, 0) - 3.5) * 0.08;
      K.arp(n, t, 0.045, p, 1.4, bus);
      K.zil(K.NOTE(n + 12), t, 0.014, 1.2, 0, bus, true);
    },
    zip(t, o, bus) {                                     // ponponda zıplama: yumuşak yaylı "boing"
      const g = Number.isFinite(o.g) ? cl(o.g, 0, 1) : 0.6;
      const tn = K.ton(t, 'sine', 210, 470 + 200 * g, 0.28, 0.05, 0.006, 0, 0.1, bus);
      if (tn && tn.frequency) { const lf = K.ac.createOscillator(); lf.frequency.value = 14; lf.connect(K.kazanc(18, tn.frequency)); lf.start(t); lf.stop(t + 0.3); }
      K.gur(t, 0.12, 'lowpass', 700, 300, 0.7, 0.014, 0.004, 0, 0, bus);
    },
    yuvarla(t, o) { yuvarla(t, Number.isFinite(o.h) ? cl(o.h, 0, 1) : 0.6); },
    mee(t, o) { mee(t, Number.isFinite(o.n) ? Math.abs(Math.floor(o.n)) % 3 : Math.floor(Math.random() * 3)); },
    hav(t, o) { const b = !!o.bogu; vuf(t, b ? 0.9 : 1, b); if (o.kez === 2) vuf(t + 0.21, b ? 0.96 : 1.07, b); },
    kay(t, o, bus) {                                     // kurdelede kayış: inen yumuşak vınlama + kayış boyunca hışırtı + kalimba glissando
      const sn = Number.isFinite(o.sn) ? cl(o.sn, 0.4, 14) : 1.2, gs = Math.min(sn, 3);
      K.ton(t, 'sine', 880, 330, gs, 0.03, 0.05, 0, 0.15, bus);
      hisirAyar(t, 0.55, sn, true);                      // 3 sn kırpması kalktı; kaydırak 'kayis' gönderirse yönetimi o alır
      for (let j = 0; j < 6; j++) K.arp(PENTA[7 - j] + 12, t + j * gs / 7, 0.02, (j - 2.5) * 0.1, 0.8, bus);
    },
    puf(t, o, bus) {                                     // ponpon yığınına gömülme: tok, yumuşak "puf" + ışıltı
      K.gur(t, 0.45, 'lowpass', 1100, 260, 0.6, 0.07, 0.01, 0, 0.12, bus);
      K.ton(t, 'sine', 170, 85, 0.32, 0.05, 0.008, 0, 0, bus);
      K.arp(PENTA[5] + 12, t + 0.18, 0.02, 0.2, 1.2, bus); K.arp(PENTA[7] + 12, t + 0.28, 0.016, -0.2, 1.2, bus);
    },
    yildiz(t, o, bus) {                                  // yıldız çıngırağı
      const n = nota(o, 5);
      K.zil(K.NOTE(n + 12), t, 0.04, 1.8, 0.2, bus, true);
      K.cam(K.NOTE(n + 24), t + 0.05, 0.016, 1.4, -0.2, bus, true);
      K.zil(K.NOTE(n + 19), t + 0.1, 0.014, 1.2, 0, bus, true);
    },
    bulut(t, o, bus) {                                   // balon bulutun içinden geçer: yumuşak hava fısıltısı
      K.gur(t, 0.9, 'bandpass', 900, 1600, 0.8, 0.018, 0.3, 0, 0.15, bus);
      K.arp(PENTA[4] + 12, t + 0.2, 0.012, 0.2, 1.4, bus);
    },
    kalkis(t, o, bus) {                                  // bere balon şişip kalkar: yükselen hışırtı + sıcak yukarı arpej
      K.gur(t, 1.4, 'bandpass', 400, 1400, 0.7, 0.03, 0.4, 0, 0.12, bus);
      K.ton(t, 'sine', 140, 260, 1.3, 0.025, 0.35, 0, 0.1, bus);
      [0, 2, 3, 5].forEach((p, j) => K.arp(PENTA[p] + 12, t + 0.5 + j * 0.14, 0.024, (j - 1.5) * 0.12, 1.6, bus));
    },
    senlik(t, o, bus) {                                  // bir iş bitti (köprü örüldü): küçük, neşeli yukarı müzik kutusu süslemesi
      [0, 2, 3, 4, 5].forEach((p, j) => K.zil(K.NOTE(PENTA[p] + 12), t + j * 0.11, 0.03, 1.3, (j - 2) * 0.12, bus, true));
      K.arp(PENTA[5], t + 0.55, 0.03, 0, 1.8, bus); K.arp(PENTA[2], t + 0.55, 0.024, 0, 1.8, bus);
    },
    parilti(t, o, bus) {                                 // battaniye/bahçe tamam: aşağı süzülen yumuşak ışıltı
      [7, 6, 5, 4, 3, 2, 1].forEach((p, j) => K.zil(K.NOTE(PENTA[p] + 12), t + j * 0.09, 0.022, 1.6, (3 - j) * 0.1, bus, true));
    },
    sarilma(t, o, bus) {                                 // sarılma: sıcak, yumuşak Fa majör akoru; müzik 14 sn en yumuşak hâle iner
      sarilUntil = t + 14;
      K.kabar([41, 53, 57, 60, 65, 69], t, 1.1, 1.6, 2.6, 0.036, bus, false);
      [53, 57, 60, 65, 69, 72].forEach((n, j) => K.arp(n + 12, t + 0.3 + j * 0.16, 0.026, (j - 2.5) * 0.1, 2.4, bus));
    },

    // ───── cila turu (§C4 Müzik) ─────
    boing(t, o, bus) {                                   // yaylı "boing": aşağıdan sıçrayıp titreyerek oturan perde + yumuşak tok vuruş + küçük nota
      const g = Number.isFinite(o.g) ? cl(o.g, 0, 1) : 0.6, k = 0.85 + 0.35 * g, d = 0.36 + 0.24 * g, p = panX(o), ac = K.ac;
      const a = K.ton(t, 'sine', 150 * k, 0, d, 0.05 + 0.035 * g, 0.006, p, 0.1, bus);
      const b = K.ton(t, 'triangle', 150 * k, 0, d * 0.75, 0.016, 0.006, p, 0, bus);
      const lf = ac.createOscillator(), lg = ac.createGain();
      lf.frequency.value = 11 + 5 * g;                   // yay titreşimi (sent), sönerek biter
      lg.gain.value = 0; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(160, t + 0.07); lg.gain.exponentialRampToValueAtTime(1, t + d);
      lf.connect(lg);
      for (const x of [a, b]) if (x) {
        x.frequency.setValueAtTime(150 * k, t); x.frequency.exponentialRampToValueAtTime(460 * k, t + 0.07); x.frequency.setTargetAtTime(370 * k, t + 0.07, 0.1);
        lg.connect(x.detune);
      }
      lf.start(t); lf.stop(t + d + 0.05);
      K.gur(t, 0.13, 'lowpass', 650, 220, 0.8, 0.035 + 0.02 * g, 0.006, p, 0, bus);
      K.arp(pent(5 + Math.round(g * 3)), t + 0.05, 0.022, p, 0.9, bus);
    },
    kikir(t, o, bus) {                                   // kıkır kıkır: hızla yükselen 5 minik pentatonik "pıt", sonuncusu biraz uzun
      const b0 = 3 + (Number.isFinite(o.n) ? Math.abs(Math.floor(o.n)) % 3 : 0), p = panX(o);
      for (let i = 0; i < 5; i++) {
        const ti = t + i * 0.065, m = pent(b0 + i), f = K.NOTE(m + 12), son = i === 4;
        K.ton(ti, 'sine', f * 1.3, f, son ? 0.16 : 0.075, son ? 0.032 : 0.024, 0.003, p, 0, bus);
        K.arp(m + 12, ti, son ? 0.022 : 0.013, p, son ? 0.8 : 0.35, bus);
      }
    },
    hapsu(t, o, bus) {                                   // sevimli "hap-ŞU!" (n: 0 ince … 1 kalın; al: önce "ha… ha…" nefesi)
      const kal = Number.isFinite(o.n) ? cl(o.n, 0, 1) : 0, k = 1.15 - 0.45 * kal, p = panX(o), kh = Math.min(1, k);
      let t0 = t;
      if (o.al) {
        K.gur(t, 0.26, 'bandpass', 800 * k, 1400 * k, 2.4, 0.02, 0.2, p, 0, bus);
        K.agiz(t + 0.02, 520 * k, 660 * k, 0.24, 0.016, [800 * k, 1250 * k], null, 0.18);
        K.gur(t + 0.32, 0.28, 'bandpass', 900 * k, 1700 * k, 2.4, 0.026, 0.22, p, 0, bus);
        K.agiz(t + 0.34, 560 * k, 760 * k, 0.26, 0.02, [820 * k, 1300 * k], null, 0.2);
        t0 = t + 0.62;
      }
      K.agiz(t0, 700 * k, 760 * k, 0.07, 0.026, [800 * k, 1250 * k], null, 0.01);          // "hap"
      const t2 = t0 + 0.06;
      K.gur(t2, 0.28, 'highpass', 3300 * kh, 2500 * kh, 0.7, 0.085, 0.006, p, 1, bus);     // "Ş"
      K.agiz(t2, 820 * k, 430 * k, 0.26, 0.042, [380 * k, 820 * k], null, 0.01);           // "U"
      K.zil(K.NOTE(pent(kal > 0.5 ? 6 : 8) + 12), t2 + 0.08, 0.014, 0.8, p, bus, false);
    },
    vuu(t, o, bus) {                                     // rüzgâr "vuuu": soldan sağa geçen, yükselip alçalan yumuşak hava + ince ıslık + iki ışıltı
      const g = Number.isFinite(o.g) ? cl(o.g, 0, 1) : 0.7, v = 0.03 + 0.02 * g;
      K.gur(t, 1.25, 'bandpass', 320, 1500, 1.1, v, 0.5, -0.35, 1, bus);
      K.gur(t + 0.45, 1.05, 'bandpass', 1300, 380, 1.0, v * 0.75, 0.35, 0.35, 1, bus);
      K.ton(t + 0.12, 'sine', 560, 840, 1.0, 0.009 + 0.004 * g, 0.4, 0, 0.15, bus);
      K.arp(pent(8), t + 0.75, 0.016, 0.3, 1.1, bus); K.arp(pent(10), t + 0.9, 0.012, 0.4, 1.1, bus);
    },
    cin(t, o, bus) {                                     // minik çan "çın": parlak cam + müzik kutusu üst sesi
      const m = nota(o, 4), p = panX(o);
      K.cam(K.NOTE(m + 12), t, 0.03, 1.3, p, bus, true);
      K.zil(K.NOTE(m + 24), t + 0.008, 0.01, 0.6, p, bus, false);
    },
    vizz(t, o, bus) {                                    // ip sarılırken "vızz": titreşen yumuşak vınlama (.36 sn), perdesi h ile yükselir
      const h = Number.isFinite(o.h) ? cl(o.h, 0, 1) : 0.5, f = 200 * Math.pow(2, h * 1.6), d = 0.36, ac = K.ac;
      if (!K.gurBuf || !K.yerVar(2, t, t + d, true)) return;
      const g = ac.createGain();
      g.gain.value = 0.0001; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.022, t + 0.08);
      g.gain.setValueAtTime(0.022, t + d - 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      g.connect(K.panla(bus, panX(o)));
      const am = K.kazanc(0.65, g), lf = ac.createOscillator(); lf.frequency.value = 14 + 16 * h; lf.connect(K.kazanc(0.35, am.gain));
      const tri = ac.createOscillator(); tri.type = 'triangle';
      tri.frequency.setValueAtTime(f * 0.96, t); tri.frequency.linearRampToValueAtTime(f * 1.04, t + d);
      tri.connect(K.suzgec('lowpass', f * 4, 0.7, am));
      const s = ac.createBufferSource(); s.buffer = K.gurBuf; s.loop = true;
      const bp = K.suzgec('bandpass', f * 3.2, 2, null); s.connect(bp); bp.connect(K.kazanc(0.8, am));
      tri.start(t); tri.stop(t + d + 0.05); lf.start(t); lf.stop(t + d + 0.05); s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05);
    },
    tak(t, o, bus) {                                     // tahta "tak": akortlu ahşap tokmak + kuru tık
      const p = panX(o);
      K.ksilofon(nota(o, 2), t, 0.036, p, 'ahsap', bus);
      K.gur(t, 0.035, 'bandpass', 2400, 1800, 3, 0.04, 0.001, p, 0, bus);
    },
    zincir(t, o, bus) {                                  // domino: her adımda bir basamak yukarıdan başlayan üç notalı hızlı arpej + çan
      const n = Number.isFinite(o.n) ? Math.max(0, Math.floor(o.n)) % 4 : 0, p = panX(o);
      for (let i = 0; i < 3; i++) K.arp(pent(5 + n + i * 2), t + i * 0.055, 0.03 - i * 0.005, p + (i - 1) * 0.15, 1.1, bus);
      K.cam(K.NOTE(pent(9 + n)), t + 0.12, 0.014, 1.0, p, bus, true);
    },
    tirr(t, o, bus) {                                    // "tirrr": yukarıdan aşağı kayan kalimba glissandosu + inen ince ıslık
      const p = panX(o);
      for (let i = 0; i < 7; i++) K.arp(pent(12 - i), t + i * 0.045, 0.02 - i * 0.0015, p + 0.3 - i * 0.1, 0.7, bus);
      K.ton(t, 'sine', 1500, 560, 0.36, 0.011, 0.01, p, 0.1, bus);
    },
    kayis(t, o) {                                        // kurdelede kayış: hıza bağlı sürekli hışırtı (her kare; {v:0} durdurur)
      const h = Number.isFinite(o.h) ? cl(o.h, 0, 1) : Number.isFinite(o.v) ? (Math.abs(o.v) <= 1.2 ? cl(Math.abs(o.v), 0, 1) : cl(Math.abs(o.v) / 800, 0, 1)) : 0.6;
      hisirAyar(t, h, 0.25, false);
    },
    ezgi(t, o, bus) {                                    // ezginin hızlı çalınışı: verilen notalar ya da temanın ilk n notası
      const L = Array.isArray(o.notalar) && o.notalar.length ? o.notalar : null;
      const n = L ? Math.min(L.length, 24) : cl(Number.isFinite(o.n) ? Math.floor(o.n) : 12, 1, 24), ara = Number.isFinite(o.ara) ? cl(o.ara, 0.05, 0.3) : 0.09;
      for (let i = 0; i < n; i++) {
        const m = L ? L[i] : tema(i), ti = t + i * ara;
        if (!Number.isFinite(m)) continue;
        K.arp(m + 12, ti, i === n - 1 ? 0.036 : 0.03, i % 2 ? 0.2 : -0.2, i === n - 1 ? 1.6 : 0.9, bus);
        if (i % 2 === 0 || i === n - 1) K.zil(K.NOTE(m + 24), ti, 0.01, 0.9, 0, bus, true);
      }
      ezgiUntil = Math.max(ezgiUntil, t + n * ara + 0.5);
    },
  };

  // gec: kaç sn sonra (dinleyicilerin küçük sıralı sesleri için); bekleme o ana göre işler
  function calT(ad, o, gec) {
    try {
      if (!active() || !K || !K.ac || !K.calabilir() || !Object.prototype.hasOwnProperty.call(ARA, ad)) return;
      o = o || BOS;
      const t = K.zaman() + (gec || 0);
      const key = NOTALI[ad] ? ad + (Number.isFinite(o.m) ? 'm' + Math.round(o.m) : nIdx(o, 0)) : ad;
      // tek seferlik bir ses saniyede 24'ten çok isteniyorsa bir durak onu yanlışlıkla her karede çağırıyordur:
      // 2 sn boyunca en çok 1,5 sn'de bir çalar (vızıltı olmasın; sürekli sesler ve sıralı dinleyici sesleri hariç)
      if (!SUREKLI[ad] && !gec) {
        const y = yagmur[ad] || (yagmur[ad] = { n: 0, t0: t, kis: -1 });
        if (t - y.t0 > 1) { y.n = 0; y.t0 = t; }
        if (++y.n > 24) y.kis = t + 2;
        if (t < y.kis && t - (cd[key] ?? -100) < 1.5) return;
      }
      if (t - (cd[key] ?? -100) < ARA[ad]) return;
      cd[key] = t;
      if (!SUREKLI[ad]) focusUntil = t + 2.5;
      if (Number.isFinite(o.m)) ezgiUntil = Math.max(ezgiUntil, t + 1.6);   // çocuk temayı çalıyor (çiçek, yıldız): arka ezgi çekilir
      calSay[ad] = (calSay[ad] || 0) + 1;
      SES[ad](t, o, K.sfxG);
    } catch (e) { hataSay++; sonHata = ad + ': ' + (e && e.message); /* ses asla oyunu durdurmasın */ }
  }
  function cal(ad, o) { calT(ad, o, 0); }
  // AU.sfx('k15Pof', o) biçimi de çalışsın
  function sfx(name, v) {
    if (!active() || !/^k15/.test(name)) return false;
    cal(name.slice(3).toLowerCase(), v);
    return true;
  }
  // köprü ilmeği notası: aynı karede gelen ilmekler (dokununca 3 birden) .075 sn arayla dizilir → arpej, akor yığını değil
  function ilmekCal(m) {
    if (!active() || !K || !K.ac || !K.calabilir()) return;
    const t0 = K.zaman(), t = Math.max(t0, ilmekT + 0.075);
    if (t - t0 > 0.6) return;                            // çok birikirse fazlası atlanır (ses yığılmasın)
    ilmekT = t;
    if (ilmekNota.length < 48) ilmekNota.push(m);
    ezgiUntil = Math.max(ezgiUntil, t + 2);
    notaM(t, cl(Math.round(m), 48, 96), cl((m - 71) * 0.03, -0.3, 0.3), K.sfxG);
  }

  // Durak olayları: duraklar sesi kendisi çağırmadığında olaylarını burada dinleriz (dinleyici hatası oyunu durdurmaz)
  if (typeof OLAY !== 'undefined' && OLAY.on) {
    const on = (ad, fn) => OLAY.on(ad, e => { try { fn(e); } catch (x) { hataSay++; sonHata = ad + ': ' + (x && x.message); } });
    // olayın notası: e.nota (MIDI, ör. MZ15.tema) > e.n basamak > e.i sıra
    const nOf = e => !e ? null : Number.isFinite(e.nota) ? { m: e.nota, x: e.x } : Number.isFinite(e.n) ? { n: e.n % 8, x: e.x } : Number.isFinite(e.i) ? { n: (e.i + 3) % 8, x: e.x } : null;
    on('yunBalonBin', () => cal('pit', { n: 2 }));
    on('yunBalonKalkis', () => cal('kalkis'));
    on('yunBalonPonpon', e => cal('pof', nOf(e)));
    on('yunBalonBulut', () => cal('bulut'));
    on('yunBalonYildiz', e => cal('yildiz', nOf(e)));
    on('yunBalonInis', () => cal('puf'));
    on('yunBalonRuzgar', () => cal('vuu', { g: 0.8 }));
    on('yunBalonBitti', () => cal('senlik'));
    // Örgü Köprü: ilmek oturur → e.nota (MZ15.tema) varsa o nota (ezgi), yoksa pit (sıra sıra yükselen perde);
    // ilk itiş → pof; köprü bitti → o köprüde örülen ezgi hızlıca baştan çalar, ardından şenlik
    on('yunIlmek', e => {
      if (e && Number.isFinite(e.nota)) ilmekCal(e.nota);
      else cal('pit', { n: e && Number.isFinite(e.no) ? 1 + (e.no % 6) : 3 });
    });
    on('yunKopruIt', () => cal('pof', { n: 2 }));
    on('yunKopruTamam', () => {
      const n = Math.min(24, ilmekNota.length);
      if (n >= 3) { cal('ezgi', { notalar: ilmekNota.slice(0, n), ara: 0.085 }); calT('senlik', null, n * 0.085 + 0.15); }
      else cal('senlik');
      ilmekNota.length = 0;
    });
    // Kuzu, Bilbo, çiçek, kaydırak
    on('yunKuzuBere', e => { cal('pof', { n: 4 }); calT('kikir', { n: 0 }, 0.22); });
    on('yunBilboSaka', () => cal('kikir', { n: 1 }));
    on('yunCicekTamam', () => cal('parilti'));
    on('yunCicekZincir', e => cal('zincir', { n: e && Number.isFinite(e.n) ? e.n : 0, x: e && e.x }));
    on('yunKayTakla', () => cal('vuu', { g: 0.5 }));
    // Final: kare oturur → pit, kenarında tığ dolanır → üç "tik-tik", battaniye tamam → ışıltı, anlar: örtme/sarılma/uyuma → en yumuşak ninni
    on('yunKareOturdu', e => cal('pit', { n: e && Number.isFinite(e.kalan) ? 2 + (e.kalan % 5) : 4 }));
    on('yunKareDikis', () => { for (let j = 0; j < 3; j++) calT('tikir', { n: j }, j * 0.2); });
    on('yunBattaniyeTamam', () => cal('parilti'));
    on('yunFinalAn', e => {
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
    bagla, cubuk, karisim, sfx, cal, tema,
    get temaUz() { return TEMA.length; },
    birak() { finished = true; },
    get bitti() { return finished; },
    get durum() { const s = K ? oku() : null; return { bar, durum: s, agirlik: s ? agirlik(cl(s.gun, 0, 1)) : null, sarilma: K ? K.zaman() < sarilUntil : false, ezgi: K ? K.zaman() < ezgiUntil : false, hisir: !!hisir, hata: hataSay, sonHata, say: Object.assign({}, calSay) }; },
    _test(v) { dTest = v || null; },
  };
})();
