/* muzik16.js — Bölüm 16 "Babaannemin Mutfağı" (uzun sürüm): müzik ve küçük sesler (MZ16). Sözleşme: src/BOLUM16.md §10.5, §12.

   Motor muzik.js'tedir (AU). Bu dosya yalnız besteyi ve efektleri yazar (MZ15 kalıbı): AU kurulunca MZ16.bagla(kit) çalgıları ve
   otobüsleri alır; her ölçüde MZ16.cubuk(t, d) (dönüş: ölçünün süresi), ~0,3 sn'de bir MZ16.karisim(t) çağrılır. Böylece ?sessiz
   (hiç ses yok), iPad'de ilk dokunuşta açılma, konuşmada kısılma ve ses sınırı aynen geçerlidir. Ses kapalıyken her çağrı sessizce geçer.

   Müzik (Do majör): "Babaannemin ezgisi" — 16 ölçülük tek tema (A soru, B cevap). Bütün bölüm boyunca aynı tema kesintisiz sürer;
   bölgeye göre çalgısı, hızı ve eşliği değişir. İkinci turda tema başka çalgıyla cevaplanır, dört turda bir son ölçü "nefes" alır.
   Evre BOLUM.bolgeler + MUTFAK16.bolge(P.x)'ten (komşu bölgeyle 400 birimlik yumuşak geçiş), V16'dan, uçuşlardan ve olaylardan okunur:
     kapi    flüt, sabah pad'i, seyrek arp, uzaktan kuş (84)     bahce   piyano + pizz, zıplayan eşlik (100)
     kumes   + tahta vurmalılar (104)                           balkon  arp ezgi, akan arpejler (96); teleferikte sallanan arp
     kiler   loş pizz ezgi, cam kavanoz pırıltıları (92)          salon   3/4 vals, müzik kutusu (90)
     mutfak  piyano (100): köfte ve pişi odaları; büyüme kapısı yalnız mt16Buyu'dan sonra (V16.kucuk yanlış) mutfak sayılır
     canli   tencere vurmalıları (116)                          teras   flüt (94)
     sofra   aile kahvaltısı (88; MutfakAile16.finalT: oturma · yeme · tarif kartı · sarılma (en yumuşak) · kalpler)
     final   (DURUM 'final') tek nota, sonra AU'nun ninnisi devralır
   Havuç çekişinde (P.ucus 'k16Havuc' ya da mt16Havuc) "hıı-hıı" ostinatosu çalar; tezgâhta çocuk oynarken müzik geri çekilir.
   Küçük ses çalınca müzik en çok 1,5 sn hafifçe kısılır; çocuk ezgiyi çalarken (nota/ezgi) arka müzik daha çok çekilir.

   Arayüz:
     MZ16.sfx(ad, o)    küçük ses; ad tanımlı değilse sessizce geçer (dönüş false). o: {x: dünya x'i (sağ/sol), n: basamak, g: güç 0..1,
                        h: 0..1, m: MIDI}. Adlar (§10.5): pof ting tok dum tek cit sirr cin boing pit tik ciz hisir gidak cik vuu cek dudu
                        guguk sakir vicik oklava boyng tis tingir plop kikir hapsu zincir kutu tada; ekler: pat tak bonk hav damla su
                        cicek nota yildiz kalp vinn gicir alkis kopuk tuy kus kucul buyu senlik parilti muah esne uyan davul tencere
                        kapak cekmece tikir ip mandal kavanoz bal tirr oop silke yuvarla. Eş adlar: kay/kayma → vinn, cikcik/serce → kus,
                        pirilti → parilti, havla → hav, puf → pof (büyük), zip → boing, koro → ezgi. AU.sfx('k16Pof') biçimi de çalışır.
     MZ16.nota(i, o)    Babaanne ezgisinin i. notası (döner; mandal, kapak, ip dizileri). o.tur: 'mandal' tahta · 'kapak' tencere kapağı ·
                        'ip' yün ipi · 'kutu' müzik kutusu · 'kavanoz' cam (kavanozda i = 0..4 → Do Re Mi Sol La). Tur verilmezse
                        bölgeden seçilir (balkon mandal, kiler kavanoz, salon ip, canli kapak, gerisi kutu). Aynı karede gelen notalar
                        .075 sn arayla dizilir (akor yığını değil). Dönüş: MIDI notası.
     MZ16.ezgi(o)       temanın kısa tam cümlesi (4 ölçü, Do'da biter; müzik kutusu, tencere korosu, kavanozlar). o.tur: 'kutu' · 'koro' ·
                        'kavanoz' · 'mandal' · 'ip'. Dönüş: süre (sn).
     MZ16.dokun(tur, n) tezgâh ve kaşık sesleri (mevcut; bolum16 ve mutfak-oyun16 çağırır). MZ16.tema(i), MZ16.penta(i): MIDI.
   Dinlenen olaylar: mt16Kucul mt16Buyu mt16Malzeme mt16Sepet mt16Zipla mt16Havuc mt16Corap mt16Kaydir mt16Onluk mt16Bere mt16Patik
   mt16Tepki mt16Dokun (babaanne: ezgisinin sıradaki notası, bilbo: "vuf") mutfakIs16. Olay sesi bir sonraki karede çalar; sahibi o
   anda kendisi bir MZ16.sfx çaldıysa olay sesi çalmaz (aynı an iki kez duyulmasın).

   SES16: p_mt_sarki = "Duydun mu? Bu Babaannenin şarkısı!"   (çocuk ezgiyi ilk kez 6 nota art arda çalınca ya da müzik kutusunu açınca; bir kez)

   Deneme: AU._dene senaryosu d.m16 = {x, ucus, sofraT, sabah, tezgah, kucuk} verirse oyun durumu yerine o okunur. MZ16.durum: evre
   ağırlıkları, ölçü, hız, hata sayısı; istenen ve bilinmeyen ses adları (ses kapalıyken de sayılır). Ses asla oyunu durdurmaz. */
