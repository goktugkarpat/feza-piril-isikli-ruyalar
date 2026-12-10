/* esler16.js — Babaannemin Mutfağı (Bölüm 16): eşlikçiler Babaanne ve Bilbo, Pırıl'ın yeri. Sahibi: b16-esler.
   Sözleşme: src/BOLUM16.md §2.4 (sıra), §8 (karakterler), §10.3 (API).

   Ne yapar:
   1) Takip: soldan sağa Babaanne → Feza → Bilbo sırası HİÇ bozulmaz. Babaanne Feza'nın 100 (en az 85) birim solunda, Bilbo
      85 (en az 75) birim sağında yürür; Babaanne ≤ 260, Bilbo ≤ 320 birim/sn. Yürüme fazı kat edilen yoldan (Babaanne adımı 64,
      Bilbo 30, koşuda 62). Feza geri yürürse Babaanne gerçek dönüşle (don 0 → 1, .45 sn, yonEski) döner ve aynı yöne yürüyerek
      önünden çekilir; Bilbo yw ile, önden görünüşten geçerek döner. Aralık daralırsa ışınlanmadan, hızlı adımlarla açılırlar.
   2) Zemin: yalnız katı yüzeyler (MUTFAK16.Z). Raflar ve cisimler eşlikçiler için yoktur; Feza raftayken onlar yerde, aynı x
      sırasıyla yürür. Basamakta Bilbo hoplar ('zipla' + küçük yay, inişte ezilir), Babaanne inerken 'yuru_in' ile dikkatli yürür.
   3) Kendiliğinden canlılık: Feza durunca Babaanne ona dönüp gülümser, el sallar, sepetini gösterir, örer; Bilbo dönüp oturur,
      kaşınır, esner, sonunda uzanır. Feza ağır ağır yürürken Bilbo ara sıra önden koşup koklar ya da durup geri bakar. Sepete
      malzeme girince sepet hoplar, Babaanne sevinir, Bilbo döner. Feza zıplatıcıyla uçunca Bilbo havlar, Babaanne alkışlar.
   4) Devral/bırak: bir durak karakteri devralınca git/koy/bak/poz komutlarıyla yönetir. Sıra kuralı yine geçerlidir
      (devral seçeneği serbest:true hariç). cizme:true ise o karakteri ESLER çizmez; sahip babaanne15Ciz/bilbo15Ciz ile kendisi
      çizer, süsleri için ESLER16.susleriCiz'i çağırabilir. birak() sonrası karakter bulunduğu yerden yürüyerek takibe döner.
   5) Çizim: babaanne15Ciz (o.mutfak, o.sepet=false) + ESLER'in hasır kahvaltı sepeti (sarkaç gibi sallanır, V16.sepet'e göre
      görünür biçimde dolar), bilbo15Ciz, üstlerindeki süsler (sus/susCiz) ve tarif kartı balonu (kart). Sepet, kart ve malzeme
      resimleri önbellek tuvallerinden çizilir; karede gradyan, gölge bulanıklığı ve yeni nesne yok.
   6) Pırıl: motorun stepDragon'u sarılır (piril.js değişmez; yerlesim15 kalıbı). Serbestken dinlenme yeri Feza'nın ön üstü
      (x+40, y−110); Babaanne'nin ve Bilbo'nun başına, Feza'nın yüzüne ve MutfakOyun16.yasakKutu()'ya girmez. Serbest değilken
      (taşıma, kurtarma, yol gösterme, uçuş) karışılmaz; kaydırma yumuşakça söner (ışınlanma yok).
   7) Denetim: kimse zıplama düğmesinin ekran kutusunda durmamalı; ihlal console.warn('esler16 dugme', kim) ile bildirilir
      (en çok 5 sn'de bir). Babaanne düğmeye değiyorsa en az aralığa (85) yaklaşarak düğmeden uzaklaşmaya çalışır.

   API (window.ESLER16):
     sifirla(x) · ba, bi ({x, y, yon, poz}; salt okunur) · devral(sahip, {kim:'ba'|'bi'|'ikisi', cizme, serbest}) → true ·
     birak(sahip) (sahip verilmezse hepsi) · git(kim, x, {hiz}) (hiz ≥ 5000 ya da Infinity: anında) · koy(kim, x, y) (anında; y yoksa
     zemin; hız sıfırlanır, yön değişmez) · bak(kim, yon) · poz(kim, ad, sn, o) (sn yoksa kalıcı) · tepki(kim, ne, sn, o) ·
     sus(kim, ad, deger) · susCiz(ad, fn) · susleriCiz(kim, x, y, yon, tm) · sepetNoktasi() → {x, y} · bilboNokta() →
     {basX, basY, sirtX, sirtY, agizX, agizY, yon} (bas = başın tepesi) · kart(goster, sn) · aralik {ba, bi} · cizerMi: true
     o (poz/tepki, isteğe bağlı): {ifade, yelekRenk, orguRenk, bak, u, agiz, yumakRenk}
   Ad eşlemeleri (babaanne15/bilbo15'te olmayan ad için yedek):
     Babaanne: kahkaha → eli ağzında güler (mutlu + 6 Hz sarsıntı; B15 'kahkaha' ifadesi açarsa o kullanılır) · tat → mutfak_sun
     + mutlu · cek → mutfak_sun · otur → otur_saril · goster ve sepet → sepeti kaldırıp gösterir (o.yelekRenk verilirse örgüyü
     gösterir) · kirp → göz kırpar · mutlu, gulum, sevgi → yalnız yüz ifadesi (yürüyüş sürer).
     Bilbo: hapsu → hapsir · sevin → don · oyna → kovala · ulu → havla · bak_geri → durup Feza'ya bakar.
   susCiz çizer imzası: fn(c, x, y, yon, tm, deger, kim); (x, y) başın tepesi (dünya). sus(kim, ad, sayı) = saniye (yalnız civciv
     için adet), true = kalıcı, false = kaldır. Kayıtlı çizer yoksa un, saman, hapsu, bere, corap, civciv için sade yedek çizim
     kullanılır; Bilbo'nun 'yumak' süsü bilbo15Ciz'in o.agiz='yumak' çizimiyle (deger renk olabilir) gösterilir.
   SES16: p_mt_babaanne_dokun = "Babaanne sana gülümsüyor!"
   SES16: p_mt_bilbo_dokun = "Bilbo çok sevindi, kuyruğunu sallıyor!" */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16;

  // ── sıra ve aralık (§2.4, §8) ──
  const ARA_BA = 100, ARA_BI = 85;          // tercih edilen uzaklık (Feza'ya)
  const EN_AZ_BA = 85, EN_AZ_BI = 75;       // sıra kuralı
  const SERT_BA = 81, SERT_BI = 71;         // son sınır: hiçbir karede bunun içine girilmez
  const ACIL_HIZ = 480;                     // aralık daralınca geri açılma hızı (ışınlanmadan)
  const ONDE_BA = .08, ONDE_BI = .16;       // Feza hızlandıkça aralık biraz açılır (birim / (birim/sn))
  const ONGORU = .15;                       // Feza üstüne gelirken önden çekilme payı (sn)
  // ── hareket ──
  const HIZ_BA = 260, HIZ_BI = 320, GIT_HIZ = 200, ANINDA = 5000;
  const YAY = 3.2, YAKALA = 170;            // kritik sönümlü takip yayı ve yetişme hızı payı
  const IVME = 900, IVME_ACIL = 1700;
  const ADIM_BA = 64, ADIM_BI = 30, ADIM_BI_KOS = 62;
  const BI_YURU_F = 7, BI_KOS_F = 13;      // bilbo15Ciz'in zaman tabanlı adım frekansı (rad/sn): yürüyüş, koşu
  const KOS_UST = 85, KOS_ALT = 65;         // Bilbo koşuya geçer / yürüyüşe döner (histerezis)
  const DONUS_SN = .45, DONUS_BEKLE = .3;   // Babaanne'nin gerçek dönüşü ve iki dönüş arası en az süre
  const BI_DONUS = 9;                       // Bilbo'nun bakış yayı (yw)
  const SAHNE_ATLAMA = 1000, KARE_ATLAMA = 120;   // büyük sıçrama: sahne/test atlaması (yeniden kur) · tek kare: hız sayılmaz
  const FEZA_HAREKET = 35;                  // Feza bundan hızlıysa "yürüyor"
  // ── basamak ──
  const ZIP_ESIK = 18, ZIP_SN = .34, ZIP_YAY = 9, ZIP_BAK = 22, EZIL_SN = .22, IN_ESIK = 4.5;
  const HOP_SN = .46, HOP_YAY = 16;         // Bilbo'nun 'zipla' tepkisi: yerinde sevinç hoplaması
  const DANS_W = 2 * Math.PI * 1.6, DANS_X = 4, DANS_Y = 2.2;   // Babaanne'nin 'dans' tepkisi: Feza'dan uzağa iki küçük yan adım
  // ── canlılık ──
  const BA_BOS_ILK = 2.4;                   // Feza durunca önce gülümseyerek bakar, sonra döngü
  const BA_BOS = [['dur', 3, 'gulum'], ['el_salla', 1.5, 'mutlu'], ['dur', 3.5, ''], ['mutfak_sun', 1.6, 'mutlu'], ['dur', 3, 'gulum'], ['or', 4.5, '']];
  const BI_OTUR_ILK = 1.2, BI_YAT = 18, BI_UYU = 34;
  const BI_BOS = [['otur', 3], ['kasin', 1.6], ['otur', 3.5], ['esne', 1.6]];
  const BOS_TOPLAM = L => L.reduce((s, a) => s + a[1], 0), BA_BOS_T = BOS_TOPLAM(BA_BOS), BI_BOS_T = BOS_TOPLAM(BI_BOS);
  const ILERI_ARA = 175, ILERI_SN = 1.4, EK_ARA = 7, EK_RASTGELE = 5;   // Bilbo önden koşup koklar / geri bakar
  const BA_DOKUN = [['el_salla', 1.5], ['sepet', 1.7], ['opucuk', 2], ['kirp', 1.1]];
  const BI_DOKUN = [['havla', 1.2], ['don', 1.1], ['karin', 1.8], ['pati', 1.6], ['silkelen', 1]];
  const TEPKI_SN = 1.2, KART_SN = 3, KART_DOLUM = 1.4, ZIPLA_ARA = 8;
  // ── çizim ──
  const BA_OLCEK = .98, BA_Y = -6, BI_OLCEK = 1, BA_BOY = 124, BI_FAZ = .7;
  const BA_YARI = 20, BI_YARI = 34, BI_BOY = 56, DUGME_PAY = 4;   // gövde kutuları (düğme denetimi) ve düğmeden pay
  const SARS_W = 2 * Math.PI * 6;           // kahkaha: 6 Hz omuz sarsıntısı
  const KONTUR = '#5a3d34', RK = 3;         // sıcak kahve kontur · önbellek tuvali çözünürlüğü (birim başına piksel)
  const SEPET_IP = 14, SARKAC_K = 50, SARKAC_D = 3.5, SARKAC_L = 22;   // sepet sapı boyu, sarkaç yayı, sönüm, kol boyu
  const KART_OLCEK = 1.15, KART_X = [-37.5, -12.5, 12.5, 37.5], KART_MALZ = ['maydanoz', 'domates', 'yumurta', 'un'];
  const PI2 = Math.PI * 2;

  // babaanne15 / bilbo15 pozları; B15 yenilerini babaanne15Ciz.pozlar / .ifadeler ile açarsa onlar da kullanılır
  const BA_POZ = new Set('dur yuru yuru_in el_salla isaret or otur_or alkis saril ort sasir sepette goster otur_saril opucuk yumak_goster mutfak_yogur mutfak_cevir mutfak_sun'.split(' '));
  const BI_POZ = new Set('dur yuru kos otur yat zipla kokla havla uyu sepette kay yakala silkelen don hapsir karin pati kasin esne kovala otur_in kalk yat_in yat_kalk'.split(' '));
  const BA_OTURAN = { otur_or: 1, otur_saril: 1, otur: 1, saril: 1, ort: 1 };
  const BI_YURUR = { yuru: 1, kos: 1, zipla: 1 };
  const BI_OTURAN = { otur: 1, pati: 1, kasin: 1, esne: 1, sepette: 1 }, BI_YATAN = { yat: 1, uyu: 1, kay: 1, karin: 1 };
  const BI_ESLE = { hapsu: 'hapsir', sevin: 'don', oyna: 'kovala', ulu: 'havla', bak_geri: 'dur', kuyruk: 'dur' };
  const baVar = ad => { const L = window.babaanne15Ciz && babaanne15Ciz.pozlar; return BA_POZ.has(ad) || !!(L && L[ad]); };
  const ifadeVar = ad => { const L = window.babaanne15Ciz && babaanne15Ciz.ifadeler; return !!(L && L[ad]); };
  const biVar = ad => { const L = window.bilbo15Ciz && bilbo15Ciz.pozlar; return BI_POZ.has(ad) || !!(L && L[ad]); };
  const biAile = p => BI_OTURAN[p] ? 1 : BI_YATAN[p] ? 2 : 0;
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('esler16.' + ad, e); else console.error(e); }
  function cizimSifirla() { g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }

  // ── durum ──
  const yeniKarakter = (x, yon) => ({ x, y: 720, yon, poz: 'dur', v: 0, faz: 0, bosT: 0, t: 0 });
  const BA = Object.assign(yeniKarakter(P.x - ARA_BA, 1), { don: 1, yonEski: 1, yonBekle: 0, pozB: 'dur', gecis: 1, gecisSure: .34, pozT: 0,
    yuruK: 0, yuruKB: 0, inK: 0, ifade: '', sars: false, kirp: false, dans: false, bak: 0, o: null });
  const BI = Object.assign(yeniKarakter(P.x + ARA_BI, 1), { faz: BI_FAZ, yw: 1, ywV: 0, kos: false, yuruyor: false, adim: 0, durT: 0, zip: 0, zipT: 0, zipY0: 720,
    ezT: 0, zipYay: ZIP_YAY, zipSn: ZIP_SN, gPoz: 'dur', gecSure: 0, gecTop: 0, gecTur: '', gecHedef: '', pozBas: 0, ileri: 0, ekT: EK_ARA, ekSira: 0, ekTur: '', o: null });
  const yeniCoz = () => ({ poz: '', ifade: '', sars: false, kirp: false, dans: false, feza: true, o: null });
  const yeniDurum = () => ({ sahip: null, cizme: false, serbest: false, gitX: NaN, gitHiz: GIT_HIZ, yOzel: NaN, bakYon: 0, bekle: 0,
    pozAd: null, pozSure: 0, p: yeniCoz(), tepkiAd: null, tepkiSure: 0, t: yeniCoz() });
  const DR = { ba: yeniDurum(), bi: yeniDurum() };
  const KIM_IKI = ['ba', 'bi'], KIM_BA = ['ba'], KIM_BI = ['bi'], KIM_YOK = [];
  const kimler = kim => kim === 'ikisi' || kim === undefined ? KIM_IKI : kim === 'ba' ? KIM_BA : kim === 'bi' ? KIM_BI : KIM_YOK;
  const SUS = { ba: [], bi: [], fe: [] }, SUS_CIZ = {};
  const FZ = { x: NaN, v: 0 };
  const SEP = { hx: 0, hy: 0, rx: 0, ry: 0, vx: 0, th: 0, w: 0, tm: -1, hop: 0, sayi: -1, var: {}, x: 0, y: 0, hazir: false };
  const KART = { bas: -9, bitis: -9, dolu: [-1, -1, -1, -1], bekle: [-1, -1, -1, -1] };
  const NOKTA = { basX: 0, basY: 0, sirtX: 0, sirtY: 0, agizX: 0, agizY: 0, yon: 1 };
  const DG = { rect: null, rectT: 9, ihlal: { ba: false, bi: false }, son: { ba: -99, bi: -99 }, yan: { ba: 0, bi: 0 } }, DK = { x0: 0, x1: 0, y0: 0, y1: 0 };
  let baDokunSira = 0, biDokunSira = 0, ziplaSon = -99, dokunduBa = false, dokunduBi = false, susKalan = 0;

  // ══════════════ API ══════════════
  function sifirla(x) {
    if (!Number.isFinite(x)) x = P.x;
    BA.x = x - ARA_BA; BI.x = x + ARA_BI; BA.v = BI.v = 0; BA.y = M.Z(BA.x); BI.y = M.Z(BI.x);
    BA.yon = BA.yonEski = BI.yon = 1; BI.yw = 1; BI.ywV = 0; BA.don = 1; BA.yonBekle = 0;
    BA.poz = BA.pozB = 'dur'; BA.gecis = 1; BA.bosT = BI.bosT = 0; BI.zip = 0; BI.ileri = 0; BI.gPoz = BI.poz = 'dur'; BI.gecSure = 0;
    FZ.x = P.x; FZ.v = 0; SEP.hazir = false;
    for (const k of KIM_IKI) { const d = DR[k]; d.tepkiAd = null; d.tepkiSure = 0; }
  }
  function devral(sahip, o) {
    for (const k of kimler(o && o.kim)) {
      const d = DR[k]; d.sahip = sahip || true; d.cizme = !!(o && o.cizme); d.serbest = !!(o && o.serbest);
      d.gitX = NaN; d.yOzel = NaN; d.pozAd = null; d.bakYon = 0; d.tepkiAd = null; d.tepkiSure = 0;
    }
    return true;
  }
  function birak(sahip) {
    for (const k of KIM_IKI) {
      const d = DR[k]; if (!d.sahip || (sahip && d.sahip !== sahip)) continue;
      d.sahip = null; d.cizme = d.serbest = false; d.gitX = d.yOzel = NaN; d.pozAd = null; d.bakYon = 0; d.bekle = .4;
    }
  }
  function koy(kim, x, y) {
    if (!Number.isFinite(x)) return;
    for (const k of kimler(kim)) {
      const K = k === 'ba' ? BA : BI, d = DR[k];
      K.x = x; K.v = 0; d.gitX = x; d.yOzel = Number.isFinite(y) ? y : NaN; K.y = Number.isFinite(y) ? y : M.Z(x);
      if (k === 'bi') BI.zip = 0;
    }
  }
  function git(kim, x, o) {
    if (!Number.isFinite(x)) return;
    const hiz = o && o.hiz > 0 ? o.hiz : GIT_HIZ;
    if (hiz >= ANINDA) { koy(kim, x, o && o.y); return; }
    for (const k of kimler(kim)) { DR[k].gitX = x; DR[k].gitHiz = hiz; DR[k].yOzel = NaN; }
  }
  function bak(kim, yon) { for (const k of kimler(kim)) DR[k].bakYon = yon < 0 ? -1 : yon > 0 ? 1 : 0; }
  // Ad → gerçek poz ve ifade (olmayan poz için en yakın yedek; §10.3)
  function cozBa(ne, o, h) {
    h.poz = ''; h.ifade = (o && o.ifade) || ''; h.sars = false; h.kirp = false; h.dans = false; h.o = o || null; h.feza = true;
    if (ne === 'kahkaha') { if (ifadeVar('kahkaha')) { h.ifade = 'kahkaha'; } else { h.poz = 'sasir'; h.ifade = 'mutlu'; h.sars = true; } }
    else if (ne === 'mutlu' || ne === 'gulum' || ne === 'sevgi') h.ifade = ne;
    else if (ne === 'tat') { if (baVar('tat')) h.poz = 'tat'; else { h.poz = 'mutfak_sun'; h.ifade = h.ifade || 'mutlu'; } }
    else if (ne === 'cek') h.poz = baVar('cek') ? 'cek' : 'mutfak_sun';
    else if (ne === 'otur') h.poz = baVar('otur') ? 'otur' : 'otur_saril';
    else if ((ne === 'goster' && !(o && o.yelekRenk)) || ne === 'sepet') { h.poz = 'mutfak_sun'; h.ifade = h.ifade || 'mutlu'; }
    else if (ne === 'kirp') { h.poz = 'dur'; h.kirp = true; }
    else if (ne === 'dans') { h.poz = 'el_salla'; h.ifade = h.ifade || 'mutlu'; h.dans = true; }
    else if (ne && baVar(ne)) h.poz = ne;
    return h;
  }
  function cozBi(ne, o, h) {
    h.ifade = ''; h.sars = h.kirp = h.dans = false; h.o = o || null; h.feza = ne !== 'kokla';
    const p = BI_ESLE[ne] || ne; h.poz = p && biVar(p) ? p : 'dur';
    return h;
  }
  function poz(kim, ad, sn, o) {
    for (const k of kimler(kim)) {
      const d = DR[k];
      if (!ad) { d.pozAd = null; continue; }
      d.pozAd = ad; d.pozSure = sn > 0 ? sn : Infinity;
      if (k === 'ba') cozBa(ad, o, d.p); else cozBi(ad, o, d.p);
    }
  }
  function tepki(kim, ne, sn, o) {
    for (const k of kimler(kim)) {
      const d = DR[k]; if (!ne) continue;
      if (k === 'bi' && ne === 'zipla') { hopla(HOP_YAY, HOP_SN); continue; }   // yerinde gerçek hoplama (takip sürer)
      d.tepkiAd = ne; d.tepkiSure = sn > 0 ? sn : TEPKI_SN;
      if (k === 'ba') cozBa(ne, o, d.t); else cozBi(ne, o, d.t);
    }
  }
  function hopla(yay, sn) { if (BI.zip) return; BI.zip = 1; BI.zipT = 0; BI.zipY0 = BI.y; BI.zipYay = yay; BI.zipSn = sn; }
  function sus(kim, ad, deger) {
    const L = SUS[kim]; if (!L || !ad) return;
    const i = L.findIndex(s => s.ad === ad);
    if (deger === false || deger === 0 || deger == null) { if (i >= 0) L.splice(i, 1); return; }
    const sure = typeof deger === 'number' && ad !== 'civciv';
    const s = i >= 0 ? L[i] : { ad, deger: true, bitis: Infinity, sure: 0 };
    s.deger = sure ? true : deger; s.bitis = sure ? M.zaman + deger : Infinity; s.sure = sure ? deger : 0;
    if (i < 0) L.push(s);
  }
  function susCiz(ad, fn) { if (ad && typeof fn === 'function') SUS_CIZ[ad] = fn; }
  function sepetNoktasi() {
    if (!SEP.hazir || DR.ba.cizme) { SEP.x = BA.x + BA.yon * 16; SEP.y = BA.y - 44; }
    return SEP;
  }
  // Bilbo'nun baş tepesi, sırtı ve ağzı (dünya). B15 her çizimde BILBO15_NOKTA yazıyorsa o; yoksa poz başına kayma tablosu.
  const BI_NOKTA = { dur: [25, -58, -2, -36, 44, -40], kos: [27, -56, -2, -38, 46, -40], otur: [20, -64, -4, -44, 38, -46],
    yat: [32, -38, -4, -26, 48, -24], karin: [26, -34, 0, -18, 38, -24], zipla: [25, -71, -2, -49, 44, -53] };
  function bilboNokta() {
    const n = window.BILBO15_NOKTA;
    if (n && Number.isFinite(n.basX) && Number.isFinite(n.basY) && Math.abs(n.basX - BI.x) < 90 && Math.abs(n.basY - BI.y) < 120) return n;
    const p = BI.poz, a = biAile(p) === 1 || p === 'otur_in' ? BI_NOKTA.otur : p === 'karin' ? BI_NOKTA.karin : biAile(p) === 2 || p === 'yat_in' ? BI_NOKTA.yat
      : p === 'zipla' || p === 'yakala' ? BI_NOKTA.zipla : p === 'kos' ? BI_NOKTA.kos : BI_NOKTA.dur;
    const yw = Math.max(-1, Math.min(1, BI.yw));   // önden görünüşte baş ortaya gelir
    NOKTA.basX = BI.x + a[0] * yw; NOKTA.basY = BI.y + a[1]; NOKTA.sirtX = BI.x + a[2] * yw; NOKTA.sirtY = BI.y + a[3];
    NOKTA.agizX = BI.x + a[4] * yw; NOKTA.agizY = BI.y + a[5]; NOKTA.yon = BI.yon; return NOKTA;
  }
  function kart(goster, sn) {
    if (!goster) { KART.bitis = 0; return; }
    if (M.zaman >= KART.bitis) KART.bas = M.zaman;
    KART.bitis = Math.max(KART.bitis, M.zaman + (sn > 0 ? sn : KART_SN));
  }

  // ══════════════ ADIM ══════════════
  function fezaOlc(dt) {
    const dx = Number.isFinite(FZ.x) ? P.x - FZ.x : 0;
    if (Math.abs(dx) > SAHNE_ATLAMA) { sifirla(P.x); return; }
    FZ.x = P.x;
    FZ.v = lerp(FZ.v, Math.abs(dx) > KARE_ATLAMA ? 0 : dx / dt, 1 - Math.exp(-dt * 18));
  }
  function sureSay(d, dt) {
    if (d.tepkiAd) { d.tepkiSure -= dt; if (d.tepkiSure <= 0) d.tepkiAd = null; }
    if (d.pozAd) { d.pozSure -= dt; if (d.pozSure <= 0) d.pozAd = null; }
    if (d.bekle > 0) d.bekle -= dt;
  }
  // Kritik sönümlü yay: hedefe titreşmeden varır; vRef birlikte yürürken Feza'nın hızı
  function yuruHesap(K, err, vRef, pay, hizMax, ivme, dt) {
    const vd = clamp(vRef + clamp(err * YAY * .5, -pay, pay), -hizMax, hizMax);
    K.v = clamp(K.v + clamp(2 * YAY * (vd - K.v), -ivme, ivme) * dt, -hizMax, hizMax);
    return K.x + K.v * dt;
  }
  // Sıra kuralı: aralık daralırsa hızla (ışınlanmadan) açılır, son sınırın içine hiç girilmez
  function siraBa(nx, dt) {
    const sinir = P.x - EN_AZ_BA;
    if (nx > sinir) nx = Math.max(sinir, Math.min(nx, BA.x) - ACIL_HIZ * dt);
    return Math.min(nx, P.x - SERT_BA);
  }
  function siraBi(nx, dt) {
    const sinir = P.x + EN_AZ_BI;
    if (nx < sinir) nx = Math.min(sinir, Math.max(nx, BI.x) + ACIL_HIZ * dt);
    return Math.max(nx, P.x + SERT_BI);
  }
  function sahipAdim(K, d, dt) {   // devralınmışken: git hedefine yürür, yoksa yerinde durur
    const hedef = Number.isFinite(d.gitX) ? d.gitX : K.x;
    let err = hedef - K.x;
    if (Math.abs(err) < 1.5 && Math.abs(K.v) < 20) { err = 0; K.v = 0; }
    return yuruHesap(K, err, 0, d.gitHiz, d.gitHiz, IVME_ACIL, dt);
  }

  function adimBa(dt) {
    const d = DR.ba, K = BA, fV = FZ.v, fYuru = Math.abs(fV) > FEZA_HAREKET;
    sureSay(d, dt);
    let nx;
    if (d.sahip) nx = sahipAdim(K, d, dt);
    else {
      const hedef = dugmeKacis('ba', P.x - ARA_BA - Math.max(0, fV) * ONDE_BA + Math.min(0, fV) * ONGORU, BA_YARI, K.y - BA_BOY, K.y, P.x - EN_AZ_BA);
      let err = hedef - K.x;
      if (!fYuru && Math.abs(err) < 12) err = 0;                     // küçük kıpırdanma yok
      if (fV > FEZA_HAREKET && err < 0 && err > -30) err = 0;         // Feza önden gidiyor: geri geri yürümez, yavaşlayarak açılır
      nx = yuruHesap(K, err, fYuru ? fV : 0, YAKALA, HIZ_BA, fV < -FEZA_HAREKET ? IVME_ACIL : IVME * (d.bekle > 0 ? .4 : 1), dt);
    }
    if (!(d.sahip && d.serbest)) nx = siraBa(nx, dt);
    const dx = nx - K.x; K.v = dx / dt; K.x = nx;
    K.faz = ((K.faz + dx * K.yon / ADIM_BA) % 1 + 1) % 1;            // geri adımda bacaklar da geri oynar (ayak kaymaz)
    const z = M.Z(K.x);
    if (d.sahip && Number.isFinite(d.yOzel)) K.y = d.yOzel;
    else K.y = Math.abs(z - K.y) > 200 ? z : lerp(K.y, z, 1 - Math.exp(-dt * 12));
    // yön: yürürken gittiği yöne, dururken Feza'ya (ya da sahibin bak'ına). Küçük ayar adımında Feza'ya dönük kalır.
    K.yonBekle -= dt;
    if (K.don >= 1 && K.yonBekle <= 0) {
      const av = Math.abs(K.v), ayar = !d.sahip && !fYuru && av < 70;
      let yon = K.yon;
      if (av > 30 && !ayar) yon = K.v > 0 ? 1 : -1;
      else if (av < 14 || ayar) yon = d.sahip && d.bakYon ? d.bakYon : (P.x >= K.x ? 1 : -1);
      if (yon !== K.yon) { K.yonEski = K.yon; K.yon = yon; K.don = 0; K.yonBekle = DONUS_BEKLE; }   // gerçek dönüş
    }
    K.don = Math.min(1, K.don + dt / DONUS_SN);
    // poz
    const yuruyor = Math.abs(K.v) > (K.yuruK > .5 ? 9 : 18);
    K.yuruK = lerp(K.yuruK, yuruyor ? 1 : 0, 1 - Math.exp(-dt * 10));
    K.inK = lerp(K.inK, yuruyor && M.Z(K.x + (K.v >= 0 ? 14 : -14)) - K.y > IN_ESIK ? 1 : 0, 1 - Math.exp(-dt * 6));
    const c = d.pozAd ? d.p : d.tepkiAd ? d.t : null;
    let ad = c ? c.poz : '', ifade = c ? c.ifade : '';
    if (yuruyor || d.sahip || c) K.bosT = 0; else K.bosT += dt;
    if (!ad) {
      if (yuruyor) ad = K.inK > .5 ? 'yuru_in' : 'yuru';
      else if (d.sahip || fYuru || K.bosT <= 0) ad = 'dur';
      else if (K.bosT < BA_BOS_ILK) { ad = 'dur'; ifade = ifade || 'gulum'; }
      else {
        let u = (K.bosT - BA_BOS_ILK) % BA_BOS_T;
        for (let i = 0; i < BA_BOS.length; i++) { const s = BA_BOS[i]; if (u < s[1]) { ad = s[0]; ifade = ifade || s[2]; break; } u -= s[1]; }
      }
    }
    if (ad !== K.poz) {
      K.pozB = K.poz; K.yuruKB = K.yuruK; K.poz = ad; K.gecis = 0; K.pozT = 0;
      K.gecisSure = BA_OTURAN[ad] || BA_OTURAN[K.pozB] ? .55 : .34;
    }
    K.gecis = Math.min(1, K.gecis + dt / K.gecisSure); K.pozT += dt;
    K.sars = !!(c && c.sars); K.kirp = !!(c && c.kirp); K.dans = !!(c && c.dans); K.o = c ? c.o : null;
    if (K.kirp) ifade = K.pozT < .3 ? 'sevgi' : 'mutlu';
    K.ifade = ifade;
    // Feza yüksek raftayken ve Babaanne dururken başını kaldırıp bakar
    K.bak = lerp(K.bak, !yuruyor && ad === 'dur' && P.y < K.y - 90 ? -1 : K.kirp ? .6 * Math.sin(K.pozT * 9) : 0, 1 - Math.exp(-dt * 5));
  }

  function adimBi(dt) {
    const d = DR.bi, K = BI, fV = FZ.v, fYuru = Math.abs(fV) > FEZA_HAREKET;
    sureSay(d, dt);
    // Feza üstüne geliyorsa yerinde tepki beklemez: önce yol açar
    const yerinde = d.tepkiAd && !BI_YURUR[d.t.poz];
    if (yerinde && !d.sahip && K.x - P.x < EN_AZ_BI + 14 && fV > FEZA_HAREKET) { d.tepkiAd = null; d.tepkiSure = 0; }
    let nx;
    if (d.sahip) nx = sahipAdim(K, d, dt);
    else if (d.tepkiAd && !BI_YURUR[d.t.poz]) nx = yuruHesap(K, 0, 0, YAKALA, HIZ_BI, IVME_ACIL, dt);   // durup tepkisini yapar
    else {
      if (K.ileri > 0) {   // önden koşu: biraz ileride koklayacak ya da geri bakacak
        K.ileri -= dt;
        if (K.ileri <= 0 || K.x - P.x > ILERI_ARA - 10 || fV < FEZA_HAREKET) { K.ileri = 0; if (fV > FEZA_HAREKET) tepki('bi', K.ekTur, K.ekTur === 'kokla' ? 1.2 : .9); }
      }
      const ara = K.ileri > 0 ? ILERI_ARA : ARA_BI + Math.max(0, fV) * ONDE_BI;
      let err = dugmeKacis('bi', P.x + ara, BI_YARI, K.y - BI_BOY, K.y, P.x + EN_AZ_BI) - K.x;
      if (!fYuru && Math.abs(err) < 10) err = 0;
      if (fV < -FEZA_HAREKET && err > 0 && err < 30) err = 0;          // Feza geri yürürken Bilbo ileri koşmaz (geri geri yok)
      nx = yuruHesap(K, err, fYuru ? fV : 0, K.ileri > 0 ? HIZ_BI : YAKALA, HIZ_BI, fV > FEZA_HAREKET ? IVME_ACIL : IVME * (d.bekle > 0 ? .4 : 1), dt);
      // ara sıra (Feza ağır ağır yürürken) önden koşup koklar ya da durup geri bakar
      K.ekT -= dt;
      if (K.ekT <= 0 && !d.tepkiAd && K.ileri <= 0 && !K.zip && fV > FEZA_HAREKET && fV < 170) {
        K.ekT = EK_ARA + Math.random() * EK_RASTGELE; K.ileri = ILERI_SN; K.ekTur = K.ekSira++ % 2 ? 'bak_geri' : 'kokla';
      }
    }
    if (!(d.sahip && d.serbest)) nx = siraBi(nx, dt);
    const dx = nx - K.x; K.v = dx / dt; K.x = nx;
    // yürüyüş: koşu/yürüyüş histerezisi; bilbo15Ciz adımı zamandan hesapladığı için Bilbo'nun saati kat edilen yola göre akar
    const v = Math.abs(K.v);
    if (K.kos ? v < KOS_ALT : v > KOS_UST) K.kos = !K.kos;
    K.yuruyor = v > (K.yuruyor ? 10 : 16);
    const adimBoy = K.kos ? ADIM_BI_KOS : ADIM_BI;
    K.adim = (K.adim + Math.abs(dx) / adimBoy * PI2) % (PI2 * 1000);   // B15'in mesafeli adım alanı (o.adim)
    const adimVar = window.bilbo15Ciz && bilbo15Ciz.adimVar;   // B15 adımı o.adim'den hesaplıyorsa saat bükülmez
    const kat = !adimVar && K.yuruyor && !K.zip && BI_YURUR[K.gPoz] ? clamp(PI2 * v / (adimBoy * (K.kos ? BI_KOS_F : BI_YURU_F)), .45, 3) : 1;
    K.t += dt * kat;
    // zemin ve basamak hoplaması
    const z = M.Z(K.x);
    if (d.sahip && Number.isFinite(d.yOzel)) { K.y = d.yOzel; K.zip = 0; }
    else if (K.zip) {
      K.zipT += dt; const k = Math.min(1, K.zipT / K.zipSn);
      K.y = lerp(K.zipY0, z, smooth(k)) - K.zipYay * Math.sin(Math.PI * k);
      if (k >= 1) { K.zip = 0; K.y = z; K.ezT = EZIL_SN; }
    } else if (K.yuruyor && Math.abs(M.Z(K.x + (K.v >= 0 ? ZIP_BAK : -ZIP_BAK)) - K.y) > ZIP_ESIK) hopla(ZIP_YAY, ZIP_SN);   // basamak
    else K.y = Math.abs(z - K.y) > 200 ? z : lerp(K.y, z, 1 - Math.exp(-dt * 14));
    K.ezT = Math.max(0, K.ezT - dt);
    // yön: yürürken gittiği yöne; durunca kısa bir an sonra Feza'ya döner ("durup geri bakar"); bakış yw ile yumuşak döner
    let yon = K.yon;
    if (v > 14) { yon = K.v > 0 ? 1 : -1; K.durT = 0; }
    else {
      K.durT += dt;
      if (d.sahip && d.bakYon) yon = d.bakYon;
      else if ((!d.tepkiAd || d.t.feza) && K.durT > .35) yon = P.x >= K.x ? 1 : -1;
    }
    K.yon = yon;
    const ywE = K.yw; K.yw = lerp(K.yw, yon, 1 - Math.exp(-dt * BI_DONUS)); K.ywV = (K.yw - ywE) / dt;
    // poz
    let ist;
    if (K.zip) ist = 'zipla';
    else if (d.pozAd) ist = d.p.poz;
    else if (d.tepkiAd) ist = d.t.poz;
    else if (K.yuruyor) ist = K.kos ? 'kos' : 'yuru';
    else if (d.sahip || fYuru) ist = 'dur';
    else {
      const b = K.bosT;
      if (b < BI_OTUR_ILK) ist = 'dur';
      else if (b > BI_UYU) ist = 'uyu';
      else if (b > BI_YAT) ist = 'yat';
      else { let u = (b - BI_OTUR_ILK) % BI_BOS_T; ist = 'otur'; for (let i = 0; i < BI_BOS.length; i++) { if (u < BI_BOS[i][1]) { ist = BI_BOS[i][0]; break; } u -= BI_BOS[i][1]; } }
    }
    if (K.yuruyor || d.sahip || d.tepkiAd || d.pozAd || fYuru) K.bosT = 0; else K.bosT += dt;
    // görünen poz: aileler arasında kısa ara hareket (oturmaya iniş, kalkış, yatma)
    if (K.gecSure > 0) { K.gecSure -= dt; if (K.gecSure <= 0) gPozAyarla(K.gecHedef); }
    if (K.gecSure <= 0 && ist !== K.gPoz) {
      const a = biAile(K.gPoz), b = biAile(ist);
      let tur = '', sure = 0;
      if (a === 0 && b === 1) { tur = 'otur_in'; sure = .28; } else if (a === 1 && b === 0) { tur = 'kalk'; sure = .22; }
      else if (a === 0 && b === 2) { tur = 'yat_in'; sure = .32; } else if (a === 2 && b === 0) { tur = 'yat_kalk'; sure = .28; }
      if (tur && !K.zip) { K.gecTur = tur; K.gecSure = K.gecTop = sure; K.gecHedef = ist; } else gPozAyarla(ist);
    }
    K.poz = K.gecSure > 0 ? K.gecTur : K.gPoz;
    K.o = d.pozAd ? d.p.o : d.tepkiAd ? d.t.o : null;
  }
  function gPozAyarla(p) { if (p !== BI.gPoz) { BI.gPoz = p; BI.pozBas = BI.t; } }
  const SUS_L = [SUS.ba, SUS.bi, SUS.fe];
  function susTemizle() { for (let j = 0; j < SUS_L.length; j++) { const L = SUS_L[j]; for (let i = L.length - 1; i >= 0; i--) if (L[i].bitis < M.zaman) L.splice(i, 1); } }
  // Tarif kartı: yuva, malzeme sepete varınca dolar (mt16Sepet); uçuş gelmezse KART_DOLUM sonra yine dolar. Baştan dolu olan (b16x) hoplamaz.
  // KART.dolu[i]: -1 boş · -9 baştan dolu · ≥ 0 dolduğu an (hoplama)
  function kartDoldur(i) { if (KART.dolu[i] !== -1) return; KART.dolu[i] = M.zaman; kart(true, KART_DOLUM); }
  function kartAdim() {
    if (typeof V16 === 'undefined') return;
    for (let i = 0; i < KART_MALZ.length; i++) {
      if (KART.dolu[i] !== -1 || !V16.malz[KART_MALZ[i]]) continue;
      if (KART.bekle[i] < 0) KART.dolu[i] = -9; else if (M.zaman - KART.bekle[i] > KART_DOLUM + .6) kartDoldur(i);
    }
  }
  // Zıplama düğmesinin dünyadaki kutusu (DK); düğme yoksa false
  function dugmeKutusu() {
    const d = typeof GIRDI !== 'undefined' && GIRDI.dugme, r = DG.rect;
    if (!d || !(d.r > 0) || !r || !(r.width > 0)) return false;
    const kx = r.width * S / W, ky = r.height * S / H;   // dünya birimi → CSS pikseli
    DK.x0 = cam.x + (d.x - d.r - r.left) / kx; DK.x1 = cam.x + (d.x + d.r - r.left) / kx;
    DK.y0 = cam.y + (d.y - d.r - r.top) / ky; DK.y1 = cam.y + (d.y + d.r - r.top) / ky;
    return true;
  }
  // Düğmeden kaçış (§8): hedefteki gövde kutusu düğmeye giriyorsa düğmenin yanına geç. Önce Feza tarafı (sıra kuralı izin veriyorsa);
  // olmazsa öbür yan, ama yalnız karakter orada ekranda görünür kalıyorsa (ör. dünyanın sol ucunda, kamera kaydıramazken).
  // İkisi de olmuyorsa kaçış yok: kamera kuralı çözer (KOORD), ESLER uyarır. Seçilen yan (histerezis) geçerli kaldıkça korunur.
  function dugmeKacis(k, hedef, yari, ust, alt, sinir) {
    if (DURUM !== 'oyun' || !dugmeKutusu() || alt <= DK.y0 || ust >= DK.y1) { DG.yan[k] = 0; return hedef; }
    const sol = DK.x0 - yari - DUGME_PAY, sag = DK.x1 + yari + DUGME_PAY, ba = k === 'ba';
    if (hedef <= sol - DUGME_PAY * 3 || hedef >= sag + DUGME_PAY * 3) { DG.yan[k] = 0; return hedef; }
    const yakin = ba ? 1 : -1, uzak = -yakin;
    const yakinOlur = ba ? sag <= sinir : sol >= sinir;                                     // Feza tarafı sıra kuralına uyuyor mu?
    const uzakOlur = ba ? sol >= cam.x + yari + DUGME_PAY : sag <= cam.x + VW - yari - DUGME_PAY;   // öbür yan ekranda mı?
    const y = DG.yan[k];
    if (!y || (y === yakin && !(ba ? sag <= sinir + DUGME_PAY : sol >= sinir - DUGME_PAY)) || (y === uzak && !uzakOlur))
      DG.yan[k] = yakinOlur ? yakin : uzakOlur ? uzak : 0;
    return DG.yan[k] > 0 ? Math.max(hedef, sag) : DG.yan[k] < 0 ? Math.min(hedef, sol) : hedef;
  }
  // Düğme denetimi: karakterin ekran kutusu zıplama düğmesinin kutusuna giriyorsa uyar (test görür)
  function dugmede(x0, y0, x1, y1) { return dugmeKutusu() && x1 > DK.x0 && x0 < DK.x1 && y1 > DK.y0 && y0 < DK.y1; }
  function dugmeDenetle(dt) {
    DG.rectT += dt;
    if (DG.rectT > 1 && typeof cv !== 'undefined' && cv) { DG.rectT = 0; try { DG.rect = cv.getBoundingClientRect(); } catch (e) { DG.rect = null; } }
    if (DURUM !== 'oyun') return;
    uyar('ba', !DR.ba.cizme && dugmede(BA.x - BA_YARI, BA.y - BA_BOY, BA.x + BA_YARI, BA.y));
    uyar('bi', !DR.bi.cizme && dugmede(BI.x - BI_YARI, BI.y - BI_BOY, BI.x + BI_YARI, BI.y));
  }
  function uyar(k, ihlal) {
    if (ihlal && (!DG.ihlal[k] || M.zaman - DG.son[k] > 5)) {
      DG.son[k] = M.zaman; const K = k === 'ba' ? BA : BI;
      console.warn('esler16 dugme', k, 'x', Math.round(K.x), 'Feza', Math.round(P.x), 'kamera', Math.round(cam.x), DR[k].sahip ? 'sahip ' + DR[k].sahip : '');
    }
    DG.ihlal[k] = ihlal;
  }
  addEventListener('resize', () => { DG.rectT = 9; });

  // ══════════════ ÖNBELLEK RESİMLERİ (ilk kullanımda bir kez) ══════════════
  const ON = {};
  function tuval(ad, w, h, fn) {
    let c = ON[ad]; if (c) return c;
    c = document.createElement('canvas'); c.width = Math.ceil(w * RK); c.height = Math.ceil(h * RK);
    const x = c.getContext('2d'); x.scale(RK, RK); x.translate(w / 2, h / 2); x.lineJoin = 'round'; x.lineCap = 'round';
    try { fn(x, w, h); } catch (e) { hata('tuval.' + ad, e); }
    c.w = w; c.h = h; ON[ad] = c; return c;
  }
  function resim(c, x, y, k) { const w = c.w * k, h = c.h * k; g.drawImage(c, x - w / 2, y - h / 2, w, h); }
  function top(c, x, y, r, renk, cizgi) { c.beginPath(); c.arc(x, y, r, 0, PI2); c.fillStyle = renk; c.fill(); if (cizgi !== false) c.stroke(); }
  function kalpYol(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y + r * .9);
    c.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .7, y - r * 1.4, x, y - r * .5);
    c.bezierCurveTo(x + r * .7, y - r * 1.4, x + r * 1.6, y - r * .2, x, y + r * .9);
  }
  // Malzeme resimleri (yazı yok; kalın sıcak kontur, tek ışık kenarı)
  function ikonCiz(c, tur) {
    c.lineWidth = 1.4; c.strokeStyle = KONTUR;
    if (tur === 'maydanoz') {
      c.strokeStyle = '#4c7f3a'; c.lineWidth = 1.7; c.beginPath();
      c.moveTo(0, 11); c.quadraticCurveTo(-1, 3, -6, -3); c.moveTo(0, 11); c.quadraticCurveTo(1, 2, 6, -4); c.moveTo(0, 11); c.lineTo(0, -6); c.stroke();
      c.strokeStyle = KONTUR; c.lineWidth = 1.2;
      top(c, -6, -5, 4.2, '#6fb352'); top(c, 6, -6, 4.2, '#7cc25e'); top(c, 0, -9, 4.6, '#8bd06a'); top(c, -2, -3, 3.2, '#7cc25e'); top(c, 3, -2, 3, '#6fb352');
      c.fillStyle = 'rgba(255,255,225,.6)'; c.beginPath(); c.arc(-1.4, -11, 1.5, 0, PI2); c.arc(5, -8.5, 1.1, 0, PI2); c.fill();
    } else if (tur === 'domates') {
      top(c, 0, 1.5, 8.5, '#e2533f');
      c.fillStyle = '#f48a70'; c.beginPath(); c.ellipse(-3.2, -1.8, 3, 2, -.6, 0, PI2); c.fill();
      c.fillStyle = '#4f9a3d'; c.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 1.6 : 5; c.lineTo(Math.cos(a) * r, -6 + Math.sin(a) * r * .6); }
      c.closePath(); c.fill(); c.lineWidth = 1; c.stroke();
    } else if (tur === 'yumurta') {
      c.beginPath(); c.ellipse(0, 1, 6.4, 8.4, 0, 0, PI2); c.fillStyle = '#fff4dc'; c.fill(); c.stroke();
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-2.2, -2.5, 1.8, 3, -.3, 0, PI2); c.fill();
    } else if (tur === 'un') {
      c.beginPath(); c.moveTo(-6, -5); c.quadraticCurveTo(-9, 4, -7, 9); c.quadraticCurveTo(0, 11, 7, 9); c.quadraticCurveTo(9, 4, 6, -5); c.closePath();
      c.fillStyle = '#efe0c4'; c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-5, -5); c.quadraticCurveTo(-6, -10, -2, -9); c.lineTo(2, -9); c.quadraticCurveTo(6, -10, 5, -5); c.fillStyle = '#f6ead3'; c.fill(); c.stroke();
      c.strokeStyle = '#c9a27a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -5.5); c.lineTo(5, -5.5); c.stroke();
      c.strokeStyle = '#d6a64e'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, 7); c.lineTo(0, -1);   // başak resmi
      for (let i = 0; i < 3; i++) { c.moveTo(0, 5 - i * 2.4); c.lineTo(-2.2, 3.4 - i * 2.4); c.moveTo(0, 5 - i * 2.4); c.lineTo(2.2, 3.4 - i * 2.4); }
      c.stroke();
    } else if (tur === 'recel' || tur === 'zeytin' || tur === 'peynir' || tur === 'bal') {
      c.beginPath(); c.moveTo(-9, -1); c.quadraticCurveTo(-8, 8, 0, 8); c.quadraticCurveTo(8, 8, 9, -1); c.closePath();
      c.fillStyle = '#fff1dc'; c.fill(); c.stroke();
      c.strokeStyle = '#7fb2e0'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-7.5, 3); c.quadraticCurveTo(0, 5.5, 7.5, 3); c.stroke();   // kâse şeridi
      c.strokeStyle = KONTUR; c.lineWidth = 1.2;
      if (tur === 'zeytin') { top(c, -3.5, -2, 2.8, '#4f5b45'); top(c, 2.5, -2.5, 2.8, '#5d6b4f'); top(c, -.5, -4.5, 2.6, '#4f5b45'); }
      else if (tur === 'peynir') { c.beginPath(); c.roundRect(-5, -6, 9, 6, 1.2); c.fillStyle = '#fffaf0'; c.fill(); c.stroke(); c.fillStyle = '#efe3c8'; c.fillRect(-4, -5, 2, 1.5); }
      else { c.beginPath(); c.ellipse(0, -1, 8, 2.8, 0, 0, PI2); c.fillStyle = tur === 'bal' ? '#f0b33a' : '#c9434f'; c.fill(); c.stroke();
        c.fillStyle = tur === 'bal' ? '#ffe08a' : '#ec8a8a'; c.beginPath(); c.ellipse(-3, -1.8, 2.4, .9, 0, 0, PI2); c.fill(); }
    } else if (tur === 'kalp') {
      kalpYol(c, 0, 1, 7.5); c.fillStyle = '#ffb3c4'; c.fill(); c.lineWidth = 3.2; c.strokeStyle = '#c57a46'; c.stroke();   // bakır kalp kalıbı
      c.lineWidth = 1; c.strokeStyle = '#f2b98a'; kalpYol(c, -.6, .2, 5.6); c.stroke();
    } else if (tur === 'corap') {
      c.beginPath(); c.moveTo(-3, -10); c.lineTo(4, -10); c.lineTo(4, 3); c.quadraticCurveTo(9, 4, 9, 8); c.quadraticCurveTo(8, 11, 2, 10);
      c.lineTo(-2, 9); c.quadraticCurveTo(-4, 8, -3, 4); c.closePath(); c.fillStyle = '#7fb2e0'; c.fill(); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-2.6, -6); c.lineTo(3.6, -6); c.moveTo(-2.6, -2); c.lineTo(3.6, -2); c.stroke();
    } else { top(c, 0, 0, 6.5, (M.renk && M.renk[tur]) || '#f3c26b'); }
  }
  const ikon = tur => tuval('ik_' + tur, 28, 28, c => ikonCiz(c, tur));
  // Siluet: kartta eksik malzeme (aynı biçim, soluk krem)
  const siluet = tur => tuval('sl_' + tur, 28, 28, c => { ikonCiz(c, tur); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#dcc9ab'; c.fillRect(-14, -14, 28, 28); });
  // Hasır sepet: arka (iç duvar + sap) ve ön (örgü gövde) ayrı; malzemeler arada çizilir
  const SEPET_W = 36, SEPET_H = 36;   // tuval; ağız çizgisi tuvalin ortasında (y 0)
  const sepetArka = () => tuval('sepetArka', SEPET_W, SEPET_H, c => {
    c.strokeStyle = '#8a5a36'; c.lineWidth = 3; c.beginPath(); c.moveTo(-13, 0); c.bezierCurveTo(-13, -19, 13, -19, 13, 0); c.stroke();
    c.strokeStyle = '#d9a35f'; c.lineWidth = 1.4; c.stroke();
    c.beginPath(); c.ellipse(0, 0, 15, 3.6, 0, 0, PI2); c.fillStyle = '#8a5a36'; c.fill();
  });
  const sepetOn = () => tuval('sepetOn', SEPET_W, SEPET_H, c => {
    c.beginPath(); c.moveTo(-15.5, 0); c.lineTo(15.5, 0); c.lineTo(12.5, 13); c.quadraticCurveTo(0, 17, -12.5, 13); c.closePath();
    c.fillStyle = '#d9a35f'; c.fill();
    c.save(); c.clip();
    c.fillStyle = '#c48848'; for (let i = 0; i < 3; i++) c.fillRect(-17, 3.2 + i * 4.4, 34, 1.9);           // örgü bantları
    c.strokeStyle = '#b97f45'; c.lineWidth = 1; c.beginPath(); for (let x = -12; x <= 12; x += 4) { c.moveTo(x, 0); c.lineTo(x * .82, 16); } c.stroke();
    c.fillStyle = 'rgba(90,50,30,.18)'; c.beginPath(); c.ellipse(9, 12, 10, 7, 0, 0, PI2); c.fill();           // mat gölge
    c.restore();
    c.strokeStyle = KONTUR; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-15.5, 0); c.lineTo(-12.5, 13); c.quadraticCurveTo(0, 17, 12.5, 13); c.lineTo(15.5, 0); c.stroke();
    c.beginPath(); c.roundRect(-16.5, -2.2, 33, 4.4, 2.2); c.fillStyle = '#e8b878'; c.fill(); c.lineWidth = 1.5; c.stroke();   // örgülü ağız
    c.fillStyle = '#fff3d6'; c.fillRect(-14, -1.6, 28, 1.3);                                                    // tek sıcak ışık kenarı
    c.fillStyle = '#ff8fa8'; c.beginPath(); c.arc(-11, 6, 2.2, 0, PI2); c.fill();                               // küçük kurdele
  });
  const kartArka = () => tuval('kartArka', 108, 46, c => {
    c.fillStyle = 'rgba(90,61,52,.18)'; c.beginPath(); c.roundRect(-50, -15, 104, 34, 9); c.fill();            // yumuşak gölge (bulanıksız)
    c.beginPath(); c.roundRect(-52, -18, 104, 34, 9); c.fillStyle = '#fff6e2'; c.fill();
    c.strokeStyle = KONTUR; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(-6, 16); c.lineTo(0, 23); c.lineTo(6, 16); c.closePath(); c.fillStyle = '#fff6e2'; c.fill();
    c.beginPath(); c.moveTo(-6, 16.5); c.lineTo(0, 23); c.lineTo(6, 16.5); c.stroke();
    c.save(); c.rotate(-.25); c.fillStyle = 'rgba(255,143,168,.75)'; c.fillRect(-52, -21, 16, 7); c.restore();   // köşede pembe bant
    c.setLineDash([2.5, 2.5]); c.strokeStyle = '#d9c3a3'; c.lineWidth = 1.3;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(KART_X[i] - 10.5, -12.5, 21, 21, 5); c.stroke(); }
  });

  // ══════════════ ÇİZİM ══════════════
  const BA_O = { mutfak: true, sepet: false, poz: 'dur', pozB: 'dur', gecis: 1, faz: 0, ifade: '', yon: 1, don: 1, yonEski: 1, pozT: 0,
    yuruK: 0, yuruKB: 0, bak: 0, u: NaN, yelekRenk: null, orguRenk: null, orgu: null, adimBoy: ADIM_BA, adimBoyB: ADIM_BA };
  const BI_O = { poz: 'dur', yon: 1, yw: 1, ywV: 0, kuyruk: .8, agiz: null, yumakRenk: '#f39ab0', faz: BI_FAZ, ezil: 0, u: 0, adim: 0, hiz: 0 };
  const basDy = p => p === 'saril' ? 16 : p === 'otur_saril' || p === 'otur' ? 34 : p === 'otur_or' ? 20 : p === 'ort' ? 8 : 0;   // poza göre baş alçalması
  function babaanneCiz(tm) {
    if (BA.x < cam.x - 160 || BA.x > cam.x + VW + 160) { SEP.hazir = false; return; }   // ekran dışı
    const o = BA_O, K = BA, ek = K.o;
    let x = K.x, y = K.y + BA_Y;
    if (K.sars) { const s = Math.sin(tm * SARS_W); x += s * 1.2; y -= Math.abs(s) * 1.4; }
    const dw = K.dans ? K.pozT * DANS_W : 0;
    if (K.dans) { x -= DANS_X * (1 - Math.cos(dw)); y -= DANS_Y * Math.abs(Math.sin(dw)); }   // yalnız sola (Feza'dan uzağa) kayar
    o.poz = K.poz; o.pozB = K.pozB; o.gecis = K.gecis; o.faz = K.dans ? (K.faz + dw / Math.PI) % 1 : K.faz; o.ifade = K.ifade; o.yon = K.yon; o.don = K.don; o.yonEski = K.yonEski; o.pozT = K.pozT;
    o.yuruK = K.poz === 'yuru' || K.poz === 'yuru_in' ? 0 : K.dans ? 1 : K.yuruK; o.yuruKB = K.pozB === 'yuru' || K.pozB === 'yuru_in' ? 0 : K.yuruKB;
    o.bak = ek && Number.isFinite(ek.bak) ? ek.bak : K.bak; o.u = ek && Number.isFinite(ek.u) ? ek.u : NaN;
    o.yelekRenk = ek && ek.yelekRenk || null; o.orguRenk = ek && ek.orguRenk || null; o.orgu = ek && ek.orgu || null;
    if (typeof babaanne15Ciz === 'function') babaanne15Ciz(g, x, y, BA_OLCEK, tm, o);
    cizimSifirla();
    sepetCiz(tm);
    susleriCiz('ba', K.x + K.yon * 3, K.y + BA_Y - BA_BOY * BA_OLCEK + basDy(K.poz), K.yon, tm);
  }
  // Sepet: Babaanne'nin ön elinde (örerken/alkışlarken dirsekte, otururken yerde; babaanne15'in sepet yeri), sarkaç gibi sallanır
  function sepetCiz(tm) {
    const E = window.mutfakBabaanne16Eller;
    let hx, hy;
    if (E && Number.isFinite(E.sepetX) && Math.abs(E.sepetX - BA.x) < 80) { hx = E.sepetX; hy = E.sepetY - 12 * BA_OLCEK; }
    else if (E && Number.isFinite(E.onX) && Math.abs(E.onX - BA.x) < 80) { hx = E.onX; hy = E.onY; }
    else { hx = BA.x + BA.yon * 12; hy = BA.y - 58; }
    const dt = SEP.hazir ? clamp(tm - SEP.tm, 0, .05) : 0; SEP.tm = tm;
    if (dt > 0) {
      const vx = (hx - SEP.hx) / dt, ax = clamp((vx - SEP.vx) / dt, -3000, 3000); SEP.vx = vx;
      SEP.w += (-SARKAC_K * Math.sin(SEP.th) - SARKAC_D * SEP.w - ax / SARKAC_L) * dt;
      SEP.th = clamp(SEP.th + SEP.w * dt, -.6, .6);
    } else { SEP.vx = 0; SEP.w = 0; SEP.th = 0; }
    SEP.hx = hx; SEP.hy = hy; SEP.hazir = true;
    let ry = hy + SEPET_IP, th = SEP.th;
    const yer = BA.y - 15;   // otururken / sarılırken sepet yere iner
    if (ry > yer) { ry = yer; th *= .2; SEP.th *= .9; }
    if (SEP.hop > 0) SEP.hop = Math.max(0, SEP.hop - (dt || .016) / .45);
    const h = SEP.hop > 0 ? Math.sin((1 - SEP.hop) * Math.PI * 2.2) * SEP.hop : 0;   // sepet hoplaması (ezilip uzar)
    if (typeof V16 !== 'undefined' && V16.sepet && V16.sepet.length !== SEP.sayi) icerikGuncelle();
    g.save(); g.translate(hx, ry - SEPET_IP); g.rotate(th); g.translate(0, SEPET_IP); g.scale(1 + .1 * h, 1 - .14 * h);
    resim(sepetArka(), 0, 0, 1);
    for (let i = 0; i < SLOT_SIRA.length; i++) { const t = SLOT_SIRA[i]; if (!SEP.var[t] || t === 'corap') continue; const s = SLOT[t]; resim(ikon(t), s[0], s[1] - 3 * h, s[2]); }
    if (SEP.diger) resim(ikon(SEP.diger), 0, -4, .5);
    resim(sepetOn(), 0, 0, 1);
    if (SEP.var.corap) { g.save(); g.translate(SLOT.corap[0], SLOT.corap[1]); g.rotate(.5 + Math.sin(tm * 3) * .08); resim(ikon('corap'), 0, 0, SLOT.corap[2]); g.restore(); }
    g.restore();
    SEP.x = hx - Math.sin(th) * SEPET_IP; SEP.y = ry - SEPET_IP + Math.cos(th) * SEPET_IP - 4;   // ağzın ortası (uçan malzeme buraya iner)
  }
  // Sepetteki yerler (ağız çizgisine göre; arkadan öne çizim sırası): [x, y, ölçek]
  const SLOT = { maydanoz: [-8, -7, .8], un: [7, -5, .7], bal: [11, -3, .55], kalp: [-11, -4, .55], domates: [-2, -5, .7], yumurta: [4, -5, .62],
    recel: [-7, -1, .55], zeytin: [0, -.5, .55], peynir: [7, -1, .55], corap: [-16, 6, .62] };
  const SLOT_SIRA = ['maydanoz', 'un', 'bal', 'kalp', 'domates', 'yumurta', 'recel', 'zeytin', 'peynir', 'corap'];
  function icerikGuncelle() {
    const L = V16.sepet; SEP.sayi = L.length; SEP.diger = '';
    for (const t of SLOT_SIRA) SEP.var[t] = false;
    for (const s of L) { const t = s && s.tur; if (SLOT[t]) SEP.var[t] = true; else if (t) SEP.diger = t; }
  }
  function bilboCiz(tm) {
    if (BI.x < cam.x - 160 || BI.x > cam.x + VW + 160) return;
    const o = BI_O, K = BI, ek = K.o, ym = susBul('bi', 'yumak');
    o.poz = K.poz; o.yon = K.yon; o.yw = K.yw; o.ywV = K.ywV; o.adim = K.adim; o.hiz = Math.abs(K.v);
    o.u = K.gecSure > 0 ? 1 - K.gecSure / K.gecTop : (ek && Number.isFinite(ek.u) ? ek.u : 0);
    o.ezil = K.ezT > 0 ? Math.sin((1 - K.ezT / EZIL_SN) * Math.PI) * .8 : 0;
    o.kuyruk = K.poz === 'uyu' ? 0 : K.poz === 'dur' || K.poz === 'otur' ? 1 : .75;
    o.agiz = ym || (ek && ek.agiz) ? 'yumak' : null;
    o.yumakRenk = ym && typeof ym.deger === 'string' ? ym.deger : (ek && ek.yumakRenk) || '#f39ab0';
    // esneme ve hapşırma döngüsü pozun başından başlasın (bilbo15Ciz fazı zamandan hesaplar)
    o.faz = K.poz === 'esne' ? 10 * (1 - kesir(K.pozBas * .62)) : K.poz === 'hapsir' ? 10 * (1 - kesir(K.pozBas * .75)) : K.faz;
    if (typeof bilbo15Ciz === 'function') bilbo15Ciz(g, K.x, K.y, BI_OLCEK, K.t, o);
    cizimSifirla();
    const n = bilboNokta(); susleriCiz('bi', n.basX, n.basY, K.yon, tm);
  }
  function kesir(v) { return v - Math.floor(v); }
  function susBul(kim, ad) { const L = SUS[kim]; for (let i = 0; i < L.length; i++) if (L[i].ad === ad) return L[i]; return null; }
  // Süsler (§8): bölgenin çizeri; yoksa sade yedek. (x, y) başın tepesi.
  function susleriCiz(kim, x, y, yon, tm) {
    const L = SUS[kim]; if (!L || !L.length) return;
    for (let i = 0; i < L.length; i++) {
      const s = L[i]; if (kim === 'bi' && s.ad === 'yumak') continue;   // ağızdaki yumak bilbo15Ciz'de
      const fn = SUS_CIZ[s.ad] || SUS_YEDEK[s.ad]; if (!fn) continue;
      susKalan = Number.isFinite(s.bitis) ? s.bitis - M.zaman : Infinity;
      try { fn(g, x, y, yon, tm, s.deger, kim); } catch (e) { hata('sus.' + s.ad, e); }
      cizimSifirla();
    }
  }
  const solma = () => Math.min(1, susKalan / .6);
  const SUS_YEDEK = {
    un(c, x, y, yon, tm, d, kim) {   // un bulaşığı: saçta ve yanakta yumuşak beyaz lekeler
      c.globalAlpha = .9 * solma(); c.fillStyle = '#ffffff';
      const yan = kim === 'ba' ? 22 : kim === 'fe' ? 24 : 10, bas = kim === 'bi' ? 6 : 4;
      c.beginPath(); c.arc(x - 5, y + bas, 4, 0, PI2); c.arc(x + 3, y + bas - 1, 3.4, 0, PI2); c.arc(x + 8 * yon, y + bas + 3, 2.6, 0, PI2);
      c.arc(x + 7 * yon, y + yan, 3, 0, PI2); c.arc(x + 11 * yon, y + yan - 2, 2, 0, PI2); c.fill();
      c.globalAlpha = .5 * solma(); c.beginPath(); c.arc(x - 9, y + bas + 5, 1.6, 0, PI2); c.arc(x + 13 * yon, y + bas + 7, 1.4, 0, PI2); c.fill();
    },
    saman(c, x, y, yon) {   // başta saman çöpleri
      c.strokeStyle = '#e2b04f'; c.lineWidth = 2; c.lineCap = 'round'; c.globalAlpha = solma(); c.beginPath();
      c.moveTo(x - 6, y + 4); c.lineTo(x - 13, y - 6); c.moveTo(x, y + 2); c.lineTo(x + 2 * yon, y - 9); c.moveTo(x + 5, y + 4); c.lineTo(x + 13, y - 4); c.stroke();
      c.strokeStyle = '#fff0b8'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 7, y + 3); c.lineTo(x - 11, y - 3); c.stroke();
    },
    hapsu(c, x, y, yon, tm) {   // hapşırık pofu: yüzün önünde büyüyüp sönen üç küçük bulut
      const k = 1 - Math.min(1, Math.max(0, susKalan)), ax = x + yon * (16 + 14 * k), ay = y + 26;
      c.globalAlpha = Math.max(0, 1 - k) * .9; c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(90,61,52,.35)'; c.lineWidth = 1;
      c.beginPath(); c.arc(ax, ay, 4 + 6 * k, 0, PI2); c.arc(ax + yon * 6, ay - 5, 3 + 4 * k, 0, PI2); c.arc(ax + yon * 5, ay + 5, 2.5 + 4 * k, 0, PI2); c.fill(); c.stroke();
    },
    bere(c, x, y, yon) {   // kulak delikli minik örgü bere
      c.lineWidth = 1.4; c.strokeStyle = KONTUR;
      c.beginPath(); c.moveTo(x - 13, y + 7); c.quadraticCurveTo(x - 12, y - 8, x, y - 9); c.quadraticCurveTo(x + 12, y - 8, x + 13, y + 7); c.closePath();
      c.fillStyle = '#f39ab0'; c.fill(); c.stroke();
      c.beginPath(); c.roundRect(x - 14, y + 3, 28, 6, 3); c.fillStyle = '#8fd3c0'; c.fill(); c.stroke();
      top(c, x + yon * 2, y - 11, 4, '#fff3d6');
    },
    corap(c, x, y, yon, tm) {   // başa düşmüş mavi çorap
      c.save(); c.translate(x - yon * 2, y + 1); c.rotate(-yon * .35 + Math.sin(tm * 4) * .05); c.scale(yon, 1); c.rotate(Math.PI / 2);
      resim(ikon('corap'), 0, 0, 1); c.restore();
    },
    civciv(c, x, y, yon, tm, n) {   // sırtta oturan civcivler (KUMES kendi çizerini verirse o kullanılır)
      const s = bilboNokta(), adet = Math.max(1, Math.min(4, n | 0 || 1));
      for (let i = 0; i < adet; i++) {
        const cx = s.sirtX - yon * (i * 9 - 6), cy = s.sirtY - 4 - Math.abs(Math.sin(tm * 6 + i)) * 2;
        if (typeof window.civciv16Ciz === 'function') { window.civciv16Ciz(c, cx, cy, .5, tm, null); cizimSifirla(); continue; }
        c.lineWidth = 1; c.strokeStyle = KONTUR; top(c, cx, cy, 4.2, '#ffe07a'); c.fillStyle = '#f2a33a';
        c.beginPath(); c.moveTo(cx + yon * 4, cy - 1); c.lineTo(cx + yon * 6.5, cy); c.lineTo(cx + yon * 4, cy + 1); c.fill();
        c.fillStyle = '#3a2416'; c.beginPath(); c.arc(cx + yon * 1.8, cy - 1.2, .8, 0, PI2); c.fill();
      }
    }
  };
  // Tarif kartı balonu: Babaanne'nin başı üstünde; dolu yuvalar renkli, eksikler siluet; yeni dolan yuva hoplar
  function kartCiz(tm) {
    if (DR.ba.cizme || M.zaman >= KART.bitis) return;
    const gecen = M.zaman - KART.bas, kalan = KART.bitis - M.zaman;
    const a = Math.min(1, gecen / .28), k = a < 1 ? 1 + 1.7 * Math.pow(a - 1, 3) + .7 * Math.pow(a - 1, 2) : 1;   // aşıp oturan açılış
    const x = clamp(BA.x, cam.x + 58, cam.x + VW - 58), y = BA.y + BA_Y - BA_BOY * BA_OLCEK + basDy(BA.poz) - 40 + Math.sin(tm * 2) * 1.5;
    g.globalAlpha = Math.min(1, kalan / .3, a * 2);
    g.save(); g.translate(x, y); g.scale(k * KART_OLCEK, k * KART_OLCEK);
    resim(kartArka(), 0, 0, 1);
    for (let i = 0; i < 4; i++) {
      const t = KART_MALZ[i], dt0 = KART.dolu[i], dolu = dt0 !== -1, u = dolu && dt0 > -9 ? (M.zaman - dt0) / .55 : 9;
      const s = u < 1 ? 1 + .55 * Math.sin(Math.PI * u) * (1 - u) : 1;
      resim(dolu ? ikon(t) : siluet(t), KART_X[i], -2, .78 * s);
      if (u < 1) { g.fillStyle = '#ffe48b'; for (let j = 0; j < 3; j++) { const aa = j * 2.1 + u * 3, r = 10 + 8 * u; yildizYol(KART_X[i] + Math.cos(aa) * r, -2 + Math.sin(aa) * r, 2.6 * (1 - u)); g.fill(); } }
    }
    g.restore(); g.globalAlpha = 1;
  }
  function yildizYol(x, y, r) { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .4 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); }

  // ══════════════ DOKUNMA VE OLAYLAR ══════════════
  // Dokununca ikisi de sırayla tepki verir ve olayı YUTMAZ (Feza yürümeye devam eder)
  M.dekor((x, y) => {
    const dBa = DR.ba, dBi = DR.bi;
    if (!dBa.cizme && !dBa.pozAd && Math.abs(x - BA.x) < 30 && y < BA.y + 4 && y > BA.y - 134) {
      if (dBa.tepkiAd && BA.pozT < .6) return;   // üst üste dokunuşta yarıda kesme
      const s = BA_DOKUN[baDokunSira++ % BA_DOKUN.length];
      tepki('ba', s[0], s[1]); if (s[0] === 'sepet') kart(true, 2.2);
      if (!dokunduBa) { dokunduBa = true; M.soyle('p_mt_babaanne_dokun'); }
      OLAY.emit('mt16Dokun', { ad: 'babaanne' });
    } else if (!dBi.cizme && !dBi.pozAd && Math.abs(x - BI.x) < 42 && y < BI.y + 4 && y > BI.y - 70) {
      if (dBi.tepkiAd && BI.t - BI.pozBas < .6) return;
      const s = BI_DOKUN[biDokunSira++ % BI_DOKUN.length];
      tepki('bi', s[0], s[1]);
      if (!dokunduBi) { dokunduBi = true; M.soyle('p_mt_bilbo_dokun'); }
      OLAY.emit('mt16Dokun', { ad: 'bilbo' });
    }
  });
  OLAY.on('mt16Tepki', e => { if (e && e.kim) tepki(e.kim, e.ne, e.sn, e.o); });
  // Malzeme sepete girince: sepet hoplar, Babaanne sevinir, Bilbo (dururken) sevinçle döner
  OLAY.on('mt16Sepet', e => {
    SEP.hop = 1;
    const i = e ? KART_MALZ.indexOf(e.tur) : -1; if (i >= 0) kartDoldur(i);
    if (!DR.ba.sahip && !DR.ba.tepkiAd) tepki('ba', 'mutlu', 1);
    if (!DR.bi.sahip && !DR.bi.tepkiAd && Math.abs(FZ.v) < 40) tepki('bi', 'sevin', 1);
  });
  OLAY.on('mt16Malzeme', e => { const i = e ? KART_MALZ.indexOf(e.ad) : -1; if (i >= 0 && KART.dolu[i] === -1) KART.bekle[i] = M.zaman; });
  // Zıplatıcıyla uçunca Bilbo havlar, Babaanne alkışlar (seyrek)
  OLAY.on('mt16Zipla', e => {
    if (M.zaman - ziplaSon < ZIPLA_ARA || (e && e.guc < 880)) return;
    ziplaSon = M.zaman;
    if (!DR.bi.sahip && !DR.bi.tepkiAd) tepki('bi', 'havla', .9);
    if (!DR.ba.sahip && !DR.ba.tepkiAd) tepki('ba', 'alkis', 1.1);
  });

  // ══════════════ PIRIL'IN YERİ (piril.js değişmez; motorun stepDragon'u sarılır) ══════════════
  // Motorun hedefi Feza'nın ARKASI (P.x − P.f·40, P.y − 112); arkada Babaanne yürüdüğü için Pırıl'ı Feza'nın ön üstüne
  // (Bilbo tarafına, Bilbo'nun başının çok üstüne) alıyoruz. Pırıl'ın kendi yay hesabı kaydırılmamış uzayda aynen çalışır.
  const PO = { x: 0, y: 0 }, PH = { x: 0, y: 0 }, KC = { x: 0, y: 0 };
  const PO_SERBEST = { follow: 1, orbit: 1 }, PO_DOKUNUR = { push: 1, tasi: 1, dalis: 1, yardim: 1, firlat: 1, nefes: 1 };
  const PIR_YW = 24, PIR_UST = 22, PIR_ALT = 18;   // Pırıl'ın yaklaşık gövde kutusu (kuyruk hariç)
  const PIR_DIN_X = 40, PIR_DIN_Y = -110, PIR_UC_X = 44, PIR_UC_Y = -116;   // dinlenirken / Feza yürürken
  function pirilHedef() {
    PH.x = PH.y = 0;
    if (P.ucus || typeof D === 'undefined' || !D) return;
    const om = D.omuzW || 0;
    if (D.mode === 'follow') {
      const varsX = -(P.f || 1) * lerp(40, 27, om), varsY = lerp(-112, -72, om);   // motorun hedefi (Feza'ya göre)
      PH.x = lerp(PIR_UC_X, PIR_DIN_X, om) - varsX; PH.y = lerp(PIR_UC_Y, PIR_DIN_Y, om) - varsY;
    } else if (D.mode === 'orbit') { PH.x = 46; PH.y = -14; }
  }
  function kutuIt(x, y, x0, y0, x1, y1, yan) {   // Pırıl'ın gövdesi kutuya giriyorsa en kısa yoldan (yukarı ya da yana) çıkar
    x += KC.x; y += KC.y;
    if (x + PIR_YW <= x0 || x - PIR_YW >= x1 || y + PIR_ALT <= y0 || y - PIR_UST >= y1) return;
    const yukari = (y0 - PIR_ALT) - y, yana = yan > 0 ? (x1 + PIR_YW) - x : (x0 - PIR_YW) - x;
    if (Math.abs(yukari) <= Math.abs(yana) * 1.3) KC.y += yukari; else KC.x += yana;
  }
  function kacinma(x, y) {
    KC.x = KC.y = 0;
    kutuIt(x, y, P.x - 30, P.y - 92, P.x + 30, P.y + 10, 1);                                              // Feza'nın yüzü ve gövdesi
    if (!DR.ba.cizme) kutuIt(x, y, BA.x - 34, BA.y - 142, BA.x + 34, BA.y - 74, x >= BA.x ? 1 : -1);        // Babaanne'nin başı
    if (!DR.bi.cizme) { const n = bilboNokta(); kutuIt(x, y, n.basX - 26, n.basY - 6, n.basX + 26, n.basY + 34, x >= n.basX ? 1 : -1); }   // Bilbo'nun başı
    const O = window.MutfakOyun16, yk = O && typeof O.yasakKutu === 'function' ? O.yasakKutu() : null;      // tezgâh ve yemek
    if (yk && Number.isFinite(yk.x0)) kutuIt(x, y, yk.x0, yk.y0, yk.x1, yk.y1, x >= (yk.x0 + yk.x1) / 2 ? 1 : -1);
  }
  // Pırıl'a bağlı parçalar (kuyruk zinciri, kanat izi, ışık izi, küçük efektler) onunla birlikte kaydırılır
  function kaydir(dx, dy) {
    D.x += dx; D.y += dy;
    if (D.spo && typeof D.spo.x === 'number') { D.spo.x += dx; D.spo.y += dy; }
    const L1 = D.tail, L2 = D.trail, L3 = D.iz, L4 = D.fx;
    kaydirDizi(L1, dx, dy); kaydirDizi(L2, dx, dy); kaydirDizi(L3, dx, dy); kaydirDizi(L4, dx, dy);
  }
  function kaydirDizi(a, dx, dy) { if (!a) return; for (let i = 0; i < a.length; i++) { const n = a[i]; if (n && typeof n.x === 'number') { n.x += dx; n.y += dy; } } }
  function pirilSar() {
    if (typeof window.stepDragon !== 'function' || window.stepDragon.esler16) return;
    const asil = window.stepDragon;
    const sarili = function (dt) {
      if (typeof D === 'undefined' || !D || !Number.isFinite(D.x) || !(dt > 0)) return asil(dt);
      kaydir(-PO.x, -PO.y);
      const pa = typeof parts !== 'undefined' && Array.isArray(parts) ? parts : null, ri = typeof ripples !== 'undefined' && Array.isArray(ripples) ? ripples : null;
      const paN = pa ? pa.length : 0, riN = ri ? ri.length : 0;
      try { asil(dt); } finally {
        let nx = 0, ny = 0;
        if (!P.ucus) {
          pirilHedef();
          const k = 1 - Math.exp(-dt * (PO_SERBEST[D.mode] ? 3.2 : 6)), lim = 300 * dt;   // dönüşte başın üstünden süzülür
          nx = PO.x + clamp((PH.x - PO.x) * k, -lim, lim); ny = PO.y + clamp((PH.y - PO.y) * k, -lim, lim);
          if (PO_SERBEST[D.mode] && !PO_DOKUNUR[D.mode] && !P.kilit) {
            try { kacinma(D.x + nx, D.y + ny); } catch (e) { KC.x = KC.y = 0; }
            const lk = 900 * dt; nx += clamp(KC.x, -lk, lk); ny += clamp(KC.y, -lk, lk);
          }
        } else { const k = 1 - Math.exp(-dt * 8); nx = PO.x * (1 - k); ny = PO.y * (1 - k); }   // uçuşta uçuş kodu yönetir
        if (!Number.isFinite(nx) || !Number.isFinite(ny)) { nx = 0; ny = 0; }
        PO.x = nx; PO.y = ny;
        kaydir(PO.x, PO.y);
        if (pa) for (let i = Math.min(paN, pa.length); i < pa.length; i++) { const n = pa[i]; if (n && typeof n.x === 'number') { n.x += PO.x; n.y += PO.y; } }
        if (ri) for (let i = Math.min(riN, ri.length); i < ri.length; i++) { const n = ri[i]; if (n && typeof n.x === 'number') { n.x += PO.x; n.y += PO.y; } }
      }
    };
    sarili.esler16 = true;
    window.stepDragon = sarili;
  }
  pirilSar();

  // ══════════════ TAŞIYICI ('k16Esler' nesnesini bolum16 ekler; hep NESNELER'in sonunda) ══════════════
  TUR.kaydet('k16Esler', {
    kur() { sifirla(P.x); },
    guncelle(o, dt) {
      o.x = P.x;
      if (!(dt > 0)) return;
      const dtA = Math.min(dt, .05);
      if (DURUM === 'oyun' || DURUM === 'final') {
        try { fezaOlc(dtA); adimBa(dtA); adimBi(dtA); susTemizle(); kartAdim(); dugmeDenetle(dtA); } catch (e) { hata('adim', e); }
      }
      M.adimSonra(Math.min(dt, .1));
    },
    ciz(o, tm) {
      M.cizKarakter(tm);
      if (!DR.ba.cizme) { try { babaanneCiz(tm); } catch (e) { hata('babaanne', e); } cizimSifirla(); }
      else SEP.hazir = false;
      if (!DR.bi.cizme) { try { bilboCiz(tm); } catch (e) { hata('bilbo', e); } cizimSifirla(); }
    },
    cizOn(o, tm) {
      try { susleriCiz('fe', P.x + P.f * 2, P.y - 66, P.f, tm); kartCiz(tm); } catch (e) { hata('cizOn', e); }
      cizimSifirla();
    }
  });
  window.ESLER16 = { sifirla, get ba() { return BA; }, get bi() { return BI; }, devral, birak, git, koy, bak, poz, tepki, sus, susCiz, susleriCiz,
    sepetNoktasi, bilboNokta, kart, aralik: { ba: EN_AZ_BA, bi: EN_AZ_BI }, cizerMi: true,
    get _durum() { return DR; } };   // _durum: yalnız test
})();
