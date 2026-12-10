/* balon15.js — Bölüm 15 "Babaannemin Yün Ülkesi", Durak 9: Bere balonla uçuş (sütun 1480–1900; gün batımı → akşam, ilk yıldızlar).
   Çayırda sönük, kocaman bir örgü bere ve altında iplerle bağlı örgü bir sepet durur. Feza yaklaşınca bere sıcak havayla yavaşça
   şişip balon olur; Feza sepete varınca biner, Babaanne (örgüsü elinde) ve Bilbo (sepetin önünde) da biner, Pırıl yanında süzülür.
   Balon yükselir ve ~45 sn gün batımı göğünde ilerler. Kontrol: oyunun öteki uçuşları gibi — parmağın olduğu yüksekliğe doğru süzülür
   (klavye ↑/↓ yedek); hiç dokunmasa da yolculuk kendi kendine güzelce tamamlanır.
   Gökte: süzülen renkli PONPONLAR (balona değince ya da dokununca "pof", sepete düşer; sayı V15.balon), pamuk bulutlar (içinden
   geçince yumuşakça dağılır, sonra yeniden toplanır), yolun ikinci yarısında yıldızlar (dokununca Babaanne'nin şarkısı çalar).
   Sonda balon Battaniye Tepesi'ne (sütun ~1890) yavaşça iner, herkes iner; P kontrolü temizce geri verilir.

   Kamera: oyun.js B15'te P.ucus doluyken uçuş kamerasını kendiliğinden verir (Feza ekranın solunda, dikeyde P.y'yi izler).
   Balon çok uzun olduğu için uçuşta P.y = ayak - BL_OFS (balonun ortasına doğru) tutulur; çizim ayak konumunu P.y + kayma ile bulur.
   İnişte kayma yumuşakça sıfıra iner, P.y = 720 ile bırakılır (ışınlama yok).
   Canlılık: sepet berenin ağzından sarkaç gibi asılı (hızlanınca geride kalır, salınır); bere ezilip uzar; parmağı az sönümlü
   yayla izler; ponpona çarpınca küçük hop; bulutun içinden geçince herkes bir an pamuk sakallı; üç yerde rüzgâr balonu sallar;
   iniş 4,2 sn, yaylanarak oturur. Yolcular yan yana: Babaanne · Feza · Bilbo (Feza–Babaanne 92, Feza–Bilbo 84).

   Cila turu (10 Aralık 2026; BOLUM15.md §C2.2 "Bere balon" + D9):
   - Görsel: bere önbellek tuvalinde — ribana sütunları (her sütunda küçük V ilmekler, sağda ışık solda gölge, melanj), mat yün
     ışığı (sağ üstten), ağızda ortam gölgesi, sol altta ılık sırt ışığı, siluetin dışına taşan lif hâlesi; üç şişme basamağı
     (.6 / .8 / 1; arası ölçekle). Kenar bandı ribana, tepe YD15 ponponu rüzgârda yaylı. Örgü sepet önbellekte (stockinette + tombul
     bükümlü rulo kenar), ipler bükümlü (YD15.ip). Bulutlar YD15 pamuk bulutu (dağılırken lifler uzar). "Nakış" halkaları KALIN
     BÜKÜMLÜ YÜN ÇEMBER (mekanik aynı): içinden geçince çember sarılıp yumak olur, sepetin önüne asılır. Yumak çapa kalkışta
     çözülüp balonun arkasında çok renkli ip izine döner, inişte yeniden sarılıp yumak olur. Gece tonu: önbellekli siluet + multiply
     (karede gradyan ve renk dizesi yok). Babaanne ve Bilbo dn15KarakterCiz ile (yoksa doğrudan).
   - Eğlence: ponponların yarısı bandın üst ve alt kenarında (seyir yolu onlara yetişmez → parmak anlam kazanır); kaçanı Bilbo
     sepetten eğilip ağzıyla kapar, kendi köşesine bırakır (kaybetme yok). 8 buluttan 3'ü YAY BULUT: balon değince ezilip "boing"
     ile yukarı sektirir; birinin üstünde uyuyan kuzu (dokununca ya da sepet değince ayağını sallayıp meler). Rüzgârda Babaanne'nin
     örgüsünden uçan ip 2 sn gökte kalp çizer, saçlar savrulur. 9 yıldız dokundukça Babaanne temasının notalarını sırayla çalar,
     dokuzu çalınınca kayan yıldız gökte kalp çizer. İp izine dokununca atlama ipi gibi dalgalanıp nota çalar. 4–5 sn'de bir küçük
     olay (esinti, bulut pofu, yıldız, Bilbo, kuzu) → 8 sn kuralı. 15 sn yönlendirme yoksa p_yn_balon_yardim; inişte p_yn_balon_sevinc.
   SES15 (yeni Pırıl cümleleri; kaydı gelene kadar SES.LINES'ta yoksa söylenmez):
     p_yn_balon_halka   "Balonu halkanın içinden geçir!"
     p_yn_balon_ruzgar  "Rüzgâr geldi! Sıkı tutun!"
     p_yn_balon_bilbo   "Bilbo ponponu ağzıyla yakaladı!"
     p_yn_balon_kuzu    "Bulutun üstünde bir kuzu uyuyor!"
   Olaylar: yunBalonBin · yunBalonKalkis · yunBalonPonpon {x,y,renk,n,dokunus,bilbo} · yunBalonBulut {x,y} · yunBalonRuzgar ·
     yunBalonYildiz {x,y,i,n,m} (m = MZ15.tema notası) · yunBalonNakis {n,x,y} (yün çember) · yunBalonInis · yunBalonBitti ·
     YENİ: yunBalonYay {x,y} (yay bulut) · yunBalonKalp {tur:'ruzgar'|'yildiz'}.
   Dışa: window.BALON15.x / .y (sepet ortası, sepet tabanı), .ucuyor, .faz — kuzular vb. izleyebilsin.
   Test: ?sessiz&atla&bolum=15&b15x=1490  (window.BALON15.test('bin') balona hemen bindirir; .test('son') inişe atlar;
     .test('ruzgar') rüzgâr kalbi, .test('yildiz') yıldız finali) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  // ── sabitler (dünya birimi) ──
  const BL_X0 = 1505 * T + T / 2;          // balonun çayırdaki yeri (sepet ortası)
  const BL_X1 = 1889 * T;                  // Battaniye Tepesi'nde iniş yeri (sepet ortası)
  const BL_ZEMIN = 720;
  const BL_TABAN = 8;                      // sepet tabanı zeminden bu kadar yukarıda (ayaklar sepetin tabanında)
  const BL_OFS = 180;                      // uçuşta P.y = ayak - BL_OFS (kamera balonun tamamını görsün)
  const BL_HIZ = 350;                      // seyir hızı (birim/sn) → ~42 sn uçuş (binişten inişe toplam < 60 sn)
  const BL_YUKARI = 470, BL_ASAGI = 650;   // ayakların uçuş bandı (kamera dünyanın tepesine dayanmasın)
  const BL_SEYIR = 505;                    // kalkış yüksekliği (ayak)
  const BL_SEYIR_Y = BL_SEYIR + 15;        // dokunulmazken seyir (ayak, ±8): bandın kenarındaki ponponlara yetişmez → parmak anlam kazanır
  const BL_IN_SURE = 4.2;                  // iniş süresi (sn): yavaşlayarak süzülür, yaylanarak oturur
  const BL_INIS_BAS = BL_X1 - BL_HIZ * BL_IN_SURE / 2;   // inişe başlama (hız sürekli: dışa doğru yavaşlayan eğri)
  const BL_PIV = 150;                      // sarkaç noktası: berenin ağzı (ayaktan yukarı)
  const BL_RUZGAR = [1598, 1702, 1806];    // arada bir rüzgâr balonu sallayıp güldürür (sütun)
  // Yün çemberler (eski "nakış halkaları"; mekanik aynı): [sütun, hedef y (= ayak + 27), renk]
  const nakislar = [[1552,650,'#f4848f'],[1654,504,'#5cc8ba'],[1756,640,'#eaa944'],[1844,507,'#b694e3']]
    .map(([sutun, y, renk], i) => ({ x: sutun * T, y, renk, i, gecildi: false, sar: -1, sx: 0, sy: 0 }));
  const CM_DY = -39, CM_RX = 40, CM_RY = 58;   // çemberin çizimdeki merkezi hedefin 39 birim üstünde: tam hizada sepeti sarar
  // sepet içindeki yerler (sepet ortasına göre x; ayak y'si tabana göre)
  const BL_KENAR_SABIT = 38;
  // Yan yana, üst üste binmeden: Babaanne – Feza ≥ 85, Feza – Bilbo ≥ 75 (TASARIM3); Feza ortada
  const BL_FEZA_DX = 0, BL_FEZA_DY = -36;  // Feza küçük bir yumak taburenin üstünde: başı ve omuzları kenarın üstünde
  const BL_BA_DX = -92, BL_BI_DX = 84, BL_BI_DY = -BL_KENAR_SABIT + 20;   // Bilbo 'sepette' pozu: ön pati uçları y-27 → kenarın üstünde
  const BL_KENAR = 38;                     // sepet kenarının ayaktan yüksekliği
  const BL_SW = 142;                       // sepetin yarı genişliği (üst) — üç yolcu yan yana sığsın
  const BL_CAPA_R = 15;                    // yumak çapanın yarıçapı

  const PI = Math.PI, P2 = PI * 2;
  const bl01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const blYum = k => { k = bl01(k); return k * k * (3 - 2 * k); };
  const blKar = (a, b, k) => a + (b - a) * k;
  const blHash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  const blMz = (ad, o) => { try { if (window.MZ15 && typeof MZ15.cal === 'function') MZ15.cal(ad, o); } catch (e) { /* ses oyunu durdurmaz */ } };
  const YD = () => window.YD15 && YD15.surum ? YD15 : null;   // varlığı çağrı anında denetlenir

  // ── renkler ──
  const RB = {
    bere: '#e0606a', bereG: '#a83e4e', bereA: '#f7a39c', fitil: '#f08a86', fitilG: '#b44a56',
    kenar: '#f2c35e', kenarG: '#c9933a', kenarA: '#ffe29a',
    pon: '#fff3e0', ponG: '#e9cfd8', ponA: '#ffffff',
    sepet: '#d79a5a', sepetG: '#a86c38', sepetA: '#f1c28a', sepetK: '#8a5530',
    ip: '#f6ead2', ipG: '#bda98a',
    bulut: '#fff8f2', bulutG: '#e6d2e4',
    ton: '#8f80c8'           // gece tonu (multiply siluet)
  };
  const BL_PON_RENK = ['#f48fb1', '#8fd6c2', '#f7c95e', '#b6a2ea', '#ff9f7a', '#7fc0f0'];
  const BL_IZ_RENK = ['#f48fb1', '#f7c95e', '#8fd6c2', '#7fc0f0', '#b6a2ea', '#ff9f7a'];   // çok renkli ip izi
  const BL_CAPA_RENK = '#f48fb1';

  // ── durum ──
  const st = {
    faz: 'bekle',      // bekle → bin → kalk → uc → in → cik → bitti
    t: 0, sis: 0,      // sis: berenin şişme oranı 0..1
    bx: BL_X0, fy: BL_ZEMIN - BL_TABAN, vx: 0, ofs: 0, hedefY: BL_SEYIR, vy: 0,
    fezaPoz: 'ayakta', sevT: 0,
    baPoz: 'or', baPozB: 'or', baGecis: 1,
    girX: 0, girY: 0, baX0: 0, baY0: 0, biX0: 0, biY0: 0,
    sepet: [], sepetYer: [],     // sepete düşmüş ponponların renkleri; yer 0: sol köşe yığını, 1: Bilbo'nun köşesi
    sesP: false, sesY: false, sesI: false, ipucu: 0, isik: 0,
    yerdeT: 0,
    th: 0, thV: 0,               // sepetin sarkaç açısı (ağız noktası çevresinde) ve hızı
    ez: 0, ezV: 0,               // berenin ezilme-uzama yayı (ponpon hopu, iniş)
    sepEz: 0,                    // inişte sepetin ezilmesi
    sakal: 0,                    // bulut sakalı (1 → herkes pamuk sakallı; yavaşça dökülür)
    ruz: 0, ruzI: 0, pomA: 0, pomV: 0,   // rüzgâr; ponponun dönüşü
    pomX: 0, pomXV: 0,           // tepe ponponunun yaylı yan salınımı
    esin: 0,                     // hafif esinti (saç ve ip izi kıpırdar; Babaanne şaşırmaz)
    nota: 0,                     // yıldız notası sırası (Babaanne teması)
    fzPoz: 'ayakta', fzPozB: 'ayakta', fzGecis: 1,
    sesG: false, sesB: false, sesH: false, sesR: false, sesK: false, sesBi: false, sesS: false,
    olayT: 0, olayI: 0,          // 8 sn kuralı: son olaydan beri geçen süre; sıradaki zamanlı olay
    dumenYok: 0,                 // yönlendirmesiz geçen süre (15 sn → yardım cümlesi)
    biKap: null, biKapT: 0, biKapUst: false, biEg: 0, biEgV: 0, biEgH: 0, biHop: 0,   // Bilbo'nun ponpon kapışı ve eğilmesi
    kalpT: -1, yKalpT: -1,       // rüzgâr kalbi (Babaanne'nin ipi) · yıldız finali (kayan yıldız kalbi)
    kuzuT: 0,                    // yay buluttaki kuzu uyandı (ayak sallar, meler)
    izL: 0, ipDalga: 0, ipDalgaT: 0, ipNota: 0,   // ip izi görünen oranı; atlama ipi dalgası
    capaR: BL_CAPA_R, capaDon: 0, capaX: 0, capaY: 0, capaYer: true,   // yumak çapa
    tAcik: 0                     // durak açıldıktan beri (önbellek ısıtması 1,2 sn sonra)
  };
  V15.balon = V15.balon || 0;
  V15.balonRenk = V15.balonRenk || [];

  // Pırıl'ın konumu (balonun yanında, yumuşak izler)
  const PR = { x: 0, y: 0, hazir: false };

  // ── gün ilerleyişi: DUNYA'nın dn15Gun'u; durak içinde ortada turuncudan mora geçiş (dn15Gun burada sabitse de) ──
  function blGun(x) {
    const g0 = typeof window.dn15Gun === 'function' ? window.dn15Gun(x) : .66;
    const c = x / T, kendi = .66 + .3 * blYum((c - 1600) / 220);
    return Math.max(g0, Math.min(1, kendi));
  }

  // ══════════════ gökteki nesneler ══════════════
  // Ponponlar: [sütun, y, tür] — tür 0: seyir yolunda (dokunmadan da toplanır); 1: bandın üst kenarı; 2: alt kenarı
  // (kenardakilere parmakla gidilir; kaçarsa Bilbo sepetten eğilip ağzıyla kapar)
  const PONLAR = [[1546, 300, 0], [1562, 64, 1], [1578, 220, 0], [1606, 586, 2], [1620, 340, 0], [1636, 64, 1], [1650, 260, 0],
    [1666, 586, 2], [1696, 470, 0], [1712, 64, 1], [1728, 200, 0], [1744, 586, 2], [1768, 320, 0], [1798, 64, 1]].map(([c, y, tur], i) => ({
    x: c * T, y, y0: y, tur, renk: BL_PON_RENK[i % BL_PON_RENK.length], faz: i * 1.37, durum: 0 /* 0 süzülüyor, 1 sepete uçuyor, 2 sepette, 3 Bilbo'nun ağzına uçuyor, 4 Bilbo'nun ağzında */,
    u: 0, sx: 0, sy: 0, pof: 0, px: 0, py: 0, yer: 0
  }));
  // Pamuk bulutlar: [sütun, y, boy, resim türü 0..2, yay (1: zıplatır), kuzu (1: üstünde uyuyan kuzu)]
  const BULUTLAR = [[1530, 210, 1.1, 0], [1590, 575, 1, 1, 1], [1622, 170, 1.2, 2], [1680, 618, 1.1, 0, 1, 1], [1710, 290, 1.15, 1],
    [1752, 160, .95, 2], [1782, 600, 1, 2, 1], [1840, 250, 1, 0]].map(([c, y, b, tur, yay, kuzu], i) => ({
    x: c * T, y, b, tur, yay: !!yay, kuzu: !!kuzu, faz: i * 2.1, dag: 0, dagV: 0, toplaT: 0, puf: 0, ez: 0, ezV: 0, cd: 0
  }));
  // Bulut parçaları (yerel; boy ile ölçeklenir): dx, dy, r, dağılma yönü
  const BULUT_PAR = [[-58, 6, 30, -1.1, .2], [-22, -12, 40, -.4, -1], [22, -16, 42, .5, -1], [58, 2, 32, 1.1, .1], [0, 14, 36, 0, .8], [-34, 18, 26, -.9, .9], [36, 18, 26, .9, .9]];
  // Yıldızlar (ekran-paralaks: kamera ilerledikçe yavaşça geri kayar → uzun süre görünür). [görünme sütunu, ekran x oranı, y, boy]
  const YILDIZLAR = [[1690, .55, 40, 1], [1702, .78, 95, .9], [1714, .93, 30, 1], [1726, .66, 140, .85], [1738, .86, 165, .9],
    [1750, .48, 110, .95], [1762, .72, 22, 1.05], [1774, .96, 120, .85], [1786, .6, 75, 1]].map(([c, ex, y, b], i) => ({
    c, ex, y, b, i, gor: 0, cin: 0, cinT: 0, wx: 0, wy: 0, cinSay: 0, yan: 0
  }));
  const BL_PAR = [];   // "pof" lifleri ve ışıltılar (sabit havuz; karede yeni nesne yok)
  for (let i = 0; i < 60; i++) BL_PAR.push({ a: 0, x: 0, y: 0, vx: 0, vy: 0, r: 0, renk: '#fff', tip: 0 });
  function blParca(x, y, renk, n, tip) {
    let k = 0;
    for (let i = 0; i < BL_PAR.length && k < n; i++) {
      const p = BL_PAR[i]; if (p.a > 0) continue;
      const an = (k / n) * P2 + Math.random() * .5, h = 60 + Math.random() * 90;
      p.a = 1; p.x = x; p.y = y; p.vx = Math.cos(an) * h; p.vy = Math.sin(an) * h - 20; p.r = tip ? 2.5 + Math.random() * 2 : 5 + Math.random() * 5;
      p.renk = renk; p.tip = tip || 0; k++;
    }
  }

  // Kalp eğrisi (49 nokta; alt uçtan başlar, saat yönünün tersine döner). Birim: x ±16, y −12..17 (aşağı +)
  const KALP = new Float32Array(98);
  for (let i = 0; i <= 48; i++) {
    const t = PI + i / 48 * P2, s = Math.sin(t);
    KALP[i * 2] = 16 * s * s * s;
    KALP[i * 2 + 1] = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  }

  // ══════════════ önbellek tuvalleri (bir kez çizilir) ══════════════
  function blTuval(w, h) { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h)); return c; }
  function blCozunurluk() { const s = typeof S === 'number' && S > 0 ? S : 1.3; return Math.max(1.1, Math.min(1.6, s)); }
  // Gece tonu için düşük çözünürlüklü siluet (yol işlevi c'ye çizer); multiply ile çizilir
  function blSiluet(x0, y0, x1, y1, yol, a) {
    const olc = .45, im = blTuval((x1 - x0) * olc, (y1 - y0) * olc), c = im.getContext('2d');
    c.scale(olc, olc); c.translate(-x0, -y0);
    c.fillStyle = RB.ton; yol(c, a); c.fill();
    im.x0 = x0; im.y0 = y0; im.w = x1 - x0; im.h = y1 - y0;
    return im;
  }
  function blResimCiz(c, im) { c.drawImage(im, im.x0, im.y0, im.w, im.h); }
  function blTonCiz(c, im, a) {   // multiply: berenin/sepetin kendi değeri korunur, akşamın morluğuna çekilir
    if (!im || a < .02) return;
    const op = c.globalCompositeOperation, ga = c.globalAlpha;
    c.globalCompositeOperation = 'multiply'; c.globalAlpha = ga * a;
    c.drawImage(im, im.x0, im.y0, im.w, im.h);
    c.globalCompositeOperation = op; c.globalAlpha = ga;
  }

  // ── bere: üç şişme basamağı (yerel: ağız (0,0), yukarı −y) ──
  const BERE_S = [.6, .8, 1];
  const BERE = [null, null, null];   // tuval (+ .ton siluet)
  let BANT = null, SEPET = null, YILDIZ_SPR = null, PON_ESKI = null;
  const CEMBER = new Map();           // renk → çember tuvali
  const BULUT_TON = [null, null, null];
  const bereW = s => blKar(70, 145, s), bereH = s => blKar(70, 212, s), bereE = s => blKar(10, 22, s);   // genişlik, yükseklik, eğiklik
  function blBereYol(c, s) {
    const w = bereW(s), h = bereH(s), e = bereE(s);
    c.beginPath();
    c.moveTo(-74, -30);
    c.bezierCurveTo(-w - 20, -40 - h * .2, -w + 4, -h * .9, -10 + e, -h);
    c.bezierCurveTo(w * .55 + e, -h * 1.06, w + 22 + e * .5, -h * .45, 74, -30);
    c.closePath();
  }
  function blBereUret(i) {
    const s = BERE_S[i], w = bereW(s), h = bereH(s), e = bereE(s), olc = blCozunurluk() * (i === 2 ? 1 : .85);
    const x0 = -w - 36, x1 = w + 36 + e, y0 = -h * 1.1 - 18, y1 = -18;
    const im = blTuval((x1 - x0) * olc, (y1 - y0) * olc), c = im.getContext('2d');
    c.scale(olc, olc); c.translate(-x0, -y0);
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.fillStyle = '#a2404f'; blBereYol(c, s); c.fill();                 // sütun aralarının koyu oluğu
    c.save(); blBereYol(c, s); c.clip();
    // ribana sütunları: ağızdan tepeye kıvrılan tombul dikey kabartmalar (her biri melanj tonlu, sağda ışık solda gölge, içinde V ilmekler)
    const N = 17, gen = 2 * 128 * (w / 145) / (N - 1), nV = Math.max(6, Math.round(h / 8.5));
    for (let j = 0; j < N; j++) {
      const k = (j / (N - 1) * 2 - 1) * 1.25;
      const ax = k * 74, mx = k * (w + 10) + e * .3, tx = -10 + e + k * 12, ay = -24, my = -h * .55, ty = -h + 2;
      const v = blHash(j * 7.3 + i * 3);
      c.strokeStyle = v < .33 ? '#d95a66' : v < .66 ? '#e0626c' : '#e66c74'; c.lineWidth = gen * .74;
      c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(mx, my, tx, ty); c.stroke();
      c.strokeStyle = 'rgba(255,196,186,.42)'; c.lineWidth = gen * .2;
      c.beginPath(); c.moveTo(ax + gen * .2, ay); c.quadraticCurveTo(mx + gen * .2, my, tx + gen * .1, ty); c.stroke();
      c.strokeStyle = 'rgba(120,30,50,.3)'; c.lineWidth = gen * .14;
      c.beginPath(); c.moveTo(ax - gen * .3, ay); c.quadraticCurveTo(mx - gen * .3, my, tx - gen * .14, ty); c.stroke();
      c.lineWidth = Math.max(.7, gen * .11);
      for (let kat = 0; kat < 2; kat++) {   // önce gölgesi, sonra açık ilmek çizgisi (yuvarlak iplik okunur)
        c.strokeStyle = kat ? 'rgba(255,216,206,.36)' : 'rgba(110,26,46,.22)';
        c.beginPath();
        for (let q = 1; q < nV; q++) {
          const u = q / nV, iu = 1 - u, d = kat ? 0 : .8;
          const px = iu * iu * ax + 2 * iu * u * mx + u * u * tx, py = iu * iu * ay + 2 * iu * u * my + u * u * ty + d;
          const vw = gen * .25 * (1 - u * .55), vh = vw * .8;
          c.moveTo(px - vw, py - vh); c.lineTo(px, py + vh * .6); c.lineTo(px + vw, py - vh);
        }
        c.stroke();
      }
    }
    // mat küre ışığı: sağ üst açık, sol alt gölge (yalnız boyalı yere)
    c.globalCompositeOperation = 'source-atop';
    let q = c.createRadialGradient(w * .34 + e, -h * .8, 6, w * .1, -h * .55, h * 1.02);
    q.addColorStop(0, 'rgba(255,226,214,.30)'); q.addColorStop(.35, 'rgba(255,226,214,0)'); q.addColorStop(.7, 'rgba(90,24,48,.12)'); q.addColorStop(1, 'rgba(70,16,40,.42)');
    c.fillStyle = q; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    q = c.createLinearGradient(0, -72, 0, -22);   // ağız çevresinde ortam gölgesi (bandın altı)
    q.addColorStop(0, 'rgba(70,16,40,0)'); q.addColorStop(1, 'rgba(70,16,40,.4)');
    c.fillStyle = q; c.fillRect(x0, -72, x1 - x0, 54);
    q = c.createRadialGradient(-w * .85, -h * .32, 4, -w * .85, -h * .32, w * .6);   // sol altta ılık sırt ışığı
    q.addColorStop(0, 'rgba(255,190,140,.18)'); q.addColorStop(1, 'rgba(255,190,140,0)');
    c.fillStyle = q; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.globalCompositeOperation = 'source-over';
    c.lineWidth = .8;   // yüzeyde kısa lif ışıltıları
    for (let j = 0; j < 110; j++) {
      const px = x0 + blHash(j * 3.1 + i) * (x1 - x0), py = y0 + blHash(j * 5.7 + i) * (y1 - y0), a = blHash(j * 9.3) * P2, L = 2 + blHash(j * 2.9) * 3.5;
      c.strokeStyle = j % 3 ? 'rgba(255,222,212,.3)' : 'rgba(130,40,60,.2)';
      c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + Math.cos(a + .6) * L * .6, py + Math.sin(a + .6) * L * .6, px + Math.cos(a) * L, py + Math.sin(a) * L); c.stroke();
    }
    c.restore();
    // yumuşak kenar + lif hâlesi: siluetin dışına taşan kısa kıvrık lifler (ışık alan sağ üstte açık) + birkaç uzun başıboş lif
    c.strokeStyle = 'rgba(255,190,182,.16)'; c.lineWidth = 2.6; blBereYol(c, s); c.stroke();
    const B = [[-74, -30, -w - 20, -40 - h * .2, -w + 4, -h * .9, -10 + e, -h], [-10 + e, -h, w * .55 + e, -h * 1.06, w + 22 + e * .5, -h * .45, 74, -30]];
    c.lineWidth = .8;
    for (let b = 0; b < 2; b++) {
      const P = B[b];
      for (let j = 0; j < 120; j++) {
        const u = (j + blHash(j * 1.7 + b * 13 + i)) / 120, iu = 1 - u;
        const x = iu * iu * iu * P[0] + 3 * iu * iu * u * P[2] + 3 * iu * u * u * P[4] + u * u * u * P[6];
        const y = iu * iu * iu * P[1] + 3 * iu * iu * u * P[3] + 3 * iu * u * u * P[5] + u * u * u * P[7];
        if (y > -38) continue;   // bant örter
        let tx = 3 * iu * iu * (P[2] - P[0]) + 6 * iu * u * (P[4] - P[2]) + 3 * u * u * (P[6] - P[4]);
        let ty = 3 * iu * iu * (P[3] - P[1]) + 6 * iu * u * (P[5] - P[3]) + 3 * u * u * (P[7] - P[5]);
        const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
        const nx = ty, ny = -tx, lam = nx * .62 - ny * .78;
        const L = (2.4 + blHash(j * 4.3 + b) * 4.2) * (j % 13 === 0 ? 2.8 : 1), bk = (blHash(j * 6.1 + b) - .5) * 1.4;
        const sx = x - nx * 1.5, sy = y - ny * 1.5;
        c.strokeStyle = lam > 0 ? 'rgba(255,204,194,.58)' : 'rgba(196,84,98,.42)';
        c.beginPath(); c.moveTo(sx, sy);
        c.quadraticCurveTo(sx + (nx + tx * bk) * L * .6, sy + (ny + ty * bk) * L * .6, sx + (nx + tx * bk * .5) * L, sy + (ny + ty * bk * .5) * L);
        c.stroke();
      }
    }
    im.x0 = x0; im.y0 = y0; im.w = x1 - x0; im.h = y1 - y0;
    im.ton = blSiluet(x0, y0, x1, y1, blBereYol, s);
    return im;
  }
  // Kenar bandı (ribana): yerel ağız koordinatı
  function blBantYol(c) { c.beginPath(); c.moveTo(-78, -34); c.quadraticCurveTo(0, -44, 78, -34); c.lineTo(76, 0); c.quadraticCurveTo(0, 8, -76, 0); c.closePath(); }
  function blBantUret() {
    const olc = blCozunurluk(), x0 = -86, x1 = 86, y0 = -54, y1 = 14;
    const im = blTuval((x1 - x0) * olc, (y1 - y0) * olc), c = im.getContext('2d');
    c.scale(olc, olc); c.translate(-x0, -y0); c.lineCap = 'round';
    let desen = null;
    const Y = YD();
    if (Y) { try { const k = Y.ribanaKaro(RB.kenar, { w: 7, h: 42, sutun: 6, olc: 2 }); desen = c.createPattern(k, 'repeat'); if (desen && desen.setTransform && typeof DOMMatrix === 'function') desen.setTransform(new DOMMatrix([1 / k.olc, 0, 0, 1 / k.olc, -3, -46])); else desen = null; } catch (e) { desen = null; } }
    c.fillStyle = desen || RB.kenar; blBantYol(c); c.fill();
    c.save(); blBantYol(c); c.clip();
    if (!desen) {   // yedek: kalın dikey fitiller
      for (let i = -7; i <= 7; i++) { const x = i * 11.5; c.strokeStyle = RB.kenarG; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 3, -46); c.lineTo(x + 3, 10); c.stroke(); c.strokeStyle = RB.kenarA; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 1, -46); c.lineTo(x - 1, 10); c.stroke(); }
    }
    c.globalCompositeOperation = 'source-atop';
    let q = c.createLinearGradient(-78, 0, 78, 0);   // silindir ışığı: uçlar gölgede, sağ orta açık
    q.addColorStop(0, 'rgba(110,60,20,.36)'); q.addColorStop(.22, 'rgba(110,60,20,.06)'); q.addColorStop(.62, 'rgba(255,240,200,.18)'); q.addColorStop(.9, 'rgba(110,60,20,.1)'); q.addColorStop(1, 'rgba(110,60,20,.3)');
    c.fillStyle = q; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    q = c.createLinearGradient(0, -44, 0, 8);         // yuvarlanmış üst kenar açık, alt kenarda ortam gölgesi
    q.addColorStop(0, 'rgba(255,240,200,.26)'); q.addColorStop(.3, 'rgba(255,240,200,0)'); q.addColorStop(.72, 'rgba(110,60,20,0)'); q.addColorStop(1, 'rgba(110,60,20,.32)');
    c.fillStyle = q; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.globalCompositeOperation = 'source-over';
    c.restore();
    c.strokeStyle = 'rgba(255,238,176,.6)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-74, -35.5); c.quadraticCurveTo(0, -45.5, 74, -35.5); c.stroke();
    c.strokeStyle = 'rgba(150,96,30,.34)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-74, 1); c.quadraticCurveTo(0, 8.5, 74, 1); c.stroke();
    c.lineWidth = .75;   // kenar lifleri
    for (let j = 0; j < 140; j++) {
      const ust = j % 2 === 0, u = blHash(j * 2.3 + 1) * 2 - 1, x = u * 76, y = ust ? -34 - 10 * (1 - u * u) : 4 * (1 - u * u) + .5;
      const L = 2 + blHash(j * 3.7) * 3.4, a = (ust ? -PI / 2 : PI / 2) + (blHash(j * 5.1) - .5) * 1.4;
      c.strokeStyle = ust ? 'rgba(255,240,190,.55)' : 'rgba(170,120,50,.4)';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + .5) * L * .6, y + Math.sin(a + .5) * L * .6, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke();
    }
    im.x0 = x0; im.y0 = y0; im.w = x1 - x0; im.h = y1 - y0;
    im.ton = blSiluet(x0, y0, x1, y1, blBantYol);
    return im;
  }
  // Sepet: yerel (0,0) = taban ortası (ayakların bastığı yer)
  function blSepetYol(c) {
    c.beginPath();
    c.moveTo(-BL_SW, -BL_KENAR); c.lineTo(BL_SW, -BL_KENAR);
    c.quadraticCurveTo(BL_SW - 4, -10, BL_SW - 14, 8); c.quadraticCurveTo(0, 14, -BL_SW + 14, 8);
    c.quadraticCurveTo(-BL_SW + 4, -10, -BL_SW, -BL_KENAR); c.closePath();
  }
  function blSepetSiluetYol(c) { blSepetYol(c); c.rect(-BL_SW - 6, -BL_KENAR - 8, BL_SW * 2 + 12, 14); }
  function blSepetUret() {
    const olc = blCozunurluk(), x0 = -BL_SW - 14, x1 = BL_SW + 14, y0 = -BL_KENAR - 16, y1 = 20;
    const im = blTuval((x1 - x0) * olc, (y1 - y0) * olc), c = im.getContext('2d');
    c.scale(olc, olc); c.translate(-x0, -y0); c.lineCap = 'round'; c.lineJoin = 'round';
    let desen = null;
    const Y = YD();
    if (Y) { try { const k = Y.ilmekKaro(RB.sepet, { iw: 15, ih: 12, sutun: 6, sira: 3, olc: 2 }); desen = c.createPattern(k, 'repeat'); if (desen && desen.setTransform && typeof DOMMatrix === 'function') desen.setTransform(new DOMMatrix([1 / k.olc, 0, 0, 1 / k.olc, -45, -BL_KENAR + 3])); else desen = null; } catch (e) { desen = null; } }
    c.fillStyle = desen || RB.sepet; blSepetYol(c); c.fill();
    c.save(); blSepetYol(c); c.clip();
    if (!desen) {   // yedek: iri V ilmek sıraları
      for (let r = 0; r < 3; r++) {
        const y = -BL_KENAR + 12 + r * 15;
        for (let i = -6; i <= 6; i++) {
          const x = i * 15 + (r % 2) * 7;
          c.strokeStyle = RB.sepetG; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x, y + 4); c.lineTo(x + 6, y - 6); c.stroke();
          c.strokeStyle = RB.sepetA; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 6, y - 7); c.lineTo(x, y + 2); c.lineTo(x + 6, y - 7); c.stroke();
        }
      }
    }
    c.globalCompositeOperation = 'source-atop';
    let q = c.createLinearGradient(-BL_SW, 0, BL_SW, 0);   // ışık sağ üstten: sol gölgede
    q.addColorStop(0, 'rgba(70,34,14,.32)'); q.addColorStop(.45, 'rgba(70,34,14,.04)'); q.addColorStop(.8, 'rgba(255,236,200,.12)'); q.addColorStop(1, 'rgba(70,34,14,.14)');
    c.fillStyle = q; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    q = c.createLinearGradient(0, -BL_KENAR, 0, 14);         // kenarın altında gölge, dipte ortam gölgesi
    q.addColorStop(0, 'rgba(70,34,14,.32)'); q.addColorStop(.2, 'rgba(70,34,14,0)'); q.addColorStop(.7, 'rgba(70,34,14,0)'); q.addColorStop(1, 'rgba(70,34,14,.34)');
    c.fillStyle = q; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.globalCompositeOperation = 'source-over';
    c.restore();
    // tombul bükümlü rulo kenar
    c.strokeStyle = RB.sepetG; c.lineWidth = 13; c.beginPath(); c.moveTo(-BL_SW, -BL_KENAR + 1); c.lineTo(BL_SW, -BL_KENAR + 1); c.stroke();
    c.strokeStyle = RB.sepet; c.lineWidth = 9.5; c.beginPath(); c.moveTo(-BL_SW + 1, -BL_KENAR); c.lineTo(BL_SW - 1, -BL_KENAR); c.stroke();
    c.strokeStyle = 'rgba(100,56,24,.42)'; c.lineWidth = 2.2;   // büküm izleri (çapraz)
    c.beginPath(); for (let x = -BL_SW + 6; x < BL_SW - 2; x += 9) { c.moveTo(x - 2, -BL_KENAR + 5); c.lineTo(x + 5, -BL_KENAR - 4.5); } c.stroke();
    c.strokeStyle = 'rgba(255,224,170,.7)'; c.lineWidth = 1.6;
    c.beginPath(); for (let x = -BL_SW + 9; x < BL_SW - 2; x += 9) { c.moveTo(x - 1, -BL_KENAR + 1); c.lineTo(x + 3, -BL_KENAR - 3.6); } c.stroke();
    c.lineWidth = .75;   // rulonun lif hâlesi
    for (let j = 0; j < 110; j++) {
      const x = -BL_SW + blHash(j * 1.9 + 4) * BL_SW * 2, ust = j % 3 !== 0, y = ust ? -BL_KENAR - 5.5 : -BL_KENAR + 6.5;
      const L = 2 + blHash(j * 4.1) * 3.4, a = (ust ? -PI / 2 : PI / 2) + (blHash(j * 6.3) - .5) * 1.5;
      c.strokeStyle = ust ? 'rgba(255,230,180,.5)' : 'rgba(120,70,30,.32)';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + .5) * L * .6, y + Math.sin(a + .5) * L * .6, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke();
    }
    im.x0 = x0; im.y0 = y0; im.w = x1 - x0; im.h = y1 - y0;
    im.ton = blSiluet(x0, y0, x1, y1, blSepetSiluetYol);
    return im;
  }
  // Yün çember: kalın halkanın çevresine eğik sarılmış bükümlü iplik + lif hâlesi + altta sarkan gevşek uç ve küçük püskül
  function blCemberUret(renk) {
    const olc = blCozunurluk() * .8, x0 = -CM_RX - 16, x1 = CM_RX + 18, y0 = -CM_RY - 16, y1 = CM_RY + 46;
    const im = blTuval((x1 - x0) * olc, (y1 - y0) * olc), c = im.getContext('2d');
    c.scale(olc, olc); c.translate(-x0, -y0); c.lineCap = 'round'; c.lineJoin = 'round';
    const Y = YD(), P = Y ? Y.palet(renk) : { a: renk, o: renk, k: renk, g: renk, l: '#ffffff' };
    // gevşek uç (halkanın arkasından sarkar, ucu kıvrık) + püskül
    const ipC = (ax, ay, cx, cy, bx, by, k) => {
      if (Y) { Y.ip(c, ax, ay, cx, cy, bx, by, k, renk); return; }
      c.strokeStyle = P.k; c.lineWidth = k; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(cx, cy, bx, by); c.stroke();
    };
    ipC(8, CM_RY - 2, 18, CM_RY + 14, 10, CM_RY + 24, 4.2);
    ipC(10, CM_RY + 24, 2, CM_RY + 32, 9, CM_RY + 36, 3.8);
    c.strokeStyle = P.l; c.lineWidth = 1;
    c.beginPath(); for (let j = 0; j < 5; j++) { const a = PI * .25 + j * .14; c.moveTo(9, CM_RY + 36); c.lineTo(9 + Math.cos(a) * 7, CM_RY + 36 + Math.sin(a) * 8); } c.stroke();
    // halkanın gövdesi (oluk tonu) — sarımlar bunun üstüne
    c.lineWidth = 15; c.strokeStyle = P.g; c.beginPath(); c.ellipse(0, 1, CM_RX, CM_RY, 0, 0, P2); c.stroke();
    c.lineWidth = 11; c.strokeStyle = P.k; c.beginPath(); c.ellipse(0, 0, CM_RX, CM_RY, 0, 0, P2); c.stroke();
    // eğik sarımlar (her tur: koyu kenar + ışığa göre orta ton + ince açık orta çizgi)
    const n = 46;
    for (let j = 0; j < n; j++) {
      const a = (j + .5) / n * P2, ca = Math.cos(a), sa = Math.sin(a), x = ca * CM_RX, y = sa * CM_RY;
      let nx = ca / CM_RX, ny = sa / CM_RY; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
      const tx = -ny, ty = nx, lam = nx * .62 - ny * .78;
      const ix = x - nx * 6.6 + tx * 2.6, iy = y - ny * 6.6 + ty * 2.6, ox = x + nx * 6.6 - tx * 2.6, oy = y + ny * 6.6 - ty * 2.6;
      const mx = x + tx * 1.4 + nx * .4, my = y + ty * 1.4 + ny * .4;
      c.strokeStyle = P.g; c.lineWidth = 3.8; c.beginPath(); c.moveTo(ix, iy); c.quadraticCurveTo(mx, my, ox, oy); c.stroke();
      c.strokeStyle = lam > .3 ? P.a : lam < -.35 ? P.k : P.o; c.lineWidth = 2.8; c.beginPath(); c.moveTo(ix, iy); c.quadraticCurveTo(mx, my, ox, oy); c.stroke();
      c.strokeStyle = P.l; c.globalAlpha = lam > 0 ? .62 : .32; c.lineWidth = .8;
      c.beginPath(); c.moveTo(ix + .6, iy - .7); c.quadraticCurveTo(mx + .6, my - .7, ox + .6, oy - .7); c.stroke(); c.globalAlpha = 1;
    }
    // lif hâlesi (dış ve iç kenar)
    c.lineWidth = .8;
    for (let j = 0; j < 130; j++) {
      const a = blHash(j * 2.7 + 3) * P2, ca = Math.cos(a), sa = Math.sin(a), dis = j % 3 !== 0;
      let nx = ca / CM_RX, ny = sa / CM_RY; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
      const yon = dis ? 1 : -1, sx = ca * CM_RX + nx * 6.4 * yon, sy = sa * CM_RY + ny * 6.4 * yon, L = 2 + blHash(j * 5.3) * 3.6, b = (blHash(j * 7.9) - .5) * 1.3;
      const lam = nx * .62 - ny * .78;
      c.strokeStyle = lam * yon > 0 ? P.l : P.k; c.globalAlpha = lam * yon > 0 ? .55 : .38;
      c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + (nx * yon - ny * b) * L * .6, sy + (ny * yon + nx * b) * L * .6, sx + nx * yon * L, sy + ny * yon * L); c.stroke();
    }
    c.globalAlpha = 1;
    im.x0 = x0; im.y0 = y0; im.w = x1 - x0; im.h = y1 - y0;
    return im;
  }
  function blCember(renk) { let im = CEMBER.get(renk); if (!im) { im = blCemberUret(renk); CEMBER.set(renk, im); } return im; }
  // Bulut gece tonu siluetleri (YD15 bulut resminden)
  function blBulutTon(tur) {
    if (BULUT_TON[tur]) return BULUT_TON[tur];
    const Y = YD(); if (!Y) return null;
    const src = Y.bulutResmi(tur, 0), olc = .4, im = blTuval(src.width * olc, src.height * olc), c = im.getContext('2d');
    c.drawImage(src, 0, 0, im.width, im.height);
    c.globalCompositeOperation = 'source-in'; c.fillStyle = '#a99ad8'; c.fillRect(0, 0, im.width, im.height);
    return (BULUT_TON[tur] = im);
  }
  // Yıldız: 96×96, yumuşak hâle + yuvarlak köşeli beş köşe (ışık; yün değil)
  function blYildizUret() {
    const c = blTuval(96, 96), x = c.getContext('2d');
    x.translate(48, 48);
    const h = x.createRadialGradient(0, 0, 4, 0, 0, 46);
    h.addColorStop(0, 'rgba(255,240,190,.55)'); h.addColorStop(.45, 'rgba(255,225,160,.18)'); h.addColorStop(1, 'rgba(255,220,160,0)');
    x.fillStyle = h; x.beginPath(); x.arc(0, 0, 46, 0, P2); x.fill();
    x.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 7.5 : 17, a = -PI / 2 + i * PI / 5; const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.closePath(); x.lineJoin = 'round'; x.lineWidth = 5; x.strokeStyle = '#ffe58a'; x.stroke();
    x.fillStyle = '#fff3b8'; x.fill();
    return c;
  }
  // YD15 yokken ponpon yedeği (eski 64×64 tüylü top)
  function blPonEski(renk) {
    if (!PON_ESKI) PON_ESKI = new Map();
    let c = PON_ESKI.get(renk);
    if (c) return c;
    c = blTuval(64, 64); const x = c.getContext('2d');
    x.translate(32, 32);
    const gr = x.createRadialGradient(-8, -9, 3, 0, 0, 28);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(.55, renk); gr.addColorStop(1, renk);
    x.fillStyle = gr; x.beginPath(); x.arc(0, 0, 22, 0, P2); x.fill();
    for (let i = 0; i < 26; i++) { const a = i / 26 * P2, rr = 21 + (i % 3) * 1.6; x.beginPath(); x.arc(Math.cos(a) * rr, Math.sin(a) * rr, 4.2 + (i % 2), 0, P2); x.fill(); }
    PON_ESKI.set(renk, c);
    return c;
  }
  function blPonponCiz(c, x, y, r, renk, sx, sy) {
    const Y = YD();
    if (Y) { PON_O.sx = sx || 1; PON_O.sy = sy || 1; Y.ponpon(c, x, y, r, renk, PON_O); return; }
    const im = blPonEski(renk), k = r / 26;
    c.drawImage(im, x - 32 * k * (sx || 1), y - 32 * k * (sy || 1), 64 * k * (sx || 1), 64 * k * (sy || 1));
  }
  const PON_O = { sx: 1, sy: 1, don: 0, hale: 1 };
  const TEPE_O = { sx: 1, sy: 1, don: 0, hale: 1.1 };
  const YUM_O = { don: 0, ez: 0, uc: 0, ucFaz: 0, hale: 1, tohum: 0 };
  const PAM_O = { renk: '#fffaf2', golge: '#f3c9b8', tohum: 0, cekik: 0 };
  const IP_O = { alfa: 1 };

  // Önbellek ısıtma: karede en çok bir iş (rüyanın 1,2. saniyesinden sonra); gerekirse çizim anında da üretilir
  let isitIstendi = false;
  function blIsit() {
    if (st.tAcik < 1.2) return;
    if (!isitIstendi && P.x > BL_X0 - 3200) {
      isitIstendi = true;
      const Y = YD();
      if (Y && typeof Y.isitIste === 'function') {
        try {
          const is = [['bulut', 0], ['bulut', 1], ['bulut', 2], ['ponpon', RB.pon, 'o']];
          for (const r of BL_PON_RENK) { is.push(['ponpon', r, 'o']); is.push(['ponpon', r, 'k']); }
          for (const n of nakislar) is.push(['yumak', n.renk, 'k']);
          is.push(['yumak', BL_CAPA_RENK, 'k']); is.push(['pamuk', '#fffaf2', 'o', 0]); is.push(['pamuk', '#fffaf2', 'k', 0]);
          Y.isitIste(is);
        } catch (e) { /* ısıtma isteğe bağlı */ }
      }
    }
    if (P.x < BL_X0 - 2600 || P.x > BL_X1 + 600) return;
    try {
      if (!BANT) { BANT = blBantUret(); return; }
      for (let i = 0; i < 3; i++) if (!BERE[i] && (i === 2 || st.faz === 'bekle' || st.faz === 'bin' || st.faz === 'cik' || st.faz === 'bitti')) { BERE[i] = blBereUret(i); return; }
      if (!SEPET) { SEPET = blSepetUret(); return; }
      if (!YILDIZ_SPR) { YILDIZ_SPR = blYildizUret(); return; }
      for (const n of nakislar) if (!CEMBER.has(n.renk)) { CEMBER.set(n.renk, blCemberUret(n.renk)); return; }
      for (let t = 0; t < 3; t++) if (!BULUT_TON[t] && YD()) { blBulutTon(t); return; }
    } catch (e) { /* ısıtma oyunu durdurmaz */ }
    // uçuşta yalnız tam şişmiş bere gerekir: küçük basamaklar bellekten çıkar (inişte gerekirse yeniden üretilir)
    if ((st.faz === 'uc' || st.faz === 'in') && (BERE[0] || BERE[1])) { BERE[0] = null; BERE[1] = null; }
  }

  // ══════════════ çizim parçaları ══════════════
  // Bere balon: yerel (0,0) = ağız (kenar bandının alt ortası), yukarı -y. s = şişme (0..1)
  function blBereCiz(c, s, tm, gun) {
    const w = bereW(s), h = bereH(s), e = bereE(s);
    const i = s >= .9 ? 2 : s >= .7 ? 1 : 0;
    let im = BERE[i];
    if (!im) { try { im = BERE[i] = blBereUret(i); } catch (er) { im = null; } }
    const ak = bl01((gun - .66) / .3);
    if (im) {
      const kx = w / bereW(BERE_S[i]), ky = h / bereH(BERE_S[i]), nefes = 1 + Math.sin(tm * 1.2) * .006 * s;
      c.save(); c.scale(kx * nefes, ky / nefes);
      blResimCiz(c, im);
      blTonCiz(c, im.ton, .62 * ak);
      c.restore();
    } else {   // yedek: düz gövde
      c.fillStyle = RB.bere; blBereYol(c, s); c.fill();
    }
    // kenar bandı
    if (!BANT) { try { BANT = blBantUret(); } catch (er) { BANT = null; } }
    if (BANT) { blResimCiz(c, BANT); blTonCiz(c, BANT.ton, .62 * ak); }
    else { c.fillStyle = RB.kenar; blBantYol(c); c.fill(); }
    // tepe ponponu (rüzgârda yaylı: yanlara salınır, fırıl fırıl döner)
    const px = -10 + e + st.pomX * s, py = -h - 8 * s - 8;
    TEPE_O.don = Math.sin(tm * 1.6) * .08 * s + st.pomA; TEPE_O.sx = 1 + Math.abs(st.pomXV) * .002; TEPE_O.sy = 1 / TEPE_O.sx;
    const Y = YD();
    if (Y) {
      Y.ponpon(c, px, py, 25 * (.6 + .4 * s), RB.pon, TEPE_O);
      if (ak > .02) { const ga = c.globalAlpha; c.globalCompositeOperation = 'multiply'; c.globalAlpha = ga * .45 * ak; c.fillStyle = RB.ton; c.beginPath(); c.arc(px, py, 20 * (.6 + .4 * s), 0, P2); c.fill(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = ga; }
    } else {
      c.fillStyle = RB.pon; c.beginPath(); c.arc(px, py, 22, 0, P2); c.fill();
    }
  }
  function blSepetArka(c) {
    c.fillStyle = RB.sepetK;
    c.beginPath(); c.ellipse(0, -BL_KENAR, BL_SW, 11, 0, PI, P2); c.lineTo(BL_SW, -BL_KENAR + 6); c.lineTo(-BL_SW, -BL_KENAR + 6); c.closePath(); c.fill();
  }
  function blSepetOn(c, gun) {
    if (!SEPET) { try { SEPET = blSepetUret(); } catch (e) { SEPET = null; } }
    if (SEPET) { blResimCiz(c, SEPET); blTonCiz(c, SEPET.ton, .62 * bl01((gun - .66) / .3)); return; }
    c.fillStyle = RB.sepet; blSepetYol(c); c.fill();
  }
  // İp: iki nokta arası, hafif sarkık, bükümlü (YD15.ip; yoksa iki vuruş)
  function blIp(c, x0, y0, x1, y1) {
    const mx = (x0 + x1) / 2 + 3, my = (y0 + y1) / 2 + 4, Y = YD();
    if (Y) { Y.ip(c, x0, y0, mx, my, x1, y1, 4.2, RB.ip); return; }
    c.strokeStyle = RB.ipG; c.lineWidth = 4.2; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke();
    c.strokeStyle = RB.ip; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke();
  }
  function blYumakCiz(c, x, y, r, renk, don) {
    const Y = YD();
    if (Y) { YUM_O.don = don || 0; Y.yumak(c, x, y, r, renk, YUM_O); return; }
    c.fillStyle = renk; c.beginPath(); c.arc(x, y, r, 0, P2); c.fill();
  }
  // Kalp ipi: KALP eğrisinin ilk u kadarı; üç vuruş (koyu alt, renk, ince açık) — bükümlü yün ip
  function blKalpYol(cx, cy, k, u) {
    const n = Math.max(1, Math.min(48, Math.floor(u * 48))), f = u * 48 - n;
    g.beginPath(); g.moveTo(cx + KALP[0] * k, cy + KALP[1] * k);
    for (let i = 1; i <= n; i++) g.lineTo(cx + KALP[i * 2] * k, cy + KALP[i * 2 + 1] * k);
    if (n < 48 && f > 0) g.lineTo(cx + blKar(KALP[n * 2], KALP[n * 2 + 2], f) * k, cy + blKar(KALP[n * 2 + 1], KALP[n * 2 + 3], f) * k);
  }
  function blKalpCiz(cx, cy, k, u, a, renk, koyu, acik, kalin) {
    if (a <= .01 || u <= 0) return;
    const ga = g.globalAlpha;
    g.lineCap = 'round'; g.lineJoin = 'round';
    blKalpYol(cx, cy, k, u);
    g.globalAlpha = ga * a * .6; g.strokeStyle = koyu; g.lineWidth = kalin; g.stroke();
    const Y = YD(), d = Y ? Y.ipDesen(g, renk) : null;
    g.globalAlpha = ga * a; g.strokeStyle = d || renk; g.lineWidth = kalin * .72; g.stroke();
    g.save(); g.translate(kalin * .09, -kalin * .11);
    blKalpYol(cx, cy, k, u);
    g.globalAlpha = ga * a * .6; g.strokeStyle = acik; g.lineWidth = Math.max(.6, kalin * .2); g.stroke();
    g.restore();
    g.globalAlpha = ga;
  }

  // ══════════════ uçuş ══════════════
  const U = { tip: 'k15Balon', adim: (dt, girdi) => blUcusAdim(dt, girdi), faz: null };
  let blGirdiY = null, blGirdiE = 0;

  function blBin() {
    if (st.faz !== 'bekle' || P.ucus) return;
    st.faz = 'bin'; st.t = 0;
    st.girX = P.x; st.girY = P.y;
    P.ucus = U; P.vx = P.vy = 0; P.ground = true; P.kilit = 0; P.buf = 0; P.f = 1;
    // Babaanne ve Bilbo sepete gelir (Babaanne'yi sahiplen; Bilbo devral yoksa her karede yerini biz yazarız)
    if (window.BABAANNE15) {
      const b = BABAANNE15.st; st.baX0 = b && Number.isFinite(b.x) ? b.x : P.x - 100; st.baY0 = BL_ZEMIN;
      try { BABAANNE15.devral('balon'); } catch (e) { /* yut */ }
    }
    if (window.BILBO15) {
      const b = BILBO15.st; st.biX0 = b && Number.isFinite(b.x) ? b.x : P.x + 140; st.biY0 = BL_ZEMIN;
      if (typeof BILBO15.devral === 'function') { try { BILBO15.devral('balon', true); } catch (e) { /* yut */ } }
    }
    PR.hazir = false;
    OLAY.emit('yunBalonBin', { x: st.bx, y: st.fy });
    blSoyle('p_yn_balon');
  }
  function blSoyle(k) { try { if (typeof SES !== 'undefined' && SES && typeof SES.soyle === 'function' && (!SES.LINES || SES.LINES[k])) SES.soyle(k); } catch (e) { /* ses yoksa sessiz geç */ } }
  function blOlay() { st.olayT = 0; }   // bir şey oldu: zamanlı olay sayacı baştan

  // P.ucus.adim: Feza'nın konumunu yazar (sabit adımlı fizik içinde çağrılır)
  function blUcusAdim(dt, girdi) {
    if (!(dt > 0) || !Number.isFinite(dt)) return;
    dt = Math.min(dt, .05);
    st.t += dt;
    blGirdiY = girdi && girdi.basili && Number.isFinite(girdi.hedefY) ? girdi.hedefY : null;
    blGirdiE = girdi && Number.isFinite(girdi.eksenY) ? girdi.eksenY : 0;
    const yerFy = BL_ZEMIN - BL_TABAN, vx0 = st.vx;
    if (st.faz === 'bin') {
      // Feza küçük bir sıçrayışla sepete; Babaanne ve Bilbo da gelir (çizimde); bere bu sırada tam şişer
      st.sis = Math.min(1, st.sis + dt / 2.2);
      st.fy = yerFy; st.bx = BL_X0;
      st.ofs = BL_OFS * blYum(st.t / 1.6);   // kamera binerken balona yönelir (zemin kadrajdan çıkar)
      if (st.t > 3.35 && st.sis >= 1) { st.faz = 'kalk'; st.t = 0; st.ezV += 1.6; OLAY.emit('yunBalonKalkis', { x: st.bx, y: st.fy }); blSoyle('p_yn_balon_ucus'); }
    } else if (st.faz === 'kalk') {
      // hazırlık: sepet bir an yere çöker (bere şişkinleşir) → sonra yaylanarak havalanır
      const hz = Math.sin(bl01(st.t / .45) * PI) * 7;
      const u = blYum((st.t - .3) / 2.7);
      st.fy = blKar(yerFy, BL_SEYIR + 20, u) + hz;
      st.vx = blKar(0, BL_HIZ * .5, blYum(st.t / 3));
      st.bx += st.vx * dt;
      st.ofs = BL_OFS;
      if (st.t >= 3) { st.faz = 'uc'; st.t = 0; st.hedefY = st.fy; st.vy = -40; }
    } else if (st.faz === 'uc') {
      st.vx = blKar(st.vx, BL_HIZ, 1 - Math.exp(-dt * .9));
      st.bx += st.vx * dt;
      // yükseklik hedefi: parmak (sepet parmağa doğru, canlı), klavye, yoksa yumuşak dalgalı seyir
      if (st.nakisHedef && (st.bx > st.nakisHedef.x + 65 || blGirdiY !== null || blGirdiE)) st.nakisHedef = null;
      if (st.nakisHedef) st.hedefY = st.nakisHedef.y - 27;
      else if (blGirdiY !== null) st.hedefY = Math.max(BL_YUKARI, Math.min(BL_ASAGI, blGirdiY + 30));
      else if (blGirdiE) st.hedefY = Math.max(BL_YUKARI, Math.min(BL_ASAGI, st.hedefY + blGirdiE * 260 * dt));
      else st.hedefY = blKar(st.hedefY, BL_SEYIR_Y + Math.sin(st.bx / 700) * 8, 1 - Math.exp(-dt * .7));
      // az sönümlü yay: parmağı hemen izler, hafifçe geçip yaylanarak oturur (balon tüy gibi)
      const yonetti = blGirdiY !== null || blGirdiE || st.nakisHedef;
      if (yonetti) st.dumenYok = 0; else st.dumenYok += dt;
      const yay = st.nakisHedef ? 15 : yonetti ? 9 : 3.2, son = st.nakisHedef ? 5.3 : yonetti ? 3.4 : 2.4;
      st.vy += ((st.hedefY - st.fy) * yay - st.vy * son) * dt; st.vy = Math.max(-380, Math.min(380, st.vy));
      st.fy += st.vy * dt;
      if (st.fy < BL_YUKARI - 18) { st.fy = BL_YUKARI - 18; st.vy = Math.abs(st.vy) * .3; }
      if (st.fy > BL_ASAGI + 18) { st.fy = BL_ASAGI + 18; st.vy = -Math.abs(st.vy) * .3; }
      st.dumenAni = yonetti ? 1.6 : Math.max(0, (st.dumenAni || 0) - dt);
      for (const n of nakislar) {
        if (!n.gecildi && st.dumenAni > 0 && Math.abs(st.bx - n.x) < 45 && Math.abs(st.fy + 27 - n.y) < 48) {
          n.gecildi = true; st.nakisHedef = null; st.sevT = 1.3; st.ezV += .65;
          n.sar = 0; n.sx = n.x - st.bx; n.sy = n.y + CM_DY - st.fy;   // çember sarılıp yumak olur, sepetin önüne asılır (sepete göre)
          blParca(n.x, n.y + CM_DY, n.renk, 10, 1);
          const sayi = nakislar.filter(q => q.gecildi).length;
          blMz('nota', { n: sayi + 2, x: n.x }); blMz('vizz', { h: .3 + sayi * .15 });
          OLAY.emit('yunBalonNakis', { n: sayi, x: n.x, y: n.y });
          blOlay();
          if (sayi === nakislar.length && typeof window.YN15ovgu === 'function') { try { window.YN15ovgu(); } catch (e) { /* yut */ } }
        }
      }
      st.ofs = BL_OFS;
      // rüzgâr: arada bir balonu sallar, ponpon fırıl fırıl döner, Babaanne'nin ipi gökte kalp çizer, saçlar savrulur
      if (st.ruzI < BL_RUZGAR.length && st.bx >= BL_RUZGAR[st.ruzI] * T) {
        st.ruzI++; st.ruz = 1; st.thV += 2.6; st.vy -= 150; st.pomV += 14; st.pomXV += 90; st.ezV += 1; st.sevT = 1.6;
        st.kalpT = 0; st.ipDalga = 1; st.ipDalgaT = 0;
        OLAY.emit('yunBalonRuzgar', { x: st.bx, y: st.fy });   // muzik15 'vuu' çalar
        OLAY.emit('yunBalonKalp', { tur: 'ruzgar' });
        if (!st.sesR) { st.sesR = true; blSoyle('p_yn_balon_ruzgar'); }
        blOlay();
      }
      if (st.bx >= BL_INIS_BAS) { st.faz = 'in'; st.t = 0; st.inFy = st.fy; st.inX = st.bx; OLAY.emit('yunBalonInis', {}); blSoyle('p_yn_balon_inis'); }
    } else if (st.faz === 'in') {
      // hız sürekli: x dışa doğru yavaşlar (x' başta BL_HIZ, sonda 0); yükseklik yumuşakça iner
      const u = bl01(st.t / BL_IN_SURE), D = BL_X1 - st.inX;
      st.bx = st.inX + D * (1 - (1 - u) * (1 - u));
      st.vx = 2 * D * (1 - u) / BL_IN_SURE;
      st.fy = blKar(st.inFy, yerFy, blYum(u));
      st.ofs = BL_OFS * (1 - blYum((u - .3) / .7));
      if (u >= 1) {
        st.bx = BL_X1; st.fy = yerFy; st.ofs = 0; st.faz = 'cik'; st.t = 0; st.vx = 0; st.sepEz = 1; st.ezV -= 2.2; st.thV *= .4; blCapaYer();
        blSoyle('p_yn_balon_sevinc');   // "Ne çok ponpon topladın!"
      }
    } else if (st.faz === 'cik') {
      // yere değdi: sepet yaylanır, bere yavaşça söner, herkes sepetten iner (Bilbo önce, Feza, Babaanne)
      st.sis = Math.max(.12, 1 - Math.max(0, st.t - .6) / 2.0);
      st.fy = yerFy - Math.max(0, Math.sin(st.t * 10) * Math.exp(-st.t * 6)) * 14; st.ofs = 0;
      if (st.t >= 2.1) { blBirak(true); return; }
    }
    // sarkaç: sepet berenin ağzından asılı; hız değişimi ve dikey hareket onu sallar (karton gibi kaymasın)
    const ax = (st.vx - vx0) / dt;
    st.thV += (-st.th * 7.5 - st.thV * 1.5 + ax * .0016) * dt;   // ileri hızlanınca sepet geride kalır, sonra salınarak yerine gelir
    if (st.faz === 'cik') st.thV += (-st.th * 30 - st.thV * 6) * dt;   // yere değince sepet hızla düzelir (yaylanarak)
    st.th += st.thV * dt; st.th = Math.max(-.18, Math.min(.18, st.th));
    // dikey hareket balonu ezip uzatır; yay
    st.ezV += (-(st.ez + st.vy * .00018) * 70 - st.ezV * 7) * dt;
    st.ez = Math.max(-.12, Math.min(.12, st.ez + st.ezV * dt));
    st.ruz = Math.max(0, st.ruz - dt / 2.2);
    st.esin = Math.max(0, st.esin - dt / 1.8);
    st.pomV *= Math.exp(-dt * 1.5); st.pomA += st.pomV * dt;
    // tepe ponponu: yan yayı (k 60, d 6); girdi = ivme + rüzgâr
    const rz = window.YD15 ? YD15.ruzgar(st.t * 1.3) : Math.sin(st.t * .4);
    st.pomXV += (-st.pomX * 60 - st.pomXV * 6 - ax * .02 + rz * 30 * (st.ruz + st.esin * .5)) * dt;
    st.pomX = Math.max(-14, Math.min(14, st.pomX + st.pomXV * dt));
    st.sepEz = Math.max(0, st.sepEz - dt * 2.5);
    // Feza'nın konumu
    const fx = st.bx + BL_FEZA_DX, ffy = st.fy + BL_FEZA_DY;
    if (st.faz === 'bin') {
      const v = (st.t - 1.0) / .9, u = blYum(v), hop = Math.sin(bl01(v) * PI) * 70;   // Bilbo yerleştikten sonra Feza ortaya
      P.x = blKar(st.girX, fx, u); P.y = blKar(st.girY, ffy, u) - hop - st.ofs;
    } else if (st.faz === 'cik') {
      const u = blYum((st.t - .7) / .9), hop = Math.sin(bl01((st.t - .7) / .9) * PI) * 64;
      P.x = blKar(fx, st.bx + 270, u); P.y = blKar(ffy, BL_ZEMIN, u) - hop;
    } else { P.x = fx; P.y = ffy - st.ofs; }
    P.vx = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk' ? st.vx : 0; P.vy = 0; P.f = 1; P.ground = st.faz === 'bin' || st.faz === 'cik';
    if (st.sevT > 0) st.sevT -= dt;
    if (st.sakal > 0) { const once = st.sakal; st.sakal = Math.max(0, st.sakal - dt / 1.7);   // ~1 sn kalır, sonra 'pof' diye uçar
      if (once > .45 && st.sakal <= .45) blParca(st.bx, st.fy - 70, '#ffffff', 12, 0); }
    if (st.sakalBekle > 0) st.sakalBekle -= dt;   // art arda bulutlarda sakal hemen yeniden çıkmasın
  }

  // Kontrolü temizce geri ver
  function blBirak(tamam) {
    const exX = BL_X1 + 270;
    if (P.ucus === U) {
      P.ucus = null; P.x = P.rx = exX; P.y = P.ry = BL_ZEMIN; P.vx = P.vy = 0; P.ground = true; P.safeX = exX; P.safeY = BL_ZEMIN;
      P.kilit = 0; P.buf = 0; P.dj = true; P.f = 1; P.fade = 0;
    }
    if (window.BABAANNE15) {
      try { const b = BABAANNE15.st; b.x = BL_X1 + 180; b.y = BL_ZEMIN; b.yon = 1; BABAANNE15.birak('balon'); } catch (e) { /* yut */ }
    }
    if (window.BILBO15) {
      try {
        const b = BILBO15.st; b.x = BL_X1 + 360; b.y = BL_ZEMIN; b.vx = 0; b.sonPX = NaN; b.yon = 1; b.poz = 'dur';
        if (typeof BILBO15.birak === 'function') BILBO15.birak('balon');
      } catch (e) { /* yut */ }
    }
    if (st.biKap) { const p = st.biKap; st.biKap = null; if (p.durum === 3 || p.durum === 4) { p.durum = 2; st.sepet.push(p.renk); st.sepetYer.push(1); } }
    BI_O.agiz = null;
    if (tamam) {
      st.faz = 'bitti'; st.sis = .12; st.bx = BL_X1; st.fy = BL_ZEMIN - BL_TABAN;
      V15.balon = st.sepet.length; V15.balonRenk = st.sepet.slice(); V15.balonBitti = true;
      OLAY.emit('yunBalonBitti', { n: st.sepet.length });
    }
  }

  // Sepetteki eşlikçilerin konumları (çizimde kullanılır)
  function blBaKonum(out) {
    const sx = st.bx + BL_BA_DX, sy = st.fy;
    if (st.faz === 'bin') {
      const v = (st.t - 2.2) / .9, u = blYum(v), hop = Math.sin(bl01(v) * PI) * 46;   // en son Babaanne sola (yürüyüp küçük bir adımla)
      out.x = blKar(st.baX0, sx, u); out.y = blKar(st.baY0, sy, u) - hop; out.ic = u;
    } else if (st.faz === 'cik') {
      const u = blYum((st.t - 1.0) / 1.0), hop = Math.sin(bl01((st.t - 1.0) / 1.0) * PI) * 40;
      out.x = blKar(sx, BL_X1 + 180, u); out.y = blKar(sy, BL_ZEMIN, u) - hop; out.ic = 1 - u;
    } else { out.x = sx; out.y = sy; out.ic = 1; }
    return out;
  }
  function blBiKonum(out) {
    const sx = st.bx + BL_BI_DX, sy = st.fy + BL_BI_DY;
    if (st.faz === 'bin') {
      const v = st.t / .7, u = blYum(v), hop = Math.sin(bl01(v) * PI) * (st.biX0 < st.bx + 40 ? 135 : 70);   // önce Bilbo sağ uca; arkadaysa yüksek yayla Feza'nın başının çok üstünden
      out.x = blKar(st.biX0, sx, u); out.y = blKar(st.biY0, sy, u) - hop; out.ic = u; out.zip = u > 0 && u < 1;
    } else if (st.faz === 'cik') {
      const u = blYum((st.t - .25) / .8), hop = Math.sin(bl01((st.t - .25) / .8) * PI) * 60;
      out.x = blKar(sx, BL_X1 + 360, u); out.y = blKar(sy, BL_ZEMIN, u) - hop; out.ic = 1 - u; out.zip = u > 0 && u < 1;
    } else { out.x = sx; out.y = sy - st.biHop * 7; out.ic = 1; out.zip = false; }
    return out;
  }
  const BA_K = { x: 0, y: 0, ic: 0 }, BI_K = { x: 0, y: 0, ic: 0, zip: false };

  // ══════════════ ponpon / Bilbo kapışı / bulut / yıldız ══════════════
  function blPonTopla(p, dokunus) {
    if (p.durum) return;
    p.durum = 1; p.u = 0; p.sx = p.px; p.sy = p.py; p.pof = 1; p.yer = 0;
    blParca(p.px, p.py, p.renk, 9, 0);
    st.sevT = 1.1;
    st.vy -= 90; st.ezV += 1.3; st.thV += (Math.random() - .5) * .5;   // balon küçük bir hop yapar
    OLAY.emit('yunBalonPonpon', { x: p.px, y: p.py, renk: p.renk, n: st.sepet.length + 1, dokunus: !!dokunus });
    blOlay();
  }
  // Bilbo'nun ağzı (dünya; sarkaçsız balon çerçevesinde) — 'sepette' pozunda başın önü; eğilince ayak noktası çevresinde döner
  const BI_AGIZ = { x: 0, y: 0 };
  function blBiAgiz() {
    const bx = st.bx + BL_BI_DX, by = st.fy + BL_BI_DY - st.biHop * 7, dx = 37, dy = -40, ca = Math.cos(st.biEg), sa = Math.sin(st.biEg);
    BI_AGIZ.x = bx + dx * ca - dy * sa; BI_AGIZ.y = by + dx * sa + dy * ca;
    return BI_AGIZ;
  }
  function blBiKapBasla(p, ust) {
    st.biKap = p; st.biKapT = 0; st.biKapUst = ust; st.biEgH = ust ? -.4 : .46;
    p.durum = 3; p.u = 0; p.sx = p.px; p.sy = p.py; p.pof = .6;
    blParca(p.px, p.py, p.renk, 5, 1);
    blOlay();
  }
  function blBiKapAdim(dt) {
    // eğilme yayı (k 120, d 14) ve sevinç hopu
    st.biEgV += ((st.biEgH - st.biEg) * 120 - st.biEgV * 14) * dt; st.biEg += st.biEgV * dt;
    st.biHop = Math.max(0, st.biHop - dt * 3.2);
    const p = st.biKap;
    if (!p) return;
    st.biKapT += dt;
    if (p.durum === 3) {
      p.u = Math.min(1, p.u + dt / (st.biKapUst ? .66 : .44));
      const m = blBiAgiz(), u = blYum(p.u), iu = 1 - u;
      // üsttekiler berenin sağından yuvarlanarak iner; alttakiler sepetin kenarından yukarı sıçrar
      const cx = st.biKapUst ? st.bx + 235 : m.x + 26, cy = st.biKapUst ? st.fy - 290 : m.y - 70;
      p.px = iu * iu * p.sx + 2 * iu * u * cx + u * u * m.x; p.py = iu * iu * p.sy + 2 * iu * u * cy + u * u * m.y;
      if (p.u >= 1) {
        p.durum = 4; st.biKapT = 0; st.biEgH = 0; st.biHop = 1; st.sevT = Math.max(st.sevT, 1.2);
        BI_O.agiz = 'yumak'; BI_O.yumakRenk = p.renk;
        blMz('pit', { n: 5, x: m.x });
        OLAY.emit('yunBalonPonpon', { x: m.x, y: m.y, renk: p.renk, n: st.sepet.length + 1, dokunus: false, bilbo: true });
        if (!st.sesBi) { st.sesBi = true; blSoyle('p_yn_balon_bilbo'); }
        blOlay();
      }
    } else if (p.durum === 4 && st.biKapT > .95) {
      // ağzındakini kendi köşesine bırakır (sepetin sağ köşesi, başının hemen altı)
      const m = blBiAgiz();
      p.durum = 1; p.u = 0; p.sx = m.x; p.sy = m.y; p.yer = 1;
      st.biKap = null; BI_O.agiz = null;
    }
  }
  // balonun ve sepetin çarpışma alanı (dünya)
  function blCarpar(x, y, r) {
    const bx = st.bx, fy = st.fy;
    if (x > bx - BL_SW - r && x < bx + BL_SW + r && y > fy - BL_KENAR - 30 - r && y < fy + 14 + r) return true;   // sepet + içindekiler
    if (x > bx - 150 - r && x < bx + 150 + r && y > fy - 150 && y < fy - 60) return true;                         // ipler arası (yüzlere değmeden toplanır)
    const tx = bx + 12 - x, ty = fy - 378 - y, tr = 26 + r;                                                       // tepe ponponu
    if (tx * tx + ty * ty < tr * tr) return true;
    const cx = bx + 6, cy = fy - 150 - 112, rx = 150 + r, ry = 118 + r;                                           // bere gövdesi
    const dx = (x - cx) / rx, dy = (y - cy) / ry;
    return dx * dx + dy * dy < 1;
  }
  // 9 yıldız Babaanne temasının notalarını sırayla çalar; m → muzik15'in Fa pentatonik basamağına en yakın n (yedek)
  const PENTA = [65, 67, 69, 72, 74, 77, 79, 81];
  function blPentaN(m) { let en = 0, d = 99; for (let i = 0; i < 8; i++) { const q = Math.abs(PENTA[i] - m); if (q < d) { d = q; en = i; } } return en; }
  function blYildizCal(s) {
    const m = window.MZ15 && typeof MZ15.tema === 'function' ? MZ15.tema(st.nota) : PENTA[st.nota % 8];
    s.cin = 1; s.cinSay++; s.yan = 1; st.sevT = Math.max(st.sevT, .9);
    blParca(s.wx, s.wy, '#fff1b0', 8, 1);
    OLAY.emit('yunBalonYildiz', { x: s.wx, y: s.wy, i: s.i, n: blPentaN(m), m });
    st.nota++;
    if (st.nota >= 9) {   // dokuzu da çalındı: kayan yıldız gökte kalp çizer
      st.nota = 0;
      if (st.yKalpT === -1) {
        st.yKalpT = 0; st.sevT = 2.2; blMz('parilti');
        OLAY.emit('yunBalonKalp', { tur: 'yildiz' });
        if (typeof window.YN15ovgu === 'function') { try { window.YN15ovgu(); } catch (e) { /* yut */ } }
      }
    }
    blOlay();
  }

  // ── ip izi: yumak çapanın çözülen ipi; 16 noktalı halka tampon (dünya; sepetin sol alt köşesinin geçtiği yerler) ──
  const IZ_N = 16, IZ = new Float32Array(IZ_N * 2), IZ_CIZ = new Float32Array((IZ_N + 1) * 2);
  let izBas = 0, izSay = 0, izCizN = 0;
  function izEkle(x, y) { izBas = (izBas + 1) % IZ_N; IZ[izBas * 2] = x; IZ[izBas * 2 + 1] = y; if (izSay < IZ_N) izSay++; }
  const IZ_A = { x: 0, y: 0 };
  function blIzKok() {   // ipin bağlı olduğu nokta: sepetin sol alt köşesi (sarkaçla döner)
    const lx = -BL_SW + 24, ly = 6, px = st.bx, py = st.fy - BL_PIV, ca = Math.cos(st.th), sa = Math.sin(st.th);
    const dx = st.bx + lx - px, dy = st.fy + ly - py;
    IZ_A.x = px + dx * ca - dy * sa; IZ_A.y = py + dx * sa + dy * ca;
    return IZ_A;
  }
  function blCapaYer() { st.capaX = st.bx - BL_SW + 2; st.capaY = BL_ZEMIN - BL_CAPA_R + 1; }

  // ── zamanlı küçük olaylar (8 sn kuralı): 4,6 sn hiçbir şey olmazsa sıradaki ──
  const OLAY_SIRA = ['esinti', 'bulut', 'yildiz', 'bilbo', 'kuzu'];
  function blZamanliOlay() {
    for (let k = 0; k < OLAY_SIRA.length; k++) {
      const ad = OLAY_SIRA[st.olayI % OLAY_SIRA.length]; st.olayI++;
      if (blOlayYap(ad)) return;
    }
  }
  function blOlayYap(ad) {
    const x0 = cam.x + 60, x1 = cam.x + VW - 60;
    if (ad === 'esinti') {   // hafif esinti: saçlar ve ip izi kıpırdar, tepe ponponu döner
      st.esin = 1; st.pomV += 9; st.pomXV += 50; st.thV += .5; st.ipDalga = Math.max(st.ipDalga, .7); st.ipDalgaT = 0;
      blMz('vuu', { g: .35 }); return true;
    }
    if (ad === 'bulut') {    // görünen bir bulut pofurdayıp lif salar
      for (const b of BULUTLAR) if (!b.yay && b.dag < .05 && b.x > x0 && b.x < x1) { b.puf = 1; blParca(b.x + 30, b.y - 20, '#fffaf2', 7, 0); blMz('pof', { n: 3, x: b.x }); return true; }
      return false;
    }
    if (ad === 'yildiz') {   // bir yıldız kendiliğinden çınlar (dokunulabileceğini hatırlatır)
      for (let k = 0; k < YILDIZLAR.length; k++) { const s = YILDIZLAR[(st.olayI + k) % YILDIZLAR.length]; if (s.gor > .6) { s.cin = .8; blMz('cin', { n: (s.i + 3) % 8 }); return true; } }
      return false;
    }
    if (ad === 'bilbo') {    // Bilbo sepette sevinçle hoplar, havlar
      if (st.biKap || !window.BILBO15) return false;
      st.biHop = 1; st.biEgV -= 2.2; blMz('hav', { kez: 1 }); return true;
    }
    if (ad === 'kuzu') {     // yay buluttaki kuzu uykusunda döner, mırıldanır
      for (const b of BULUTLAR) if (b.kuzu && b.x > x0 && b.x < x1) { st.kuzuT = .9; b.ezV += 1.5; blMz('mee', { n: 2 }); return true; }
      return false;
    }
    return false;
  }

  // ══════════════ durak kaydı ══════════════
  YUN15.durak({
    ad: 'balon', x0: 1480, x1: 1900,
    kur() {
      st.faz = 'bekle'; st.sis = 0; st.bx = BL_X0; st.fy = BL_ZEMIN - BL_TABAN;
      blCapaYer(); st.capaR = BL_CAPA_R; izSay = 0; st.izL = 0;
      // test bayrağıyla balonun ötesinde başlandıysa: balon iniş yerinde sönük dursun
      if (YUN15.bas > 1520) { st.faz = 'bitti'; st.sis = .12; st.bx = BL_X1; blCapaYer(); }
    },
    adim(dt) {
      if (DURUM !== 'oyun' || !(dt > 0)) return;
      dt = Math.min(dt, .05);
      st.tAcik += dt;
      const tm = typeof now === 'number' ? now : 0;
      blIsit();
      // bekle: Feza yaklaşınca bere yavaşça şişer; sepete varınca biner
      if (st.faz === 'bekle') {
        const d = BL_X0 - P.x;
        if (d < 760) st.sis = Math.min(.82, st.sis + dt / 4.5);
        st.isik = blKar(st.isik, d < 500 ? 1 : 0, 1 - Math.exp(-dt * 2));
        if (!st.sesB && d < 520) { st.sesB = true; blSoyle('p_yn_balon_bin'); }
        if (!P.ucus && P.ground && P.x > BL_X0 - BL_SW - 30 && P.x < BL_X0 + 420) blBin();   // sepetin kenarına değince zıplayıp biner (önünde kalıp örtülmez)
      }
      if (st.faz !== 'bekle' && st.faz !== 'bitti' && P.ucus !== U) {
        // biri uçuşu kesti (ör. sahne değişti): kontrolü temiz bırak, balon inişte dursun
        blBirak(true);
      }
      const ucuyor = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk';
      // ponponlar
      for (const p of PONLAR) {
        if (p.durum === 0) {
          const kenar = p.tur !== 0;
          p.px = p.x + Math.sin(tm * .6 + p.faz) * (kenar ? 10 : 14); p.py = p.y0 + Math.sin(tm * .9 + p.faz * 1.7) * (kenar ? 6 : 16);
          if (ucuyor && Math.abs(p.px - st.bx) < 400 && blCarpar(p.px, p.py, 18)) blPonTopla(p, false);
          else if (st.faz === 'uc' && !st.biKap) {   // kaçmak üzere: Bilbo kapar
            const rel = p.px - st.bx;
            if (p.py < st.fy - 300 && rel < 30 && rel > -220) blBiKapBasla(p, true);
            else if (p.py > st.fy + 20 && rel < 100 && rel > -120) blBiKapBasla(p, false);
          }
        } else if (p.durum === 1) {
          // sepete süzülerek düşer: sol köşedekiler başların ÜSTÜNDEN yay çizer; Bilbo'nunki ağzından hemen altına
          p.u = Math.min(1, p.u + dt / (p.yer ? .35 : .75));
          const n = st.sepet.length;
          const hx = p.yer ? st.bx + 128 + (n % 2) * 9 : st.bx - 130 + (n % 4) * 14, hy = st.fy - BL_KENAR - 4;
          const u = blYum(p.u);
          p.px = blKar(p.sx, hx, u); p.py = blKar(p.sy, hy, u) - Math.sin(p.u * PI) * (p.yer ? 8 : 150);
          if (p.u >= 1) { p.durum = 2; st.sepet.push(p.renk); st.sepetYer.push(p.yer); V15.balon = st.sepet.length; }
        }
        if (p.pof > 0) p.pof = Math.max(0, p.pof - dt * 2.2);
      }
      blBiKapAdim(dt);
      // bulutlar: balon içinden geçince dağılır (lifler uzar), sonra yavaşça toplanır; yay bulutlar balonu yukarı sektirir
      for (const b of BULUTLAR) {
        if (b.yay) {
          b.ezV += (-220 * b.ez - 13 * b.ezV) * dt; b.ez = Math.max(-.6, Math.min(.6, b.ez + b.ezV * dt));
          b.cd = Math.max(0, b.cd - dt);
          if (ucuyor && b.cd <= 0) {
            const ust = b.y - 34 * b.b - (b.kuzu ? 30 : 0);
            if (Math.abs(st.bx - b.x) < 128 * b.b && st.fy + 14 > ust && st.fy + 14 < b.y + 40) {
              b.cd = .7; b.ezV += 4.2; st.vy = Math.min(st.vy, -250); st.ezV -= 1.4; st.thV += .3; st.sevT = Math.max(st.sevT, 1);
              blMz('boing', { g: .7, x: b.x });
              OLAY.emit('yunBalonYay', { x: b.x, y: ust });
              if (b.kuzu) { st.kuzuT = 1.4; blMz('mee', { n: 1 }); }
              blOlay();
            }
          }
          continue;
        }
        if (ucuyor && b.dag < .2 && Math.abs(b.x - st.bx) < 300 && blCarpar(b.x, b.y, 50 * b.b)) {
          b.dagV = 1.4; b.toplaT = 7; OLAY.emit('yunBalonBulut', { x: b.x, y: b.y }); blOlay();
          if ((st.sakalBekle || 0) <= 0 && (blCarpar(b.x, b.y, 10 * b.b) || Math.abs(b.y - (st.fy - 40)) < 90 * b.b)) { st.sakal = 1; st.sakalBekle = 9; st.sevT = 1.6; }   // sepet bulutun içinden geçti: herkes pamuk sakallı!
        }
        if (b.dagV > 0) { b.dag = Math.min(1, b.dag + b.dagV * dt); if (b.dag >= 1) b.dagV = 0; }
        else if (b.toplaT > 0) b.toplaT -= dt;
        else if (b.dag > 0) b.dag = Math.max(0, b.dag - dt * .25);
        if (b.puf > 0) b.puf = Math.max(0, b.puf - dt * 1.6);
      }
      st.kuzuT = Math.max(0, st.kuzuT - dt);
      // yıldızlar: akşam gelince belirir
      const gc = cam.x + VW * .5;
      for (const y of YILDIZLAR) {
        const ac = blGun(gc) > .78 && gc / T > y.c - 6 && st.faz !== 'bekle';
        y.gor = blKar(y.gor, ac ? 1 : 0, 1 - Math.exp(-dt * (ac ? .8 : 1.5)));
        if (y.cin > 0) y.cin = Math.max(0, y.cin - dt * 1.1);
      }
      if (st.kalpT >= 0) { st.kalpT += dt; if (st.kalpT > 2.4) st.kalpT = -1; }
      if (st.yKalpT >= 0) { st.yKalpT += dt; if (st.yKalpT > 3.4) st.yKalpT = -2; }   // -2: bir kez oldu
      // ip izi: sepetin sol alt köşesi ilerledikçe 16 noktalı halka tampona yazılır
      if (ucuyor || st.faz === 'cik') {
        const A = blIzKok();
        if (!izSay) izEkle(st.capaX, st.capaY - 4);
        const lx = IZ[izBas * 2], ly = IZ[izBas * 2 + 1];
        if ((A.x - lx) * (A.x - lx) + (A.y - ly) * (A.y - ly) > 15 * 15) izEkle(A.x, A.y);
      }
      if (st.faz === 'kalk') {   // kalkışta yumak çapa çözülür: yerde döne döne küçülür, ipi balonun arkasında iz olur
        const u = bl01(st.t / 2.6);
        st.izL = Math.max(st.izL, u);
        const r0 = st.capaR; st.capaR = BL_CAPA_R * (1 - u); st.capaDon -= (r0 - st.capaR) * 1.6 + dt * 6 * (1 - u);
        if (r0 > .5 && st.capaR <= .5) blParca(st.capaX, st.capaY, BL_CAPA_RENK, 6, 0);
      } else if (st.faz === 'uc') st.izL = 1;
      else if (st.faz === 'in') {   // inişte ip izi sarılır: ipin ucunda yumak yeniden oluşur, büyüyerek sepete yaklaşır
        const u = bl01(st.t / BL_IN_SURE);
        st.izL = 1 - blYum(u); st.capaR = BL_CAPA_R * blYum(u * 1.15); st.capaDon += dt * 7;
      } else if (st.faz === 'cik' || st.faz === 'bitti') { st.izL = Math.max(0, st.izL - dt * 2); st.capaR = BL_CAPA_R; }
      if (st.ipDalga > 0) { st.ipDalgaT += dt; if (st.ipDalgaT > 1.3) st.ipDalga = Math.max(0, st.ipDalga - dt * 2); }
      // 8 sn kuralı ve yardım (yalnız seyirde)
      if (st.faz === 'uc') {
        st.olayT += dt;
        if (st.olayT > 4.6) { st.olayT = 0; blZamanliOlay(); }
        if (!st.sesS && st.dumenYok > 15) { st.sesS = true; blSoyle('p_yn_balon_yardim'); }
        if (!st.sesH) for (const n of nakislar) if (!n.gecildi && n.x > cam.x + 80 && n.x < cam.x + VW - 40) { st.sesH = true; blSoyle('p_yn_balon_halka'); break; }
        if (!st.sesK) for (const b of BULUTLAR) if (b.kuzu && b.x < cam.x + VW - 60 && b.x > cam.x + 60) { st.sesK = true; blSoyle('p_yn_balon_kuzu'); break; }
      }
      // sarılan çemberler: .5 sn sarılır, .65 sn'de sepetin önüne uçar
      for (const n of nakislar) if (n.sar >= 0 && n.sar < 2) {
        n.sar = Math.min(2, n.sar + dt / (n.sar < 1 ? .5 : .65));
        if (n.sar >= 2) { blMz('pof', { n: n.i + 3, x: st.bx }); blParca(st.bx - 56 + n.i * 30, st.fy - 20, n.renk, 5, 1); }
      }
      if (!st.sesG && st.faz === 'uc' && st.bx > 1615 * T) { st.sesG = true; blSoyle('p_yn_balon_gunbatimi'); }
      if (!st.sesY && YILDIZLAR[0].gor > .5) { st.sesY = true; blSoyle('p_yn_yildiz'); }
      // parçacıklar
      for (const p of BL_PAR) if (p.a > 0) { p.a -= dt * (p.tip ? 1.4 : 1.8); p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * 2; p.vy = p.vy * (1 - dt * 2) + 30 * dt; }
      // Pırıl balonun önünde-yanında süzülür
      if (st.faz !== 'bekle' && st.faz !== 'bitti') {
        const hx = st.bx + 290, hy = st.fy - 205 + Math.sin(tm * 1.7) * 12;   // balonun sağında, kimsenin önünde değil
        if (!PR.hazir) { PR.x = typeof D !== 'undefined' && Number.isFinite(D.x) ? D.x : hx; PR.y = typeof D !== 'undefined' && Number.isFinite(D.y) ? D.y : hy; PR.hazir = true; }
        PR.x = blKar(PR.x, hx, 1 - Math.exp(-dt * 3)); PR.y = blKar(PR.y, hy, 1 - Math.exp(-dt * 3));
        if (typeof D !== 'undefined') { D.x = PR.x; D.y = PR.y; }   // inişte Pırıl buradan devam etsin (ışınlanmasın)
      }
    },
    cizArka(tm) {
      // yerdeki yumak çapa (beklerken ve inişten sonra): bütün karakterlerin gerisinde
      if ((st.faz === 'bekle' || st.faz === 'bin' || st.faz === 'bitti' || st.faz === 'cik') && st.capaR > .5) {
        if (st.capaX < cam.x - 300 || st.capaX > cam.x + VW + 300) return;
        const A = blIzKok(), Y = YD(), cy = st.capaY;
        if (st.faz !== 'bitti') {   // sepetin köşesine bağlı gevşek ip
          if (Y) Y.ip(g, A.x, A.y, (A.x + st.capaX) / 2 - 6, Math.max(A.y, cy) + 10, st.capaX + 6, cy - 6, 3, BL_CAPA_RENK);
        }
        blCapaCiz(st.capaX, cy, st.capaR, tm);
      }
    },
    ciz(tm) {
      const gun = blGun(st.bx), ak = bl01((gun - .66) / .3);
      const ekranX0 = cam.x - 200, ekranX1 = cam.x + VW + 200, Y = YD();
      // pamuk bulutlar (arkada)
      for (const b of BULUTLAR) {
        if (b.x < ekranX0 - 100 || b.x > ekranX1 + 100) continue;
        blBulutCiz(b, tm, Y, bl01((blGun(b.x) - .66) / .3));
      }
      g.globalAlpha = 1;
      // yün çemberler (geçilmemiş olanlar): balonun arkasında; sepet içinden geçerken ön yayı cizOn'da sepetin önüne
      if (st.faz === 'uc') for (const n of nakislar) {
        if (n.gecildi || n.x < ekranX0 || n.x > ekranX1) continue;
        const im = blCember(n.renk), sal = Math.sin(tm * 1.3 + n.i) * .04;
        g.save(); g.translate(n.x, n.y + CM_DY + Math.sin(tm * 1.1 + n.i * 2) * 3); g.rotate(sal);
        blResimCiz(g, im);
        const u = (tm * .85) % 1;   // çemberin içinden geçen küçük ışıltı: "buradan geç"
        g.globalAlpha = Math.sin(u * PI) * .8; g.fillStyle = '#fff4c4';
        g.beginPath(); g.arc(-62 + 124 * u, 0, 4, 0, P2); g.fill(); g.globalAlpha = 1;
        g.restore();
      }
      // yıldızlar (ekran-paralaks)
      if (!YILDIZ_SPR) YILDIZ_SPR = blYildizUret();
      for (const y of YILDIZLAR) {
        if (y.gor < .02) continue;
        const wx = cam.x + VW * y.ex - ((cam.x / T) - y.c) * T * .08, wy = cam.y + 40 + y.y * .6;
        y.wx = wx; y.wy = wy;
        const parla = .75 + .25 * Math.sin(tm * 2.3 + y.i * 1.9), s = y.b * (1 + .45 * Math.sin(y.cin * PI) + y.yan * .12) * (.85 + .15 * parla);
        g.globalAlpha = y.gor * Math.min(1, parla + y.yan * .2);
        g.save(); g.translate(wx, wy); g.rotate(Math.sin(tm * .8 + y.i) * .08 + Math.sin(y.cin * 12) * y.cin * .3);
        g.drawImage(YILDIZ_SPR, -48 * s, -48 * s, 96 * s, 96 * s); g.restore();
        if (y.cin > 0) {   // çınlama halkası
          g.globalAlpha = y.cin * .8; g.strokeStyle = '#fff1b0'; g.lineWidth = 3;
          g.beginPath(); g.arc(wx, wy, 20 + (1 - y.cin) * 46, 0, P2); g.stroke();
        }
      }
      g.globalAlpha = 1;
      if (st.yKalpT >= 0) blYildizKalpCiz(tm);
      // süzülen ponponlar (sepete uçanlar cizOn'da, önde)
      for (const p of PONLAR) {
        if (p.durum !== 0 || p.px < ekranX0 || p.px > ekranX1) continue;
        const s = 1 + .05 * Math.sin(tm * 2 + p.faz);
        g.globalAlpha = p.tur ? .36 : .26; g.strokeStyle = '#fff6e8'; g.lineWidth = 2; g.beginPath(); g.arc(p.px, p.py, 31 + Math.sin(tm * 2.4 + p.faz) * 3, 0, P2); g.stroke(); g.globalAlpha = 1;
        blPonponCiz(g, p.px, p.py, 25 * s, p.renk, 1, 1);
      }
      if (st.faz === 'bitti' && (BL_X1 < ekranX0 || BL_X1 > ekranX1)) return;
      if (st.bx < ekranX0 - 300 || st.bx > ekranX1 + 300) return;
      // ── balon ──
      const bx = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk' ? P.x - BL_FEZA_DX : st.bx;
      const fy = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk' ? P.y + st.ofs - BL_FEZA_DY : st.fy;
      st.cizBx = bx; st.cizFy = fy;
      // yerde gölge (dönmez)
      if (fy > BL_ZEMIN - 200) { g.globalAlpha = .18 * bl01(1 - (BL_ZEMIN - fy) / 200); g.fillStyle = '#5a3a5a'; g.beginPath(); g.ellipse(bx, BL_ZEMIN + 2, 150, 11, 0, 0, P2); g.fill(); g.globalAlpha = 1; }
      // ip izi (sepetin arkasından çıkar)
      if ((st.izL > .01 || st.faz === 'kalk') && izSay > 0) blIzCiz(tm, bx - st.bx, fy - st.fy);
      g.save(); blSarkac(bx, fy); g.translate(bx, fy);
      if (st.sepEz > 0) { const k = Math.sin(st.sepEz * PI) * .08; g.scale(1 + k, 1 - k); }
      const s = st.sis;
      // bere: şişince sepetin üstünde dik durur; sönükken sepetin solunda yere yatar
      const yat = 1 - blYum((s - .15) / .7);
      const ax = blKar(0, -150, yat), ay = blKar(-150, -6, yat), aci = blKar(0, -1.35, yat);
      // uçarken bere sepetten biraz geç döner (ağırlık): bere açısı = sepet açısının ~%40'ı → ipler hafifçe gerilir
      const geri = -st.th * .6 * (1 - yat);
      const ca2 = Math.cos(aci + geri), sa2 = Math.sin(aci + geri);   // ip bağlantıları berenin ağzında (−70, −24, 24, 70)
      g.lineCap = 'round';
      blIp(g, -BL_SW + 6, -BL_KENAR, ax - 70 * ca2, ay - 70 * sa2); blIp(g, BL_SW - 6, -BL_KENAR, ax + 70 * ca2, ay + 70 * sa2);
      g.save(); g.translate(ax, ay); g.rotate(aci + geri);
      if (st.ez) g.scale(1 + st.ez, 1 - st.ez);   // ezilme-uzama (ağızdan)
      // sıcak hava: ağzın altında hafif titreşen sıcak ışıltı (ateş yok)
      if (s > .05 && s < 1 && st.faz !== 'bitti' || st.faz === 'bin') {
        g.fillStyle = '#ffe2b0';
        for (let i = 0; i < 3; i++) { const u = ((tm * .7 + i / 3) % 1); g.globalAlpha = .25 * Math.sin(u * PI); g.beginPath(); g.ellipse(Math.sin(tm * 3 + i) * 10, 40 - u * 60, 12 + u * 10, 8, 0, 0, P2); g.fill(); }
        g.globalAlpha = 1;
      }
      blBereCiz(g, Math.max(.05, s), tm, gun);
      // rüzgâr çizgileri (kısa, yumuşak lif savruntusu)
      if (st.ruz > 0) {
        g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          const u = bl01((1 - st.ruz) * 1.6 - i * .18), x = 260 - u * 560, y = -230 + i * 70;
          g.globalAlpha = Math.sin(u * PI) * .6;
          g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 50, y - 18, x - 90, y + 14, x - 140, y - 4); g.stroke();
        }
        g.globalAlpha = 1;
      }
      g.restore();
      blIp(g, -BL_SW * .35, -BL_KENAR, ax - 24 * ca2, ay - 24 * sa2); blIp(g, BL_SW * .35, -BL_KENAR, ax + 24 * ca2, ay + 24 * sa2);
      // sepet arka duvarı (içi)
      blSepetArka(g);
      // bekleme ışığı: Feza yaklaşınca sepet yumuşakça parlar (gel, bin)
      if (st.faz === 'bekle' && st.isik > .02) {
        g.globalAlpha = st.isik * (.25 + .15 * Math.sin(tm * 3)); g.fillStyle = '#fff2c8';
        g.beginPath(); g.ellipse(0, -BL_KENAR, BL_SW + 16, 22, 0, 0, P2); g.fill(); g.globalAlpha = 1;
      }
      // bekleme ve iniş sonrası: sepetin önü de burada (Feza'nın ARKASINDA) çizilir → yanından geçen Feza hiç örtülmez
      if (st.faz === 'bekle' || st.faz === 'bitti') blSepetOn(g, gun);
      g.restore();
      // Bilbo: devral yoksa çizilmeden hemen önce yerini sepete yaz (k15Esler onu bu karede burada çizer)
      if (window.BILBO15 && st.faz !== 'bekle' && st.faz !== 'bitti') {
        blBiKonum(BI_K);
        const bs = BILBO15.st;
        if (typeof BILBO15.devral === 'function' && typeof window.bilbo15Ciz === 'function') {
          // başka bir durak Bilbo'yu bıraktıysa/aldıysa yeniden sahiplen (yoksa yerde ikinci bir Bilbo çizilirdi)
          if (bs && (bs.sahip !== 'balon' || !bs.cizme)) { try { BILBO15.devral('balon', true); } catch (e) { /* yut */ } }
          BI_O.poz = BI_K.zip ? 'zipla' : 'sepette'; BI_O.kuyruk = st.biKap || st.biHop > 0 ? 1 : .8;
          BL_C.bx = bx; BL_C.fy = fy; BL_C.tm = tm; BL_C.x = BI_K.x + (bx - st.bx); BL_C.y = BI_K.y + (fy - st.fy);
          blDondur(BL_C.x, BL_C.y, bx, fy);
          blKarakterCiz(blBiCizC, BL_DON.x, BL_DON.y);
          if (st.sakal > 0 && BI_K.ic > .9) { g.save(); blSarkac(bx, fy); blSakal(g, BL_C.x + 16, BL_C.y - 36, .8, tm, 1); g.restore(); }
        } else if (bs) {
          bs.x = BI_K.x + (bx - st.bx); bs.y = BI_K.y + (fy - st.fy); bs.yon = 1; bs.poz = BI_K.zip ? 'zipla' : (BI_K.ic > .5 ? 'otur' : 'kos'); bs.kuyruk = 1; bs.vx = 0; bs.sonPX = NaN; bs.zorPoz = null;
        }
      }
    },
    cizOn(tm) {
      if (st.faz === 'bekle' || (st.faz === 'bitti')) {
        blParcaCiz(); return;   // sepet önü ciz katmanında (Feza'nın arkasında)
      }
      const bx = st.cizBx != null ? st.cizBx : st.bx, fy = st.cizFy != null ? st.cizFy : st.fy, gun = blGun(bx);
      const dX = bx - st.bx, dY = fy - st.fy, ruzK = Math.max(st.ruz, st.esin * .6);
      // Babaanne (sepette ayakta örer; kalkışta el sallar, inişte ileriyi gösterir)
      if (typeof window.babaanne15Ciz === 'function') {
        if (window.BABAANNE15 && BABAANNE15.st && BABAANNE15.st.sahip !== 'balon') { try { BABAANNE15.devral('balon'); } catch (e) { /* yut */ } }
        blBaKonum(BA_K);
        let poz = 'or';
        if (st.faz === 'bin') poz = BA_K.ic < 1 ? 'yuru' : 'el_salla';
        else if (st.faz === 'kalk') poz = 'el_salla';
        else if (st.faz === 'in') poz = 'isaret';
        else if (st.faz === 'cik') poz = BA_K.ic > .99 ? 'isaret' : 'yuru';
        else if (st.ruz > .5) poz = 'sasir';
        else if (st.sevT > 0) poz = 'alkis';
        if (poz !== st.baPoz) { st.baPozB = st.baPoz; st.baPoz = poz; st.baGecis = 0; }
        st.baGecis = Math.min(1, st.baGecis + 1 / 20);
        BA_O.poz = poz; BA_O.pozB = st.baPozB; BA_O.gecis = st.baGecis; BA_O.yon = 1; BA_O.faz = (tm * 1.4) % 1; BA_O.ifade = st.sevT > 0 ? 'mutlu' : '';
        BA_O.sepet = false;
        BL_C.bx = bx; BL_C.fy = fy; BL_C.tm = tm; BL_C.x = BA_K.x + dX; BL_C.y = BA_K.y + dY;
        if (ruzK > .05 && BA_K.ic > .9) { g.save(); blSarkac(bx, fy); blSacSavrul(BL_C.x - 8, BL_C.y - 108, ruzK, tm, '#f1e8d8', '#b9a98f', 1.15, 0); g.restore(); }
        blDondur(BL_C.x, BL_C.y, bx, fy);
        blKarakterCiz(blBaCizC, BL_DON.x, BL_DON.y);
        if (st.sakal > 0 && BA_K.ic > .9) { g.save(); blSarkac(bx, fy); blSakal(g, BL_C.x + 6, BL_C.y - 86, 1.05, tm, 2); g.restore(); }
      }
      // Feza (sepette, taburede; ponpon toplanınca sevinir)
      if (typeof fezaCizPoz === 'function') {
        const poz = (st.sevT > 0 || st.faz === 'kalk' || (st.faz === 'bin' && st.t > 1.95)) ? 'sevinc' : 'ayakta';
        if (poz !== st.fzPoz) { st.fzPozB = st.fzPoz; st.fzPoz = poz; st.fzGecis = 0; }
        st.fzGecis = Math.min(1, st.fzGecis + 1 / 11);   // ~0,18 sn yumuşak geçiş (anlık atlamasın)
        const fyy = P.y + st.ofs;
        g.save(); blSarkac(bx, fy);
        if (ruzK > .05 && st.faz !== 'cik') blSacSavrul(P.x - 6, fyy - 68, ruzK, tm, '#4b3324', '#33221a', .9, 1);
        if (st.fzGecis < 1) { fezaCizPoz(g, P.x, fyy, 1, st.fzPozB, tm); g.globalAlpha = st.fzGecis; }   // eski poz tam, yenisi üstünde belirir (içi görünmez)
        fezaCizPoz(g, P.x, fyy, 1, st.fzPoz, tm); g.globalAlpha = 1;
        if (st.sakal > 0 && st.faz !== 'cik') blSakal(g, P.x + 2, fyy - 44, .85, tm, 0);
        g.restore();
      }
      // sepete düşmüş ponponlar (kenarın üstünden görünür) + sepetin önü + sepete asılı çember yumakları
      g.save(); blSarkac(bx, fy); g.translate(bx, fy);
      if (st.sepEz > 0) { const k = Math.sin(st.sepEz * PI) * .08; g.scale(1 + k, 1 - k); }
      let nSol = 0, nSag = 0;
      for (let i = 0; i < st.sepet.length; i++) {   // sol köşede yığın (kimsenin yüzünü kapatmaz); Bilbo'nunkiler sağ köşede, başının altında
        if (st.sepetYer[i]) {
          if (nSag >= 4) continue;
          const x = 128 + (nSag % 2) * 9, y = -BL_KENAR - 2 - (nSag >= 2 ? 7 : 0);
          blPonponCiz(g, x, y, 10, st.sepet[i], 1, 1); nSag++;
        } else {
          if (nSol >= 14) continue;
          const x = -132 + (nSol % 4) * 13 + (nSol >= 8 ? 7 : nSol >= 4 ? 4 : 0), y = -BL_KENAR - 2 - (nSol >= 8 ? 14 : nSol >= 4 ? 7 : 0);
          blPonponCiz(g, x, y, 11, st.sepet[i], 1, 1); nSol++;
        }
      }
      blSepetOn(g, gun);
      for (const n of nakislar) if (n.sar >= 2) {   // sepetin önüne asılı yumaklar (geçilen çemberler)
        const hx = -56 + n.i * 30, sal = Math.sin(tm * 2.2 + n.i) * 2 + st.th * 30;
        if (YD()) YD15.ip(g, hx, -BL_KENAR + 2, hx + sal * .3, -BL_KENAR + 8, hx + sal * .6, -BL_KENAR + 12, 1.8, n.renk);
        blYumakCiz(g, hx + sal * .6, -BL_KENAR + 22, 10, n.renk, sal * .05);
      }
      g.restore();
      // çemberin ön yayı: sepet içinden geçerken sepetin önüne (yalnız kenarın altında; yüzlere değmez) + sarılma anı
      if (st.faz === 'uc') for (const n of nakislar) {
        if (!n.gecildi && Math.abs(n.x - bx) < 200) {
          const im = blCember(n.renk), cy = n.y + CM_DY + Math.sin(tm * 1.1 + n.i * 2) * 3;
          g.save(); g.beginPath(); g.rect(n.x, fy - BL_KENAR + 4, CM_RX + 30, CM_RY * 2 + 60); g.clip();
          g.translate(n.x, cy); g.rotate(Math.sin(tm * 1.3 + n.i) * .04); blResimCiz(g, im); g.restore();
        }
      }
      for (const n of nakislar) if (n.sar >= 0 && n.sar < 2) blCemberSarCiz(n, bx, fy, tm);
      // sepete uçan ponponlar ve Bilbo'nun ağzına uçan ponpon (önde: başların üstünden yay çizer)
      for (const p of PONLAR) if (p.durum === 1 || p.durum === 3) {
        const s = p.durum === 1 ? blKar(1, p.yer ? .4 : .44, p.u) : blKar(1, .5, p.u);
        blPonponCiz(g, p.px, p.py, 25 * s, p.renk, 1, 1);
        if (p.pof > 0) { g.globalAlpha = p.pof; g.strokeStyle = p.renk; g.lineWidth = 4; g.beginPath(); g.arc(p.sx, p.sy, 26 + (1 - p.pof) * 40, 0, P2); g.stroke(); g.globalAlpha = 1; }
      }
      // Pırıl balonun yanında süzülür
      if (typeof pirilCizPoz === 'function' && PR.hazir && st.faz !== 'cik') {
        g.save(); g.translate(PR.x, PR.y); g.rotate(Math.sin(tm * 1.5) * .05);
        pirilCizPoz(g, 0, 0, .86, 'ucus', tm); g.restore();
      }
      blParcaCiz();
      if (st.kalpT >= 0) blRuzgarKalpCiz(bx, fy, tm);
      if (st.faz === 'uc') for (const n of nakislar) {
        const isaret = blNakisIsareti(n);
        if (isaret) blNakisIsaretiCiz(n, isaret, tm);
      }
    },
    dokun(x, y) {
      if (DURUM !== 'oyun') return false;
      st.dumenYok = 0;
      if (st.faz === 'uc') {
        const n = nakislar.find(q => {
          if (q.gecildi || q.x < st.bx - 20 || q.x - st.bx >= 770) return false;
          // isabet: eski alan (hedef ±65) + çizimdeki çemberin tamamı (merkez CM_DY yukarıda)
          if (Math.abs(x - q.x) < 50 && y > q.y + CM_DY - CM_RY - 12 && y < q.y + 65) return true;
          const p = blNakisIsareti(q);
          return p && Math.abs(x - p.x) <= 32 * p.k && Math.abs(y - p.y) <= 32 * p.k;
        });
        if (n) { st.nakisHedef = n; return true; }
      }
      const ucuyor = st.faz === 'uc' || st.faz === 'in' || st.faz === 'kalk';
      // ponpona dokununca: pof, sepete düşer (yalnız uçarken; yerdeyken dokunuş Feza'yı yürütsün)
      if (ucuyor) {
        for (const p of PONLAR) if (p.durum === 0 && Math.hypot(x - p.px, y - p.py) < 54) { blPonTopla(p, true); return true; }
      }
      for (const s of YILDIZLAR) if (s.gor > .5 && Math.hypot(x - s.wx, y - s.wy) < 60 * s.b) { s.cinT = 0; blYildizCal(s); return true; }
      if (!ucuyor) return false;
      // tepki veren süsler (olayı YUTMAZ: parmak balonu da yönlendirir)
      for (const b of BULUTLAR) {
        if (!b.yay || Math.abs(x - b.x) > 150 * b.b) continue;
        if (b.kuzu) {
          const lx = b.x + 8, ly = b.y - 30 * b.b * (1 - .22 * b.ez);
          if (Math.abs(x - lx) < 46 && y > ly - 62 && y < ly + 12) { st.kuzuT = 1.4; b.ezV += 2; blMz('mee', { n: 0 }); blOlay(); return false; }
        }
        if (Math.abs(y - b.y) < 60 * b.b) { b.ezV += 3.2; blMz('boing', { g: .4, x: b.x }); blOlay(); return false; }
      }
      for (let i = 0; i < izCizN; i++) {
        const dx = x - IZ_CIZ[i * 2], dy = y - IZ_CIZ[i * 2 + 1];
        if (dx * dx + dy * dy < 30 * 30) {   // ip izi: atlama ipi gibi dalgalanır, sıradaki notayı çalar
          st.ipDalga = 1; st.ipDalgaT = 0;
          const m = window.MZ15 && typeof MZ15.tema === 'function' ? MZ15.tema(st.ipNota) : PENTA[st.ipNota % 8];
          st.ipNota++; blMz('nota', { m, x: x });
          blOlay(); return false;
        }
      }
      return false;
    }
  });
  const BI_O = { poz: 'sepette', yon: 1, kuyruk: 1, agiz: null, yumakRenk: '#f48fb1', faz: 0 };
  const BA_O = { poz: 'or', yon: 1, ifade: '', faz: 0, sepet: false, pozB: 'or', gecis: 1, yuruK: 0, yuruKB: 0, bak: 0 };
  // Karakter çizimi: dn15KarakterCiz (gece tonu + kenar ışığı) varsa onunla, yoksa doğrudan. Kapanışlar bir kez kurulur (karede yeni nesne yok).
  const BL_C = { x: 0, y: 0, bx: 0, fy: 0, tm: 0 }, BL_DON = { x: 0, y: 0 };
  function blSarkacC(c, bx, fy) { if (st.th) { c.translate(bx, fy - BL_PIV); c.rotate(st.th); c.translate(-bx, -(fy - BL_PIV)); } }
  function blDondur(x, y, bx, fy) {   // sarkaçla dönmüş ayak noktası (ton katmanının sınırları için)
    const px = bx, py = fy - BL_PIV, ca = Math.cos(st.th), sa = Math.sin(st.th);
    BL_DON.x = px + (x - px) * ca - (y - py) * sa; BL_DON.y = py + (x - px) * sa + (y - py) * ca;
  }
  function blBaCizC(c) { c.save(); blSarkacC(c, BL_C.bx, BL_C.fy); window.babaanne15Ciz(c, BL_C.x, BL_C.y, 1, BL_C.tm, BA_O); c.restore(); }
  function blBiCizC(c) {
    c.save(); blSarkacC(c, BL_C.bx, BL_C.fy);
    if (st.biEg) { c.translate(BL_C.x, BL_C.y); c.rotate(st.biEg); c.translate(-BL_C.x, -BL_C.y); }   // ponpona eğilir
    window.bilbo15Ciz(c, BL_C.x, BL_C.y, 1, BL_C.tm, BI_O); c.restore();
  }
  function blKarakterCiz(ciz, x, y) {
    const f = window.dn15KarakterCiz;
    if (typeof f === 'function') { try { f(ciz, x, y); return; } catch (e) { /* yedek: doğrudan */ } }
    ciz(g);
  }
  // Kameranın dışında kalan çemberden içeri küçük bir yün çember işareti sarkar. Dokunmak sepeti
  // yönlendirir; çember yalnızca gerçekten içinden geçilince sarılır.
  function blNakisIsareti(n) {
    const mesafe = n.x - st.bx;
    if (st.faz !== 'uc' || n.gecildi || mesafe < -20 || mesafe >= 770) return null;
    const k = (typeof DPR === 'number' ? DPR : 1) / (typeof S === 'number' ? S : 1);
    const h = VH / (cam.zoom || 1);
    const ust = cam.y + Math.min(86 * k, h * .22), alt = cam.y + h - Math.min(66 * k, h * .22);
    if (n.y >= ust && n.y <= alt) return null;
    const dugme = typeof GIRDI !== 'undefined' && GIRDI.dugme;
    const sag = cam.x + VW - Math.min(54 * k, VW * .15);
    const sol = cam.x + Math.min(sag - cam.x, Math.max(VW * .35, dugme ? (dugme.x + 2 * dugme.r + 12) * k : 0));
    return { x: Math.max(sol, Math.min(sag, n.x)), y: n.y < ust ? ust : alt, k, yon: n.y < ust ? -1 : 1 };
  }
  function blNakisIsaretiCiz(n, p, tm) {
    g.save(); g.translate(p.x, p.y); g.scale(p.k, p.k); g.lineCap = 'round'; g.lineJoin = 'round';
    const d = p.yon, secili = st.nakisHedef === n;
    g.fillStyle = '#4d3749'; g.globalAlpha = .82; g.beginPath(); g.ellipse(0, 0, 25, 27, 0, 0, P2); g.fill(); g.globalAlpha = 1;
    g.save(); g.scale(.3, .3); g.translate(0, -CM_DY * .2); blResimCiz(g, blCember(n.renk)); g.restore();   // küçük yün çember
    const dy = secili ? 0 : Math.sin(tm * 4) * 2;
    g.translate(0, d * (18 + dy));
    const Y = YD();   // yönü gösteren tombul yün ok (V)
    if (Y) { Y.ip(g, -6, -d * 4, -3, 0, 0, d * 3, 3.2, secili ? '#fff3b4' : '#fff8e9'); Y.ip(g, 0, d * 3, 3, 0, 6, -d * 4, 3.2, secili ? '#fff3b4' : '#fff8e9'); }
    else { g.strokeStyle = '#fff8e9'; g.lineWidth = 2.8; g.beginPath(); g.moveTo(-5, -d * 3); g.lineTo(0, d * 3); g.lineTo(5, -d * 3); g.stroke(); }
    g.restore();
  }
  // Çember sarılır (0..1): döne döne daralır, ipi ortada büyüyen yumağa sarılır; sonra (1..2) sepetin önündeki yerine uçar
  function blCemberSarCiz(n, bx, fy, tm) {
    const hx = bx - 56 + n.i * 30, hy = fy - BL_KENAR + 22;   // asılacağı yer (sepetin önü)
    if (n.sar < 1) {
      const u = n.sar, cx = bx + n.sx, cy = fy + n.sy;
      const im = blCember(n.renk), k = 1 - .78 * blYum(u);
      g.save(); g.beginPath(); g.rect(cx - 120, fy - BL_KENAR + 4, 240, 200); g.clip();   // kenarın altında: yüzlere değmez
      g.globalAlpha = 1 - u * .6; g.translate(cx, cy); g.rotate(u * 7); g.scale(k, k); blResimCiz(g, im); g.restore();
      g.globalAlpha = 1;
      // içe dolanan spiral ip (bükümlü) ve büyüyen yumak
      const r = 2 + 9 * blYum(u), Y = YD();
      g.lineCap = 'round';
      if (Y) {
        const R0 = CM_RX * k; IP_O.alfa = 1 - u * .5;
        for (let j = 0; j < 3; j++) {
          const a0 = u * 9 + j * 2.1, ra = R0 * (1 - j * .22), rb = R0 * (.6 - j * .15) + r * .6;
          Y.ip(g, cx + Math.cos(a0) * ra, cy + Math.sin(a0) * ra * 1.3, cx + Math.cos(a0 + 1.2) * (ra + rb) * .55, cy + Math.sin(a0 + 1.2) * (ra + rb) * .7, cx + Math.cos(a0 + 2.4) * rb, cy + Math.sin(a0 + 2.4) * rb, 2.2, n.renk, IP_O);
        }
      }
      blYumakCiz(g, cx, cy, r, n.renk, u * 8);
    } else {
      const u = blYum(n.sar - 1), x = blKar(bx + n.sx, hx, u), y = blKar(fy + n.sy, hy, u) - Math.sin((n.sar - 1) * PI) * 8;
      blYumakCiz(g, x, y, 11 - u, n.renk, (n.sar - 1) * 6);
    }
  }
  // Sepet çerçevesi: berenin ağzı çevresinde sarkaç gibi döner (dünya dönüşümüne eklenir)
  function blSarkac(bx, fy) { if (st.th) { g.translate(bx, fy - BL_PIV); g.rotate(st.th); g.translate(-bx, -(fy - BL_PIV)); } }
  // Bulut sakalı: çenede pamuk sakal + başta küçük pamuk; sona doğru tek tek düşer (YD15 pamuk öbekleri)
  function blSakal(c, x, y, k, tm, tohum) {
    const a = st.sakal, dus = bl01((1 - a) * 2.2 - 1.0), Y = YD();
    const P5 = [[-10, 6, 5.5], [-5, 10, 7], [0, 13, 8.5], [5, 10, 7], [10, 6, 5.5], [-3, 20, 6], [3, 21, 6], [0, -36, 8], [-9, -32, 6], [9, -33, 6]];   // çene altı + başta pamuk (göz/ağız açık)
    for (let i = 0; i < P5.length; i++) {
      const q = P5[i], d = bl01(dus * 1.6 - (i % 3) * .2 - tohum * .05);
      c.globalAlpha = Math.min(1, a * 2.5) * (1 - d);
      const px = x + q[0] * k + Math.sin(tm * 3 + i) * .8, py = y + (q[1] + d * 60) * k, r = q[2] * k * (1 + .08 * Math.sin(tm * 4 + i));
      if (Y) { PAM_O.tohum = i % 3; PAM_O.cekik = 0; Y.pamuk(c, px, py, r * 1.15, PAM_O); }
      else { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(px, py, r, 0, P2); c.fill(); }
    }
    c.globalAlpha = 1;
  }
  // Rüzgârda savrulan saç: başın arkasından rüzgâr yönüne (sola) dalgalanan üç tutam
  function blSacSavrul(x, y, k, tm, renk, koyu, olc, tohum) {
    g.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const L = (16 + i * 5) * olc * (.4 + .6 * k), yy = y + (i * 6 - 4) * olc, w = Math.sin(tm * 11 + i * 1.7 + tohum) * 4 * k;
      for (let kat = 0; kat < 2; kat++) {
        g.strokeStyle = kat ? renk : koyu; g.lineWidth = (kat ? 3 : 4.6) * olc; g.globalAlpha = Math.min(1, k * 1.6);
        g.beginPath(); g.moveTo(x + 4 * olc, yy); g.quadraticCurveTo(x - L * .5, yy - 3 + w, x - L, yy + w * 1.4 - 2); g.stroke();
      }
    }
    g.globalAlpha = 1;
  }
  // Rüzgâr kalbi: Babaanne'nin örgüsünden kopan ip önce yukarı uçar (.35 sn), sonra gökte kalp çizer, durur, solup yükselir
  function blRuzgarKalpCiz(bx, fy, tm) {
    const t = st.kalpT, cx = bx - 120, cy = fy - 450, k = 3.4;
    const E = window.BABAANNE15_ELLER, hx = E && Number.isFinite(E.onX) && E.onX ? E.onX : bx - 70, hy = E && Number.isFinite(E.onY) && E.onY ? E.onY : fy - 60;
    const kx = cx + KALP[0] * k, ky = cy + KALP[1] * k;   // kalbin alt ucu (ipin vardığı yer)
    const Y = YD();
    if (t < .35) {   // uçan ip parçası
      const u = t / .35, u0 = Math.max(0, u - .4), um = (u0 + u) / 2, qx = bx - 40, qy = fy - 300;
      const bz = (v, a, q, b) => (1 - v) * (1 - v) * a + 2 * (1 - v) * v * q + v * v * b;   // ikinci derece eğri (sayı döner)
      const x0 = bz(u0, hx, qx, kx), y0 = bz(u0, hy, qy, ky), x1 = bz(um, hx, qx, kx), y1 = bz(um, hy, qy, ky), x2 = bz(u, hx, qx, kx), y2 = bz(u, hy, qy, ky);
      if (Y) Y.ip(g, x0, y0, 2 * x1 - (x0 + x2) / 2, 2 * y1 - (y0 + y2) / 2, x2, y2, 4, '#f48fb1');
      return;
    }
    const u = blYum((t - .35) / 1), a = t < 1.8 ? 1 : 1 - bl01((t - 1.8) / .6), yuk = t < 1.8 ? 0 : (t - 1.8) * 30;
    const nb = t > 1.35 && t < 1.8 ? 1 + .05 * Math.sin((t - 1.35) * 20) : 1;
    blKalpCiz(cx, cy - yuk, k * nb, u, a, '#f48fb1', '#b8506f', '#ffe4ee', 4.4);
  }
  // Yıldız finali: kayan yıldız gelir, gökte kalp çizer (ışıltılı altın ip), parıldar, söner
  function blYildizKalpCiz(tm) {
    const t = st.yKalpT, cx = cam.x + VW * .7, cy = cam.y + 150, k = 3;
    const kx = cx + KALP[0] * k, ky = cy + KALP[1] * k;
    let hx = 0, hy = 0;
    if (t < .5) {   // kayan yıldız sağ üstten kalbin alt ucuna
      const u = blYum(t / .5); hx = blKar(cam.x + VW + 40, kx, u); hy = blKar(cam.y + 10, ky, u);
      g.strokeStyle = '#fff1b0'; g.lineCap = 'round';
      for (let j = 1; j <= 4; j++) { g.globalAlpha = .5 / j; g.lineWidth = 5 - j; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + 60 * j * .5, hy - 26 * j * .5); g.stroke(); }
    } else {
      const u = bl01((t - .5) / 1.1), a = t < 2.7 ? 1 : 1 - bl01((t - 2.7) / .7);
      blKalpCiz(cx, cy, k, u, a, '#ffe9a0', '#d8a850', '#fffbe8', 4);
      if (u < 1) { const n = Math.floor(u * 48); hx = cx + KALP[n * 2] * k; hy = cy + KALP[n * 2 + 1] * k; }
      else { hx = NaN; if (Math.sin(tm * 9) > .6) blParca(cx + (Math.random() - .5) * 90, cy + (Math.random() - .3) * 70, '#fff1b0', 1, 1); }
    }
    if (Number.isFinite(hx) && YILDIZ_SPR) { g.globalAlpha = 1; g.drawImage(YILDIZ_SPR, hx - 30, hy - 30, 60, 60); }
    g.globalAlpha = 1;
  }
  // Bulut: bütünken YD15 pamuk bulut resmi (yay bulutta ezilme, kuzu); dağılırken 7 pamuk öbeği lifleri uzayarak açılır
  const KUZU_O = { yun: .72, renk: 3, poz: 'uyu', bak: .5, faz: 2.1, ez: 0, gozKapa: false };
  function blBulutCiz(b, tm, Y, ak) {
    const sal = Math.sin(tm * .4 + b.faz) * 4;
    if (!Y) {   // yedek: yumuşak daireler
      const k = blYum(b.dag);
      g.fillStyle = RB.bulut;
      for (const q of BULUT_PAR) { g.globalAlpha = (1 - k * .85) * .95; g.beginPath(); g.arc(b.x + (q[0] + q[3] * 90 * k) * b.b + sal, b.y + (q[1] + q[4] * 70 * k) * b.b - k * 20, q[2] * b.b * (1 - .45 * k), 0, P2); g.fill(); }
      g.globalAlpha = 1; return;
    }
    const W = 420 * .62 * b.b, H = 180 * .62 * b.b;
    const butun = b.yay ? 1 : 1 - bl01(b.dag / .15);
    if (butun > .01) {
      const sx = 1 + .18 * b.ez + .1 * b.puf, sy = 1 - .22 * b.ez, alt = b.y + 34 * b.b;
      g.save(); g.translate(b.x + sal, alt); g.scale(sx, sy);
      g.globalAlpha = butun;
      g.drawImage(Y.bulutResmi(b.tur, 0), -W / 2, -H * .93, W, H);
      if (b.puf > .02) { g.globalAlpha = butun * b.puf; g.drawImage(Y.bulutResmi(b.tur, 1), -W / 2, -H * .93, W, H); }   // pof: lifler çekilir
      const tn = ak > .02 ? (BULUT_TON[b.tur] || blBulutTon(b.tur)) : null;
      if (tn) { g.globalCompositeOperation = 'multiply'; g.globalAlpha = butun * ak * .55; g.drawImage(tn, -W / 2, -H * .93, W, H); g.globalCompositeOperation = 'source-over'; }
      g.restore(); g.globalAlpha = 1;
      if (b.kuzu) blBulutKuzu(b, tm, sal);
    }
    if (!b.yay && b.dag > .02) {   // dağılan pamuk öbekleri: lifleri uzar (çekik), yavaşça solar
      const k = blYum(b.dag), a = Math.min(1, b.dag / .15) * (1 - k * .85) * .95;
      PAM_O.cekik = 1;
      for (let i = 0; i < BULUT_PAR.length; i++) {
        const q = BULUT_PAR[i];
        const x = b.x + (q[0] + q[3] * 90 * k) * b.b + sal, y = b.y + (q[1] + q[4] * 70 * k) * b.b - k * 20, r = q[2] * b.b * (1 - .45 * k);
        g.globalAlpha = a; PAM_O.tohum = i % 3; Y.pamuk(g, x, y, r * 1.12, PAM_O);
      }
      PAM_O.cekik = 0; g.globalAlpha = 1;
    }
  }
  // Yay buluttaki uyuyan kuzu: uyanınca (dokunuş ya da sepet değince) bir ayağını sallayıp meler, sonra yine uyur
  function blBulutKuzu(b, tm, sal) {
    const lx = b.x + 8 + sal, ly = b.y - 30 * b.b * (1 - .22 * b.ez), uyan = st.kuzuT > 0, olc = .78;
    KUZU_O.poz = uyan && st.kuzuT > .5 ? 'mele' : 'uyu'; KUZU_O.ez = uyan ? Math.sin(st.kuzuT * 14) * .18 : Math.sin(tm * 1.6) * .04;
    if (typeof window.kuzu15Ciz === 'function') { try { window.kuzu15Ciz(g, lx, ly, olc, tm, KUZU_O); } catch (e) { /* yut */ } }
    else { PAM_O.tohum = 1; const Y = YD(); if (Y) Y.pamuk(g, lx, ly - 24, 24, PAM_O); }
    if (uyan) {   // havada sallanan minik ayak
      const a = -1.1 + Math.sin(tm * 16) * .5, x0 = lx - 14 * olc, y0 = ly - 14 * olc;
      g.lineCap = 'round'; g.strokeStyle = '#8a6f66'; g.lineWidth = 4.4 * olc;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(a) * 14 * olc, y0 + Math.sin(a) * 14 * olc); g.stroke();
      g.fillStyle = '#5e4943'; g.beginPath(); g.arc(x0 + Math.cos(a) * 15 * olc, y0 + Math.sin(a) * 15 * olc, 3 * olc, 0, P2); g.fill();
    }
  }
  // Yumak çapa: çok renkli yumak (pembe gövde + nane ve hardal kuşaklar)
  function blCapaCiz(x, y, r, tm) {
    if (r < .6) return;
    blYumakCiz(g, x, y, r, BL_CAPA_RENK, st.capaDon);
    const Y = YD();
    if (Y && r > 4) {
      g.save(); g.translate(x, y); g.rotate(st.capaDon * .5);
      Y.ip(g, -r * .8, -r * .35, 0, -r * .05, r * .85, -r * .45, Math.max(.8, r * .2), '#8fd6c2');
      Y.ip(g, -r * .7, r * .45, 0, r * .2, r * .8, r * .3, Math.max(.8, r * .2), '#f7c95e');
      g.restore();
    }
  }
  // İp izi: kök (sepet köşesi) + halka tamponun noktaları; her nokta dalgalanır (rüzgâr + atlama ipi dalgası), renkler sırayla
  function blIzCiz(tm, dX, dY) {
    const A = blIzKok(), n = Math.min(izSay, Math.max(2, Math.round(IZ_N * st.izL)));
    IZ_CIZ[0] = A.x + dX; IZ_CIZ[1] = A.y + dY;
    const yerde = st.faz === 'kalk' && st.capaR > .5;
    let m = 1;
    for (let i = 0; i < n && m <= IZ_N; i++) {
      const k = ((izBas - i) % IZ_N + IZ_N) % IZ_N;
      IZ_CIZ[m * 2] = IZ[k * 2] + dX; IZ_CIZ[m * 2 + 1] = IZ[k * 2 + 1] + dY; m++;
    }
    // dalga: noktalar köke uzaklıkla artan, yerel yöne dik kayar
    const T0 = st.ipDalgaT * 20, esin = 1 + st.esin * .8 + st.ruz;
    for (let i = 1; i < m; i++) {
      const pi = Math.min(m - 1, i + 1), qi = i - 1;
      let dx = IZ_CIZ[pi * 2] - IZ_CIZ[qi * 2], dy = IZ_CIZ[pi * 2 + 1] - IZ_CIZ[qi * 2 + 1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      const env = st.ipDalga > 0 ? Math.max(0, 1 - Math.abs(i - T0) / 3) * st.ipDalga : 0;
      const off = Math.min(13, 1 + i * .75) * Math.sin(i * .85 - tm * 6.5) * .55 * esin + env * 16 * Math.sin(i * 1.4 - st.ipDalgaT * 16);
      IZ_CIZ[i * 2] += -dy * off; IZ_CIZ[i * 2 + 1] += dx * off + (yerde ? 0 : i * i * .06);
    }
    izCizN = m;
    const Y = YD();
    g.lineCap = 'round';
    for (let i = 0; i < m - 1; i++) {
      const x0 = i ? (IZ_CIZ[i * 2] + IZ_CIZ[i * 2 - 2]) / 2 : IZ_CIZ[0], y0 = i ? (IZ_CIZ[i * 2 + 1] + IZ_CIZ[i * 2 - 1]) / 2 : IZ_CIZ[1];
      const x2 = (IZ_CIZ[i * 2] + IZ_CIZ[i * 2 + 2]) / 2, y2 = (IZ_CIZ[i * 2 + 1] + IZ_CIZ[i * 2 + 3]) / 2;
      const renk = BL_IZ_RENK[(i >> 1) % BL_IZ_RENK.length], a = 1 - i / (IZ_N + 2) * .45;
      if (Y) { IP_O.alfa = a; Y.ip(g, x0, y0, IZ_CIZ[i * 2], IZ_CIZ[i * 2 + 1], x2, y2, 4.4, renk, IP_O); }
      else { g.strokeStyle = renk; g.lineWidth = 3.4; g.globalAlpha = a; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(IZ_CIZ[i * 2], IZ_CIZ[i * 2 + 1], x2, y2); g.stroke(); g.globalAlpha = 1; }
    }
    // kalkışta ipin ucu yerdeki (çözülen) yumağa iner; inişte ipin ucunda yumak yeniden sarılır
    if (yerde) {
      const ux = IZ_CIZ[(m - 1) * 2], uy = IZ_CIZ[(m - 1) * 2 + 1];
      if (Y) Y.ip(g, ux, uy, (ux + st.capaX) / 2, Math.max(uy, st.capaY) + 6, st.capaX, st.capaY - st.capaR * .6, 3.4, BL_CAPA_RENK);
      blCapaCiz(st.capaX, st.capaY, st.capaR, tm);
    } else if (st.faz === 'in' && st.capaR > .6) {
      blCapaCiz(IZ_CIZ[(m - 1) * 2], IZ_CIZ[(m - 1) * 2 + 1], st.capaR, tm);
    }
  }
  function blParcaCiz() {
    const Y = YD();
    for (const p of BL_PAR) {
      if (p.a <= 0) continue;
      const a = Math.max(0, p.a);
      if (Y && !p.tip) { Y.lifTutam(g, p.x, p.y, p.r * (.7 + .5 * (1 - a)), p.renk, a); continue; }   // lif pofu
      g.globalAlpha = a; g.fillStyle = p.renk;
      g.beginPath(); g.arc(p.x, p.y, p.r * (p.tip ? 1 : (.6 + .4 * a)), 0, P2); g.fill();
    }
    g.globalAlpha = 1;
  }

  // Test kancası (yalnız ?atla ile)
  window.BALON15 = {
    st, PONLAR, YILDIZLAR, BULUTLAR, CEMBER: nakislar,
    get x() { return st.bx; },                 // sepet ortası (dünya)
    get y() { return st.fy; },                 // sepet tabanı (dünya)
    get ucuyor() { return st.faz === 'kalk' || st.faz === 'uc' || st.faz === 'in'; },
    get faz() { return st.faz; },
    test(ad) {
      if (typeof location === 'undefined' || !/[?&]atla/.test(location.search)) return false;
      if (ad === 'nakisIsareti') return nakislar.map(blNakisIsareti).find(Boolean) || null;
      if (ad === 'bin') { P.x = BL_X0 - 20; P.y = BL_ZEMIN; P.ground = true; st.sis = .8; blBin(); return true; }
      if (ad === 'son' && st.faz === 'uc') { st.bx = BL_INIS_BAS - 10; return true; }
      if (ad === 'ruzgar' && st.faz === 'uc') { st.ruz = 1; st.kalpT = 0; st.thV += 2.6; st.pomXV += 90; st.ipDalga = 1; st.ipDalgaT = 0; return true; }
      if (ad === 'yildiz') { st.yKalpT = 0; return true; }
      if (ad === 'olay') { blZamanliOlay(); return st.olayI; }
      if (ad === 'durum') return { olay: st.olayI, sepet: st.sepet.length, bilbo: st.sepetYer.filter(Boolean).length, kap: !!st.biKap, izL: st.izL, iz: izCizN, capa: +st.capaR.toFixed(1), bere: BERE.map(Boolean), sepetOn: !!SEPET, cember: CEMBER.size };
      return false;
    }
  };
})();