'use strict';
(() => {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;

  let K = null;
  const BOS = Object.freeze({});
  const cl = (v, a, b) => v < a ? a : v > b ? b : v;

  // ───────── sabitler ─────────
  const GECIS = 400;                 // komşu bölgeyle yumuşak geçiş genişliği (dünya birimi; sınırın iki yanında yarısı)
  const YUMUSAT = .5;                // evre ağırlıkları her ölçüde hedefe bu oranla yaklaşır (ışınlanmada da müzik sıçramaz)
  const ESIK = .05;                  // bu ağırlığın altındaki evre çalınmaz
  const GENEL = .8;                  // müzik ana kazancı (motorun varsayılanı)
  const ODAK_SN = 1.5, ODAK_KIS = .82;   // küçük ses: müzik en çok 1,5 sn bu orana iner (§10.5)
  const NOTA_SN = 1.2, NOTA_KIS = .6;    // çocuk ezgi notası çalınca
  const CUMLE_KIS = .45;             // ezgi cümlesi çalarken (arka tema başka yerde, karışmasın)
  const NOTA_ARA = .075;             // aynı karede gelen ezgi notaları arası
  const TEZGAH_YAKIN = 300, TEZGAH_TAM = 150;   // etkin tezgâha bu kadar yakınken müzik geri çekilir (oyun sürüyorsa)
  const SARKI_DIZI = 6, SARKI_SUS = 1, SARKI_PENCERE = 8;   // p_mt_sarki: 8 sn içinde art arda 6 ezgi notası, ardından 1 sn sessizlik
  const OLAY_PAY = .06;              // olay sesi: sahibi bu kadar önce (ya da sonra) kendisi ses çaldıysa olay sesi çalmaz
  const BEKLEYEN_EN = 8;             // aynı anda bekleyen olay sesi
  const HAMUR_ARA = .18, DOKUN_ARA = .042;   // hamur "vıcık" aralığı (§6.2), tezgâh dokunuşları arası
  const CUMLE = [4, 5, 6, 7], CUMLE_E = .14;   // ezgi(): temanın 5–8. ölçüsü (Do'da biten cümle), sekizlik süresi
  const HAVUC_UNUT = 12, CORAP_UNUT = 16;      // olayla açılan havuç/teleferik hâli bu kadar sn sonra kendiliğinden kapanır

  // ───────── akorlar (Do majör): r = bas kökü, n = sıcak diziliş ─────────
  const AK = {
    C:  { r: 36, n: [55, 60, 64, 67, 72] },
    Dm: { r: 38, n: [57, 62, 65, 69, 74] },
    Em: { r: 40, n: [55, 59, 64, 67, 71] },
    F:  { r: 41, n: [57, 60, 65, 69, 72] },
    G:  { r: 43, n: [55, 59, 62, 67, 71] },
    Am: { r: 45, n: [57, 60, 64, 69, 72] },
  };
  // 16 ölçü; iki akorlu ölçüde ikincisi ölçünün ikinci yarısında
  const PROG = [['C'], ['Am'], ['F'], ['G'], ['C'], ['Am'], ['Dm', 'G'], ['C'],
                ['F'], ['C'], ['Dm'], ['G'], ['F'], ['G'], ['C', 'Am'], ['C']];
  // Babaanne'nin ezgisi, 4/4: [sekizlik konumu 0..7, MIDI, sekizlik uzunluğu]. "sol do mi sol mi · la sol mi do ..."
  const MEL4 = [
    [[0, 67, 2], [2, 72, 1], [3, 76, 1], [4, 79, 2], [6, 76, 2]],
    [[0, 81, 2], [2, 79, 1], [3, 76, 1], [4, 72, 4]],
    [[0, 77, 2], [2, 81, 2], [4, 79, 1], [5, 77, 1], [6, 76, 1], [7, 74, 1]],
    [[0, 74, 3], [3, 76, 1], [4, 74, 2], [6, 71, 2]],
    [[0, 67, 2], [2, 72, 1], [3, 76, 1], [4, 79, 2], [6, 84, 2]],
    [[0, 83, 1], [1, 81, 1], [2, 79, 1], [3, 76, 1], [4, 81, 2], [6, 79, 2]],
    [[0, 77, 1], [1, 76, 1], [2, 74, 1], [3, 77, 1], [4, 76, 2], [6, 74, 2]],
    [[0, 72, 6]],
    [[0, 81, 2], [2, 81, 1], [3, 84, 1], [4, 81, 2], [6, 79, 2]],
    [[0, 76, 2], [2, 79, 2], [4, 84, 4]],
    [[0, 74, 1], [1, 76, 1], [2, 77, 1], [3, 81, 1], [4, 79, 1], [5, 77, 1], [6, 76, 1], [7, 74, 1]],
    [[0, 71, 2], [2, 74, 2], [4, 79, 4]],
    [[0, 81, 2], [2, 79, 1], [3, 77, 1], [4, 76, 2], [6, 77, 1], [7, 79, 1]],
    [[0, 81, 1], [1, 79, 1], [2, 77, 1], [3, 76, 1], [4, 74, 4]],
    [[0, 76, 1], [1, 79, 1], [2, 84, 1], [3, 83, 1], [4, 81, 2], [6, 79, 2]],
    [[0, 72, 6]],
  ];
  // Aynı ezginin vals hâli (salon), 3/4: [sekizlik konumu 0..5, MIDI, uzunluk]
  const MEL3 = [
    [[0, 67, 2], [2, 72, 2], [4, 76, 2]], [[0, 79, 3], [3, 76, 1], [4, 72, 2]],
    [[0, 77, 2], [2, 81, 2], [4, 79, 1], [5, 77, 1]], [[0, 74, 6]],
    [[0, 67, 2], [2, 72, 2], [4, 76, 2]], [[0, 81, 3], [3, 79, 1], [4, 76, 2]],
    [[0, 77, 2], [2, 76, 2], [4, 74, 2]], [[0, 72, 6]],
    [[0, 81, 2], [2, 81, 1], [3, 84, 1], [4, 81, 2]], [[0, 79, 3], [3, 76, 1], [4, 72, 2]],
    [[0, 74, 2], [2, 77, 2], [4, 81, 2]], [[0, 79, 6]],
    [[0, 81, 2], [2, 79, 1], [3, 77, 1], [4, 76, 2]], [[0, 74, 2], [2, 76, 1], [3, 77, 1], [4, 79, 2]],
    [[0, 84, 3], [3, 83, 1], [4, 81, 2]], [[0, 72, 6]],
  ];
  const TEMA = [];                   // düz nota dizisi (74 nota): MZ16.tema(i), MZ16.nota(i)
  for (const olcu of MEL4) for (const n of olcu) TEMA.push(n[1]);
  function tema(i) { const L = TEMA.length, k = Number.isFinite(+i) ? Math.floor(+i) : 0; return TEMA[((k % L) + L) % L]; }
  const PEN5 = [72, 74, 76, 79, 81]; // Do Re Mi Sol La (kavanoz ksilofonu ve basamaklı küçük sesler: hep uyumlu)
  function penta(i) { i = Math.max(0, Math.floor(+i || 0)); return PEN5[i % 5] + 12 * Math.floor(i / 5); }
  const DIZI = [0, 2, 4, 5, 7, 9, 11];
  function terzAlt(m) { const p = ((m % 12) + 12) % 12; let j = DIZI.indexOf(p); if (j < 0) return m - 4; j -= 2; const o = j < 0 ? -12 : 0; return Math.floor(m / 12) * 12 + o + DIZI[(j + 7) % 7]; }

  // ───────── evreler ─────────
  const EVRELER = ['kapi', 'bahce', 'kumes', 'balkon', 'kiler', 'salon', 'mutfak', 'canli', 'teras', 'sofra'];
  const BOLGE_EVRE = { kapi: 'kapi', bahce: 'bahce', kumes: 'kumes', balkon: 'balkon', kiler: 'kiler', salon: 'salon',
                       kapi2: 'mutfak', mutfak: 'mutfak', canli: 'canli', pisi: 'mutfak', teras: 'teras' };
  const BPM = { kapi: 84, bahce: 100, kumes: 104, balkon: 96, kiler: 92, salon: 90, mutfak: 100, canli: 116, teras: 94, sofra: 88 };
  const YANKI = { kapi: .5, bahce: .38, kumes: .34, balkon: .46, kiler: .56, salon: .42, mutfak: .34, canli: .3, teras: .46, sofra: .5 };
  const OTOBUS = { zil: .9, tus: .85, arp: .9, flut: .9, bas: .62, pad: .8, hop: .7, tahta: .85, sik: .85 };   // kullanılmayan otobüs 0
  const CORAP_TEMPO = 4;             // teleferikte hafif heyecan (+4 vuruş)
  const SARIL_TEMPO = 6;             // sarılmada biraz daha yavaş
  const AKIS = [0, 2, 3, 4, 3, 2, 1, 2], SALINIM = [0, 1, 2, 3, 4, 3, 2, 1];   // balkon arpejleri: akış / teleferikte salınım
  const W = {}, WH = {};             // evre ağırlıkları (ölçü başına yumuşar) ve hedefleri
  for (const e of EVRELER) { W[e] = 0; WH[e] = 0; }

  // ───────── durum ─────────
  let bar = 0, ilk = true, son = false, baskin = 'kapi', sonBpm = 84, dTest = null;
  let hataSay = 0, sonHata = '';
  let havucZ = -99, corapZ = -99, cekSay = 0;     // olaylardan gelen havuç/teleferik hâli (MUTFAK16.zaman)
  let kisSon = -1, kisOran = 1, taban = GENEL;    // müzik kısma
  let notaT = -1, sonDokun = -1, sonHamur = -1, sonDogrudan = -99, babaNota = 0;
  let dizi = 0, sonNotaI = -99, sonNotaZ = -99, sarkiDendi = false, sarkiBekle = false;
  const istek = Object.create(null), bilinmeyen = Object.create(null);   // deneme sayaçları
  const cd = Object.create(null);    // ses başına son çalış zamanı (bekleme)
  const BEKLEYEN = [];
  function hata(ad, e) { hataSay++; sonHata = ad + ': ' + (e && e.message); }
  function say(ad) { istek[ad] = (istek[ad] || 0) + 1; }
  const zaman = () => window.MUTFAK16 && Number.isFinite(MUTFAK16.zaman) ? MUTFAK16.zaman : 0;
  const pVar = () => typeof P !== 'undefined' && P;

  // ───────── oyundan okuma (tek, yeniden kullanılan nesne) ─────────
  const S = { x: 0, ucus: '', sofra: false, sofraT: 0, sabah: false, tezgah: 0, kucuk: true };
  function oku() {
    if (dTest) {
      S.x = +dTest.x || 0; S.ucus = dTest.ucus || ''; S.sofra = Number.isFinite(dTest.sofraT); S.sofraT = dTest.sofraT || 0;
      S.sabah = !!dTest.sabah; S.tezgah = +dTest.tezgah || 0; S.kucuk = dTest.kucuk !== undefined ? !!dTest.kucuk : S.x < 20400;
      return S;
    }
    const p = pVar(), A = window.MutfakAile16;
    S.x = p && Number.isFinite(P.x) ? P.x : 0;
    S.ucus = p && P.ucus && P.ucus.tip || '';
    S.sofra = !!(A && A.final); S.sofraT = S.sofra && Number.isFinite(A.finalT) ? A.finalT : 0;
    S.sabah = typeof DURUM !== 'undefined' && DURUM === 'final';
    S.tezgah = tezgahYakin(S.x);
    S.kucuk = typeof V16 === 'undefined' || V16.kucuk !== false;
    return S;
  }
  // Etkin tezgâha yakınlık 0..1 (yalnız mutfak oyunu sürerken)
  function tezgahYakin(x) {
    const O = window.MutfakOyun16, X = MUTFAK16.X;
    if (!O || O.tamam || !X) return 0;
    const s = O.durum;
    if (!s || !Number.isFinite(s.kofte)) return 0;
    const yer = s.kofte < 3 ? X.kofte : s.pisi < 2 ? X.pisi : X.sofra, d = Math.abs(x - yer);
    return d >= TEZGAH_YAKIN ? 0 : d <= TEZGAH_TAM ? 1 : (TEZGAH_YAKIN - d) / (TEZGAH_YAKIN - TEZGAH_TAM);
  }
  function evreAdi(bolge, kucuk) { if (bolge === 'kapi2' && kucuk) return 'salon'; return BOLGE_EVRE[bolge] || 'mutfak'; }
  // Hedef ağırlıklar: bulunulan bölge + sınıra yakınsa komşusu (üçgen geçiş); aile sofrası her şeyi devralır
  function hedefAgirlik(s) {
    for (const e of EVRELER) WH[e] = 0;
    if (s.sofra) { WH.sofra = 1; return; }
    const bl = typeof BOLUM !== 'undefined' && BOLUM && BOLUM.bolgeler, ad = MUTFAK16.bolge(s.x);
    const i = bl ? bl.findIndex(b => b.ad === ad) : -1;
    if (i < 0) { WH[evreAdi(ad, s.kucuk)] = 1; return; }
    const b = bl[i], yari = GECIS / 2;
    const sol = i > 0 && s.x - b.x0 < yari ? .5 - (s.x - b.x0) / GECIS : 0;
    const sag = i < bl.length - 1 && b.x1 - s.x < yari ? .5 - (b.x1 - s.x) / GECIS : 0;
    WH[evreAdi(ad, s.kucuk)] += 1 - sol - sag;
    if (sol > 0) WH[evreAdi(bl[i - 1].ad, s.kucuk)] += sol;
    if (sag > 0) WH[evreAdi(bl[i + 1].ad, s.kucuk)] += sag;
  }
  function sofraFaz(s) { if (!s.sofra) return 0; const t = s.sofraT; return t < 2.5 ? 0 : t < 8 ? 1 : t < 11.5 ? 2 : t < 14 ? 3 : 4; }

  function bagla(kit) {
    K = kit; bar = 0; ilk = true; son = false; kisSon = -1; kisOran = 1; notaT = sonDokun = sonHamur = -1;
    for (const k in cd) delete cd[k];
    BEKLEYEN.length = 0;
  }

  // ───────── çalgı yardımcıları ─────────
  // sıcak pad: akorun üç notası, yavaş açılıp sönen sinüsler
  function pad(ch, t, d, v) {
    if (!K.ac || v < .002) return;
    for (let j = 0; j < 3; j++) {
      if (!K.yerVar(1, t, t + d + 1.6, false, 1)) continue;
      const out = K.zarf(t, Math.min(.9, d * .4), v * (j === 0 ? .8 : .6), d + 1.2, K.panla(K.B.pad, (j - 1) * .25));
      K.osc('sine', K.NOTE(ch.n[j + 1]), t, t + d + 1.6, out, j % 2 ? 4 : -4);
    }
  }
  // tencere: tok, metalik "bong" (temel + uyumsuz üst ses)
  function tencere(f, t, v, p, hedef) {
    K.ton(t, 'sine', f * 1.05, f, .38, v, .003, p, 0, hedef);
    K.ton(t, 'sine', f * 2.76, f * 2.7, .16, v * .25, .002, p, 0, hedef);
  }
  const kasikTik = (t, v, p, hedef) => K.gur(t, .03, 'bandpass', 3400, 3400, 5, v, .001, p, 0, hedef);
  const vurus = (C, k) => C.t + k * 2 * C.e;              // k. vuruşun başı
  const arasi = (C, k) => C.t + (k * 2 + 1) * C.e;        // k. vuruştan sonraki sekizlik
  const akor = (C, k) => k * 2 < C.n8 / 2 ? C.ch : C.ch2; // ölçünün ikinci yarısında ikinci akor

  // ───────── ölçü bağlamı ─────────
  const C = { t: 0, e: .3, n8: 8, dur: 2.4, pi: 0, tur: 0, cevap: false, nefes: false, ch: AK.C, ch2: AK.C, ozel: '', faz: 0, yum: false, tezgah: 0 };

  // Evre ezgileri: (n MIDI, at, uz sn, v ağırlık, p pan)
  const EZGI = {
    kapi(n, at, uz, v, p) { K.flut(n, at, uz * .92, .022 * v, p, K.B.flut, true); },
    bahce(n, at, uz, v, p) { K.tus(n, at, .043 * v, uz + .9, p, C.cevap, K.B.tus); },
    kumes(n, at, uz, v, p) {
      K.tus(n, at, .036 * v, uz + .8, p, false, K.B.tus);
      if (C.cevap || C.pi % 4 === 1) K.ksilofon(n, at, .028 * v, -p, 'ahsap', K.B.tahta);
    },
    balkon(n, at, uz, v, p) {
      K.arp(n, at, .042 * v, p, 1.7, K.B.arp);
      if (C.cevap) K.flut(n + 12, at, uz * .9, .02 * v, -p, K.B.flut, true);
    },
    kiler(n, at, uz, v, p) {
      K.arp(n - 12, at, .07 * v, p, .55, K.B.arp);   // loş pizz: bir oktav aşağıda, kısa
      if (C.cevap && uz >= 2 * C.e) K.cam(K.NOTE(n + 12), at, .009 * v, 1.2, -p, K.B.zil, true);
    },
    salon(n, at, uz, v, p) {
      K.zil(K.NOTE(n + 12), at, .046 * v, 1.6, p, K.B.zil, true);   // müzik kutusu
      if (C.cevap) K.tus(n, at, .024 * v, uz + 1, -p, false, K.B.tus);
    },
    mutfak(n, at, uz, v, p) {
      K.tus(n, at, .046 * v, uz * .88 + .5, p, false, K.B.tus);
      if (C.cevap) K.zil(K.NOTE(n + 12), at, .015 * v, 1.1, -p, K.B.zil, true);
    },
    canli(n, at, uz, v, p) {
      K.ksilofon(n, at, .034 * v, p, 'sedef', K.B.sik);              // tencere kapağı gibi metal tını
      K.tus(n, at, .02 * v, uz + .5, -p, false, K.B.tus);
    },
    teras(n, at, uz, v, p) { K.flut(n + (C.cevap ? 12 : 0), at, uz * .92, .022 * v, p, K.B.flut, true); },
    sofra(n, at, uz, v, p) {
      K.zil(K.NOTE(n + 12), at, .04 * v, 2, p, K.B.zil, true);
      if (C.faz !== 3) K.tus(n, at, .02 * v, uz + 1.2, -p, false, K.B.tus);
    },
  };

  // Evre eşlikleri: (C, v)
  function havucEslik(v) {   // "hıı-hıı": her vuruşta pizz, ara sekizliklerde gergin arp; her çekişte biraz daha dolu
    const nb = C.n8 / 2, yuk = Math.min(4, cekSay);
    for (let k = 0; k < nb; k++) K.bas(k % 2 ? C.ch.r + 19 : C.ch.r + 12, vurus(C, k), (.05 + .004 * yuk) * v, 'pizz', 0);
    for (let k = 0; k < nb; k++) K.arp(C.ch.n[2 + (k % 3)] + 12, arasi(C, k), (.018 + .002 * yuk) * v, k % 2 ? .3 : -.3, .4, K.B.arp);
    if (yuk > 0) K.hop(penta(yuk + 4), arasi(C, nb - 1), .02 * v, 0, K.B.hop);
  }
  const ESLIK = {
    kapi(v) {   // sabah: pad, uzun bas, seyrek arp ve uzaktan bir kuş
      if (C.pi % 2 === 0) { pad(C.ch, C.t, C.dur * 2, .014 * v); K.bas(C.ch.r, C.t, .024 * v, 'uzun', C.dur * 1.8); }
      K.arp(C.ch.n[2] + 12, C.t, .026 * v, -.25, 2.2, K.B.arp);
      K.arp(akor(C, 2).n[4] + 12, vurus(C, 2), .02 * v, .25, 2, K.B.arp);
      if (C.pi % 8 === 5 && v > .5) K.kus(arasi(C, 2), .35);
    },
    bahce(v) {  // zıplayan eşlik: pizz bas (kök + beşli), ara vuruşlarda "pa", tek ölçülerde küçük sıçrayış
      if (C.ozel === 'havuc') { havucEslik(v); return; }
      const nb = C.n8 / 2;
      K.bas(C.ch.r + 12, C.t, .046 * v, 'pizz', 0);
      K.bas(akor(C, 2).r + 19, vurus(C, 2), .034 * v, 'pizz', 0);
      for (let k = 1; k < nb; k += 2) { const a = akor(C, k); K.arp(a.n[2] + 12, vurus(C, k), .024 * v, -.2, .45, K.B.arp); K.arp(a.n[3] + 12, vurus(C, k), .019 * v, .2, .45, K.B.arp); }
      if (C.pi % 2 === 1 && !C.nefes) K.hop(C.ch2.n[4] + 12, arasi(C, nb - 1), .02 * v, .3, K.B.hop);
      if (C.pi % 8 === 6 && v > .5) K.kus(arasi(C, 1), -.4);
    },
    kumes(v) {  // bahçe eşliği + tahta vurmalılar: ara sekizliklerde "tik-tok", tek ölçülerin sonunda "tok"
      ESLIK.bahce(v * .85);
      for (let i = 1; i < C.n8; i += 2) K.ksilofon(i % 4 === 1 ? 84 : 79, C.t + i * C.e, .016 * v, i % 4 === 1 ? .3 : -.3, 'ahsap', K.B.tahta);
      if (C.pi % 2 === 1) K.ksilofon(72, C.t + (C.n8 - 2) * C.e, .02 * v, 0, 'ahsap', K.B.tahta);
    },
    balkon(v) { // akan arp; teleferikte geniş salınım (ortası bir oktav yukarıda)
      const cor = C.ozel === 'corap', sira = cor ? SALINIM : AKIS;
      for (let i = 0; i < C.n8; i++) {
        const a = i < C.n8 / 2 ? C.ch : C.ch2, ust = cor && i >= 2 && i < 6 ? 12 : 0;
        K.arp(a.n[sira[i % 8]] + 12 + ust, C.t + i * C.e, (i === 0 ? .028 : .02) * v, (i % 2 ? 1 : -1) * .3, 1.5, K.B.arp);
      }
      if (C.pi % 2 === 0) { pad(C.ch, C.t, C.dur * 2, .02 * v); K.bas(C.ch.r, C.t, .028 * v, 'uzun', C.dur * 1.8); }
    },
    kiler(v) {  // loş: alçak pizz yürüyüş, parmak ucu arpları, kısık pad, arada cam kavanoz pırıltısı
      const nb = C.n8 / 2;
      K.bas(C.ch.r + 12, C.t, .05 * v, 'pizz', 0);
      K.bas((nb > 3 ? akor(C, 2) : C.ch).r + 19, vurus(C, 2), .036 * v, 'pizz', 0);
      for (let k = 1; k < nb; k += 2) K.arp(akor(C, k).n[1] + 12, arasi(C, k), .016 * v, k === 1 ? -.3 : .3, .35, K.B.arp);
      if (C.pi % 2 === 0) pad(C.ch, C.t, C.dur * 2, .022 * v);
      else K.cam(K.NOTE(C.ch2.n[4] + 24), arasi(C, nb - 2), .008 * v, 1.6, .35, K.B.zil, true);
    },
    salon(v) {  // vals: "um" bas, "pa-pa" akor; ara sıra müzik kutusu pırıltısı
      const nb = C.n8 / 2;
      K.bas(C.ch.r + 12, C.t, .042 * v, 'pizz', 0);
      for (let k = 1; k < nb; k++) { const a = akor(C, k); K.arp(a.n[2] + 12, vurus(C, k), .022 * v, -.25, .8, K.B.arp); K.arp(a.n[3] + 12, vurus(C, k), .018 * v, .25, .8, K.B.arp); }
      if (C.pi % 2 === 0) pad(C.ch, C.t, C.dur * 2, .014 * v);
      if (C.pi % 4 === 2) K.zil(K.NOTE(C.ch.n[4] + 24), arasi(C, nb - 1), .01 * v, 2, .3, K.B.zil, true);
    },
    mutfak(v) { // piyano odası (mevcut): pizz bas, ikinci vuruşta arp; 4/4'te ikinci yarı da
      K.bas(C.ch.r + 12, C.t, .045 * v, 'pizz', 0);
      K.arp(C.ch.r + (C.pi === 4 ? 3 : 7) + 24, vurus(C, 1), .03 * v, -.18, 1.1, K.B.arp);
      if (C.n8 === 8) { K.bas(C.ch2.r + 19, vurus(C, 2), .03 * v, 'pizz', 0); K.arp(C.ch2.n[3] + 12, vurus(C, 3), .022 * v, .18, 1, K.B.arp); }
    },
    canli(v) {  // tencere vurmalıları: vuruş başında tok tencere, 2. ve 4. vuruşta kapak "çın", ara sekizliklerde kaşık "tık"
      const nb = C.n8 / 2, a2 = akor(C, 2);
      K.bas(C.ch.r + 12, C.t, .042 * v, 'pizz', 0);
      K.bas(a2.r + 19, vurus(C, 2), .032 * v, 'pizz', 0);
      tencere(K.NOTE(C.ch.r + 24), C.t, .05 * v, -.2, K.B.sik);
      tencere(K.NOTE(a2.r + 31), vurus(C, 2), .04 * v, .2, K.B.sik);
      for (let k = 1; k < nb; k += 2) K.cam(K.NOTE(akor(C, k).n[4] + 24), vurus(C, k), .012 * v, .35, k === 1 ? .3 : -.3, K.B.sik, false);
      for (let i = 1; i < C.n8; i += 2) kasikTik(C.t + i * C.e, .01 * v, (i >> 1) % 2 ? .25 : -.25, K.B.sik);
      if (C.pi % 2 === 1) K.hop(C.ch2.n[4] + 12, arasi(C, nb - 1), .02 * v, 0, K.B.hop);
    },
    teras(v) {  // ferah: hafif akan arp, pad, uzun bas, arada kuş
      for (let i = 0; i < C.n8; i += 2) { const a = i < C.n8 / 2 ? C.ch : C.ch2; K.arp(a.n[AKIS[i]] + 12, C.t + i * C.e, (i === 0 ? .024 : .017) * v, (i % 4 ? 1 : -1) * .3, 1.6, K.B.arp); }
      if (C.pi % 2 === 0) { pad(C.ch, C.t, C.dur * 2, .013 * v); K.bas(C.ch.r, C.t, .022 * v, 'uzun', C.dur * 1.8); }
      if (C.pi % 8 === 2 && v > .5) K.kus(arasi(C, 1), .4);
    },
    sofra(v) {  // aile kahvaltısı: faza göre (0 oturma · 1 yeme · 2 tarif kartı · 3 sarılma · 4 kalpler)
      const nb = C.n8 / 2, f = C.faz;
      if (C.pi % 2 === 0 || f === 3) pad(C.ch, C.t, C.dur * (f === 3 ? 1.5 : 2), .022 * v);
      K.bas(C.ch.r, C.t, .026 * v, 'uzun', C.dur * 1.6);
      if (f === 1) {
        K.bas(C.ch.r + 12, C.t, .03 * v, 'pizz', 0);
        for (let k = 1; k < nb; k += 2) K.arp(akor(C, k).n[2] + 12, vurus(C, k), .016 * v, k === 1 ? -.2 : .2, .5, K.B.arp);
      } else if (f === 2 && C.pi % 2 === 0) K.zil(K.NOTE(C.ch.n[4] + 24), arasi(C, nb - 1), .01 * v, 2, .3, K.B.zil, true);
      else if (f === 4) for (let i = 0; i < C.n8; i++) K.zil(K.NOTE(C.ch.n[i % 5] + 12 + (i >= 5 ? 12 : 0)), C.t + i * C.e, .013 * v, 1.4, (i - 3.5) * .08, K.B.zil, true);
    },
  };
  // ezgi düzeyi: havuçta ve teleferikte geri çekilir (çocuğun çaldığı mandallar duyulsun), tezgâhta oyun sürerken kısılır
  function ezgiCarpani(e) {
    if (C.ozel === 'havuc' && e === 'bahce') return .6;
    if (C.ozel === 'corap' && e === 'balkon') return .6;
    if (e === 'mutfak' || e === 'teras') return 1 - .45 * C.tezgah;
    return 1;
  }
  function sonNota(t) { K.tus(72, t, .048, 1.8, 0, false, K.B.tus); K.zil(K.NOTE(84), t + .01, .014, 2, 0, K.B.zil, true); }

  // ───────── bir ölçü ─────────
  function cubuk(t, d) {
    if (!K) return 2;
    if (d && d.m16) dTest = d.m16;
    const s = oku();
    if (s.sabah || (d && d.durum === 'final')) { if (!son) sonNota(t); son = true; return 2.4; }
    hedefAgirlik(s);
    let bpm = 0, top = 0, enW = -1;
    for (const e of EVRELER) {
      W[e] = ilk ? WH[e] : W[e] + (WH[e] - W[e]) * YUMUSAT;
      if (W[e] < .01 && WH[e] === 0) W[e] = 0;
      bpm += W[e] * BPM[e]; top += W[e];
      if (W[e] > enW) { enW = W[e]; baskin = e; }
    }
    ilk = false;
    const z = zaman();
    C.ozel = s.ucus === 'k16Havuc' || z - havucZ < HAVUC_UNUT ? 'havuc' : s.ucus === 'k16Corap' || z - corapZ < CORAP_UNUT ? 'corap' : '';
    C.faz = sofraFaz(s); C.yum = W.sofra > .5 && C.faz === 3; C.tezgah = s.tezgah;
    bpm = (top > 0 ? bpm / top : 100) + (C.ozel === 'corap' ? CORAP_TEMPO : 0) - (C.yum ? SARIL_TEMPO : 0);
    sonBpm = bpm;
    C.n8 = baskin === 'salon' ? 6 : 8; C.e = 30 / bpm; C.dur = C.e * C.n8; C.t = t;
    C.pi = bar % 16; C.tur = Math.floor(bar / 16) % 4; C.cevap = C.tur % 2 === 1; C.nefes = C.tur === 3 && C.pi === 15;
    const pr = PROG[C.pi]; C.ch = AK[pr[0]]; C.ch2 = AK[pr[1] || pr[0]];
    const mel = C.n8 === 6 ? MEL3[C.pi] : MEL4[C.pi];
    for (const e of EVRELER) {
      const v = W[e]; if (v < ESIK) continue;
      try { ESLIK[e](v); } catch (x) { hata('eslik.' + e, x); }
      const ev = v * ezgiCarpani(e);
      if (C.nefes || ev < ESIK) continue;
      try {
        for (let i = 0; i < mel.length; i++) {
          if (C.yum && i > 0) break;                     // sarılma: yalnız ölçü başı notası
          const [o, n, u] = mel[i];
          EZGI[e](n, t + o * C.e, u * C.e, ev, cl((n - 76) * .02, -.2, .2));
        }
      } catch (x) { hata('ezgi.' + e, x); }
    }
    bar++;
    return C.dur;
  }

  // ───────── katman düzeyleri ve kısma ─────────
  function karisim(t, d) {
    if (!K) return;
    if (d && d.m16) dTest = d.m16;
    try {
      olaylariBosalt();
      for (const n in K.TEMEL) if (K.B[n]) K.hedefle(K.B[n].gain, K.TEMEL[n] * (OTOBUS[n] || 0), t, 1);
      let y = 0; for (const e of EVRELER) y += W[e] * YANKI[e];
      if (K.revMuzik) K.hedefle(K.revMuzik.gain, y || .4, t, 1.5);
      if (K.dly && K.dly.fbG) K.hedefle(K.dly.fbG.gain, .2, t, 2);
      if (K.ruzgarG) K.hedefle(K.ruzgarG.gain, 0, t, 1);
      const s = oku();
      taban = GENEL * (1 - .25 * s.tezgah) * (W.sofra > .5 && sofraFaz(s) === 3 ? .8 : 1);
      if (K.muzikG && t > kisSon + .3) K.hedefle(K.muzikG.gain, taban, t, .5);
    } catch (e) { hata('karisim', e); }
  }
  // Müziği kısa süre kıs (küçük ses, çocuk ezgisi). Üst üste gelince en derin oran ve en geç bitiş geçerli.
  function kis(t, oran, sure) {
    const G = K.muzikG && K.muzikG.gain; if (!G) return;
    if (t < kisSon) oran = Math.min(oran, kisOran);
    kisOran = oran; kisSon = Math.max(kisSon, t + sure);
    G.cancelScheduledValues(t); G.setTargetAtTime(taban * oran, t, .05); G.setTargetAtTime(taban, kisSon, .25);
  }

  // ───────── küçük sesler ─────────
  const ARA_VARSAYILAN = .06;
  const ARA = {
    hav: .5, hapsu: .6, alkis: .35, sirr: .8, vinn: 1, kucul: 2, buyu: 2, tada: .8, pat: 1, cek: .22, dudu: .8, guguk: .8,
    uyan: 2, davul: 1, senlik: .8, parilti: .8, kikir: .4, esne: .8, vuu: .6, ciz: .5, oklava: .3, sakir: .3, gidak: .5,
    su: .8, tingir: .15, tis: .3, zincir: .03, gicir: .6, boing: .1, boyng: .2, vicik: .1, malzeme: .3, sepet: .05, kutu: .5,
    cekmece: .3, silke: .5, oop: .4, muah: .5, yuvarla: .3, tuy: .2, kus: .25, bal: .6, pof: .07,
  };
  const NOTALI = { ting: 1, cin: 1, tok: 1, pit: 1, kapak: 1, kavanoz: 1, mandal: 1, ip: 1, zincir: 1, tencere: 1, nota: 1, yildiz: 1, cicek: 1, sepet: 1 };
  const ESAD = { kay: 'vinn', kayma: 'vinn', vin: 'vinn', cikcik: 'kus', serce: 'kus', pirilti: 'parilti', havla: 'hav', zip: 'boing', puf: 'pof' };
  const nOf = (o, def) => Number.isFinite(o.n) ? o.n : def;
  const notaOf = (o, def) => Number.isFinite(o.m) ? cl(Math.round(o.m), 36, 100) : penta(nOf(o, def));
  const gOf = (o, def) => Number.isFinite(o.g) ? cl(o.g, 0, 1) : def;
  const hOf = (o, def) => Number.isFinite(o.h) ? cl(o.h, 0, 1) : def;
  function panX(o) { return !o || !Number.isFinite(o.x) || !pVar() ? 0 : cl((o.x - P.x) / 700, -.45, .45); }
  function normal(o) { return o && typeof o === 'object' ? o : Number.isFinite(o) ? { n: o } : BOS; }

  // yaylı "boing": aşağıdan sıçrayıp titreyerek oturan perde (k: perde çarpanı)
  function boingAt(t, g, k, p, bus) {
    const kk = k * (.85 + .35 * g), d = .36 + .24 * g, ac = K.ac;
    const a = K.ton(t, 'sine', 150 * kk, 0, d, .05 + .035 * g, .006, p, .1, bus);
    const b = K.ton(t, 'triangle', 150 * kk, 0, d * .75, .016, .006, p, 0, bus);
    const lf = ac.createOscillator(), lg = ac.createGain();
    lf.frequency.value = 11 + 5 * g;
    lg.gain.value = 0; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(160, t + .07); lg.gain.exponentialRampToValueAtTime(1, t + d);
    lf.connect(lg);
    for (const x of [a, b]) if (x) {
      x.frequency.setValueAtTime(150 * kk, t); x.frequency.exponentialRampToValueAtTime(460 * kk, t + .07); x.frequency.setTargetAtTime(370 * kk, t + .07, .1);
      lg.connect(x.detune);
    }
    lf.start(t); lf.stop(t + d + .05);
    K.gur(t, .13, 'lowpass', 650, 220, .8, .035 + .02 * g, .006, p, 0, bus);
  }
  // Bilbo: kısa, tombul, sevimli "vuf"
  function vuf(t, k, p, bus) {
    const ac = K.ac, dur = .16, v = .055;
    if (!K.yerVar(2, t, t + dur + .1, true)) return;
    const g = ac.createGain(); g.gain.value = .0001; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(K.panla(bus, p));
    const o = ac.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(260 * k, t); o.frequency.exponentialRampToValueAtTime(360 * k, t + .03); o.frequency.exponentialRampToValueAtTime(200 * k, t + dur);
    const lp = K.suzgec('lowpass', 1700, .6, g);
    for (const [fa, q, gv] of [[520, 3, 1.5], [1250, 4, .6]]) { const bp = K.suzgec('bandpass', fa, q, null); o.connect(bp); bp.connect(K.kazanc(gv, lp)); }
    o.start(t); o.stop(t + dur + .05);
    K.gur(t, .09, 'lowpass', 900, 500, .7, .012, .008, p, 0, bus);
  }
  const MALZ_MOTIF = { maydanoz: [67, 72, 76, 79], domates: [72, 76, 79, 84], yumurta: [76, 79, 84, 88], un: [79, 84, 88, 91] };

  // Ses tablosu: SES[ad](t, o, bus, p). o hiç boş gelmez (BOS).
  const SES = {
    pof(t, o, bus, p) {        // yumuşak "pof"; büyükse daha tok; tur: saman (çıtırtılı), un (havadar), kopuk (köpüklü)
      const b = o.buyuk ? 1.6 : 1, tur = o.tur;
      K.gur(t, .2 * b, 'lowpass', tur === 'un' ? 2200 : 1300, 380, .7, .05, .006, p, .1, bus);
      K.ton(t, 'sine', 210 / b, 95 / b, .18 * b, .045, .006, p, 0, bus);
      if (tur === 'saman') for (let i = 0; i < 4; i++) K.gur(t + .03 + i * .045, .02, 'bandpass', 3800 - i * 300, 3800 - i * 300, 4, .02, .001, p, 0, bus);
      if (tur === 'kopuk') K.arp(penta(7), t + .05, .02, p, .5, bus);
      if (Number.isFinite(o.n) || Number.isFinite(o.m)) K.arp(notaOf(o, 2), t + .04, .026, p, 1, bus);
    },
    ting(t, o, bus, p) { const m = notaOf(o, 4); K.cam(K.NOTE(m + 12), t, .03, 1.1, p, bus, true); K.zil(K.NOTE(m + 24), t + .005, .008, .5, p, bus, false); },
    tok(t, o, bus, p) { K.ksilofon(notaOf(o, 2) - 12, t, .045, p, 'ahsap', bus); K.gur(t, .03, 'bandpass', 1800, 1800, 3, .02, .001, p, 0, bus); },
    dum(t, o, bus, p) {        // kabak davulu: yumuşak, tok "düm"
      K.ton(t, 'sine', 160, 88, .34, .075, .004, p, 0, bus); K.ton(t, 'triangle', 320, 170, .12, .02, .002, p, 0, bus);
      K.gur(t, .09, 'lowpass', 700, 300, .8, .03, .002, p, 0, bus);
    },
    tek(t, o, bus, p) { K.ton(t, 'sine', 270, 175, .22, .055, .003, p, 0, bus); K.ksilofon(67, t, .02, p, 'ahsap', bus); },
    cit(t, o, bus, p) {        // yumurta kırılır: iki kuru "çıt" + minik nota
      K.gur(t, .025, 'bandpass', 3800, 3800, 5, .06, .001, p, 0, bus); K.gur(t + .045, .03, 'bandpass', 2900, 2900, 5, .05, .001, p, 0, bus);
      K.arp(84, t + .06, .02, p, .6, bus);
    },
    sirr(t, o, bus, p) {       // çay bardağa dolar: perdesi yükselen hışırtı, sonunda minik çın
      K.gur(t, 1.1, 'bandpass', 700, 2600, 1.2, .032, .12, p, .1, bus); K.gur(t, 1, 'highpass', 3000, 5000, .7, .008, .2, p, 0, bus);
      K.cam(K.NOTE(88), t + 1.05, .012, .8, p, bus, false);
    },
    cin(t, o, bus, p) { const m = notaOf(o, 4); K.cam(K.NOTE(m + 12), t, .03, 1.3, p, bus, true); K.zil(K.NOTE(m + 24), t + .008, .01, .6, p, bus, false); },
    boing(t, o, bus, p) { boingAt(t, gOf(o, .6), 1, p, bus); K.arp(penta(5 + Math.round(gOf(o, .6) * 3)), t + .05, .022, p, .9, bus); },
    pit(t, o, bus, p) { K.ton(t, 'sine', 1500, 1900, .06, .03, .002, p, 0, bus); K.arp(notaOf(o, 3), t + .01, .03, p, .55, bus); },
    tik(t, o, bus, p) { K.gur(t, .02, 'bandpass', 4200, 4200, 6, .04, .001, p, 0, bus); K.ton(t, 'triangle', 2600, 2500, .03, .015, .001, p, 0, bus); },
    ciz(t, o, bus, p) {        // tavada hafif cızırtı (korkutmaz, kısık)
      K.gur(t, .7, 'highpass', 4500, 3500, .6, .016, .05, p, 0, bus);
      for (let i = 0; i < 4; i++) K.gur(t + .08 + i * .13, .012, 'bandpass', 6000, 6000, 5, .012, .001, p, 0, bus);
    },
    hisir(t, o, bus, p) { K.gur(t, .32, 'bandpass', 2200, 3400, 1.4, .03, .04, p, .1, bus); K.gur(t + .12, .26, 'bandpass', 3000, 2000, 1.2, .02, .05, p, 0, bus); },
    gidak(t, o, bus, p) {      // Pıtpıt: kısık tahta tıkırtısı "tok-tok-tok … tok" (tavuk taklidi değil)
      [[0, 64, .03], [.11, 64, .026], [.22, 67, .028], [.42, 64, .022]].forEach(([dt, m, v]) => K.ksilofon(m, t + dt, v, p, 'ahsap', bus));
    },
    cik(t, o, bus, p) { K.ton(t, 'sine', 2600, 3400, .07, .02, .004, p, .1, bus); K.ton(t + .1, 'sine', 2800, 3600, .06, .016, .004, p, .1, bus); },
    vuu(t, o, bus, p) {        // rüzgâr "vuuu": soldan sağa geçen yumuşak hava + ince ıslık + iki ışıltı
      const g = gOf(o, .7), v = .03 + .02 * g;
      K.gur(t, 1.25, 'bandpass', 320, 1500, 1.1, v, .5, -.35, 1, bus); K.gur(t + .45, 1.05, 'bandpass', 1300, 380, 1, v * .75, .35, .35, 1, bus);
      K.ton(t + .12, 'sine', 560, 840, 1, .009 + .004 * g, .4, 0, .15, bus);
      K.arp(penta(8), t + .75, .016, .3, 1.1, bus); K.arp(penta(10), t + .9, .012, .4, 1.1, bus);
    },
    cek(t, o, bus, p) {        // havuç çekişi "hıı": her çekişte biraz daha yükselen gayret sesi + tahta gıcırtısı
      const n = cl(nOf(o, 1), 1, 6), f = 140 * (1 + .1 * (n - 1));
      K.ton(t, 'triangle', f, f * 1.45, .5, .04, .05, p, 0, bus); K.ton(t, 'sine', f * 2, f * 2.9, .5, .016, .05, p, 0, bus);
      K.gur(t, .45, 'bandpass', 700 + n * 80, 1100 + n * 120, 2, .016, .12, p, 0, bus);
      K.ksilofon(43 + n * 2, t + .05, .03, p, 'ahsap', bus);
    },
    pat(t, o, bus, p) {        // havuç çıktı: kocaman yumuşak "PAT", toprağa yuvarlanma, kıkırdama
      K.gur(t, .38, 'lowpass', 1800, 300, .7, .09, .004, p, .2, bus); K.ton(t, 'sine', 220, 70, .4, .08, .004, p, 0, bus);
      [.25, .42, .56].forEach((dt, j) => K.ton(t + dt, 'sine', 150 - j * 15, 90, .14, .035, .004, p, 0, bus));
      SES.kikir(t + .5, BOS, bus, p);
    },
    dudu(t, o, bus, p) { K.flut(79, t, .55, .026, p, bus, false); K.flut(76, t, .55, .018, -p, bus, false); },   // Fokur çaydanlık "düüüt"
    guguk(t, o, bus, p) { K.flut(76, t, .2, .03, p, bus, false); K.flut(72, t + .28, .3, .03, p, bus, false); SES.tik(t + .7, BOS, bus, p); },   // guguklu saat
    sakir(t, o, bus, p) {      // sarımsak örgüsü "şıkır şıkır"
      for (let i = 0; i < 6; i++) K.gur(t + i * .045, .035, 'bandpass', 3500 + (i % 2) * 900, 3500 + (i % 2) * 900, 3, .03 * (1 - i * .1), .002, p, 0, bus);
      K.cam(K.NOTE(91), t + .05, .008, .5, p, bus, false);
    },
    vicik(t, o, bus, p) {      // hamur "vıcık": perdesi birikimle (h) yükselir
      const h = hOf(o, .3), f = 240 * (1 + h);
      K.ton(t, 'sine', f * .7, f * 1.3, .12, .035, .006, p, 0, bus); K.gur(t, .1, 'bandpass', 900 + 600 * h, 1500 + 800 * h, 3, .02, .01, p, 0, bus);
    },
    oklava(t, o, bus, p) {     // oklava yuvarlanır: alçak tıngırtısız gürültü + üç yumuşak tahta tık
      K.gur(t, .55, 'lowpass', 380, 520, .8, .035, .08, p, 0, bus);
      for (let i = 0; i < 3; i++) K.ksilofon(55 + i * 2, t + i * .18, .015, p, 'ahsap', bus);
    },
    boyng(t, o, bus, p) { boingAt(t, gOf(o, .4), .7, p, bus); },   // lastik hamur geri oturur
    tis(t, o, bus, p) { K.gur(t, .45, 'highpass', 2400, 1600, .7, .03, .02, p, .1, bus); K.ton(t + .05, 'sine', 900, 1300, .2, .008, .02, p, 0, bus); },
    tingir(t, o, bus, p) {     // "tıngır": üç minik çan, aşağı doğru
      [91, 88, 84].forEach((m, i) => K.cam(K.NOTE(m), t + i * .07, .018, .5, p, bus, false));
      K.gur(t, .2, 'bandpass', 5000, 5000, 4, .01, .005, p, 0, bus);
    },
    plop(t, o, bus, p) { K.damla(600, t, .05, p, bus); K.ton(t + .05, 'sine', 900, 1200, .15, .012, .01, p, .1, bus); },
    kikir(t, o, bus, p) {      // kıkır kıkır: hızla yükselen 5 minik "pıt", sonuncusu biraz uzun
      const b0 = 3 + (Number.isFinite(o.n) ? Math.abs(Math.floor(o.n)) % 3 : 0);
      for (let i = 0; i < 5; i++) {
        const ti = t + i * .065, m = penta(b0 + i), f = K.NOTE(m), sonu = i === 4;
        K.ton(ti, 'sine', f * 1.3, f, sonu ? .16 : .075, sonu ? .03 : .022, .003, p, 0, bus);
        K.arp(m, ti, sonu ? .02 : .012, p, sonu ? .8 : .35, bus);
      }
    },
    hapsu(t, o, bus, p) {      // sevimli "hap-ŞU!" (n: 0 ince … 1 kalın; al: önce "ha… ha…" nefesi)
      const kal = Number.isFinite(o.n) ? cl(o.n, 0, 1) : 0, k = 1.15 - .45 * kal, kh = Math.min(1, k);
      let t0 = t;
      if (o.al) {
        K.gur(t, .26, 'bandpass', 800 * k, 1400 * k, 2.4, .02, .2, p, 0, bus); K.agiz(t + .02, 520 * k, 660 * k, .24, .016, [800 * k, 1250 * k], null, .18);
        K.gur(t + .32, .28, 'bandpass', 900 * k, 1700 * k, 2.4, .026, .22, p, 0, bus); K.agiz(t + .34, 560 * k, 760 * k, .26, .02, [820 * k, 1300 * k], null, .2);
        t0 = t + .62;
      }
      K.agiz(t0, 700 * k, 760 * k, .07, .026, [800 * k, 1250 * k], null, .01);
      const t2 = t0 + .06;
      K.gur(t2, .28, 'highpass', 3300 * kh, 2500 * kh, .7, .08, .006, p, 1, bus);
      K.agiz(t2, 820 * k, 430 * k, .26, .04, [380 * k, 820 * k], null, .01);
      K.zil(K.NOTE(penta(kal > .5 ? 6 : 8)), t2 + .08, .014, .8, p, bus, false);
    },
    zincir(t, o, bus, p) { const n = Math.max(0, Math.floor(nOf(o, 0))); K.zil(K.NOTE(Math.min(98, penta(5 + n))), t, .022, .9, cl((n - 6) * .06, -.4, .4), bus, true); },
    kutu(t, o, bus, p) {       // müzik kutusunun kapağı açılır: tık + minik çan (ezgiyi MZ16.ezgi çalar)
      K.gur(t, .06, 'bandpass', 1800, 1200, 3, .02, .004, p, 0, bus);
      K.ksilofon(84, t + .05, .012, p, 'sedef', bus); K.zil(K.NOTE(96), t + .1, .008, 1, p, bus, true);
    },
    tada(t, o, bus, p) {       // "ta-da!": kısa ön vuruş, ardından açılan Do majör akor ve pırıltı
      K.tus(67, t, .036, .5, -.1, true, bus); K.tus(72, t, .026, .5, .1, true, bus);
      [72, 76, 79, 84].forEach((m, j) => { K.tus(m, t + .16 + j * .025, .04, 1.6, (j - 1.5) * .12, true, bus); });
      K.zil(K.NOTE(96), t + .22, .014, 1.6, 0, bus, true); K.arp(91, t + .3, .016, .3, 1.2, bus);
    },
    tak(t, o, bus, p) { K.ksilofon(notaOf(o, 2), t, .045, p, 'ahsap', bus); K.gur(t, .03, 'bandpass', 2600, 2000, 3, .045, .001, p, 0, bus); },
    bonk(t, o, bus, p) { boingAt(t, .25, 1.4, p, bus); K.ton(t, 'triangle', 620, 380, .12, .02, .002, p, 0, bus); },   // domates Bilbo'nun kafasından seker
    hav(t, o, bus, p) { vuf(t, 1, p, bus); if (o.kez === 2) vuf(t + .21, 1.07, p, bus); },
    damla(t, o, bus, p) { K.damla(1100 + 80 * nOf(o, 0), t, .04, p, bus); },
    su(t, o, bus, p) {         // sulama kabı: serpilen su + üç yükselen damla
      K.gur(t, .8, 'bandpass', 3000, 4500, 1, .018, .08, p, .2, bus);
      for (let i = 0; i < 3; i++) K.damla(900 + i * 220, t + .1 + i * .2, .03, p + (i - 1) * .15, bus);
    },
    cicek(t, o, bus, p) { K.ton(t, 'sine', 300, 600, .12, .03, .006, p, 0, bus); K.arp(notaOf(o, 2), t + .05, .034, p, 1.3, bus); K.zil(K.NOTE(notaOf(o, 2) + 12), t + .06, .01, 1, p, bus, true); },
    nota(t, o, bus, p) { const m = Number.isFinite(o.m) ? notaOf(o, 0) : tema(nOf(o, 0)); K.zil(K.NOTE(m + 12), t, .04, 1.4, p, bus, true); },
    yildiz(t, o, bus, p) {     // yıldız çıngırağı
      const m = notaOf(o, 5);
      K.zil(K.NOTE(m + 12), t, .04, 1.8, .2, bus, true); K.cam(K.NOTE(m + 24), t + .05, .016, 1.4, -.2, bus, true); K.zil(K.NOTE(m + 19), t + .1, .014, 1.2, 0, bus, true);
    },
    kalp(t, o, bus, p) { K.zil(K.NOTE(84), t, .022, 1.2, p, bus, true); K.zil(K.NOTE(88), t + .12, .02, 1.4, p, bus, true); K.tus(76, t + .12, .016, 1, p, false, bus); },
    vinn(t, o, bus, p) {       // kaşık kaydırağı "vınn": aşağı kayan yumuşak ıslık + hışırtı (1,8 sn)
      K.ton(t, 'sine', 1200, 480, 1.6, .024, .05, p, .15, bus);
      K.gur(t, 1.7, 'bandpass', 800, 2400, 1, .016, .3, p, 0, bus);
      for (let i = 0; i < 6; i++) K.arp(penta(11 - i), t + i * .22, .014, cl(.3 - i * .12, -.4, .4), .6, bus);
    },
    gicir(t, o, bus, p) { K.agiz(t, 380, 520, .3, .012, [900, 1800], null, .05); K.agiz(t + .32, 520, 420, .18, .009, [900, 1800], null, .03); },   // çit kapısı
    alkis(t, o, bus, p) {      // Babaanne alkışlar: üç yumuşak "şap"
      for (let i = 0; i < 3; i++) { K.gur(t + i * .16, .05, 'bandpass', 1500, 1200, 1.2, .04, .002, p, .1, bus); K.gur(t + i * .16, .03, 'highpass', 3500, 3500, .7, .012, .001, p, 0, bus); }
    },
    kopuk(t, o, bus, p) { K.ton(t, 'sine', 1700, 2300, .05, .026, .002, p, .1, bus); K.damla(1500, t + .02, .022, p, bus); },
    tuy(t, o, bus, p) { K.gur(t, .5, 'bandpass', 2500, 1500, .9, .014, .1, p, .2, bus); K.zil(K.NOTE(93), t + .1, .006, 1, p, bus, true); },
    kus(t, o, bus, p) { for (let i = 0; i < 3; i++) { const f = 2800 + i * 250; K.ton(t + i * .09, 'sine', f, f * 1.3, .06, .014, .005, p, .1, bus); } },
    kucul(t, o, bus, p) {      // küçülme: yukarıdan aşağı yağan pırıltı + inen yumuşak ıslık (büyülü, korkutmaz)
      for (let i = 0; i < 9; i++) K.zil(K.NOTE(penta(14 - i)), t + i * .075, .02, 1.1, cl((i - 4) * .1, -.4, .4), bus, true);
      K.ton(t, 'sine', 900, 300, 1.2, .018, .05, 0, .2, bus); K.gur(t, 1.2, 'bandpass', 3000, 900, 1, .012, .2, 0, .2, bus);
    },
    buyu(t, o, bus, p) {       // büyüme: aşağıdan yukarı pırıltı + açılan sıcak akor
      for (let i = 0; i < 9; i++) K.zil(K.NOTE(penta(3 + i)), t + i * .07, .02, 1.1, cl((i - 4) * .1, -.4, .4), bus, true);
      K.kabar([48, 60, 64, 67, 72], t + .5, .5, .5, 1.6, .028, bus, true);
      K.ton(t, 'sine', 300, 900, 1, .014, .1, 0, .2, bus);
    },
    senlik(t, o, bus, p) {     // bir iş bitti: yukarı giden müzik kutusu süslemesi
      [0, 2, 3, 4, 5].forEach((q, j) => K.zil(K.NOTE(penta(q) + 12), t + j * .11, .028, 1.3, (j - 2) * .12, bus, true));
      K.arp(penta(5), t + .55, .03, 0, 1.8, bus); K.arp(penta(2), t + .55, .024, 0, 1.8, bus);
    },
    parilti(t, o, bus, p) { [9, 8, 7, 6, 5, 4, 3].forEach((q, j) => K.zil(K.NOTE(penta(q) + 12), t + j * .09, .02, 1.6, (3 - j) * .1, bus, true)); },
    muah(t, o, bus, p) { K.ton(t, 'sine', 600, 1100, .08, .035, .004, p, 0, bus); K.gur(t, .05, 'bandpass', 2000, 2000, 2, .02, .002, p, 0, bus); K.zil(K.NOTE(88), t + .1, .016, 1, p, bus, true); },
    esne(t, o, bus, p) { K.agiz(t, 420, 230, .7, .012, [700, 1100], [500, 800], .15); },   // tencereler esner
    uyan(t, o, bus, p) {       // mutfak uyanır: yukarı açılan metal arpej, iki esneme, tıngırtı
      [60, 64, 67, 72, 76].forEach((m, j) => K.ksilofon(m, t + j * .1, .03, (j - 2) * .12, 'sedef', bus));
      SES.esne(t + .55, BOS, bus, -.2); SES.tingir(t + .9, BOS, bus, .2);
    },
    davul(t, o, bus, p) {      // kabak davulu cümlesi: düm-tek-tok · düm-düm-tek-TOK + çın
      [[0, 'dum'], [.18, 'tek'], [.36, 'tok'], [.6, 'dum'], [.72, 'dum'], [.9, 'tek'], [1.08, 'tok']].forEach(([dt, a]) => SES[a](t + dt, BOS, bus, p));
      SES.cin(t + 1.15, { n: 5 }, bus, p);
    },
    tencere(t, o, bus, p) { tencere(K.NOTE(notaOf(o, 0) - 24), t, .06, p, bus); kasikTik(t, .02, p, bus); },
    kapak(t, o, bus, p) { const m = notaOf(o, 2); K.cam(K.NOTE(m + 12), t, .03, .9, p, bus, true); K.ksilofon(m, t, .02, p, 'sedef', bus); },
    cekmece(t, o, bus, p) { K.gur(t, .18, 'bandpass', 600, 900, 1.5, .02, .02, p, 0, bus); K.ksilofon(60, t + .16, .03, p, 'ahsap', bus); K.ksilofon(64, t + .26, .026, p, 'ahsap', bus); },
    tikir(t, o, bus, p) {      // örgü şişleri "tık-tık"
      for (const [dt, f, v] of [[0, 2300, .06], [.085, 2650, .05]]) { K.gur(t + dt, .035, 'bandpass', f, f, 6, v, .001, p, 0, bus); K.ton(t + dt, 'triangle', 1800, 1750, .04, v * .5, .001, p, 0, bus); }
    },
    ip(t, o, bus, p) { const m = notaOf(o, 2); K.arp(m, t, .036, p, 1.1, bus); K.ton(t, 'sine', K.NOTE(m - 12), K.NOTE(m - 12), .35, .012, .01, p, 0, bus); },
    mandal(t, o, bus, p) { K.gur(t, .02, 'bandpass', 2600, 2600, 4, .02, .001, p, 0, bus); K.ksilofon(notaOf(o, 2), t, .036, p, 'ahsap', bus); },
    kavanoz(t, o, bus, p) { NOTA_TUR.kavanoz(notaOf(o, 0), t, p, bus); },
    bal(t, o, bus, p) { K.damla(480, t, .04, p, bus); K.zil(K.NOTE(88), t + .25, .016, 1.4, p, bus, true); K.zil(K.NOTE(91), t + .37, .012, 1.4, p, bus, true); },
    tirr(t, o, bus, p) { for (let i = 0; i < 7; i++) K.arp(penta(12 - i), t + i * .045, .02 - i * .0015, cl(p + .3 - i * .1, -.5, .5), .7, bus); K.ton(t, 'sine', 1500, 560, .36, .011, .01, p, .1, bus); },
    oop(t, o, bus, p) { K.ton(t, 'sine', 500, 800, .1, .028, .004, p, 0, bus); K.ton(t + .1, 'sine', 700, 1100, .1, .024, .004, p, 0, bus); },   // şaşırma "üp!"
    silke(t, o, bus, p) { for (let i = 0; i < 5; i++) K.gur(t + i * .05, .045, 'lowpass', 1100, 700, .7, .03 * (1 - i * .12), .004, p, 0, bus); },   // Bilbo silkelenir
    yuvarla(t, o, bus, p) { K.gur(t, .45, 'lowpass', 520, 380, .7, .03, .06, p, 0, bus); K.arp(penta(3), t + .3, .014, p, .6, bus); },
    malzeme(t, o, bus, p) {    // malzeme sepete uçar: malzemeye özgü kısa yukarı motif (müzik kutusu + parlak piyano)
      const L = MALZ_MOTIF[o.ad] || [72, 79, 84];
      L.forEach((m, j) => { const at = t + j * .085, sonu = j === L.length - 1; K.tus(m, at, .032, sonu ? 1.4 : .6, (j - 1.5) * .1, true, bus); K.zil(K.NOTE(m + 12), at, .015, sonu ? 1.4 : .8, (j - 1.5) * .1, bus, true); });
    },
    sepet(t, o, bus, p) { K.arp(notaOf(o, 0), t, .028, p, .8, bus); K.gur(t, .06, 'lowpass', 900, 400, .8, .02, .003, p, 0, bus); },   // sepete konar: yumuşak hasır "tıp" + nota
  };
  // Ezgi notası çalgıları (nota(i), ezgi())
  const NOTA_TUR = {
    mandal(m, t, p, bus) { K.ksilofon(m, t, .042, p, 'ahsap', bus); K.gur(t, .02, 'bandpass', 2600, 2600, 4, .02, .001, p, 0, bus); },
    kapak(m, t, p, bus) { K.ksilofon(m, t, .036, p, 'sedef', bus); K.cam(K.NOTE(m + 12), t, .016, .8, -p, bus, true); },
    ip(m, t, p, bus) { K.arp(m, t, .04, p, 1.1, bus); K.ton(t, 'sine', K.NOTE(m - 12), K.NOTE(m - 12), .35, .012, .01, p, 0, bus); },
    kutu(m, t, p, bus) { K.zil(K.NOTE(m + 12), t, .045, 1.5, p, bus, true); },
    kavanoz(m, t, p, bus) { K.cam(K.NOTE(m + 12), t, .034, 1.4, p, bus, true); K.zil(K.NOTE(m + 24), t + .006, .009, .7, p, bus, false); K.ton(t, 'sine', K.NOTE(m), K.NOTE(m), .22, .016, .004, p, 0, bus); },
    koro(m, t, p, bus) { K.ksilofon(m, t, .04, .15, 'sedef', bus); K.ksilofon(terzAlt(m), t, .022, -.15, 'sedef', bus); },
  };
  // Ezgi cümlesinde ölçü başı eşliği
  const CUMLE_BAS = {
    kutu(ch, t, bus) { K.zil(K.NOTE(ch.r + 24), t, .02, 1.8, -.1, bus, false); K.zil(K.NOTE(ch.n[2] + 12), t, .012, 1.4, .1, bus, false); },
    koro(ch, t, bus) { tencere(K.NOTE(ch.r + 24), t, .045, -.1, bus); tencere(K.NOTE(ch.r + 31), t + 4 * CUMLE_E, .035, .1, bus); },
    kavanoz(ch, t, bus) { K.ton(t, 'sine', K.NOTE(ch.r + 24), K.NOTE(ch.r + 24), .6, .02, .01, 0, .1, bus); },
    mandal(ch, t, bus) { K.ksilofon(ch.r + 24, t, .03, -.1, 'ahsap', bus); },
    ip(ch, t, bus) { K.arp(ch.r + 24, t, .026, -.1, 1.4, bus); },
  };

  // gec: kaç sn sonra; bekleme o ana göre işler. Dönüş: ad tanımlı mı.
  function calT(ad, o, gec) {
    const f = SES[ad]; if (!f) return false;
    try {
      if (!K || !K.ac || !K.calabilir()) return true;
      o = normal(o);
      const t0 = K.zaman(), t = t0 + (gec || 0);
      const key = NOTALI[ad] ? ad + (Number.isFinite(o.m) ? 'm' + Math.round(o.m) : Math.floor(nOf(o, 0))) : ad;
      if (t - (cd[key] ?? -100) < (ARA[ad] ?? ARA_VARSAYILAN)) return true;
      cd[key] = t;
      kis(t0, ODAK_KIS, (gec || 0) + ODAK_SN);
      f(t, o, K.sfxG, panX(o));
    } catch (e) { hata(ad, e); /* ses asla oyunu durdurmasın */ }
    return true;
  }
  function cal(ad, o) { return calT(ad, o, 0); }
  // Dışarıdan doğrudan çağrı: MZ16.sfx('pof', {x}) ya da AU.sfx('k16Pof', o)
  function sfx(ad, o) {
    if (typeof ad !== 'string' || !ad) return false;
    let a = /^k16[A-Z]/.test(ad) ? ad[3].toLowerCase() + ad.slice(4) : ad;
    a = ESAD[a] || a;
    say(a);
    if (a === 'ezgi' || a === 'koro') { ezgi(a === 'koro' ? { tur: 'koro' } : o); return true; }
    if (!SES[a]) { bilinmeyen[a] = (bilinmeyen[a] || 0) + 1; return false; }
    if (K && K.ac) sonDogrudan = K.zaman();
    return calT(a, o, 0);
  }
  // Olay sesi: bir sonraki karede çalar; sahibi aynı anda kendisi bir ses çaldıysa çalmaz
  function olaySes(ad, o, gec) {
    say('olay:' + ad);
    if (!K || !K.ac || !SES[ad]) return;
    if (BEKLEYEN.length >= BEKLEYEN_EN) BEKLEYEN.shift();
    BEKLEYEN.push({ ad, o: normal(o), gec: gec || 0, t: K.zaman() });
  }
  function olaylariBosalt() {
    if (!BEKLEYEN.length) return;
    for (const b of BEKLEYEN) if (sonDogrudan < b.t - OLAY_PAY) calT(b.ad, b.o, b.gec);
    BEKLEYEN.length = 0;
  }

  // ───────── ezgi notası ve cümlesi ─────────
  function bolgeTuru() {
    const b = pVar() ? MUTFAK16.bolge(P.x) : '';
    return b === 'balkon' ? 'mandal' : b === 'canli' ? 'kapak' : b === 'salon' ? 'ip' : b === 'kiler' ? 'kavanoz' : 'kutu';
  }
  function sarkiIzle(k) {
    const z = zaman();
    dizi = k === sonNotaI + 1 && z - sonNotaZ < SARKI_PENCERE ? dizi + 1 : 1;
    sonNotaI = k; sonNotaZ = z;
    if (dizi >= SARKI_DIZI && !sarkiDendi) sarkiBekle = true;
  }
  function sarkiBak() {
    if (!sarkiBekle || sarkiDendi || zaman() - sonNotaZ < SARKI_SUS || (pVar() && P.ucus)) return;
    sarkiDendi = true; sarkiBekle = false;
    MUTFAK16.soyle('p_mt_sarki');
  }
  function nota(i, o) {
    o = normal(o);
    const k = Number.isFinite(+i) ? Math.floor(+i) : 0;
    const tur = NOTA_TUR[o.tur] && o.tur !== 'koro' ? o.tur : bolgeTuru();
    const m = tur === 'kavanoz' ? penta(k) : tema(k);
    say('nota:' + tur);
    if (tur !== 'kavanoz') sarkiIzle(k);
    if (!K || !K.ac || !K.calabilir()) return m;
    try {
      const t0 = K.zaman(), t = Math.max(t0, notaT + NOTA_ARA);
      if (t - t0 > .6) return m;                      // çok birikirse fazlası atlanır (ses yığılmasın)
      notaT = t;
      kis(t0, NOTA_KIS, t - t0 + NOTA_SN);
      NOTA_TUR[tur](m, t, panX(o), K.sfxG);
    } catch (e) { hata('nota', e); }
    return m;
  }
  function ezgi(o) {
    o = normal(o);
    const tur = CUMLE_BAS[o.tur] ? o.tur : 'kutu';
    let sure = 0; for (const b of CUMLE) sure += 8 * CUMLE_E;
    say('ezgi:' + tur);
    if (tur === 'kutu' && !sarkiDendi) { sarkiBekle = true; sonNotaZ = zaman() + sure; }
    if (!K || !K.ac || !K.calabilir()) return sure;
    try {
      const t0 = K.zaman() + .05, bus = K.sfxG, cal1 = NOTA_TUR[tur];
      CUMLE.forEach((bi, b) => {
        const tb = t0 + b * 8 * CUMLE_E;
        CUMLE_BAS[tur](AK[PROG[bi][0]], tb, bus);
        for (const [pos, m] of MEL4[bi]) cal1(m, tb + pos * CUMLE_E, cl((m - 76) * .02, -.2, .2), bus);
      });
      notaT = t0 + sure;
      kis(K.zaman(), CUMLE_KIS, sure + .5);
    } catch (e) { hata('ezgi', e); }
    return sure;
  }

  // ───────── tezgâh ve kaşık (mevcut arayüz) ─────────
  const KASIK_NOTA = [72, 76, 79];
  function hamurOrani() { const s = window.MutfakOyun16 && MutfakOyun16.durum; return s ? cl(Math.max(+s.yogurma || 0, +s.acma || 0), 0, 1) : .3; }
  function dokun(tur, n) {
    say('dokun:' + tur);
    if (!K || !K.ac || !K.calabilir()) return;
    try {
      const t = K.zaman(), i = Math.floor(Math.abs(Number(n) || 0));
      if (tur === 'hamur') { if (t - sonHamur < HAMUR_ARA) return; sonHamur = t; cal('vicik', { h: hamurOrani() }); return; }
      if (t - sonDokun < DOKUN_ARA) return;
      sonDokun = t;
      const bus = K.sfxG;
      if (tur === 'kasik' || tur === 'sofra') {
        const f = K.NOTE(KASIK_NOTA[i % 3] + 12);
        K.ton(t, 'sine', f, f * .995, .165, .07, .003, -.12 + (i % 3) * .12, .1, bus);
        K.ton(t + .001, 'sine', f * 2.64, f * 2.52, .064, .018, .002, 0, .08, bus);
      } else if (tur === 'pisi') {
        K.gur(t, .24, 'bandpass', 1800, 2600, 1.5, .029, .015, 0, .08, bus);
        K.arp(KASIK_NOTA[i % 3], t + .09, .045, 0, .8, bus);
      } else if (tur === 'kofte') {      // köfte tabağa konar: yumuşak "pat" + do-mi-sol; üçüncüde köfteler dans eder
        K.ton(t, 'sine', 248, 104, .115, .07, .009, 0, .04, bus);
        K.arp(penta([0, 2, 3][(Math.max(1, i) - 1) % 3] + 5), t + .05, .03, 0, .9, bus);
        if (i >= 3) for (let j = 0; j < 6; j++) K.arp(penta([0, 2, 3][j % 3] + 5 + (j >= 3 ? 1 : 0)), t + .35 + j * .2, .022, j % 2 ? .25 : -.25, .6, bus);
      } else {
        K.ton(t, 'sine', 248, 104, .115, .075, .009, 0, .04, bus);
        K.gur(t, .07, 'lowpass', 570, 330, .8, .044, .005, 0, .03, bus);
      }
      kis(t, ODAK_KIS, ODAK_SN);
    } catch (e) { hata('dokun', e); }
  }

  // ───────── olaylar ─────────
  const TEPKI_SES = { alkis: 'alkis', havla: 'hav', hapsir: 'hapsu', kahkaha: 'kikir', sasir: 'oop', opucuk: 'muah', silkelen: 'silke', yakala: 'pit', esne: 'esne', or: 'tikir' };
  const HAPSU_KALIN = { ba: .55, bi: .3, fe: 0 };
  if (typeof OLAY !== 'undefined' && OLAY.on) {
    const on = (ad, fn) => OLAY.on(ad, e => { try { fn(e || BOS); } catch (x) { hata(ad, x); } });
    on('bolum16Basla', () => { havucZ = corapZ = -99; cekSay = 0; dizi = 0; sarkiBekle = false; });
    on('mt16Kucul', () => cal('kucul'));
    on('mt16Buyu', () => cal('buyu'));
    on('mt16Malzeme', e => {
      cal('malzeme', { ad: e.ad });
      const M = typeof V16 !== 'undefined' && V16.malz;
      if (M && M.maydanoz && M.domates && M.yumurta && M.un) calT('senlik', null, .45);   // tarif kartı doldu
    });
    on('mt16Sepet', () => cal('sepet', { n: typeof V16 !== 'undefined' && V16.sepet ? V16.sepet.length % 10 : 0, x: pVar() ? P.x - 100 : undefined }));
    on('mt16Zipla', e => olaySes('boing', { g: cl(((+e.guc || 900) - 700) / 400, 0, 1), x: e.o && e.o.x }));
    on('mt16Havuc', e => {
      const a = e.asama;
      if (a === 'bas') { havucZ = zaman(); cekSay = 0; }
      else if (a === 'cek') { havucZ = zaman(); cekSay++; olaySes('cek', { n: cekSay }); }
      else if (a === 'pat') { havucZ = zaman(); olaySes('pat'); }
      else if (a === 'bitti') { havucZ = -99; cekSay = 0; }
    });
    on('mt16Corap', e => {
      const a = e.asama;
      if (a === 'bin') { corapZ = zaman(); olaySes('vuu', { g: .4 }); }
      else if (a === 'kalk') corapZ = zaman();
      else if (a === 'bitti') { corapZ = -99; olaySes('pof', { buyuk: true }); olaySes('kikir', { n: 2 }, .3); }
    });
    on('mt16Kaydir', () => olaySes('vinn'));
    on('mt16Onluk', () => olaySes('tada'));
    on('mt16Bere', () => { olaySes('pof', { n: 4 }); olaySes('kikir', { n: 1 }, .25); });
    on('mt16Patik', () => olaySes('cin', { n: 6 }));
    on('mt16Tepki', e => {
      const ad = TEPKI_SES[e.ne]; if (!ad) return;
      olaySes(ad, ad === 'hapsu' ? { n: HAPSU_KALIN[e.kim] ?? .3 } : ad === 'hav' ? { kez: 1 } : null);
    });
    on('mt16Dokun', e => {
      if (e.ad === 'babaanne') nota(babaNota++, { tur: 'kutu' });   // Babaanne'ye dokundukça ezgisi nota nota çalar
      else if (e.ad === 'bilbo') olaySes('hav', { kez: 1 });
    });
    on('mutfakIs16', e => {
      dokun(e.tur, e.adim);
      if (e.pisir) cal('tis');
      if (e.bitti) calT('senlik', null, .3);
    });
  }
  // Her kare (eşlikçi adımından sonra): bekleyen olay sesleri ve p_mt_sarki
  MUTFAK16.sonra(() => { olaylariBosalt(); sarkiBak(); });

  window.MZ16 = {
    bagla, cubuk, karisim, dokun, sfx, nota, ezgi, tema, penta,
    get temaUz() { return TEMA.length; },
    birak() { if (typeof DURUM === 'undefined' || DURUM !== 'oyun') son = true; },
    get bitti() { return son && !(typeof DURUM !== 'undefined' && DURUM === 'oyun'); },
    get durum() {
      const w = {}; for (const e of EVRELER) if (W[e] > .005) w[e] = +W[e].toFixed(2);
      return { evre: baskin, w, bar, bpm: +sonBpm.toFixed(1), olcu: C.n8, ozel: C.ozel, faz: C.faz, kisik: K && K.ac ? K.zaman() < kisSon : false,
               hata: hataSay, sonHata, istek: Object.assign({}, istek), bilinmeyen: Object.keys(bilinmeyen), sarki: sarkiDendi, bagli: !!K };
    },
    get adlar() { return Object.keys(SES); },
    _test(v) { dTest = v || null; },
  };
})();
