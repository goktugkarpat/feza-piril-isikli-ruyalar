/* cicek15.js — Bölüm 15 (Babaannemin Yün Ülkesi), Durak 7: "Yün çiçek bahçesi" (sütun 1080–1280; altın saat).
   Sakin, büyülü bir durak:
   - Yol boyunca 12 kapalı yün TOMURCUK (küçük sıkı yumak, sapı ip). Feza yanından/üstünden geçince ya da tomurcuğa dokununca
     yumuşak bir "pof" ile AÇILIR: ponpon çiçek, örgü lale, püsküllü papatya ya da ilmek yapraklı çiçek. Açılan çiçek tek bir
     pentatonik nota çalar (soldan sağa yürürken küçük bir ezgi olur) ve birkaç pamuk tüyü salar; sonra hafifçe sallanır.
   - Ortada ŞİŞ TIKIRTISI ritmi: yere saplanmış iki dev örgü şişi, aralarındaki ipte 4 iri ilmek. Feza yaklaşınca Pırıl ilmekleri
     sırayla yakar (tık–tık–tık–tık). Feza ilmeğe dokununca (ya da zıplayıp içinden geçince) ilmek kısa bir örgü şeridine dönüşür;
     dördü de örülünce bahçenin ortasındaki dev ponpon çiçek açar ve bütün açık çiçekler birlikte kısa bir ezgi çalar.
     Yanlış yok: hangi sırayla dokunursa dokunsun ilerler. Hiç dokunmazsa 20 sn sonra Pırıl BİR kez gösterir.
     Feza yürüyüp geçerse ilmekler kendi kendine örülür ve dev çiçek yine açar (asla kapı değil).
   - Babaanne bu bahçede yürürken örgü örer ('or' pozu; yüzü gülümser); dev çiçek açınca alkışlar.
     Bilbo açılmış bir çiçeği koklar ve hapşırır (pamuk tüyü bulutu + minik "hapşu").
   Sesler: önce MUZIK15.cal(ad, v) denenir (true dönerse çalmıştır); yoksa oyunun kendi efektleri (AU.sfx 'sarki', 'puf', 'hapsu').
   ?sessiz iken AU hiç ses çalmaz. Yazı, el simgesi, yeni düğme yok. Yalnız BOLUM_NO === 15 iken iş yapar. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;

  const TAU = Math.PI * 2, ZEMIN = 720;
  const nxc = c => c * T + T / 2;     // sütun → dünya x (sütun ortası)

  // ── Renkler ──
  // Çiçek renkleri (orta ton); açık/gölge tonlar karıştırılarak üretilir
  const CICEK_RENK = ['#ff8fb1', '#ffad5c', '#b48cf0', '#ff7474', '#6cc3ef', '#ffd45e', '#8fd68a'];
  const SAP = '#5fa874', SAP_ACIK = '#93d6a0', YAPRAK = '#76bf7e', YAPRAK_ACIK = '#a9e2a8';
  const ILMEK_RENK = ['#ff8fb1', '#7fd3b4', '#b48cf0', '#ffc25e'];
  function hex(h) { if (h[0] !== '#') return h.replace(/[^\d,]/g, '').split(',').map(Number); return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function karis(a, b, k) { const p = hex(a), q = hex(b); return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',') + ')'; }
  function rgba(h, a) { const p = hex(h); return 'rgba(' + p[0] + ',' + p[1] + ',' + p[2] + ',' + a + ')'; }
  const acik = (h, k) => karis(h, '#ffffff', k == null ? .45 : k);
  const koyu = (h, k) => karis(h, '#5a2a3a', k == null ? .3 : k);
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };

  // ── Önbellek tuvalleri (her biri yalnız bir kez çizilir; karede gradyan kurulmaz) ──
  const ON = Object.create(null);
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
  function al(ad, yap) { return ON[ad] || (ON[ad] = yap()); }
  function elips(c, x, y, rx, ry, col, a) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), a || 0, 0, TAU); c.fill(); }
  const R0 = 48, M0 = 64;    // çiçek önbellek yarıçapı ve tuval ortası (tuval 128×128)

  // Ponpon top: kenarda kısa tüyler + yuvarlak, ışığı soldan-üstten alan gövde
  function ponponYap(c, m, r, col) {
    for (let j = 0; j < 70; j++) {
      const a = j / 70 * TAU + hash(j) * .1, l = r * (.95 + hash(j * 3) * .16);
      c.strokeStyle = j % 3 ? col : koyu(col, .18); c.lineWidth = 3.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(m + Math.cos(a) * r * .6, m + Math.sin(a) * r * .6); c.lineTo(m + Math.cos(a) * l, m + Math.sin(a) * l); c.stroke();
    }
    const q = c.createRadialGradient(m - r * .35, m - r * .4, r * .08, m, m, r * .95);
    q.addColorStop(0, acik(col, .55)); q.addColorStop(.6, col); q.addColorStop(1, koyu(col, .22));
    c.fillStyle = q; c.beginPath(); c.arc(m, m, r * .9, 0, TAU); c.fill();
    for (let j = 0; j < 16; j++) {   // birkaç yumuşak tüy kıvrımı (az)
      const a = hash(j * 7) * TAU, d = Math.sqrt(hash(j * 11)) * r * .65, x = m + Math.cos(a) * d, y = m + Math.sin(a) * d;
      c.strokeStyle = y < m ? 'rgba(255,255,255,.35)' : 'rgba(90,42,58,.18)';
      c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * .12, a, a + 1.6); c.stroke();
    }
  }
  // Çiçek türleri: 0 ponpon çiçek · 1 örgü lale · 2 püsküllü papatya · 3 ilmek yapraklı çiçek
  function cicekYap(tur, col) {
    const im = tuval(128, 128), c = im.getContext('2d'), m = M0, r = R0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (tur === 0) {
      // ponpon çiçek: arkada kısa yuvarlak yaprak kulakları, önde kocaman ponpon
      for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + .3; elips(c, m + Math.cos(a) * r * .62, m + Math.sin(a) * r * .62, r * .36, r * .26, koyu(col, .12), a); }
      ponponYap(c, m, r * .78, col);
    } else if (tur === 1) {
      // örgü lale: üç tombul taç yaprağı (arka orta + iki yan), hacim için yumuşak gölge ve parlak sırt
      const yap = (dx, egim, ton) => {
        c.save(); c.translate(m + dx, m + r * .35); c.rotate(egim);
        const q = c.createLinearGradient(-r * .4, 0, r * .4, 0);
        q.addColorStop(0, koyu(ton, .2)); q.addColorStop(.45, acik(ton, .25)); q.addColorStop(1, koyu(ton, .12));
        c.fillStyle = q; c.beginPath();
        c.moveTo(0, 0); c.bezierCurveTo(-r * .55, -r * .05, -r * .55, -r * .85, -r * .12, -r * 1.12);
        c.quadraticCurveTo(0, -r * .9, r * .12, -r * 1.12); c.bezierCurveTo(r * .55, -r * .85, r * .55, -r * .05, 0, 0); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-r * .08, -r * .15); c.quadraticCurveTo(-r * .2, -r * .55, -r * .1, -r * .9); c.stroke();
        c.restore();
      };
      yap(0, 0, koyu(col, .1)); yap(-r * .22, -.32, col); yap(r * .22, .32, col);
    } else if (tur === 2) {
      // püsküllü papatya: kalın, uçları yuvarlak iplik püskül yapraklar + ortada sarı ponpon
      const p = acik(col, .55);
      for (let j = 0; j < 14; j++) {
        const a = j / 14 * TAU, l = r * (.92 + hash(j * 5) * .1);
        c.strokeStyle = koyu(p, .12); c.lineWidth = 11;
        c.beginPath(); c.moveTo(m + Math.cos(a) * r * .25, m + Math.sin(a) * r * .25); c.lineTo(m + Math.cos(a) * l, m + Math.sin(a) * l); c.stroke();
        c.strokeStyle = p; c.lineWidth = 8; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(m + Math.cos(a - .05) * r * .35, m + Math.sin(a - .05) * r * .35); c.lineTo(m + Math.cos(a - .05) * l * .9, m + Math.sin(a - .05) * l * .9); c.stroke();
      }
      ponponYap(c, m, r * .34, col === '#ffd45e' ? '#ff9e5c' : '#ffcf4a');
    } else {
      // ilmek yapraklı çiçek: beş kalın iplik ilmeği (içi açık ton), ortada yuvarlak ponpon
      for (let j = 0; j < 5; j++) {
        const a = j / 5 * TAU - Math.PI / 2;
        c.save(); c.translate(m + Math.cos(a) * r * .52, m + Math.sin(a) * r * .52); c.rotate(a + Math.PI / 2);
        elips(c, 0, 0, r * .3, r * .46, acik(col, .6));
        c.strokeStyle = koyu(col, .15); c.lineWidth = 10; c.beginPath(); c.ellipse(0, 0, r * .3, r * .46, 0, 0, TAU); c.stroke();
        c.strokeStyle = col; c.lineWidth = 7; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 0, r * .3, r * .46, 0, 3.6, 4.9); c.stroke();
        c.restore();
      }
      ponponYap(c, m, r * .3, '#fff1b8');
    }
    return im;
  }
  // Tomurcuk: küçük sıkı yün yumağı (birkaç sarım çizgisi) + altında iki yeşil çanak ilmeği
  function tomurcukYap(col) {
    const im = tuval(64, 64), c = im.getContext('2d'), m = 32, r = 16;
    c.lineCap = 'round';
    elips(c, m - 9, m + 12, 9, 5, YAPRAK, -.5); elips(c, m + 9, m + 12, 9, 5, YAPRAK, .5);
    const q = c.createRadialGradient(m - 5, m - 6, 2, m, m, r);
    q.addColorStop(0, acik(col, .4)); q.addColorStop(.65, col); q.addColorStop(1, koyu(col, .25));
    c.fillStyle = q; c.beginPath(); c.arc(m, m, r, 0, TAU); c.fill();
    c.strokeStyle = rgba('#ffffff', .4); c.lineWidth = 2.2;
    for (let j = 0; j < 3; j++) { c.beginPath(); c.ellipse(m, m, r * .85, r * (.3 + j * .22), -.6 + j * .5, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
    c.strokeStyle = rgba('#000000', .12); c.lineWidth = 2;
    c.beginPath(); c.ellipse(m, m, r * .8, r * .45, .9, .2, 1.4); c.stroke();
    return im;
  }
  // Işık halesi (ilmek parlaması, dev çiçek ışığı)
  function haleYap() {
    const im = tuval(128, 128), c = im.getContext('2d'), q = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    q.addColorStop(0, 'rgba(255,250,215,.95)'); q.addColorStop(.35, 'rgba(255,232,160,.55)'); q.addColorStop(1, 'rgba(255,215,140,0)');
    c.fillStyle = q; c.fillRect(0, 0, 128, 128); return im;
  }
  // Örgü şeridi parçası: iki sıra tombul "V" ilmek (her yarım ilmek gölgeli küçük elips → hacimli, düz desen değil)
  function seritYap(col) {
    const w = 136, h = 56, im = tuval(w, h), c = im.getContext('2d');
    c.fillStyle = koyu(col, .18);
    c.beginPath(); c.roundRect ? c.roundRect(2, 2, w - 4, h - 4, 14) : c.rect(2, 2, w - 4, h - 4); c.fill();
    for (let sira = 0; sira < 2; sira++) for (let k = 0; k < 6; k++) {
      const x = 14 + k * 21.5, y = 15 + sira * 24;
      for (const s of [-1, 1]) {
        c.save(); c.translate(x + s * 5, y); c.rotate(s * .55);
        elips(c, 0, 1, 6.2, 11, koyu(col, .1)); elips(c, -1, 0, 5.2, 9.6, col); elips(c, -2, -3, 2.2, 4.5, 'rgba(255,255,255,.45)');
        c.restore();
      }
    }
    return im;
  }

  // ── Yerleşim ──
  // Tomurcuklar: [sütun, tür, renk, sap boyu]; ritim alanı (1160–1200) boş kalır
  const TOM = [
    [1089, 0, 0, 64], [1098, 2, 5, 92], [1108, 1, 3, 54], [1117, 3, 4, 100], [1127, 0, 2, 72], [1137, 2, 0, 58], [1148, 1, 1, 96],
    [1209, 3, 5, 66], [1219, 0, 4, 98], [1230, 2, 2, 60], [1242, 1, 0, 86], [1254, 3, 1, 70]
  ];
  // Ezgi: soldan sağa açıldıkça yükselip inen küçük bir pentatonik şarkı (D pentatonik; oyunun şarkı çiçekleriyle aynı)
  const EZGI = [74, 78, 81, 83, 86, 83, 81, 78, 76, 78, 81, 86];
  const CICEKLER = TOM.map(([col, tur, rk, boy], i) => ({
    i, x: nxc(col) + (hash(i * 13) - .5) * 14, tur, rk, boy, nota: EZGI[i],
    acik: false, a: 0, av: 0, sal: 0, salV: 0, faz: hash(i * 7) * TAU, sonNota: -9, ta: 0, hy: 0, hv: 0,
    surpriz: ({4: 'ponpon', 7: 'ponpon', 10: 'ponpon', 2: 'hapsu', 9: 'hapsu'})[i] || null
  }));
  // Her tomurcuğun yanında daha kısa bir "eş" tomurcuk: bahçe dolgun görünsün. Eşler açılırken nota çalmaz (ezgi bozulmasın),
  // dokununca ana çiçeğin notasının bir oktav üstünü yumuşakça çalar.
  TOM.forEach(([col, tur, rk, boy], i) => {
    const yan = i % 2 ? 1 : -1;
    CICEKLER.push({ i: 20 + i, x: CICEKLER[i].x + yan * (34 + hash(i * 3) * 10), tur: (tur + 2) % 4, rk: (rk + 3) % CICEK_RENK.length,
      boy: Math.max(34, Math.round(boy * .55)), nota: EZGI[i] + 12, es: true,
      acik: false, a: 0, av: 0, sal: 0, salV: 0, faz: hash(i * 17) * TAU, sonNota: -9, ta: 0, hy: 0, hv: 0, surpriz: null });
  });
  // Ritim: iki şiş ve dört ilmek
  const SIS_A = nxc(1166), SIS_B = nxc(1180), SIS_UST = ZEMIN - 330;
  const IP_Y0 = SIS_UST + 34, IP_SARK = 46;           // şişler arası ipin uçları ve sarkması
  const ILMEK_NOTA = [74, 78, 81, 86];
  const ILMEKLER = [0, 1, 2, 3].map(i => {
    const u = (i + 1) / 5, x = SIS_A + (SIS_B - SIS_A) * u, iy = IP_Y0 + 4 * u * (1 - u) * IP_SARK;
    return { i, x, iy, cy: iy + 74, parla: 0, vur: 0, orgulu: false, orgu: 0, sal: 0, salV: 0 };
  });
  const DEV = { x: nxc(1188), boy: 250, acik: false, a: 0, av: 0, sal: 0, salV: 0, isik: 0, ta: 0, ez: 0, ezV: 0, cisimler: [] };   // bahçenin ortasındaki dev ponpon çiçek
  const R = { faz: 'uyku', t: 0, gi: -1, bosT: 0, yardim: false, yardimT: -1, otoT: 0, bitT: 0, notaSira: [], notaT: 0, isikU: -1, girisSoz: false, ilmekSoz: false };
  const BIL = { durum: 'bekle', t: 0, c: null, sayi: 0 };
  const PONPON = [];   // çiçeklerden fırlayan küçük ponponlar (en çok 6)
  function ponponFirlat(c) {
    if (PONPON.length >= 6) return;
    const yon = P.x < c.x ? 1 : -1;
    PONPON.push({x: c.x, y: ZEMIN - c.boy - 10, vx: yon * (90 + Math.random() * 60), vy: -560, r: 15, rk: (c.rk + 2) % CICEK_RENK.length, ez: 0, don: 0});
    pof(c.x, 7); c.hv = -320;
  }
  const TUY = [];   // uçuşan pamuk tüyleri (en çok 40)
  let saat = 0, sonNotaT = -9, acilanSay = 0;

  // ── Yardımcılar ──
  const gorunur = (x, pay) => { const vw = typeof VW === 'number' ? VW : (typeof W === 'number' ? W / S : 1400); return x > cam.x - pay && x < cam.x + vw + pay; };
  function pan(x) { const vw = typeof VW === 'number' ? VW : 1400; return Math.max(-.7, Math.min(.7, ((x - cam.x) / vw) * 1.4 - .7)); }
  // Küçük sesler: muzik15.js (MZ15.cal) varsa ondan; yoksa oyunun kendi efektleri (AU.sfx). ?sessiz iken ikisi de çalmaz.
  const PENT = [74, 76, 78, 81, 83, 86, 88, 90];
  const nIdx = m => { let en = 0, ed = 99; PENT.forEach((p, j) => { const d = Math.abs(p - m); if (d < ed) { ed = d; en = j; } }); return m > 90 ? 7 : en; };
  function mz(ad, o) { if (window.MZ15 && typeof MZ15.cal === 'function') { try { MZ15.cal(ad, o); return true; } catch (e) {} } return false; }
  function au(ad, v) { if (typeof AU !== 'undefined' && AU && typeof AU.sfx === 'function') { try { AU.sfx(ad, v); } catch (e) {} } }
  function nota(n, x, guc) { if (!mz('nota', {n: nIdx(n), x})) au('sarki', {n, g: guc || 1, x: pan(x)}); }
  function pof(x, n) { if (!mz('pof', {n: n == null ? undefined : n, x})) au('puf'); }
  function tikir(i, x) { mz('tikir', {n: i, x}); }
  // Pırıl'ın cümleleri (SES_ANAHTAR.md; önek p_yn_). Kayıt yoksa sessiz geçer. SOZO: durak bitince/geçilince eski talimat söylenmez.
  const SOZO = { gec: 1280 * T, bitti: false };
  function soz(k) { try { if (typeof SES !== 'undefined' && SES.LINES && SES.LINES[k]) SES.soyle(k, {o: SOZO}); } catch (e) {} }
  function tuyBirak(x, y, n, renk) {
    for (let j = 0; j < n && TUY.length < 40; j++) {
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 30 + Math.random() * 60;
      TUY.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 10, t: 0, life: 2.2 + Math.random() * 1.6, r: 3 + Math.random() * 3.5, ph: Math.random() * TAU, renk: renk || '#ffffff'});
    }
  }
  // Pırıl'ı bir noktaya getir (piril.js 'git9' süzülme modu; Pırıl başka işteyse karışma)
  function pirilGit(x, y) {
    if (typeof D === 'undefined' || typeof drMode !== 'function') return false;
    const serbest = D.mode === 'follow' || D.mode === 'orbit' || D.mode === 'yol' || D.mode === 'ilgi' || D.mode === 'merak' || D.mode === 'oyna' || D.mode === 'happy' || D.mode === 'otur' || D.mode === 'sevin' || (D.mode === 'git9' && D.g9 && D.g9.cicek15);
    if (!serbest) return false;
    D.g9 = {x, y, yon: 0, sure: 0, expr: 'happy', cicek15: true};
    if (D.mode !== 'git9') drMode('git9');
    return true;
  }
  function pirilBirak() { if (typeof D !== 'undefined' && D.mode === 'git9' && D.g9 && D.g9.cicek15 && typeof drMode === 'function') { D.g9 = null; drMode('follow'); } }

  // ── Çiçek açma ──
  // İkiz çiçekler arasında örme bir kelebek polen taşır. Vardığında öteki çiçek
  // henüz kapalıysa açılır; açıksa kendi notasıyla karşılık verir.
  const kelebekler = [];
  function kelebekUcur(c) {
    const es = CICEKLER.find(d => d.i === c.i+(c.es ? -20 : 20));
    if(!es || kelebekler.some(k=>k.hedef===es) || kelebekler.length>=3)return;
    kelebekler.push({kaynak:c,hedef:es,t:0,renk:CICEK_RENK[c.rk],yon:Math.sign(es.x-c.x)});
  }
  function kelebekAdimi(dt) {
    for(let j=kelebekler.length-1;j>=0;j--){
      const k=kelebekler[j];k.t+=dt;
      if(k.t<1.35)continue;
      const c=k.hedef;
      if(!c.acik)cicekAc(c,.55);
      else {c.hv=-165;c.salV+=k.yon*1.25;nota(c.nota,c.x,.52);}
      tuyBirak(c.x,ZEMIN-c.boy-5,3,k.renk);
      OLAY.emit('yunKelebekKondu',{kaynak:k.kaynak.i,hedef:c.i});
      kelebekler.splice(j,1);
    }
  }
  function kelebekCiz(k) {
    if(!gorunur(k.hedef.x,160))return;
    const u=Math.min(1,k.t/1.35), a=k.kaynak,b=k.hedef, sin=Math.sin(Math.PI*u);
    const x=a.x+(b.x-a.x)*u+k.yon*sin*15, y=ZEMIN-a.boy+(a.boy-b.boy)*u-sin*86-9;
    const aciklik=.37+.63*Math.abs(Math.cos(k.t*11));
    g.save();g.translate(x,y);g.rotate(k.yon*(.23-.46*u));
    g.globalAlpha=Math.min(1,k.t*7+.3);
    for(const yon of [-1,1]){
      g.save();g.scale(yon*aciklik,1);g.lineWidth=1.7;g.strokeStyle='#654256';
      g.fillStyle=k.renk;
      g.beginPath();g.ellipse(8,-5,9,6,-.65,0,TAU);g.fill();g.stroke();
      g.fillStyle='#ffe4a5';g.beginPath();g.ellipse(6,4,6,4,.45,0,TAU);g.fill();g.stroke();
      g.strokeStyle='#fff3e0';g.lineWidth=1.2;g.beginPath();g.moveTo(4,-2);g.quadraticCurveTo(13,-12,12,-7);g.stroke();g.restore();
    }
    g.strokeStyle='#5c4544';g.lineWidth=2;g.beginPath();g.moveTo(0,-5);g.lineTo(0,6);g.moveTo(0,-5);g.quadraticCurveTo(-5,-12,-6,-9);g.moveTo(0,-5);g.quadraticCurveTo(4,-12,6,-10);g.stroke();
    g.restore();
  }
  function cicekAc(c, guc) {
    if (c.acik) return;
    c.acik = true; c.av = 7; c.ta = 0; acilanSay++; R.cicekBosT = 0;
    const hx = c.x, hy = ZEMIN - c.boy;
    pof(hx, c.es ? 2 : nIdx(c.nota));
    // sürpriz: bazı çiçeklerden ponpon fırlar, bazılarını Bilbo koklayıp hapşırır
    if (c.surpriz === 'ponpon') setTimeout(() => ponponFirlat(c), 380);
    else if (c.surpriz === 'hapsu' && BIL.durum === 'bekle') BIL.istek = c;
    // ard arda açılanlar kendi notalarını çalar → yürürken küçük bir ezgi (eş tomurcuklar yalnız "pof")
    if (!c.es || guc) nota(c.nota, hx, c.es ? .5 : (guc || .9));
    c.sonNota = saat;
    tuyBirak(hx, hy - 10, 5, '#ffffff');
    if (typeof burst === 'function') burst(hx, hy, 6, ['#ffffff', acik(CICEK_RENK[c.rk], .5), CICEK_RENK[c.rk]], 90, .8, 7);
    // komşu çiçekler hafifçe sallanır (bahçe canlanıyor)
    for (const d of CICEKLER) if (d !== c && Math.abs(d.x - hx) < 200) d.salV += (d.x > hx ? 1 : -1) * 1.4;
    OLAY.emit('yunCicekAcildi', {x: hx, y: hy, say: acilanSay});
  }
  function devAc() {
    if (DEV.acik) return;
    DEV.acik = true; DEV.av = 5;
    const hy = ZEMIN - DEV.boy;
    pof(DEV.x, 7); DEV.ta = 0;
    tuyBirak(DEV.x, hy, 14, '#ffffff'); tuyBirak(DEV.x, hy, 6, '#ffe3ef');
    if (typeof burst === 'function') burst(DEV.x, hy, 16, ['#ffffff', '#ffd1e3', '#ffe9a8', '#ff8fb1'], 170, 1.1, 9);
    for (const d of CICEKLER) d.salV += (d.x > DEV.x ? 1 : -1) * 2;
    try { if (window.BABAANNE15 && Math.abs(BABAANNE15.st.x - DEV.x) < 1400) BABAANNE15.poz('alkis', 1.8); } catch (e) {}
    try { if (window.BILBO15) BILBO15.poz('zipla', .7); } catch (e) {}
    OLAY.emit('yunDevCicek', {x: DEV.x, y: hy});
    // bütün açık çiçekler (dev çiçek dahil) birlikte kısa bir ezgi: soldan sağa her biri kendi notası, sonunda parlak bir dalga
    const acik = CICEKLER.filter(c => c.acik && !c.es).sort((a, b) => a.x - b.x);
    R.notaSira = acik.map((c, j) => ({c, t: .55 + j * .17}));
    R.notaSira.push({c: DEV, t: .6 + acik.length * .17, son: true});
    R.notaT = 0;
  }

  // ── İlmek örme ──
  function ilmekOr(m, kendi) {
    if (m.orgulu) return;
    m.orgulu = true; m.vur = 1; m.parla = 1; m.salV += 3;
    nota(ILMEK_NOTA[m.i], m.x, kendi ? .6 : 1);
    tikir(m.i, m.x);
    if (typeof burst === 'function') burst(m.x, m.cy, 6, ['#ffffff', ILMEK_RENK[m.i], '#ffeeb0'], 80, .7, 6);
    R.bosT = 0;
    OLAY.emit('yunIlmekOrul', {i: m.i});
  }
  const orulmus = () => ILMEKLER.filter(m => m.orgulu).length;

  const YUT = false;
  // ── Kayıt ──
  YUN15.durak({
    ad: 'cicek', x0: 1080, x1: 1280,

    adim(dt) {
      if (!(dt > 0)) return;
      dt = Math.min(dt, .05);
      saat += dt;
      const oyun = DURUM === 'oyun';
      if(oyun && kelebekler.length)kelebekAdimi(dt);
      const px = P.x, py = P.y;
      const alanda = px > 1080 * T - 200 && px < 1280 * T + 200;

      // Giriş cümlesi
      if (oyun && !R.girisSoz && px > nxc(1085) && px < nxc(1150)) { R.girisSoz = true; soz('p_yn_cicek_dokun'); }

      // Tomurcuklar: Feza yanından/üstünden geçince açılır
      for (const c of CICEKLER) {
        if (oyun && !c.acik && Math.abs(px - c.x) < 46 && py > ZEMIN - c.boy - 120) cicekAc(c);
        // açılma yayı (yumuşak taşmalı)
        const hedef = c.acik ? 1 : 0;
        c.av += ((hedef - c.a) * 90 - c.av * 9) * dt; c.a += c.av * dt;
        // sallanma yayı + sürekli hafif rüzgâr
        c.salV += (-c.sal * 30 - c.salV * 3.2) * dt; c.sal += c.salV * dt;
        if (c.acik) c.ta += dt;
        // karakterler geçerken çiçek kenara eğilir (gövdelerinin önüne/arkasına karışmasın; çiçek de canlı görünsün)
        { let it = 0;
          const itx = (x, r) => { const d = c.x - x; if (Math.abs(d) < r) it += Math.sign(d || 1) * (1 - Math.abs(d) / r); };
          itx(px, 84);
          try { if (window.BABAANNE15 && BABAANNE15.st.hazir) itx(BABAANNE15.st.x, 62); } catch (e) {}
          try { if (window.BILBO15 && BILBO15.st.hazir && BIL.c !== c) itx(BILBO15.st.x, 50); } catch (e) {}
          c.it = (c.it || 0) + (Math.max(-1, Math.min(1, it)) - (c.it || 0)) * Math.min(1, dt * 7);
          let yk = 0; const yak = x => { const d = Math.abs(c.x - x); yk = Math.max(yk, d < 55 ? 1 : d < 90 ? (90 - d) / 35 : 0); };
          yak(px);
          try { if (window.BABAANNE15 && BABAANNE15.st.hazir) yak(BABAANNE15.st.x); } catch (e) {}
          try { if (window.BILBO15 && BILBO15.st.hazir && BIL.c !== c) yak(BILBO15.st.x); } catch (e) {}
          c.yk = (c.yk || 0) + (yk - (c.yk || 0)) * Math.min(1, dt * 6); }
        c.hv += (-c.hy * 190 - c.hv * 11) * dt; c.hy += c.hv * dt;   // hoplama yayı (yeniden dokununca)
      }
      // Dev çiçek yayı
      { const h = DEV.acik ? 1 : 0; DEV.av += ((h - DEV.a) * 60 - DEV.av * 8) * dt; DEV.a += DEV.av * dt;
        DEV.salV += (-DEV.sal * 22 - DEV.salV * 3) * dt; DEV.sal += DEV.salV * dt;
        DEV.isik = Math.max(0, DEV.isik - dt * .8); if (DEV.acik) DEV.ta += dt;
        DEV.ezV += (-DEV.ez * 150 - DEV.ezV * 9) * dt; DEV.ez += DEV.ezV * dt; DEV.yapEz = Math.max(0, (DEV.yapEz || 0) - dt * 3);
        for (const o of DEV.cisimler) if (o.cisim) o.cisim.aktif = DEV.acik && DEV.ta > .8; }
      // 20 sn içinde hiçbir tomurcuk açılmadıysa Pırıl bir kez söyler
      if (oyun && alanda && px < SIS_A - 200) { R.cicekBosT = (R.cicekBosT || 0) + dt; if (R.cicekBosT > 20 && !R.cicekYardim) { R.cicekYardim = true; soz('p_yn_cicek_yardim'); } }
      for (const m of ILMEKLER) {
        m.parla = Math.max(0, m.parla - dt * (R.faz === 'goster' ? .9 : 1.6)); m.vur = Math.max(0, m.vur - dt * 3);
        m.salV += (-m.sal * 26 - m.salV * 3) * dt; m.sal += m.salV * dt;
        if (m.orgulu) m.orgu = Math.min(1, m.orgu + dt * 2.4);
      }

      // Ritim durumu
      const orta = (SIS_A + SIS_B) / 2;
      R.t += dt;
      if (R.faz === 'uyku') {
        if (oyun && px > SIS_A + 20 && px < SIS_B + 200) { R.faz = 'goster'; R.t = 0; R.gi = -1; }
      } else if (R.faz === 'goster') {
        // Pırıl ilmeklerin üstüne gelir, sırayla yakar: tık–tık–tık–tık
        const adimSn = .62, bas = .9;
        const gi = Math.floor((R.t - bas) / adimSn);
        if (R.t < bas) { if (!R.ritimSoz) { R.ritimSoz = true; soz('p_yn_cicek_ritim'); } } if (R.t < bas) pirilGit(ILMEKLER[0].x, ILMEKLER[0].iy - 70);
        else if (gi >= 0 && gi < 4 && gi !== R.gi) {
          R.gi = gi; const m = ILMEKLER[gi];
          m.parla = 1; m.vur = 1; m.salV += 1.5;
          nota(ILMEK_NOTA[gi], m.x, .8); tikir(gi, m.x);
          pirilGit(m.x, m.iy - 66);
        }
        if (R.t > bas + adimSn * 4 + .4) { R.faz = 'sira'; R.t = 0; R.bosT = 0; pirilBirak(); if (!R.ilmekSoz) { R.ilmekSoz = true; soz('p_yn_cicek_ilmek'); } }
      } else if (R.faz === 'sira') {
        // sıra Feza'da: örülmemiş ilmekler sakin sakin nefes alır gibi parlar
        if (Math.abs(px - orta) < 900) R.bosT += dt;
        if (!R.yardim && R.bosT > 20 && oyun) { R.yardim = true; R.yardimT = 0; }
        if (R.yardimT >= 0) {   // tek yardım: Pırıl sıradaki ilmeğe gider, o ilmek üç kez parlar
          R.yardimT += dt;
          const m = ILMEKLER.find(q => !q.orgulu);
          if (m) {
            pirilGit(m.x, m.iy - 62);
            const k = Math.floor(R.yardimT / .55);
            if (R.yardimT > .6 && k <= 4 && k !== R.yardimK) { R.yardimK = k; m.parla = 1; m.vur = 1; nota(ILMEK_NOTA[m.i], m.x, .6); }
          }
          if (R.yardimT > 3.2 || !m) { R.yardimT = -1; pirilBirak(); }
        }
      }
      // Feza ilmeğin içinden zıplayarak geçerse de örülür
      if (oyun && R.faz !== 'bitis' && R.faz !== 'bitti') for (const m of ILMEKLER) {
        if (!m.orgulu && Math.abs(px - m.x) < 40 && py - 95 < m.cy + 30 && py > m.cy - 30) ilmekOr(m);
      }
      // Yürüyüp geçti: ilmekler kendi kendine (yumuşak sesle) örülür, dev çiçek yine açar
      if (R.faz !== 'bitis' && R.faz !== 'bitti' && px > SIS_B + 330) {
        R.otoT -= dt;
        if (R.otoT <= 0) { const m = ILMEKLER.find(q => !q.orgulu); if (m) { ilmekOr(m, true); R.otoT = .22; } }
      }
      if (R.faz !== 'bitis' && R.faz !== 'bitti' && orulmus() === 4) { R.faz = 'bitis'; R.t = 0; R.yardimT = -1; pirilBirak(); R.isikU = 0; }
      if (R.faz === 'bitis') {
        // örgü şeridinden dev çiçeğe ışık akar, sonra dev çiçek açar
        // ışık tomurcuğa varınca, dev tomurcuk ekranda görünüyorsa hemen açar; görünmüyorsa Pırıl onun yanına gidip bekler,
        // tomurcuk nefes alır gibi parlar ve Feza yaklaşınca açar (ödül hep gözünün önünde olur)
        if (R.t > .3 && R.isikU >= 0 && R.isikU < 1) R.isikU = Math.min(1, R.isikU + dt * 1.1);
        if (R.isikU >= 1 && !DEV.acik) {
          const vw = typeof VW === 'number' ? VW : 1400, gor = DEV.x > cam.x + 120 && DEV.x < cam.x + vw - 110;
          DEV.isik = Math.max(DEV.isik, .55 + Math.sin(saat * 3) * .2);
          if (gor || px > DEV.x - 200) { R.isikU = -1; DEV.isik = 1; pirilBirak(); devAc(); }
          else pirilGit(DEV.x - 70, ZEMIN - DEV.boy - 40);
        }
        if (R.t > .3 && R.isikU < 0 && DEV.acik) {
          R.notaT += dt;
          for (const n of R.notaSira) if (!n.calindi && R.notaT >= n.t) {
            n.calindi = true;
            if (n.son) { if (!mz('senlik')) au('sarkiBitti', {k: 1}); DEV.ez = .6; DEV.isik = .8; soz('p_yn_cicek_sevinc'); SOZO.bitti = true; }
            else { nota(n.c.nota, n.c.x, .75); n.c.hv = -240; }
          }
          if (R.notaSira.every(n => n.calindi)) { R.faz = 'bitti'; OLAY.emit('yunCicekTamam'); }
        }
      }

      // Babaanne bahçede yürürken örgü örer (gülümseyerek); dev çiçekte alkış pozu kendi süresince sürer
      if (alanda && oyun && window.BABAANNE15) {
        try { const s = BABAANNE15.st; if (!s.sahip && (!s.zorPoz || s.zorPoz === 'or')) BABAANNE15.poz('or', .4); } catch (e) {}
      }

      // Sürpriz: Bilbo "hapşu" çiçeğine koşar, koklar ve kocaman hapşırır; çiçek sarsılır, tüyler uçuşur (kahkaha anı)
      if (window.BILBO15 && oyun) {
        const b = BILBO15.st;
        BIL.t += dt;
        // SIRA HİÇ DEĞİŞMEZ: kuzular → Babaanne → Feza → Bilbo. Bilbo yalnız Feza'nın SAĞINDA, Feza'dan ≥ 90 uzaktaki bir çiçeği koklar
        // ve çiçeğin de SAĞINDA durur (Feza'dan en az 90 + 44 birim). Uygun çiçek yoksa şaka beklemede kalır.
        const uygun = c => c && c.x - px >= 90 && c.x - px <= 200;   // kapalı tomurcuk da olur: hapşırık onu açar
        if (BIL.durum === 'bekle' && BIL.istek) {
          let c = BIL.istek;
          if (!uygun(c)) {   // sürpriz çiçeği uygun değilse (Feza'nın solunda/çok yakınında), sağdaki uygun ilk açık çiçeği bekle
            c = null; for (const d of CICEKLER) if (uygun(d) && (!c || d.x < c.x)) c = d;
          }
          if (BIL.istek.x < px - 700) BIL.istek = null;          // Feza çok ilerledi: bu sürpriz kalsın
          else if (c && !b.sahip && b.x - px >= 78 && Math.abs(P.vx) < 40) {
            BIL.istek = null; BIL.c = c; BIL.durum = 'git'; BIL.t = 0; BIL.yan = 1;   // hep çiçeğin sağında, sola (çiçeğe) bakar
            BILBO15.devral('cicek'); BIL.aldi = true; BILBO15.git(c.x + 44); }
        } else if (BIL.durum !== 'bekle' && BIL.c && (b.x - px < 75 || P.vx > 60 || BIL.c.x - px < 60)) {
          // Feza yaklaştı ya da çiçek Feza'nın soluna düştü: Bilbo hemen minik bir hapşırıkla bırakır, kendi takibiyle sağa çekilir
          if (!BIL.patladi) { au('hapsu'); tuyBirak(b.x - 40, b.y - 30, 4, '#ffffff'); }
          BIL.durum = 'bekle'; BIL.patladi = false; BIL.c = null; BILBO15.poz(null);
          if (BIL.aldi) { BIL.aldi = false; BILBO15.birak('cicek'); }
        } else if (BIL.durum === 'git') {
          if (Math.abs(b.x - (BIL.c.x + BIL.yan * 44)) < 14 || BIL.t > 2.6) { BIL.durum = 'kokla'; BIL.t = 0; BILBO15.poz('kokla'); }
        } else if (BIL.durum === 'kokla') {
          b.yon = -BIL.yan; if (BIL.aldi) b.y = ZEMIN;
          if (BIL.t > 1.2) {
            BIL.durum = 'hapsu'; BIL.t = 0;
            BILBO15.poz('hapsir');
          }
        } else if (BIL.durum === 'hapsu') {
          b.yon = -BIL.yan; if (BIL.aldi) b.y = ZEMIN;
          if (!BIL.patladi && BIL.t > .55) {   // hapşırığın "ŞU" anı: çiçek geriye savrulur, tüyler uçar
            BIL.patladi = true;
            const nx = b.x - BIL.yan * 40, ny = b.y - 30;
            au('hapsu');
            tuyBirak(nx, ny, 6, '#ffffff'); tuyBirak(BIL.c.x, ZEMIN - BIL.c.boy, 4, acik(CICEK_RENK[BIL.c.rk], .5));
            BIL.c.salV -= BIL.yan * 6; BIL.c.hv = -300; if (!BIL.c.acik) cicekAc(BIL.c, .8);
          }
          if (BIL.t > 1.4) { BIL.durum = 'bekle'; BIL.patladi = false; BIL.sayi++; BILBO15.poz(null); if (BIL.aldi) { BIL.aldi = false; BILBO15.birak('cicek'); } }
        }
      }

      // Fırlayan ponponlar: zıplayıp yaylanarak yere oturur; Feza'nın ayağı değerse yuvarlanıp seker, dokununca hoplar
      for (const q of PONPON) {
        q.vy += 1500 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.don += q.vx * dt / q.r;
        if (q.y > ZEMIN - q.r) {
          q.y = ZEMIN - q.r;
          if (q.vy > 120) { q.ez = Math.min(.45, q.vy / 1400); q.vy = -q.vy * .52; if (q.vy < -80) pof(q.x, 5); } else q.vy = 0;
          q.vx *= Math.exp(-dt * 3);
        }
        q.ez += (0 - q.ez) * Math.min(1, dt * 9);
        if (oyun && Math.abs(P.x - q.x) < q.r + 22 && P.y > q.y - 20 && q.vy === 0 && Math.abs(P.vx) > 40) {   // tekme: Feza yürüyerek iter
          q.vx = Math.sign(P.vx) * (260 + Math.abs(P.vx) * .6); q.vy = -380; q.ez = .3; pof(q.x, 4);
        }
        q.x = Math.max(1080 * T + 20, Math.min(1280 * T - 20, q.x));
      }

      // Pamuk tüyleri: yavaşça süzülür, sağa sola salınır, söner
      for (let j = TUY.length - 1; j >= 0; j--) {
        const u = TUY[j]; u.t += dt;
        u.vx *= Math.exp(-dt * 1.6); u.vy = u.vy * Math.exp(-dt * 1.6) - 6 * dt;
        u.x += (u.vx + Math.sin(saat * 1.7 + u.ph) * 12) * dt; u.y += u.vy * dt;
        if (u.t > u.life) TUY.splice(j, 1);
      }
      // bahçede ara sıra tek bir pamuk tüyü açık çiçeklerden kendiliğinden uçar (az)
      if (alanda && Math.random() < dt * .5) { const ac = CICEKLER.filter(c => c.acik && gorunur(c.x, 0)); if (ac.length) { const c = ac[(Math.random() * ac.length) | 0]; tuyBirak(c.x, ZEMIN - c.boy - 10, 1); } }
    },

    // Dev çiçeğin sapı ve şişler (karakterlerin arkasında)
    // BÜTÜN bahçe (şişler, ilmekler, dev çiçek, çiçekler, ponponlar) durağın ARKA katmanında çizilir: DUNYA sırasında bu katman
    // Babaanne'den, kuzulardan, Feza'dan ve Bilbo'dan ÖNCE gelir → hiçbir çiçek bir karakterin önüne geçmez (testçi notu 20:56).
    cizArka(tm) {
      const hale = al('hale', haleYap);
      if (gorunur((SIS_A + SIS_B) / 2, 900)) sisleriCiz();
      // İp ve ilmekler
      if (gorunur((SIS_A + SIS_B) / 2, 500)) ilmekleriCiz(hale);
      // Dev ponpon çiçek
      if (gorunur(DEV.x, 300)) devCiz(hale);
      // Tomurcuklar / çiçekler
      for (const c of CICEKLER) if (gorunur(c.x, 120)) cicekCiz(c);
      for(const k of kelebekler)kelebekCiz(k);
      ponponlariCiz();
    },

    // Ön katmanda yalnız uçuşan küçük pamuk tüyleri kalır (kimseyi kapatmaz)
    ciz(tm) {
      // Pamuk tüyleri
      for (const u of TUY) {
        if (!gorunur(u.x, 20)) continue;
        const a = Math.min(1, u.t * 3) * Math.min(1, (u.life - u.t) / .8);
        g.globalAlpha = a * .9;
        elips(g, u.x, u.y, u.r, u.r * .85, u.renk); elips(g, u.x + u.r * .6, u.y - u.r * .3, u.r * .7, u.r * .6, u.renk);
        elips(g, u.x - u.r * .3, u.y - u.r * .4, u.r * .35, u.r * .3, 'rgba(255,255,255,.9)');
      }
      g.globalAlpha = 1;
    },

    // Dokunuş nesneye isabet edince tepki verir ama olayı YUTMAZ (YUT=false): yürümek için basılı tutulan parmak
    // bir ilmeğin/çiçeğin üstüne denk gelse de Feza yürümeye devam eder (testçi notu 16:54).
    dokun(x, y) {
      // İlmekler (dokunulan hangisi olursa olsun örülür; yanlış yok)
      if (R.faz !== 'bitis' && R.faz !== 'bitti') for (const m of ILMEKLER) {
        if (Math.hypot(x - m.x, y - m.cy) < 58 || (Math.abs(x - m.x) < 20 && y > m.iy - 10 && y < m.cy)) {
          if (!m.orgulu) ilmekOr(m); else { m.salV += 2; nota(ILMEK_NOTA[m.i], m.x, .5); }
          if (R.faz === 'uyku') { R.faz = 'sira'; R.t = 0; }
          return YUT;
        }
      } else for (const m of ILMEKLER) if (Math.hypot(x - m.x, y - (m.iy + 28)) < 70) { m.salV += 2.5; nota(ILMEK_NOTA[m.i], m.x, .5); return YUT; }
      // Fırlamış ponponlar: dokununca havaya hoplar
      for (const q of PONPON) if (Math.hypot(x - q.x, y - q.y) < q.r + 26) { q.vy = -560; q.vx = (q.x - x) * 4 + (Math.random() - .5) * 80; q.ez = .35; pof(q.x, 6); return YUT; }
      // Tomurcuk/çiçek
      let en = null, ed = 1e9;
      for (const c of CICEKLER) {
        const hy = ZEMIN - c.boy, d = Math.hypot(x - c.x, y - hy), r = c.acik ? 64 : 52;
        if (d < r && d < ed) { ed = d; en = c; }
      }
      if (en) {
        if (!en.acik) cicekAc(en, 1);
        else if (saat - en.sonNota > .12) { en.sonNota = saat; en.salV += (x > en.x ? -1 : 1) * 1.6; en.hv = -280; nota(en.nota, en.x, .85); if (Math.random() < .5) tuyBirak(en.x, ZEMIN - en.boy, 1); }
        kelebekUcur(en);
        return YUT;
      }
      // Dev çiçek (açıkken çalar; kapalıyken yalnız kıpırdar, ilerletmez)
      const dy = ZEMIN - DEV.boy;
      if (Math.hypot(x - DEV.x, y - dy) < (DEV.acik ? 120 : 60)) {
        if (DEV.acik) { DEV.ez = .45; nota(86, DEV.x, .8); tuyBirak(DEV.x, dy, 3); } else DEV.salV += (x > DEV.x ? -1 : 1) * 2;
        return YUT;
      }
      return false;
    }
  });
  addEventListener('keydown',e=>{
    if(e.repeat || (e.code!=='Space' && e.code!=='Enter') || DURUM!=='oyun' || P.ucus || P.kilit>0 || P.fade>0 ||
        P.x<1080*T || P.x>1280*T || (e.target && /^(BUTTON|INPUT|A|SELECT|TEXTAREA)$/.test(e.target.tagName)))return;
    let mesafe=120,hedef=null;
    for(const c of CICEKLER){const d=Math.abs(c.x-P.x);if(d<mesafe){mesafe=d;hedef=c;}}
    if(hedef){if(!hedef.acik)cicekAc(hedef,.8);kelebekUcur(hedef);}
  });

  // ── Çizimler ──
  function sapCiz(x, boy, sal, kalin) {
    const ux = x + Math.sin(sal) * boy * .9, uy = ZEMIN - boy * Math.cos(sal * .5);
    g.lineCap = 'round';
    g.strokeStyle = SAP; g.lineWidth = kalin;
    g.beginPath(); g.moveTo(x, ZEMIN + 4); g.quadraticCurveTo(x - kalin * .6, ZEMIN - boy * .5, ux, uy); g.stroke();
    g.strokeStyle = SAP_ACIK; g.lineWidth = kalin * .32;
    g.beginPath(); g.moveTo(x - kalin * .2, ZEMIN); g.quadraticCurveTo(x - kalin * .8, ZEMIN - boy * .5, ux - kalin * .2, uy + 4); g.stroke();
    return [ux, uy];
  }
  function yaprakCiz(x, y, yon, b) {   // ilmek yaprak: içi dolu, kenarı kalın iplik
    g.save(); g.translate(x, y); g.rotate(yon * .9);
    elips(g, yon * 13 * b, 0, 14 * b, 7 * b, YAPRAK_ACIK);
    g.strokeStyle = YAPRAK; g.lineWidth = 4 * b; g.beginPath(); g.ellipse(yon * 13 * b, 0, 14 * b, 7 * b, 0, 0, TAU); g.stroke();
    g.restore();
  }
  // ── Yaprak yaprak açılan çiçekler ──
  // Her taç yaprağı ayrı bir küçük önbellek resmidir (tabanı solda, ucu sağda). Açılırken her yaprak sırayla, yukarı toplanmış
  // tomurcuk duruşundan kendi yönüne yaylanarak açılır, uzar ve genişler (hazırlık: tomurcuk önce hafifçe şişer).
  function yaprakYap(tur, col) {
    const im = tuval(64, 64), c = im.getContext('2d');
    c.lineCap = 'round';
    if (tur === 0) {
      const q = c.createRadialGradient(24, 26, 2, 30, 32, 26);
      q.addColorStop(0, acik(col, .5)); q.addColorStop(.7, col); q.addColorStop(1, koyu(col, .22));
      c.fillStyle = q; c.beginPath(); c.ellipse(32, 32, 26, 16, 0, 0, TAU); c.fill();
    } else if (tur === 1) {
      const q = c.createLinearGradient(0, 18, 0, 46);
      q.addColorStop(0, koyu(col, .18)); q.addColorStop(.45, acik(col, .3)); q.addColorStop(1, koyu(col, .2));
      c.fillStyle = q; c.beginPath(); c.moveTo(4, 32); c.bezierCurveTo(14, 12, 44, 10, 60, 24); c.quadraticCurveTo(52, 32, 60, 40); c.bezierCurveTo(44, 54, 14, 52, 4, 32); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(12, 30); c.quadraticCurveTo(32, 24, 50, 27); c.stroke();
    } else if (tur === 2) {
      const p = acik(col, .55);
      c.strokeStyle = koyu(p, .14); c.lineWidth = 14; c.beginPath(); c.moveTo(9, 32); c.lineTo(54, 32); c.stroke();
      c.strokeStyle = p; c.lineWidth = 10; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 29); c.lineTo(50, 29); c.stroke();
    } else {
      elips(c, 32, 32, 25, 15, acik(col, .6));
      c.strokeStyle = koyu(col, .15); c.lineWidth = 9; c.beginPath(); c.ellipse(32, 32, 25, 15, 0, 0, TAU); c.stroke();
      c.strokeStyle = col; c.lineWidth = 6; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(32, 32, 25, 15, 0, 3.6, 4.9); c.stroke();
    }
    return im;
  }
  function merkezYap(col) { const im = tuval(64, 64); ponponYap(im.getContext('2d'), 32, 26, col); return im; }
  // tür düzeni: n yaprak, uzunluk/genişlik (R'ye oranla), taban uzaklığı, merkez ponpon (yarıçap oranı, renk)
  const DUZEN = [
    {n: 6, L: .95, Wd: .62, b: .2, m: .74, mc: null},        // ponpon çiçek: kulak yapraklar + kocaman ponpon
    {n: 3, L: 1.2, Wd: .95, b: 0, m: 0},                      // örgü lale
    {n: 14, L: 1.0, Wd: .42, b: .16, m: .36, mc: '#ffcf4a'},  // püsküllü papatya
    {n: 5, L: .95, Wd: .62, b: .08, m: .32, mc: '#fff1b8'}    // ilmek yapraklı
  ];
  const geriYay = u => { if (u <= 0) return 0; if (u >= 1) return 1; const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  // (hx,hy) çiçek başı, R yarıçap, ta açılış süresi (sn; açık değilse -1), tur/col, ez: ezilme
  function cicekBasCiz(hx, hy, R, ta, tur, col, rkAd, ez, bud) {
    const D0 = DUZEN[tur], yap = al('yap' + tur + rkAd, () => yaprakYap(tur, col));
    g.save(); g.translate(hx, hy);
    if (ez) g.scale(1 + ez * .18, 1 - ez * .22);
    // tomurcuk: açılmadan önce nefes alır; açılırken önce şişer (hazırlık), sonra içinden yapraklar çıkarken küçülüp kaybolur
    const tb = al('tom' + rkAd, () => tomurcukYap(col));
    let tk = 1, ta2 = ta;
    if (ta < 0) tk = 1 + Math.sin(saat * 2.2 + hx) * .03;
    else if (ta < .18) tk = 1 + ta / .18 * .2;
    else tk = Math.max(0, 1.2 - (ta - .18) / .35 * 1.2);
    if (tk > .01) { const w = bud * tk; g.drawImage(tb, -w / 2, -w / 2 - 2, w, w); }
    if (ta2 > .1) {
      const n = D0.n;
      for (let j = 0; j < n; j++) {
        let son;   // yaprağın son açısı
        if (tur === 1) son = -Math.PI / 2 + [-.42, .42, 0][j];
        else son = j / n * TAU + (tur === 3 ? -Math.PI / 2 : .3);
        const sira = tur === 1 ? [1, 1, 0][j] : (j * 7) % n;     // yapraklar karışık sırayla açılır
        const u = geriYay((ta2 - .16 - sira * (tur === 1 ? .14 : .05)) / .5);
        if (u <= 0) continue;
        let fark = son + Math.PI / 2; fark = Math.atan2(Math.sin(fark), Math.cos(fark));
        const aci = -Math.PI / 2 + fark * Math.min(1.08, u);
        const L = R * D0.L * (.3 + .7 * u), Wd = R * D0.Wd * (.55 + .45 * Math.min(1, u));
        g.save(); g.rotate(aci);
        if (tur === 1) g.translate(0, 0); else g.translate(R * D0.b * u, 0);
        g.drawImage(yap, 0, -Wd / 2 * 64 / 30, L, Wd * 64 / 30);
        g.restore();
      }
      if (D0.m) {
        const mu = geriYay((ta2 - .26) / .45), mr = R * D0.m * mu;
        if (mr > .5) { const mc = al('mrk' + (D0.mc || rkAd), () => merkezYap(D0.mc || acik(col, .1))); g.drawImage(mc, -mr * 64 / 52, -mr * 64 / 52, mr * 128 / 52, mr * 128 / 52); }
      }
    }
    g.restore();
  }
  function cicekCiz(c) {
    const ruzgar = Math.sin(saat * 1.25 + c.faz) * (c.acik ? .05 : .02);
    const sal = ruzgar + c.sal * .12 + (c.it || 0) * .85;
    const boy = c.boy - c.hy;     // hoplarken sap uzar (yay gibi)
    const [hx, hy] = sapCiz(c.x, boy, sal, 6);
    yaprakCiz(c.x - 2, ZEMIN - c.boy * .36, c.i % 2 ? 1 : -1, .95);
    if (c.boy > 80) yaprakCiz(c.x, ZEMIN - c.boy * .62, c.i % 2 ? -1 : 1, .8);
    const col = CICEK_RENK[c.rk], R = (c.tur === 1 ? 42 : 46) * (c.es ? .8 : 1) * (1 - .3 * (c.yk || 0));   // karakter yanındayken ×0.7
    const ez = Math.max(-.3, Math.min(.35, c.hy / 70));   // yukarı fırlarken uzar, geri inerken ezilir
    g.save(); g.translate(hx, hy); g.rotate(sal * 1.4);
    cicekBasCiz(0, c.tur === 1 ? R * .12 : 0, R, c.acik ? c.ta : -1, c.tur, col, c.rk, ez, (c.es ? 44 : 54) * (1 - .3 * (c.yk || 0)));
    g.restore();
  }
  function sisleriCiz() {
    // iki dev örgü şişi, dışa doğru hafif eğik; üstlerinde yuvarlak topuz
    for (const [x, e] of [[SIS_A, -18], [SIS_B, 18]]) {
      const ux = x + e, uy = SIS_UST;
      g.lineCap = 'round';
      g.strokeStyle = '#b97b45'; g.lineWidth = 17;
      g.beginPath(); g.moveTo(x - e * .05, ZEMIN + 6); g.lineTo(ux, uy); g.stroke();
      g.strokeStyle = '#e3a86a'; g.lineWidth = 11; g.stroke();
      g.strokeStyle = 'rgba(255,240,210,.7)'; g.lineWidth = 3.5;
      g.beginPath(); g.moveTo(x - e * .05 - 3, ZEMIN); g.lineTo(ux - 3, uy + 8); g.stroke();
      // topuz
      elips(g, ux, uy - 10, 19, 19, '#e8566e');
      elips(g, ux - 1, uy - 12, 16, 16, '#ff7a8e');
      elips(g, ux - 6, uy - 17, 6, 4.5, 'rgba(255,255,255,.6)');
      // şişin yere saplandığı yerde küçük yün kabarıklığı
      elips(g, x - e * .05, ZEMIN + 2, 22, 7, 'rgba(120,150,90,.35)');
    }
    // Dev çiçeğin sapı (karakterlerin arkasında kalsın diye burada)
    const sal = Math.sin(saat * .9) * .02 + DEV.sal * .06;
    sapCiz(DEV.x, DEV.boy, sal, 13);
    { const yz = DEV.yapEz || 0; g.save(); g.translate(DEV.x - 4, ZEMIN - 64 + yz * 8); g.scale(1 + yz * .1, 1 - yz * .25); yaprakCiz(0, 0, -1, 2.6); g.restore(); }
    yaprakCiz(DEV.x + 2, ZEMIN - 140, 1, 1.6);
  }
  function ipNoktasi(u) { return [SIS_A - 14 + (SIS_B + 14 - (SIS_A - 14)) * u, IP_Y0 + 4 * u * (1 - u) * IP_SARK]; }
  function ilmekleriCiz(hale) {
    const salT = Math.sin(saat * 1.1) * 2;
    // şişler arasındaki kalın ip
    g.lineCap = 'round';
    g.strokeStyle = '#d99a52'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(SIS_A - 14, IP_Y0); g.quadraticCurveTo((SIS_A + SIS_B) / 2, IP_Y0 + IP_SARK * 2 + salT, SIS_B + 14, IP_Y0); g.stroke();
    g.strokeStyle = '#f6d39a'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(SIS_A - 14, IP_Y0 - 2); g.quadraticCurveTo((SIS_A + SIS_B) / 2, IP_Y0 + IP_SARK * 2 - 2 + salT, SIS_B + 14, IP_Y0 - 2); g.stroke();
    // "sıra sende": örülmemiş ilmekler yavaşça nefes alır gibi parlar (yalnız gösterimden sonra)
    const nefes = R.faz === 'sira' ? .22 + Math.sin(saat * 2.6) * .14 : 0;
    for (const m of ILMEKLER) {
      const col = ILMEK_RENK[m.i], sal = Math.sin(saat * 1.3 + m.i) * .04 + m.sal * .1;
      const isik = Math.max(m.parla, m.orgulu ? 0 : nefes);
      g.save(); g.translate(m.x, m.iy + salT * .5); g.rotate(sal);
      if (isik > .02) { g.globalAlpha = Math.min(1, isik); const w = 170 + m.vur * 50; g.globalCompositeOperation = 'lighter'; g.drawImage(hale, -w / 2, 76 - w / 2, w, w); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
      const ilmekA = 1 - m.orgu;
      if (ilmekA > .01) {
        // ipten sarkan bağ + iri ilmek (kalın iplik halka)
        const b = 1 + m.vur * .16 + m.parla * .06;
        g.globalAlpha = ilmekA;
        g.strokeStyle = koyu(col, .2); g.lineWidth = 7; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-10, 20, -14 * b, 40); g.moveTo(6, 0); g.quadraticCurveTo(10, 20, 14 * b, 40); g.stroke();
        g.strokeStyle = koyu(col, .18); g.lineWidth = 15;
        g.beginPath(); g.ellipse(0, 76, 31 * b, 38 * b, 0, 0, TAU); g.stroke();
        g.strokeStyle = m.parla > .3 ? acik(col, .35) : col; g.lineWidth = 11; g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3.5;
        g.beginPath(); g.ellipse(-2, 74, 31 * b, 38 * b, 0, Math.PI * .95, Math.PI * 1.55); g.stroke();
        g.globalAlpha = 1;
      }
      if (m.orgu > .01) {
        // örgü şeridi yukarıdan aşağı doğru örülür
        const sb = al('serit' + m.i, () => seritYap(col)), h = 56 * Math.min(1, m.orgu * 1.1);
        g.drawImage(sb, 0, 0, 136, h, -68, 4, 136, h);
        if (m.orgu < 1) { g.globalAlpha = 1 - m.orgu; g.drawImage(hale, -50, h - 46, 100, 100); g.globalAlpha = 1; }
      }
      g.restore();
    }
    // Bitişte örgü şeridinden dev çiçeğe akan ışık (ip boyunca kayan küçük parıltı)
    if (R.isikU >= 0 && R.faz === 'bitis') {
      const u = R.isikU, x0 = SIS_B + 14, y0 = IP_Y0, x1 = DEV.x, y1 = ZEMIN - DEV.boy;
      const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 60;
      g.drawImage(hale, x - 45, y - 45, 90, 90);
      elips(g, x, y, 7, 7, '#fffbe8');
    }
  }
  function devCiz(hale) {
    const sal = DEV.acik ? DEV.sal * .02 : Math.sin(saat * .9) * .02 + DEV.sal * .06;
    const hx = DEV.x + Math.sin(sal) * DEV.boy * .9, hy = ZEMIN - DEV.boy * Math.cos(sal * .5);
    if (DEV.isik > .01 || DEV.acik) { g.globalAlpha = Math.min(1, DEV.isik + (DEV.acik ? .22 + Math.sin(saat * 1.6) * .07 : 0)); g.drawImage(hale, hx - 160, hy - 160, 320, 320); g.globalAlpha = 1; }
    // dev çiçek: 18 püskül yaprak yaprak yaprak açılır, ortada kocaman pembe ponpon; üstüne zıplayınca ezilip yaylanır
    g.save(); g.translate(hx, hy + 60); g.scale(1 + DEV.ez * .16, 1 - DEV.ez * .2); g.translate(0, -60);
    const ta = DEV.acik ? DEV.ta * .8 : -1;
    const tb = al('tomDev', () => tomurcukYap('#ff8fb1'));
    let tk = 1; if (ta < 0) tk = 1 + Math.sin(saat * 1.8) * .025 + DEV.isik * .08; else if (ta < .12) tk = 1 + ta / .12 * .2; else tk = Math.max(0, 1.2 - (ta - .12) / .3 * 1.2);
    if (tk > .01) { const w = 96 * tk; g.drawImage(tb, -w / 2, -w / 2 - 4, w, w); }
    if (ta > .1) {
      const yap = al('yap2dev', () => yaprakYap(2, '#ff8fb1')), n = 18, R = 125;
      for (let j = 0; j < n; j++) {
        const son = j / n * TAU + .1, u = geriYay((ta - .12 - ((j * 7) % n) * .03) / .45);
        if (u <= 0) continue;
        let fark = son + Math.PI / 2; fark = Math.atan2(Math.sin(fark), Math.cos(fark));
        const L = R * (.3 + .7 * u), Wd = R * .3 * (.55 + .45 * Math.min(1, u)), sk = Math.sin(saat * 2 + j) * .02;
        g.save(); g.rotate(-Math.PI / 2 + fark * Math.min(1.08, u) + sk); g.translate(R * .2 * u, 0);
        g.drawImage(yap, 0, -Wd / 2 * 64 / 30, L, Wd * 64 / 30); g.restore();
      }
      const mu = geriYay((ta - .25) / .4), mr = 80 * mu;
      if (mr > .5) { const on = al('devPon', () => { const im = tuval(128, 128); ponponYap(im.getContext('2d'), 64, 52, '#ffb3cc'); return im; }); g.drawImage(on, -mr * 64 / 52, -mr * 64 / 52, mr * 128 / 52, mr * 128 / 52); }
    }
    g.restore();
    // zıplama yaprağı (açılınca yaylı)
  }
  // Fırlayan küçük ponponlar
  function ponponlariCiz() {
    for (const q of PONPON) {
      if (!gorunur(q.x, 30)) continue;
      const im = al('pp' + q.rk, () => merkezYap(CICEK_RENK[q.rk]));
      g.save(); g.translate(q.x, q.y + q.r); g.scale(1 + q.ez, 1 - q.ez); g.translate(0, -q.r); g.rotate(q.don);
      g.drawImage(im, -q.r * 64 / 26, -q.r * 64 / 26, q.r * 128 / 26, q.r * 128 / 26); g.restore();
    }
  }
  // Dev çiçeğin zıplanabilir yaprağı ve başı (motorun 'ustten' cisimleri; yandan geçilir, yolu kapatmaz). Açılana kadar kapalı.
  if (typeof TUR !== 'undefined' && typeof nesne === 'function') {
    TUR.kaydet('k15CicekZipla', {
      kur(o) { o.cisim = {w: o.w, h: 16, tip: 'ustten', aktif: false, dx: 0, dy: 0}; },
      ustune(o) {
        P.vy = -o.guc; P.ground = false; P.dj = true; P.buf = 0;
        if (o.bas) { DEV.ez = .5; nota(PENT[(DEV.zip = ((DEV.zip || 0) + 1) % 8)], DEV.x, .7); tuyBirak(P.x, P.y, 2); }
        else { DEV.yapEz = .6; pof(o.x, 3); }
        OLAY.emit('yunDevZipla', {bas: !!o.bas});
      }
    });
    DEV.cisimler.push(nesne('k15CicekZipla', 0, ZEMIN - 60 + 16, {x: DEV.x - 62, w: 120, guc: 1160}));      // alt yaprak: yaylı basamak
    DEV.cisimler.push(nesne('k15CicekZipla', 0, ZEMIN - DEV.boy - 72 + 16, {x: DEV.x, w: 180, guc: 860, bas: true}));   // ponpon baş: trambolin
  }

  // Test kancası (yalnız deneme için): durum okuma
  window.CICEK15 = { get cicekler() { return CICEKLER; }, get ilmekler() { return ILMEKLER; }, get dev() { return DEV; }, get ritim() { return R; }, get bilbo() { return BIL; }, ilmekOr: i => ilmekOr(ILMEKLER[i]), cicekAc: i => cicekAc(CICEKLER[i]) };
})();
