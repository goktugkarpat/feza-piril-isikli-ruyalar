/* mutfak-sahne16.js — Babaannemin Mutfağı (Bölüm 16): mutfağın arka planı. Soldan sağa dört oda boyanır: 1. oda (bakır tavalar,
   köfte tezgâhı), canlanan mutfak (tereyağı sarısı duvar, mint dolaplar, uyanan asılı kepçeler, guguklu saat), 2. oda (çini şerit,
   ocak davlumbazı, ekmek ve pişi rafı) ve güneşli teras (asma, tente, yastıklı köşe, sehpa). Odalar kemerli duvar kesitleriyle
   bağlanır (dikiş görünmez; yerde eşik tahtası). Üstlerinde yaşayan süsler: perdeler, sallanan tavalar ve lambalar, kepçeler, saat,
   bayraklar, serçe, değirmen, sehpadaki kahvaltı.
   Canlanan mutfak önce uyur (loş, mor gölge, uyku kabarcıkları); Feza girince ışık soldan sağa yayılır, gereçler gözünü açıp esner,
   dolap kapakları sırayla aralanır, saat guguklar. Tencere kapaklarında sekerken (OLAY 'mt16Zipla') yakındaki gereçler şarkıya katılır;
   arka arkaya 3 sekişte (ya da SALON'un 'mt16Koro' olayında) bütün mutfak koro olur.
   Bu dosya HER bölümde yüklenir (raf kavanozu, seçim geçişi, sabah penceresi, sabah hediyesi: MutfakResim16.kavanoz/ikon/canli/sabah/
   hediye imzaları değişmez). B16'ya özgü her şey yalnız BOLUM_NO===16'da ve ilk çağrıda kurulur.
   Sahibi: b16-sahne. Sözleşme: src/BOLUM16.md §4.2 (panel yerleri), §9 (görsel dil, büyüme geçişi), §5 Z7b, §7 (teras).
   Performans (§9): oda resimleri min(S,1.5) çözünürlükte önbellek tuvaline karede bir adım çizilir (en çok 3 oda + 3 zemin bellekte);
   karede gradyan ve shadowBlur yok; canlı süsler küçük önbellek resimleridir. Dokununca tepki verirler ama olayı ASLA yutmazlar.
   SES16: (yok) */
(function () {
  'use strict';
  const TAU = Math.PI * 2, FLOOR = 720, SPAN = 1152, CANLI_W = 1200, TERRACE_WIDTH = 1216;
  const UST = 60;             // oda resminin üst kenarı (kamera hiç bu kadar yukarı çıkmaz; üstü düz renk)
  const ZEMIN_H = 220;        // zemin paneli boyu (y 720–940)
  const COZ_EN_COK = 1.5;     // önbellek çözünürlüğü en çok 1,5 kat (§9: iPad belleği ve 60 fps)
  const PANEL_EN_COK = 3;     // bellekte aynı anda en çok 3 oda resmi + 3 zemin
  const ISIT_ONDE = 1800;     // kameranın bu kadar önündeki oda karede bir adım ısıtılır
  const KEMER_YARI = 62;      // odalar arası kemer: söveler sınırın ±62 birim yanında
  const GECIT_YARI = 96;      // kemeri taşıyan duvar kesitinin yarı eni (iki odanın dikişini tavandan yere örter)
  const ESIK_YARI = 56;       // yerdeki eşik tahtasının üst yarı eni
  const UYKU_RENK = '#5d5f9e', UYKU_A = .17, UYANIS_SN = 1.1;   // uyuyan mutfağın loş örtüsü; uyanınca ışık 1,1 sn'de sağa yayılır
  const KORO_ARA = 2.4;       // tencere kapağı sekişleri arasında en çok bu kadar sn varsa zincir sürer
  const KORO_ZINCIR = 3;      // bu kadar sekişte bütün mutfak koro olur (§5 Z7b)
  const KAPAK_N = 10;         // üst dolapların kapak sayısı (5 dolap × 2)
  const B16 = typeof BOLUM_NO !== 'undefined' && BOLUM_NO === 16 && !!window.MUTFAK16;
  // Eski mutfak x'i (panel içi 0..3520) → B16 dünya x'i (canlanan mutfak araya girer). B16 dışında aynen döner.
  const MX = x => window.MUTFAK16 ? MUTFAK16.mx(x) : x;
  const XM = window.MUTFAK16 ? MUTFAK16.X : null;
  const O1 = MX(0), OC = XM ? XM.canli0 : SPAN, O2 = MX(SPAN), OT = MX(2 * SPAN);   // oda başları (dünya x)
  // Tezgâhların oda içi yerleri (MUTFAK16.X tek kaynak; B16 dışında eski değerler)
  const KOFTE_Y = XM ? XM.kofte - O1 : 840, PISI_Y = XM ? XM.pisi - O2 : 668, SOFRA_Y = XM ? XM.sofra - OT : 446;   // §14: sayılar yalnız B16 dışı yedek (eski panel içi değer)
  const FINAL_Y = XM ? XM.final - OT : 896;
  // Oda içi yerleşim (yerel x/y). Canlı katman ve dokunma bunları kullanır.
  const P1 = { pencere: [372, 225, 257, 252], tava: [KOFTE_Y - 2, KOFTE_Y + 58, KOFTE_Y + 118], tavaY: 330, lamba: [700, 238], tencere: [133, 528] };
  const PC = { kepce: [388, 448, 508, 568, 628, 688, 748], rayY: 372, dolap: [300, 205, 116, 5], saat: [180, 262], pencere: [1000, 285, 56],
    tabak: [236, 815], tabakY: 420 };
  const P2 = { pencere: [130, 200, 266, 244], lamba: [450, 238], ekmek: [PISI_Y + 236, 300] };
  const PT = { sedir: FINAL_Y - 105, sedirEn: 170, oturak: 684, minder: FINAL_Y, sehpa: FINAL_Y - 40, sehpaY: 686, sehpaEn: 54, korkuluk: 584,
    serce: [FINAL_Y + 188, FINAL_Y + 254], direk: [30, 625, 1196] };
  const UYANIS_X = XM ? XM.canli0 + 8 : 0;   // §5 Z7b: Feza x ≥ 21800 iken mutfak uyanır

  // ════════════ temel çizim yardımcıları ════════════
  function oval(c,x,y,rx,ry,fill,rot=0) { c.fillStyle=fill; c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,TAU); c.fill(); }
  function rounded(c,x,y,w,h,r) {
    if(typeof c.roundRect==='function'){c.roundRect(x,y,w,h,r);return;}
    r=Math.min(r,w*.5,h*.5);c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);
    c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();
  }
  function box(c,x,y,w,h,fill,r=0) { c.fillStyle=fill; if(!r){c.fillRect(x,y,w,h);return;} c.beginPath(); rounded(c,x,y,w,h,r); c.fill(); }
  function gradient(c,x,y,xx,yy,stops) { const gr=c.createLinearGradient(x,y,xx,yy); for(const [t,col] of stops) gr.addColorStop(t,col); return gr; }
  function line(c,col,size,p,close=false) {
    c.beginPath(); c.moveTo(p[0],p[1]); for(let n=2;n<p.length;n+=2) c.lineTo(p[n],p[n+1]);
    if(close)c.closePath(); c.strokeStyle=col; c.lineWidth=size; c.stroke();
  }
  function face(c,col,p) { c.fillStyle=col; c.beginPath(); c.moveTo(p[0],p[1]); for(let n=2;n<p.length;n+=2)c.lineTo(p[n],p[n+1]); c.closePath(); c.fill(); }
  function local(c,x,y,k,fn) { c.save(); c.translate(x,y); c.scale(k,k); fn(); c.restore(); }
  function stroke(c,col,w) { c.strokeStyle=col; c.lineWidth=w; c.stroke(); }
  const kis = (v,a,b) => Math.max(a,Math.min(b,v));
  // İki renk arası (yalnız önbellek çizimlerinde)
  function mix(a,b,t) { const p=parseInt(a.slice(1,7),16),q=parseInt(b.slice(1,7),16),f=s=>Math.round(((p>>s)&255)*(1-t)+((q>>s)&255)*t);
    return 'rgb('+f(16)+','+f(8)+','+f(0)+')'; }

  // ════════════ ortak süsler ════════════
  function tulip(c,x,y,k,col,leaf) { local(c,x,y,k,()=>{
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(3,-13,0,-31);stroke(c,leaf,2.8);
      for(const s of [-1,1]){c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(12*s,-18,15*s,-20);c.quadraticCurveTo(12*s,-4,0,-3);c.fillStyle=leaf;c.fill();}
      c.beginPath();c.moveTo(-10,-42);c.quadraticCurveTo(-6,-39,-5,-34);c.lineTo(0,-46);c.lineTo(4,-34);c.lineTo(11,-42);
      c.quadraticCurveTo(12,-26,0,-24);c.quadraticCurveTo(-10,-25,-10,-42);c.fillStyle=col;c.fill();
    }); }
  function plate(c,x,y,r,colour) {
    oval(c,x+2,y+3,r,r,'#967451');oval(c,x,y,r,r,'#fff1d4');
    c.beginPath();c.arc(x,y,r*.84,0,TAU);stroke(c,colour,r*.07);
    for(let j=0;j<10;j++){const a=j*TAU/10;oval(c,x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7,r*.065,r*.035,colour,a);}
    tulip(c,x,y+r*.33,r*.025,colour,'#497f77');
  }
  function vessel(c,x,y,k,body,neck,shape) { local(c,x,y,k,()=>{
      if(shape==='jug'){c.beginPath();c.moveTo(8,-36);c.bezierCurveTo(36,-43,32,-11,13,-12);stroke(c,'#674e48',7);stroke(c,neck,3.3);}
      c.beginPath();c.moveTo(-10,-44);c.lineTo(10,-44);c.quadraticCurveTo(7,-36,12,-29);c.bezierCurveTo(25,-20,22,-4,14,0);
      c.quadraticCurveTo(0,4,-14,0);c.bezierCurveTo(-22,-7,-23,-19,-13,-29);c.quadraticCurveTo(-8,-36,-10,-44);
      c.fillStyle=body;c.fill();stroke(c,'rgba(63,49,42,.45)',1.6);
      box(c,-11,-45,22,5,neck,2);c.beginPath();c.moveTo(-16,-14);c.quadraticCurveTo(0,-7,18,-14);stroke(c,neck,3);
      oval(c,-11,-21,2.6,5,'#ffffff69',.45);
    }); }
  function jars(c,x,y,n,k=1) {
    const colours=['#bb6650','#c99a46','#738a6b','#8d6373'];
    for(let i=0;i<n;i++)local(c,x+i*44*k,y,k,()=>{
      const h=30+(i%3)*6;box(c,-14,-h,28,h,'#ccbfa4',6);box(c,-12,-h+3,24,h-4,'#eee2bd',5);
      box(c,-10,-h*.65,20,h*.63,colours[i%4],4);box(c,-16,-h-4,32,7,'#927351',3);box(c,-9,-h+4,3,h-10,'#fff9e8a6',1.5);
    }); }
  function shelf(c,x,y,w) { for(const a of [x+19,x+w-29])face(c,'#ac7453',[a,y+3,a+15,y+4,a,y+23]); box(c,x,y,w,8,'#8f604e',2);box(c,x-2,y,w+4,4,'#d29868',2); }
  function pot(c,x,y,k,body) { local(c,x,y,k,()=>{
      for(const s of [-1,1]){c.beginPath();c.moveTo(38*s,-20);c.bezierCurveTo(67*s,-45,78*s,-15,40*s,-11);stroke(c,'#7e4938',6);}
      c.beginPath();c.moveTo(-46,-29);c.bezierCurveTo(-42,4,-34,6,0,6);c.bezierCurveTo(36,6,43,4,46,-29);c.closePath();c.fillStyle=body;c.fill();
      c.beginPath();c.moveTo(-48,-28);c.quadraticCurveTo(-22,-44,0,-40);c.quadraticCurveTo(26,-39,48,-28);c.closePath();c.fillStyle='#dd9e68';c.fill();
      oval(c,0,-41,8,4,'#62483e');box(c,-48,-29,96,4,'#936247',2);oval(c,-26,-14,4,8,'#ffe2a671',.32);
    }); }
  function loaf(c,x,y,k) { local(c,x,y,k,()=>{
      oval(c,0,1,31,13,'#bc703c',-.13);oval(c,-2,-3,30,13,'#efb766',-.13);
      for(const p of [-13,0,12]){c.beginPath();c.moveTo(p-2,-10);c.quadraticCurveTo(p+4,-6,p+5,-1);stroke(c,'#bb824b',2.7);}
    }); }
  function ridge(t,i) { return [.56,.69,.82][i]+Math.sin(t*5+i*1.4)*.077+Math.sin(t*12+i*.65)*.021; }
  function cypress(c,x,y,k,col) {
    local(c,x,y,k,()=>{ box(c,-1.5,-13,3,14,'#718b71');
      c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(-5,-29,-9,-5,-2,-4);c.quadraticCurveTo(9,-1,4,-21);c.quadraticCurveTo(3,-27,0,-34);c.fillStyle=col;c.fill(); });
  }
  function hillsideHouse(c,x,y,k,colour) { local(c,x,y,k,()=>{
      face(c,'#e4c7a2',[-20,-17,7,-17,7,1,-20,-1]);face(c,'#cfb18f',[7,-17,19,-22,19,-4,7,1]);
      face(c,colour,[-23,-16,-12,-29,11,-29,7,-16]);face(c,'#ab7f69',[7,-16,11,-29,22,-22,19,-18]);
      box(c,2,-31,3,7,'#bc977c');box(c,-15,-11,5,6,'#8d9e94',1);box(c,-4,-11,4,10,'#9f9a7e',1);
    }); }
  // Pencereden görünen tepeler. gun (MUTFAK16.dn16Gun): .8 altın sabah → 1 parlak gün (§4.4)
  function hills(c,x,y,w,h,gun=1) {
    const u=kis((gun-.7)/.3,0,1);
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    box(c,x,y,w,h,gradient(c,x,y,x,y+h,[[0,mix('#f0c39a','#83d2d7',u)],[.57,mix('#fde2bb','#e6e9c9',u)],[1,'#ffe0a7']]));
    const sy=y+h*(.40-.15*u);oval(c,x+w*.71,sy,h*.09,h*.09,mix('#ffd9a0','#fff0b1',u));oval(c,x+w*.70,sy-h*.01,h*.066,h*.066,'#fff6cf');
    for(let i=0;i<3;i++){
      c.fillStyle=gradient(c,x,y+h*.53,x,y+h,[[0,['#b1c8b6','#9bbca4','#83a78e'][i]],[1,['#b9cbb4','#9bb694','#6e9a81'][i]]]);
      c.beginPath();c.moveTo(x,y+h);for(let j=0;j<=60;j++){const t=j/60;c.lineTo(x+w*t,y+h*ridge(t,i));}c.lineTo(x+w,y+h);c.closePath();c.fill();
      if(i===0)continue;
      for(let band=0;band<3;band++){
        const begin=(i===1?.18:.54)+band*.015,end=begin+.15;c.beginPath();
        for(let j=0;j<=13;j++){const t=begin+(end-begin)*j/13,yy=y+h*(ridge(t,i)+.036+band*.013+.013*Math.sin(j*Math.PI/13));if(j)c.lineTo(x+w*t,yy);else c.moveTo(x+w*t,yy);}
        stroke(c,i===1?'#c5cda44f':'#b7bf9161',Math.max(.6,h*.0045));
      }
      for(const t of i===1?[.12,.147,.436,.706]:[.26,.29,.79,.817]){
        const by=y+h*ridge(t,i)+h*.027,hk=h*(i===1?.00085:.00128);
        oval(c,x+w*t+3*hk,by,23*hk,2.8*hk,'#5f866d40');hillsideHouse(c,x+w*t,by,hk,i===1?'#bd907b':'#bf806b');
      }
      for(const t of i===1?[.085,.106,.48,.52,.55,.89,.95]:[.21,.235,.37,.66,.73,.85,.88])cypress(c,x+w*t,y+h*(ridge(t,i)+.02),h*(i===1?.00079:.00118),i===1?'#87a58f':'#658e79');
      if(i===2){c.beginPath();c.moveTo(x+w*.36,y+h);c.bezierCurveTo(x+w*.51,y+h*.93,x+w*.20,y+h*.92,x+w*.275,y+h*(ridge(.275,i)+.03));stroke(c,'#d2c69a',h*.01);}
    }
    if(u<1)box(c,x,y,w,h,'rgba(255,214,160,'+(.13*(1-u)).toFixed(3)+')');   // sabah pusu
    c.restore();
  }
  function windowBox(c,x,y,w,h,gun) {
    const r=14;box(c,x+5,y+8,w,h,'#c18f6d',r);box(c,x,y,w,h,'#97664f',r);
    box(c,x+5,y+5,w-10,h-10,'#f7e4b8',r-2);c.save();c.beginPath();rounded(c,x+12,y+12,w-24,h-24,5);c.clip();hills(c,x+12,y+12,w-24,h-24,gun);c.restore();
    box(c,x+w*.5-3,y+8,6,h-15,'#fcf1cd');box(c,x+9,y+h*.51,w-18,6,'#f9eaca');
    box(c,x-13,y+h-4,w+26,12,'#af7956',4);box(c,x-16,y+h-7,w+32,6,'#f5d59c',3);
  }
  // Perde (canlı çizilir): fl 0..1 kıpırtı (Feza geçince ya da dokununca)
  function curtain(c,x,y,w,h,side,tm,fl=0) {
    c.save();c.translate(x,y);c.scale(side,1);
    const s=Math.sin(tm*1.35+x*.014)*(3+fl*10)+fl*7*Math.sin(tm*6.3+x);
    c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.bezierCurveTo(w-5,h*.21,w*.45+s,h*.45,w*.34+s,h*.63);c.lineTo(w*.53+s,h*.97);
    c.quadraticCurveTo(w*.37+s,h+7,w*.21+s,h-2);c.quadraticCurveTo(w*.075+s,h+5,-2,h*.97);c.closePath();c.fillStyle='#f9eee1';c.fill();
    for(let i=1;i<4;i++){c.beginPath();c.moveTo(w*(i-.3)/4,1);c.quadraticCurveTo(w*(i-.4)/4,h*.35,w*.25+s,h*.61);stroke(c,'#e3afa3',2);}
    line(c,'#b86b5d',3,[1,h*.60,w*.31+s,h*.64]);line(c,'#ddb980',2,[2,h*.62,w*.31+s,h*.66]);c.restore();
  }
  function tileBand(c,x,y,w,teal) {
    box(c,x,y,w,70,'#c5b7a1');const step=45;
    for(let i=0;i<Math.ceil(w/step);i++){const xx=x+i*step;
      box(c,xx+1,y+2,43,65,i%3===0?'#f4dfb8':'#fae9c8',2);
      if(i%2===0)tulip(c,xx+22,y+52,.65,teal?'#57918c':'#c27960','#72987f');
      else for(const sy of [18,44])face(c,'#d5b781',[xx+22,y+sy-4,xx+26,y+sy,xx+22,y+sy+4,xx+18,y+sy]);
    }
    box(c,x,y-2,w,4,'#c89c75');box(c,x,y+68,w,4,'#bc916f');
  }
  function dresser(c,x,y,w,h,col,light) {
    c.save();c.translate(x,y);box(c,6,7,w,h,'#947a63',5);box(c,0,0,w,h,col,5);
    const doorW=(w-19)/2;
    for(let i=0;i<2;i++){const dx=7+i*(doorW+5);
      box(c,dx,9,doorW,h-19,light,4);box(c,dx+3,12,doorW-6,h-25,col,3);box(c,dx+9,18,doorW-18,h-37,'#ffffff10',3);
      line(c,'#f6e5ba40',1.8,[dx+8,h-18,dx+8,17,dx+doorW-8,17]);oval(c,dx+(i?9:doorW-9),h*.40,3.1,3.1,'#edc577');
    }
    box(c,-5,-6,w+10,9,'#ac7656',3);box(c,-7,-7,w+14,4,'#e7ba8a',2);c.restore();
  }
  function spiceHutch(c,x,y,k) { local(c,x,y,k,()=>{
      box(c,0,0,230,192,'#92634c',7);box(c,6,5,218,182,'#d29d67',5);box(c,12,13,206,123,'#a77856',5);box(c,17,19,195,115,'#b68b64',3);
      for(let n=0;n<10;n++){const xx=21+n*20;line(c,'#94674046',1.2,[xx,19,xx-2,62,xx,128]);}
      for(const [px,pr,pc] of [[45,22,'#688c98'],[93,27,'#ae6f64'],[145,22,'#688c98']])plate(c,px,48,pr,pc);
      vessel(c,183,74,.63,'#e7d7b8','#62988e','jug');shelf(c,9,76,212);
      jars(c,35,131,3);vessel(c,182,128,.74,'#67a39c','#f1cd90','jug');shelf(c,9,132,212);
      for(let i=0;i<2;i++){const dx=12+i*106;box(c,dx,149,100,31,'#d9aa77',3);
        line(c,'#edd09a91',1.3,[dx+4,175,dx+4,153,dx+94,153]);oval(c,60+i*107,162,3,3,'#ca9e58');}
      box(c,-8,-8,246,13,'#aa7653',3);box(c,-10,-9,250,5,'#edc293',2);
    }); }
  function millWheel(c,x,y,ang) {
    c.save();c.translate(x,y);c.rotate(ang);for(let i=0;i<4;i++){c.rotate(Math.PI/2);face(c,'#f0dfb1',[0,0,8,-1,51,-15,43,-22,16,-12]);}
    oval(c,0,0,3,3,'#ac805e');c.restore();
  }
  function plant(c,x,y,k,tm,flower) { local(c,x,y,k,()=>{
      for(let i=-2;i<=2;i++){
        const xx=i*12+Math.sin(tm*1.1+i)*2, yy=-44-10*(2-Math.abs(i));
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(xx*.25,-25,xx,yy);stroke(c,'#587b57',2.8);
        oval(c,xx*.65+4,yy*.7,8,3.3,'#7c9e67',-.58);oval(c,xx*.65-4,yy*.6,7,3,'#597f5f',.47);
        if(flower){for(let j=0;j<6;j++){const a=j*TAU/6;oval(c,xx+5*Math.cos(a),yy+5*Math.sin(a),4.4,2.8,flower,a);}oval(c,xx,yy,3,3,'#9a693f');}
        else oval(c,xx,yy,7,4,'#7b9e68',xx*.03);
      }
      face(c,'#b97852',[-17,-3,17,-3,12,19,-11,19]);box(c,-20,-6,40,7,'#d8996a',2);line(c,'#e1ac78',2,[-13,6,13,6]);
    }); }
  // Duvar: dikey renk geçişi, badana izleri, küçük desen, tavan kirişi, lambri ve süpürgelik
  function wall(c,p,w) {
    box(c,0,0,w,720,gradient(c,0,0,0,720,[[0,p.ust],[.45,p.orta],[1,p.alt]]));
    for(let j=0;j<Math.ceil(w/95);j++)oval(c,39+j*95,226+(j%4)*44,26+(j%3)*11,2.2,'#fff3d61f',-.03);
    if(p.desen)for(let y=150,r=0;y<575;y+=46,r++)for(let x=12+(r%2)*23;x<w;x+=46)face(c,p.desen,[x,y-4,x+4,y,x,y+4,x-4,y]);
    box(c,0,UST,w,50,p.kiris);box(c,0,UST+46,w,6,p.kirisAlt);
    for(let x=40;x<w;x+=180){box(c,x,UST,26,62,p.kirisAlt,3);box(c,x+3,UST,4,58,'#ffffff22');}
    box(c,0,595,w,125,p.lambri);box(c,0,593,w,7,p.lambriUst);
    for(let j=0;j<Math.ceil(w/96);j++){const xx=j*96+9;box(c,xx,609,83,85,'#ebeee01e',3);line(c,'#738f822b',2,[xx,692,xx,610,xx+82,610]);}
    box(c,0,699,w,13,p.supurge);box(c,0,712,w,8,'#b79c7d');
  }
  // Pencereden yere düşen yumuşak ışık huzmesi (iki katman, çok soluk)
  function isik(c,x,y,w,h,kay) {
    for(const [pay,a] of [[0,'#fff6d92b'],[24,'#fff6d91a']]){
      face(c,a,[x+12-pay*.3,y+h-8,x+w-12+pay*.3,y+h-8,x+w-12+kay+pay,712,x+12+kay-pay,712]);
    }
  }
  function beadboard(c,x,y,w,h,col,cizgi) {
    box(c,x,y,w,h,col);for(let xx=x+8;xx<x+w;xx+=16)line(c,cizgi,1.4,[xx,y+6,xx,y+h]);
    box(c,x-6,y-8,w+12,10,'#c99a6d',3);box(c,x-6,y-8,w+12,3,'#ecc292',2);box(c,x,y+h-4,w,4,'#00000012');
  }
  function ray(c,x,y,w) {   // asma rayı (bakır çubuk, iki tutucu)
    for(const a of [x+10,x+w-10]){box(c,a-4,y-14,8,16,'#8c5a3a',2);}
    box(c,x,y-3,w,7,'#b8683c',3);box(c,x+2,y-3,w-4,2.4,'#efa36f',1);oval(c,x,y,5,5,'#9b5530');oval(c,x+w,y,5,5,'#9b5530');
  }
  function cay(c,x,y,k) { local(c,x,y,k,()=>{
      oval(c,0,0,16,4,'#ad7362');oval(c,0,-1,15,3,'#fff1d5');
      c.beginPath();c.moveTo(-7,-24);c.bezierCurveTo(-10,-18,-1,-14,-6,-8);c.quadraticCurveTo(-11,0,0,-1);
      c.quadraticCurveTo(11,0,6,-8);c.bezierCurveTo(1,-14,10,-18,7,-24);c.closePath();c.fillStyle='#faead0';c.fill();stroke(c,'#aa7966',1.2);
      c.beginPath();c.moveTo(-6,-19);c.quadraticCurveTo(-3,-14,-4,-10);c.quadraticCurveTo(-10,-1,0,-2);c.quadraticCurveTo(10,-1,4,-10);c.quadraticCurveTo(3,-14,6,-19);c.closePath();c.fillStyle='#b65b34';c.fill();
      line(c,'#fff0be',1.2,[-5,-22,-4,-18]);oval(c,0,-19,6.1,1.2,'#d78946');
    }); }
  function kalpYol(c,x,y,r) { c.beginPath();c.moveTo(x,y+r*.9);c.bezierCurveTo(x-r*1.5,y-r*.1,x-r*.7,y-r*1.2,x,y-r*.35);c.bezierCurveTo(x+r*.7,y-r*1.2,x+r*1.5,y-r*.1,x,y+r*.9);c.closePath(); }
  function pisiTabagi(c,x,y,k,kalip,imza) { local(c,x,y,k,()=>{
      oval(c,0,2,33,9,'#927452');oval(c,0,-1,34,9,'#fff0ce');oval(c,0,-2,26,5.8,'#89a9a0');oval(c,0,-2.5,24,4.8,'#f8dfad');
      for(const [xx,yy] of [[-10,-6],[5,-9]]){
        if(kalip==='cicek'){
          for(let i=0;i<5;i++){const a=i*TAU/5;oval(c,xx+Math.cos(a)*5,yy+Math.sin(a)*3,4.5,3,'#ba753d',a);oval(c,xx+Math.cos(a)*5,yy-1.4+Math.sin(a)*3,4.4,3,'#eab063',a);}
          oval(c,xx,yy-1.7,3,2.4,'#d99650');
        }else if(kalip==='kalp'){
          c.save();c.translate(xx,yy);c.scale(1,.62);kalpYol(c,0,1,7.5);c.fillStyle='#ba753d';c.fill();kalpYol(c,-.4,-1,7);c.fillStyle='#e9ac58';c.fill();c.restore();
        }else{
          oval(c,xx,yy,9,5,'#ba753d',-.12);oval(c,xx-.4,yy-1.4,8.4,4.7,'#e6a954',-.12);
          oval(c,xx-.4,yy-1.4,3.2,1.7,'#a37047',-.12);oval(c,xx-.3,yy-.8,2.7,1,'#f8dfad',-.12);
        }
        oval(c,xx-4,yy-3,1.6,.7,'#fae3a0');
      }
      if(imza==='recel'){oval(c,18,-4,6,2.6,'#ead7af');oval(c,18,-4.6,4.4,2,'#aa5354');oval(c,17,-5.3,1,.5,'#ee9492');}
      else if(imza==='peynir'){face(c,'#e8c485',[13,-4,21,-6,24,-3,15,-1]);face(c,'#fff0bb',[13,-5,22,-7,24,-4,14,-2]);}
      else if(imza==='zeytin'){oval(c,17,-4,3,2.1,'#46584b',.25);oval(c,21,-6,2.5,1.8,'#53684f',-.24);}
    }); }

  // ════════════ 1. oda: bakır tavalar, köfte (tereyağı kremi) ════════════
  const PAL1={ust:'#efcf96',orta:'#fde4b0',alt:'#f6d6a0',desen:'#e3b77a33',kiris:'#b98a63',kirisAlt:'#dcb084',lambri:'#95b0a1',lambriUst:'#c1d3ae',supurge:'#729185'};
  function kuruOt(c,x,y) {   // kurutulmuş ot demetleri (ipte)
    c.beginPath();c.moveTo(x-30,y);c.quadraticCurveTo(x,y+10,x+30,y);stroke(c,'#a27a55',1.6);
    [['#8fa86a',-18],['#c48d5d',0],['#9bb27a',18]].forEach(([col,dx],i)=>{
      const yy=y+5-Math.abs(dx)*.12;line(c,'#a27a55',1.4,[x+dx,yy,x+dx,yy+10]);
      for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(x+dx,yy+10);c.quadraticCurveTo(x+dx+j*3,yy+28,x+dx+j*5,yy+44+(i%2)*6);stroke(c,col,2.2);}
      box(c,x+dx-4,yy+9,8,4,'#d8656b',1.5);
    }); }
  function kasnak(c,x,y,r) {   // duvarda yuvarlak kanaviçe kasnağı: çiçek motifi
    oval(c,x+2,y+3,r+4,r+4,'#00000014');oval(c,x,y,r+4,r+4,'#c49064');oval(c,x,y,r,r,'#fff6e2');
    for(let i=0;i<6;i++){const a=i*TAU/6;oval(c,x+Math.cos(a)*9,y-4+Math.sin(a)*9,6,4,i%2?'#e48f86':'#f0a99a',a);}
    oval(c,x,y-4,5,5,'#f2c768');c.beginPath();c.moveTo(x,y+4);c.quadraticCurveTo(x+3,y+16,x,y+24);stroke(c,'#6f9a6a',2);
    oval(c,x+7,y+15,6,3,'#7fae74',-.5);oval(c,x-7,y+18,6,3,'#7fae74',.5);box(c,x-3,y-r-10,6,8,'#b88458',2);
  }
  function tabaklik(c,x,y) {   // küçük tabaklık: üç tabak
    box(c,x,y+58,112,8,'#9b6a4c',2);box(c,x-2,y+58,116,3,'#d8a173',1);line(c,'#9b6a4c',3,[x+4,y+66,x+14,y+80]);line(c,'#9b6a4c',3,[x+108,y+66,x+98,y+80]);
    plate(c,x+22,y+36,20,'#c27960');plate(c,x+56,y+30,26,'#57918c');plate(c,x+90,y+36,20,'#c27960');
    box(c,x,y+50,112,5,'#b98260',2);
  }
  function o1Duvar(c) {
    wall(c,PAL1,SPAN);isik(c,...P1.pencere,46);
    beadboard(c,KOFTE_Y-150,468,300,128,'#f4ddb6','#dcb98d77');
    oval(c,KOFTE_Y,596,160,6,'#8a5d3d1a');
  }
  function o1Mobilya(c) {
    spiceHutch(c,55,265,1.05);
    windowBox(c,...P1.pencere,.8);plant(c,408,471,.62,0,'#d27e69');vessel(c,590,471,.65,'#e3b76b','#a77857','jug');
    dresser(c,45,574,248,119,'#65988e','#8cb2a1');pot(c,P1.tencere[0],558,.72,'#be7d56');vessel(c,252,562,.76,'#e7d2a9','#5f8a83','jug');
    ray(c,P1.tava[0]-30,P1.tavaY,P1.tava[2]-P1.tava[0]+60);
  }
  function o1Ayrinti(c) {
    kuruOt(c,322,250);kasnak(c,668,330,30);tabaklik(c,1000,372);
    // lambanın tavana uzanan zinciri
    line(c,'#896d52',2.5,[P1.lamba[0],UST,P1.lamba[0],P1.lamba[1]-12]);
  }

  // ════════════ canlanan mutfak: tereyağı sarısı, bakır, mint dolaplar ════════════
  function ocDuvar(c) {
    const w=CANLI_W;
    box(c,0,0,w,720,gradient(c,0,0,0,720,[[0,'#f3d47c'],[.45,'#fde8a8'],[1,'#f7d98f']]));
    for(let x=10;x<w;x+=46){box(c,x,UST,18,535,'#fff3c94d');for(let y=180;y<580;y+=58)oval(c,x+32,y+(x%92?29:0),2.2,2.2,'#e8b85e55');}
    box(c,0,UST,w,50,'#c07a4c');box(c,0,UST+46,w,6,'#e8a46c');for(let x=70;x<w;x+=200)box(c,x,UST,26,62,'#e8a46c',3);
    box(c,0,196,w,8,'#f0cf9a');box(c,0,203,w,3,'#c8925f');
    // bakır pervaz ve mint lambri
    box(c,0,600,w,120,'#a9d8c4');box(c,0,588,w,13,'#c87a4a');box(c,0,588,w,4,'#f0b07c');
    for(let x=8;x<w;x+=100){box(c,x,612,86,80,'#c4e6d7',4);box(c,x+4,616,78,72,'#a9d8c4',3);}
    // tezgâh arkası (x 22080–22680, tezgâh üstü y 640): tereyağı sarısı, desensiz, sırlı kare fayans (çini şerit yalnız 2. odada);
    // üstte bakır çıta. Tezgâhın altı gölgeli lambri (Feza altından yürür).
    box(c,288,470,600,170,'#ecd39c');
    for(let r=0;r<7;r++)for(let i=0;i<25;i++){const x=289+i*24,y=471+r*24;
      box(c,x,y,22,22,(r+i)%2?'#fff1c8':'#fbe7b4',3);face(c,'#ffffff3a',[x+3,y+12,x+12,y+3,x+15,y+3,x+3,y+15]);}
    box(c,284,464,608,7,'#c87a4a',2);box(c,284,464,608,2.5,'#f0b07c',1);
    box(c,288,640,600,80,'#4d7d6c40');box(c,288,640,600,10,'#3e665833');
    box(c,0,699,w,13,'#7fae9b');box(c,0,712,w,8,'#b79c7d');
    // yuvarlak pencereden tezgâha düşen ışık
    const [px,py,pr]=PC.pencere;
    for(const [pay,a] of [[0,'#fff6d92e'],[22,'#fff6d91c']])face(c,a,[px-pr*.7-pay*.3,py+pr*.5,px+pr*.7+pay*.3,py+pr*.5,px-110+pay,640,px-260-pay,640]);
  }
  function dolaplar(c) {
    const [x0,y0,uw,n]=PC.dolap;
    box(c,x0-6,y0+152,uw*n+12,16,'#6f9f8a33');
    for(let k=0;k<n;k++){const x=x0+k*uw;
      box(c,x,y0,uw,152,'#6fae98',4);box(c,x+3,y0+3,uw-6,146,'#8fcfb8',3);
      for(let j=0;j<2;j++){const dx=x+6+j*54;
        box(c,dx,y0+7,52,112,'#7cc0a8',4);box(c,dx+5,y0+12,42,102,'#a7dcc8',3);box(c,dx+10,y0+18,32,88,'#b9e6d4',3);
        line(c,'#e6fbf244',2,[dx+11,y0+100,dx+11,y0+20,dx+40,y0+20]);oval(c,dx+(j?8:44),y0+70,3.6,3.6,'#e8b65c');oval(c,dx+(j?7:43),y0+69,1.2,1.2,'#fff1c4');
        box(c,dx,y0+123,52,24,'#7cc0a8',3);box(c,dx+4,y0+126,44,18,'#a7dcc8',2);box(c,dx+20,y0+133,12,4,'#e8b65c',2);
      }
    }
    box(c,x0-8,y0-8,uw*n+16,10,'#f0cf9a',3);box(c,x0-8,y0-8,uw*n+16,3,'#fff0c8',2);box(c,x0-4,y0+150,uw*n+8,6,'#5e9b85',2);
  }
  function yuvarlakPencere(c,cx,cy,r) {
    oval(c,cx+3,cy+5,r+10,r+10,'#00000016');oval(c,cx,cy,r+10,r+10,'#b8794c');oval(c,cx,cy,r+6,r+6,'#e0a46e');
    c.save();c.beginPath();c.arc(cx,cy,r,0,TAU);c.clip();hills(c,cx-r,cy-r,r*2,r*2,.85);c.restore();
    box(c,cx-3,cy-r,6,r*2,'#fcf1cd');box(c,cx-r,cy-3,r*2,6,'#fcf1cd');
    c.beginPath();c.arc(cx,cy,r,Math.PI*1.1,Math.PI*1.45);stroke(c,'#ffffffa0',3);
    box(c,cx-r-14,cy+r+6,r*2+28,9,'#b8794c',3);box(c,cx-r-14,cy+r+6,r*2+28,3,'#f0c08a',2);
    plant(c,cx-26,cy+r+7,.42,0,'#f08f7d');plant(c,cx+28,cy+r+7,.38,0,null);
  }
  function bakirKalip(c,x,y,tur) {   // duvarda asılı bakır kalıp (kalp, yıldız): kalp kalıbına ipucu
    line(c,'#8c6a50',1.4,[x,y-26,x-6,y-14]);line(c,'#8c6a50',1.4,[x,y-26,x+6,y-14]);oval(c,x,y-27,2.5,2.5,'#7a5a43');
    c.save();c.translate(x,y);
    const yol=k=>{if(tur==='kalp'){kalpYol(c,0,0,k);}else{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?k*.48:k;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();}};
    oval(c,2,4,15,13,'#00000012');yol(17);c.fillStyle='#9b5530';c.fill();yol(15);c.fillStyle='#c8743f';c.fill();yol(9);c.fillStyle='#e09a5f';c.fill();
    c.beginPath();c.arc(-4,-4,8,Math.PI*1.05,Math.PI*1.5);stroke(c,'#f8c99a',2);c.restore();
  }
  function saatGovde(c,cx,cy) {   // guguklu saat gövdesi (sarkaç, akrep/yelkovan ve kuş canlı katmanda)
    line(c,'#7a5a43',1.4,[cx-12,cy+44,cx-12,cy+128]);line(c,'#7a5a43',1.4,[cx+12,cy+44,cx+12,cy+116]);
    for(const [dx,dy] of [[-12,128],[12,116]]){oval(c,cx+dx,cy+dy+10,6,11,'#8a5634');for(let j=0;j<3;j++)line(c,'#b77a4c',1.2,[cx+dx-5,cy+dy+4+j*5,cx+dx+5,cy+dy+6+j*5]);}
    box(c,cx-34,cy-38,68,84,'#8a5634',8);box(c,cx-30,cy-34,60,76,'#a8693f',6);
    face(c,'#7a4a2c',[cx-46,cy-34,cx,cy-72,cx+46,cy-34,cx+38,cy-30,cx,cy-62,cx-38,cy-30]);
    for(const s of [-1,1]){oval(c,cx+s*22,cy-58,12,6,'#6f9a5d',s*.5);oval(c,cx+s*34,cy-46,10,5,'#83ad6c',s*.4);}
    oval(c,cx,cy-66,6,6,'#d8656b');box(c,cx-8,cy-30,16,16,'#6a3f24',3);box(c,cx-6,cy-28,12,12,'#8a5634',2);
    oval(c,cx,cy+8,21,21,'#6a3f24');oval(c,cx,cy+8,19,19,'#fff3d6');
    for(let i=0;i<12;i++){const a=i*TAU/12;oval(c,cx+Math.cos(a)*15,cy+8+Math.sin(a)*15,i%3?1.1:1.9,i%3?1.1:1.9,'#a8693f');}
    box(c,cx-36,cy+44,72,8,'#8a5634',3);for(const s of [-1,1])oval(c,cx+s*26,cy+36,5,5,'#e8b65c');
  }
  function susluTabak(c,x,y) { plate(c,x,y,26,'#d58a5b');for(let i=0;i<3;i++)oval(c,x-8+i*8,y-4+(i%2)*3,4,4,'#f3d36a'); }
  function ocDolap(c) {
    dolaplar(c);ray(c,PC.kepce[0]-40,PC.rayY,PC.kepce[6]-PC.kepce[0]+80);
    for(const x of PC.kepce){c.beginPath();c.arc(x,PC.rayY+6,4,Math.PI,TAU*.98);stroke(c,'#8c5a3a',1.6);}
    yuvarlakPencere(c,...PC.pencere);bakirKalip(c,1078,262,'kalp');bakirKalip(c,1106,318,'yildiz');
  }
  function ocAyrinti(c) { saatGovde(c,...PC.saat); }   // süslü tabaklar canlı katmanda (koroda hoplarlar)

  // ════════════ 2. oda: çini, davlumbaz, ekmek ve pişi rafı (şeftali) ════════════
  const PAL2={ust:'#e9b58f',orta:'#fad9b6',alt:'#efc6a0',desen:'#d1906a2e',kiris:'#a8775a',kirisAlt:'#cf9a75',lambri:'#8ba398',lambriUst:'#b3c7af',supurge:'#6f8a80'};
  function davlumbaz(c,cx) {
    box(c,cx-55,UST,110,120,'#ecd0b2');box(c,cx-55,UST,8,120,'#ffffff22');box(c,cx+47,UST,8,120,'#c99c7a33');
    face(c,'#00000010',[cx-80,182,cx+86,182,cx+168,330,cx-150,330]);
    face(c,'#f2dcc2',[cx-78,176,cx+78,176,cx+160,318,cx-160,318]);face(c,'#e4c4a2',[cx+40,176,cx+78,176,cx+160,318,cx+92,318]);
    face(c,'#fff1df',[cx-78,176,cx-60,176,cx-128,318,cx-160,318]);
    box(c,cx-170,298,340,26,'#4f8d88',4);
    for(let i=0;i<10;i++){const x=cx-158+i*34;box(c,x,301,30,20,i%2?'#fae9c8':'#f4dfb8',2);face(c,i%2?'#57918c':'#c27960',[x+15,304,x+20,311,x+15,318,x+10,311]);}
    box(c,cx-180,324,360,12,'#a06d52',4);box(c,cx-180,324,360,4,'#eac69b',2);
    for(const s of [-1,1])face(c,'#a06d52',[cx+s*150,336,cx+s*130,336,cx+s*146,356]);
    // davlumbaz rafında: tuzluk, havan, küçük ibrik
    vessel(c,cx-110,324,.42,'#e7d2a9','#57918c','jug');
    oval(c,cx+92,320,13,5,'#8a7a6c');face(c,'#a99886',[cx+79,320,cx+105,320,cx+100,306,cx+84,306]);line(c,'#c7b39b',3,[cx+96,304,cx+106,292]);
    box(c,cx+120,302,16,20,'#f3e7d3',4);box(c,cx+119,298,18,5,'#c27960',2);
  }
  function ocakIsigi(c,cx) { for(const [rx,a] of [[230,'#ffd9a01a'],[160,'#ffd9a021'],[95,'#ffe5b829']])oval(c,cx,520,rx,rx*.42,a); }
  function ekmekRafi(c,x,y) {   // duvar rafı: üstte somunlar, ortada simit ve çörek, altta örtülü pişi sepeti
    box(c,x+4,y+6,170,232,'#00000012',6);box(c,x,y,170,232,'#a06d52',6);box(c,x+7,y+7,156,218,'#d8a676',4);
    for(let n=0;n<8;n++)line(c,'#b9845a44',1.2,[x+18+n*19,y+10,x+17+n*19,y+222]);
    for(const sy of [74,150,224]){box(c,x+2,y+sy,166,9,'#8f604e',2);box(c,x,y+sy,170,4,'#e0a873',2);}
    loaf(c,x+40,y+62,.78);loaf(c,x+98,y+60,.72);loaf(c,x+142,y+63,.55);
    for(const [sx,r] of [[40,22],[86,19]]){oval(c,sx+x,y+128,r,r*.8,'#b8672f');oval(c,sx+x,y+127,r-2,r*.8-2,'#d98f4a');oval(c,sx+x,y+127,r*.45,r*.32,'#d8a676');
      for(let j=0;j<10;j++){const a=j*TAU/10;oval(c,x+sx+Math.cos(a)*r*.72,y+127+Math.sin(a)*r*.56,1.2,.7,'#fff0cf',a);}}
    for(let j=0;j<3;j++)oval(c,x+120+j*14,y+132-j*2,11,9,'#e6a65a');oval(c,x+134,y+124,9,6,'#f2bf70');
    face(c,'#b27a48',[x+24,y+222,x+146,y+222,x+136,y+190,x+34,y+190]);oval(c,x+85,y+190,52,8,'#c99258');
    for(let j=0;j<5;j++)oval(c,x+50+j*18,y+184-(j%2)*3,13,7,j%2?'#f2bf70':'#e6a65a');
    face(c,'#f6efe0',[x+28,y+188,x+92,y+176,x+118,y+196,x+56,y+204]);
    for(let j=0;j<4;j++){box(c,x+40+j*14,y+186+j*3,7,7,'#d86b6b55');}
  }
  function havlu(c,x,y) { line(c,'#9b6a4c',3,[x-26,y,x+26,y]);face(c,'#f6efe0',[x-18,y,x+18,y,x+16,y+52,x-16,y+52]);for(const yy of [14,40])box(c,x-17,y+yy,34,5,'#d86b6b');box(c,x-16,y+46,32,4,'#7fb2a5'); }
  function o2Duvar(c) { wall(c,PAL2,SPAN);isik(c,...P2.pencere,58);ocakIsigi(c,PISI_Y);tileBand(c,PISI_Y-200,432,400,true); }
  function o2Mobilya(c) {
    davlumbaz(c,PISI_Y);windowBox(c,...P2.pencere,.9);
    plant(c,P2.pencere[0]+34,P2.pencere[1]+P2.pencere[3]-4,.6,0,'#d77d68');plant(c,P2.pencere[0]+P2.pencere[2]-34,P2.pencere[1]+P2.pencere[3]-4,.55,0,'#edb45e');
    dresser(c,96,572,187,118,'#9c7c72','#bb9690');loaf(c,160,554,.74);vessel(c,238,560,.7,'#c87f65','#efd7a4','jug');   // §14: oda içi yerel çizim ölçüsü
    ekmekRafi(c,...P2.ekmek);
  }
  function o2Ayrinti(c) { havlu(c,PISI_Y+208,450);line(c,'#896d52',2.5,[P2.lamba[0],UST,P2.lamba[0],P2.lamba[1]-12]);kasnak(c,PISI_Y-262,330,24); }

  // ════════════ teras: asma, tente, yastıklı köşe, sehpa, korkuluk ════════════
  function canopy(c,x,y,w) {
    face(c,'#987b63',[x,y,x+w,y,x+w-16,y+34,x-20,y+34]);
    for(let n=0;n<Math.ceil(w/40);n++){const xx=x+n*40, col=n%2?'#eddbac':'#d58970';
      face(c,col,[xx,y,xx+40,y,xx+23,y+53,xx-17,y+53]);
      c.beginPath();c.moveTo(xx-17,y+52);c.lineTo(xx+23,y+52);c.lineTo(xx+22,y+59);c.quadraticCurveTo(xx+3,y+77,xx-17,y+59);c.closePath();c.fillStyle=col;c.fill();}
  }
  function pergolaRose(c,x,y,k) { local(c,x,y,k,()=>{
      c.beginPath();c.moveTo(-12,196);c.bezierCurveTo(16,141,-8,99,67,48);c.bezierCurveTo(121,23,164,33,201,8);stroke(c,'#8a8564',3.7);
      for(let i=0;i<26;i++){const t=i/25,xx=t*t*204-10,yy=188-173*Math.sqrt(t),d=(i%2?1:-1),tx=xx+d*(11+(i%5)*2),ty=yy-5-i%4;
        line(c,'#81916c',1.4,[xx,yy,tx,ty]);oval(c,tx,ty,8.3,3.5,i%3?'#7d9e73':'#9eaf79',d*.56);
        if(i%4===2){for(const [dx,dy] of [[-3,0],[2,-2],[1,2]])oval(c,xx+4+dx,yy+dy,3.5,2.4,i%3?'#d98e85':'#e6a293',i*.35);oval(c,xx+4,yy,1.2,1.2,'#e8bc85');}}
    }); }
  function bulut(c,x,y,k) { for(const [dx,dy,r] of [[-30,4,18],[-8,-6,24],[18,-2,20],[38,6,14],[4,8,22]])oval(c,x+dx*k,y+dy*k,r*k*1.3,r*k*.8,'#ffffffb0'); }
  function asma(c,x0,x1) {   // asma çardağı: kiriş, sarkan yapraklar, üzüm salkımları
    box(c,x0,166,x1-x0,16,'#9a6e4f',4);box(c,x0,166,x1-x0,4,'#d0a072',2);
    for(let x=x0+40;x<x1;x+=90){box(c,x-5,156,10,34,'#8a5f43',3);}
    for(let i=0;i<Math.ceil((x1-x0)/26);i++){
      const x=x0+13+i*26,dy=(i*37)%23,col=i%3?'#7fa36a':'#95b97a';
      for(const [ox,oy,r] of [[0,0,13],[-9,8,10],[9,9,10]])oval(c,x+ox,182+dy*.6+oy,r,r*.8,col,(i%2?.4:-.4));
      if(i%3===1){line(c,'#6f8a55',1.5,[x,184,x+2,206+dy]);}
      if(i%5===2)for(let r=0;r<4;r++)for(let j=0;j<=r;j++)oval(c,x-r*3.2+j*6.4,200+dy+(3-r)*-5+12,3.6,3.6,j%2?'#8f6aa8':'#a585bd');
    }
  }
  function limonAgaci(c,x) {
    face(c,'#c47a52',[x-28,650,x+28,650,x+22,712,x-22,712]);box(c,x-32,644,64,10,'#d99068',3);line(c,'#e8a77d',2,[x-22,668,x+22,668]);
    line(c,'#8a6a4d',6,[x,646,x+2,560]);   // §14: oda içi yerel çizim ölçüsü
    for(const [dx,dy,r] of [[0,-60,38],[-30,-40,26],[30,-42,28],[-14,-82,24],[18,-80,24]])oval(c,x+dx,640+dy-56,r,r*.86,(dx+dy)%2?'#6f9a5d':'#83ad6c');
    for(const [dx,dy] of [[-22,-96],[16,-118],[30,-86],[-6,-128],[-34,-112],[8,-98]]){oval(c,x+dx,640+dy,6.5,5.2,'#f4d55a');oval(c,x+dx-2,640+dy-2,2,1.4,'#fff4b4');}
  }
  function sedir(c) {   // yastıklı köşe: Babaanne'nin oturağı (X.final−105)
    const x=PT.sedir-PT.sedirEn/2,w=PT.sedirEn,y=PT.oturak;
    oval(c,PT.sedir,718,w*.56,6,'#6e4c3a22');
    box(c,x,y,w,36,'#9b6a4c',5);box(c,x+6,y+8,w-12,22,'#b98260',4);
    for(let j=0;j<6;j++)face(c,'#e3b07e',[x+18+j*27,y+19,x+26+j*27,y+12,x+34+j*27,y+19,x+26+j*27,y+26]);
    box(c,x-3,y-14,w+6,18,'#d98f7a',7);for(let j=0;j<9;j++)box(c,x+4+j*18.5,y-11,9,12,j%2?'#f0c39a':'#b9606a',2);
    for(let j=0;j<11;j++)line(c,'#f0c39a',1.4,[x+2+j*16.6,y+4,x+2+j*16.6,y+9]);
    [['#95b1a1','#decc9f',-.08],['#e5b26d','#fff0c8',.05],['#8caaa6','#efd2a4',-.06]].forEach(([col,hi,a],i)=>{
      c.save();c.translate(x+30+i*55,y-40);c.rotate(a);box(c,-27,-30,54,48,col,12);box(c,-21,-24,42,36,hi+'55',9);
      face(c,hi,[0,-14,9,-5,0,4,-9,-5]);for(const [cx,cy] of [[-27,-30],[27,-30],[-27,18],[27,18]])oval(c,cx,cy,3,3,hi);c.restore();
    });
    box(c,x-14,y-32,26,34,'#c27a68',12);oval(c,x-1,y-15,6,15,'#e3a58f');
  }
  function minder(c) {   // Feza'nın yer minderi (X.final)
    const x=PT.minder;oval(c,x,719,40,4,'#6e4c3a26');box(c,x-36,700,72,19,'#e7a0a6',9);box(c,x-30,702,60,6,'#f6c6c6',4);
    oval(c,x,710,3,2.4,'#c97680');for(const s of [-1,1]){line(c,'#e8b65c',2,[x+s*35,705,x+s*41,713]);oval(c,x+s*41,714,2.2,2.8,'#e8b65c');}
  }
  function sehpa(c) {   // alçak yuvarlak sehpa (üstünü canlı katman doldurur)
    const x=PT.sehpa,y=PT.sehpaY,r=PT.sehpaEn;
    oval(c,x,719,r*1.05,5,'#6e4c3a26');
    for(const s of [-.7,-.25,.25,.7]){box(c,x+s*r-3,y+4,6,30,'#8a5f43',2);}
    oval(c,x,y+20,r*.82,5,'#9b6a4c');oval(c,x,y+3,r,9,'#8a5f43');oval(c,x,y,r,9,'#c98f62');oval(c,x,y-1,r*.86,6.8,'#dba777');
    oval(c,x-6,y-1.5,r*.55,4,'#fff6e8');for(let j=0;j<14;j++){const a=j*TAU/14;oval(c,x-6+Math.cos(a)*r*.55,y-1.5+Math.sin(a)*4,2.2,1.4,'#fff6e8',a);}
  }
  function otGok(c) {
    hills(c,0,0,TERRACE_WIDTH,660,1);bulut(c,140,262,1);bulut(c,470,236,.8);bulut(c,880,250,1.1);bulut(c,1120,272,.7);
    const my=660*ridge(755/TERRACE_WIDTH,2)+13;face(c,'#e7cda3',[740,my,749,my-60,764,my-60,778,my]);
    face(c,'#af876b',[743,my-58,755,my-74,770,my-58]);box(c,752,my-16,7,16,'#a59775',3);
  }
  function otKorkuluk(c) {
    const W=TERRACE_WIDTH;
    for(let i=0;i<7;i++){const x=i*197-46,y=565+i%3*12;line(c,'#7b9275',7,[x,y+45,x+4,y-8]);oval(c,x+5,y-15,21,35,'#829e78');oval(c,x-8,y-5,17,20,'#8ca881');}   // §14: oda içi yerel çizim ölçüsü
    box(c,0,593,W,74,'#f1d7ac');box(c,0,PT.korkuluk,W,18,'#c99470');box(c,0,PT.korkuluk,W,4,'#e3b48a');
    for(let i=0;i<19;i++){const x=i*71-7;box(c,x,602,62,63,'#e8c89f');box(c,x+12,608,38,52,'#b8bd94',15);box(c,x+16,611,30,47,'#a5b594',12);}
    box(c,0,664,W,8,'#ba9778');
    box(c,0,672,W,48,gradient(c,0,672,0,720,[[0,'#bca084'],[.2,'#d9b693'],[1,'#e7bf98']]));
    for(let x=-30;x<W+40;x+=99)line(c,'#b79b802e',1.8,[x+12,672,x,720]);
    line(c,'#f2d1ad65',1.7,[0,695,W,695]);
    limonAgaci(c,150);
  }
  function otTente(c) {
    asma(c,0,PT.direk[1]);canopy(c,PT.direk[1],160,TERRACE_WIDTH-PT.direk[1]+30);
    for(const x of PT.direk){box(c,x-9,150,18,540,'#bd9370');box(c,x-6,156,4,528,'#e8be8b');box(c,x-12,676,24,14,'#a07a5c',3);}
    pergolaRose(c,PT.direk[1]+4,213,1.0);
  }
  function otKose(c) {
    sedir(c);minder(c);sehpa(c);
    plant(c,250,577,.7,0,'#d9876e');plant(c,PT.direk[1]-50,577,.66,0,'#e8aa49');
  }

  // ════════════ zeminler ════════════
  function zeminTahta(c,w,renk,mid,hw,hali) {
    box(c,0,0,w,ZEMIN_H,gradient(c,0,0,0,ZEMIN_H,[[0,renk[0]],[.52,renk[1]],[1,renk[2]]]));
    let top=0;
    for(let row=0;row<6;row++){const h=26+row*9,wid=86+row*24,off=(row%2)*wid*.5;
      for(let x=-wid+off;x<w;x+=wid)box(c,x+2,top+2,wid-3,h-3,(Math.round(x/wid)+row)%3?'#fff5d20c':'#775c4f10',3);top+=h;}
    if(hali)kilim(c,mid,hw,hali);
  }
  function kilim(c,mid,w,renk) {
    c.save();c.translate(mid,25);c.scale(1,.34);
    face(c,'#896f6038',[-w/2+2,7,w/2+2,7,w/2+20,75,-w/2-15,75]);
    for(let j=-w/2+3;j<w/2;j+=8){line(c,'#e5ce9e',3,[j,0,j-2,-7]);line(c,'#e8cf9f',3,[j,66,j+3,77]);}
    face(c,renk,[-w/2,0,w/2,0,w/2+13,67,-w/2-13,67]);
    for(const yy of [9,17,50,58])line(c,'#ecc49c',yy%2?2:3,[-w/2-yy*.15,yy,w/2+yy*.15,yy]);
    for(let x=-w/2+20;x<w/2-9;x+=30)face(c,'#d9ab85',[x-8,32,x,23,x+8,32,x,41]);c.restore();
  }
  function z1(c) { zeminTahta(c,SPAN,['#ddb780','#cc9d70','#ac8262'],430,338,'#aa7861'); }   // §14: oda içi yerel çizim ölçüsü
  function zc(c) {   // canlı mutfak: mint–krem dama döşeme, tezgâhın altında gölge
    box(c,0,0,CANLI_W,ZEMIN_H,'#e9d7b4');let top=0;
    for(let row=0;row<7;row++){const h=22+row*8,wid=46+row*10;
      for(let x=0,i=row%2;x<CANLI_W;x+=wid,i++)box(c,x+1,top+1,wid-2,h-2,i%2?'#bfe2d2':'#fbefd2',2);top+=h;}
    box(c,288,0,600,26,'#3e665826');box(c,0,0,CANLI_W,ZEMIN_H,gradient(c,0,0,0,ZEMIN_H,[[0,'#ffffff00'],[1,'#7a5c4a38']]));
  }
  function z2(c) {   // 2. oda: pişmiş toprak karolar
    box(c,0,0,SPAN,ZEMIN_H,gradient(c,0,0,0,ZEMIN_H,[[0,'#e2a67c'],[.5,'#d39270'],[1,'#b97b5d']]));let top=0;
    for(let row=0;row<6;row++){const h=26+row*9,wid=60+row*14,off=(row%2)*wid*.5;
      for(let x=-wid+off;x<SPAN;x+=wid){box(c,x+2,top+2,wid-4,h-4,(Math.round(x/wid)+row)%2?'#f3b98d':'#e9aa80',4);box(c,x+5,top+4,wid-10,3,'#fff0d82a',2);}top+=h;}
    kilim(c,PISI_Y,300,'#9a7668');
  }
  function zt(c) { zeminTahta(c,TERRACE_WIDTH,['#e7bf98','#d5a787','#be967e'],SOFRA_Y+98,436,'#aa7861'); }

  // ════════════ odalar ve önbellek (karede bir adım ısıtma) ════════════
  // x: oda başı (dünya), w: en, adim: önbellek tuvaline sırayla çizilen işler, zemin: döşeme, renk: oda dışı boşluk rengi
  const ODALAR = [
    {ad:'oda1', x:O1, w:SPAN, adim:[o1Duvar,o1Mobilya,o1Ayrinti], zemin:z1, renk:'#f1d29b'},
    {ad:'canli', x:OC, w:CANLI_W, adim:[ocDuvar,ocDolap,ocAyrinti], zemin:zc, renk:'#f6dc95'},
    {ad:'oda2', x:O2, w:SPAN, adim:[o2Duvar,o2Mobilya,o2Ayrinti], zemin:z2, renk:'#efc6a0'},
    {ad:'teras', x:OT, w:TERRACE_WIDTH, adim:[otGok,otKorkuluk,otTente,otKose], zemin:zt, renk:'#b6dcd6'}
  ];
  const ONB = new Map();   // 'r<i>' / 'z<i>' → {el, c, n, adim, bitti, oda, zem, r}
  let COZ = 0;
  function hata(ad,e) { if(typeof omHataBildir==='function')omHataBildir('mutfak16.sahne.'+ad,e); else console.error(e); }
  function cozunurluk() { if(!COZ)COZ=Math.min(COZ_EN_COK,Math.max(1,Math.ceil((typeof S==='number'&&S>0?S:1)*2)/2)); return COZ; }
  function kayit(i,zem) {
    const k=(zem?'z':'r')+i;let e=ONB.get(k);if(e)return e;
    const oda=ODALAR[i],orta=cam.x+VW/2;let say=0,uzak=null,uzakD=-1;
    for(const [kk,ee] of ONB)if(kk[0]===k[0]){say++;const d=Math.abs(ee.oda.x+ee.oda.w/2-orta);if(d>uzakD){uzakD=d;uzak=kk;}}
    if(say>=PANEL_EN_COK&&uzak)ONB.delete(uzak);
    const r=cozunurluk(),h=zem?ZEMIN_H:FLOOR-UST,el=document.createElement('canvas');
    el.width=Math.ceil(oda.w*r);el.height=Math.ceil(h*r);
    const c=el.getContext('2d');c.lineJoin=c.lineCap='round';
    e={el,c,n:0,adim:zem?[oda.zemin]:oda.adim,bitti:false,oda,zem,r};ONB.set(k,e);return e;
  }
  function adimAt(e) {
    const c=e.c;c.setTransform(e.r,0,0,e.r,0,e.zem?0:-UST*e.r);c.save();
    try{e.adim[e.n](c);}catch(err){hata('oda.'+e.oda.ad+'.'+e.n,err);}
    c.restore();if(++e.n>=e.adim.length)e.bitti=true;
  }
  function hazir(i,zem) { const e=kayit(i,zem);while(!e.bitti)adimAt(e);return e.el; }
  // Kameranın önündeki (ve hemen gerisindeki) bitmemiş odanın bir adımını çiz. İş yaptıysa true.
  function isit() {
    if(!B16||typeof cam==='undefined')return false;
    const a=cam.x-400,b=cam.x+VW+ISIT_ONDE;
    for(let i=0;i<ODALAR.length;i++){const o=ODALAR[i];if(o.x+o.w<a||o.x>b)continue;
      for(const zem of [false,true]){const e=kayit(i,zem);if(!e.bitti){adimAt(e);return true;}}}
    return false;
  }

  // ════════════ canlı katman: önbellekli küçük resimler ════════════
  const SPR = new Map();
  function sprite(ad,w,h,ox,oy,fn) {
    let s=SPR.get(ad);if(s)return s;
    const r=cozunurluk(),el=document.createElement('canvas');el.width=Math.ceil(w*r);el.height=Math.ceil(h*r);
    const c=el.getContext('2d');c.setTransform(r,0,0,r,ox*r,oy*r);c.lineJoin=c.lineCap='round';
    try{fn(c);}catch(e){hata('resim.'+ad,e);}
    s={el,w,h,ox,oy};SPR.set(ad,s);return s;
  }
  function koy(s,x,y) { g.drawImage(s.el,x-s.ox,y-s.oy,s.w,s.h); }
  const TAVA = [{r:23,l:40,col:'#cd8963'},{r:29,l:54,col:'#dbac79'},{r:21,l:38,col:'#b97153'}];
  function tavaResmi(i) {
    const t=TAVA[i];
    return sprite('tava'+i,t.r*2+12,t.l+t.r*2+12,t.r+6,4,c=>{
      c.beginPath();c.arc(0,0,4,0,TAU);stroke(c,'#7a5640',2);
      line(c,'#87674f',5,[0,4,0,t.l]);line(c,'#c99a74',1.6,[-1,6,-1,t.l-2]);
      oval(c,1.5,t.l+t.r+2,t.r+2,t.r+3,'#96694f');oval(c,0,t.l+t.r,t.r,t.r,t.col);oval(c,0,t.l+t.r,t.r*.78,t.r*.78,mix(t.col,'#7a3e22',.18));
      c.beginPath();c.ellipse(0,t.l+t.r,t.r*.77,t.r*.74,-.25,Math.PI*.96,Math.PI*1.71);stroke(c,'#f3c19a',2.5);
      oval(c,-t.r*.35,t.l+t.r*.62,t.r*.16,t.r*.1,'#fff1d6aa',-.6);
    }); }
  // Asılı mutfak gereçleri (kepçe, spatula, çırpıcı, küçük kepçe, kevgir, tahta kaşık, cezve). yuz: yüzün merkezi (yerel y)
  const GEREC = [{yuz:78,l:96},{yuz:76,l:94},{yuz:74,l:92},{yuz:68,l:84},{yuz:78,l:96},{yuz:70,l:88},{yuz:72,l:90}];
  function gerecResmi(i) {
    return sprite('gerec'+i,44,GEREC[i].l+18,22,4,c=>{
      c.beginPath();c.arc(0,0,3.6,0,TAU);stroke(c,'#7a5640',1.8);
      const sap=(y1,col,ac)=>{line(c,'#6b4a36',6,[0,3,0,y1]);line(c,col,4,[0,3,0,y1]);line(c,ac,1.2,[-1,6,-1,y1-2]);};
      if(i===0||i===3){const k=i?.8:1;sap(GEREC[i].yuz-14*k,'#c98d5c','#f0c08a');oval(c,0,GEREC[i].yuz,15*k,13*k,'#9b5530');oval(c,0,GEREC[i].yuz-1,13*k,11*k,'#d0804a');
        c.beginPath();c.arc(-3*k,GEREC[i].yuz-3*k,8*k,Math.PI*1.05,Math.PI*1.55);stroke(c,'#f8c99a',2);}
      else if(i===1){sap(60,'#c98d5c','#f0c08a');box(c,-13,58,26,32,'#b77d4c',9);box(c,-11,60,22,28,'#dba26a',8);for(const x of [-5,0,5])box(c,x-1,64,2,10,'#b77d4c',1);}
      else if(i===2){sap(52,'#e3d9cf','#ffffff');for(const k of [1,.66,.33]){c.beginPath();c.ellipse(0,74,13*k,22,0,0,TAU);stroke(c,'#c9c2bb',2);}oval(c,0,52,5,4,'#a59d96');}
      else if(i===4){sap(62,'#e3d9cf','#ffffff');oval(c,0,GEREC[i].yuz,16,14,'#b8b0a8');oval(c,0,GEREC[i].yuz,14,12,'#ddd6ce');
        for(let j=0;j<7;j++){const a=j*TAU/7;oval(c,Math.cos(a)*9,GEREC[i].yuz+Math.sin(a)*7.5,1.3,1.3,'#9c948c');}}
      else if(i===5){sap(56,'#d8a26a','#f6cf9a');oval(c,0,GEREC[i].yuz,11,15,'#c48a55');oval(c,-1,GEREC[i].yuz-1,9,13,'#dfac76');}
      else{line(c,'#6b4a36',4,[0,3,4,48]);face(c,'#9b5530',[-14,58,14,58,10,88,-10,88]);face(c,'#d0804a',[-12,60,12,60,8.5,86,-8.5,86]);box(c,-15,56,30,5,'#e8a46c',2);line(c,'#f8c99a',2,[-7,63,-6,82]);}
    }); }
  function serceResmi() {
    return sprite('serce',36,30,18,26,c=>{
      line(c,'#b07a4a',1.6,[-4,0,-5,-6]);line(c,'#b07a4a',1.6,[3,0,3,-6]);
      face(c,'#8f6a4c',[-10,-12,-22,-16,-20,-10,-9,-8]);oval(c,0,-12,12,9,'#b48a62');oval(c,2,-9,8,5,'#f3e3c8');
      oval(c,8,-19,7,6.5,'#b48a62');oval(c,-3,-14,7,4.5,'#8f6a4c',.3);oval(c,10,-20,1.6,1.8,'#3e2c22');oval(c,10.5,-20.6,.6,.6,'#ffffff');
      face(c,'#e8a34a',[14,-19,19,-18,14,-16.5]);oval(c,9,-16,2.2,1.4,'#f29a9a99');
    }); }
  // Odalar arası geçiş: tavandan yere bir duvar kesiti ve içinde kemerli kapı boşluğu (iki odanın dikişini örter).
  // isikli: dışarı (terasa) açılan kapı; içinden gün ışığı, iki yanda tül, aralık duran mint kapı kanadı.
  // Resmin yerel (0, UST) noktası tuvalin sol üstüne değil ortasına denk gelir: koy(resim, sinirX, 0).
  function gecitResmi(isikli) {
    const a=KEMER_YARI,kal=30,ic=a-kal/2,dis=a+kal/2,yay=262,G=GECIT_YARI;
    return sprite(isikli?'gecitT':'gecit',G*2+8,FLOOR-UST+2,G+4,-UST,c=>{
      // duvar kesiti: badanalı sıva, kenarlarda gölge ve ışık, tavanda korniş, yerde süpürgelik
      box(c,-G,UST,G*2,FLOOR-UST,'#efd6aa');box(c,-G,UST,7,FLOOR-UST,'#c9a27a40');box(c,G-6,UST,6,FLOOR-UST,'#fff3d650');
      for(let j=0;j<6;j++)oval(c,-G*.5+(j%2)*G,170+j*80,18+(j%3)*6,2,'#fff3d630',-.04);
      box(c,-G-4,UST,G*2+8,54,'#b98a63');box(c,-G-4,UST+50,G*2+8,6,'#e3b88c');box(c,-G-6,UST+56,G*2+12,5,'#a07050',2);
      box(c,-G,699,G*2,13,'#94654a');box(c,-G,699,G*2,3,'#d7a576');box(c,-G,712,G*2,8,'#b79c7d');
      // kapı boşluğu
      c.beginPath();c.moveTo(-ic,FLOOR);c.lineTo(-ic,yay);c.arc(0,yay,ic,Math.PI,0);c.lineTo(ic,FLOOR);c.closePath();
      c.fillStyle=isikli?'#fff2d4':'#d9b083';c.fill();
      if(isikli){
        for(let j=0;j<4;j++)face(c,'#ffffff40',[-ic+8+j*18,yay-20,-ic+18+j*18,yay-20,-ic+40+j*18,FLOOR,-ic+26+j*18,FLOOR]);
        oval(c,0,FLOOR-4,ic*.9,5,'#ffffff55');
        face(c,'#a9d8c4',[ic-2,yay-4,ic+24,yay+10,ic+24,FLOOR-4,ic-2,FLOOR]);face(c,'#d9f1e7',[ic+3,yay+8,ic+19,yay+16,ic+19,FLOOR-30,ic+3,FLOOR-24]);
        oval(c,ic+8,yay+150,2.6,2.6,'#e8b65c');
        for(const s of [-1,1]){c.beginPath();c.moveTo(s*ic,yay-ic*.55);c.quadraticCurveTo(s*(ic-16),yay+120,s*(ic-6),FLOOR-90);
          c.quadraticCurveTo(s*(ic-2),FLOOR-40,s*ic,FLOOR-20);c.closePath();c.fillStyle='#ffffffb0';c.fill();}
      }else{
        // öbür odaya bakış: tepede gölge, uzakta ışıklı küçük pencere, arka odanın zemini, duvar kalınlığı
        box(c,-ic,yay-ic,ic*2,96,'#b98a5e40');box(c,-ic,FLOOR-40,ic*2,40,'#c4956b');box(c,-ic,FLOOR-40,ic*2,3,'#e9c08f');
        box(c,-16,322,36,58,'#fff0cc',5);box(c,1,324,2,54,'#d9b083');box(c,-14,349,32,2,'#d9b083');oval(c,2,FLOOR-22,ic*.7,6,'#ffe9bf70');
        face(c,'#bf9268',[-ic,yay,-ic+12,yay+8,-ic+12,FLOOR-8,-ic,FLOOR]);box(c,ic-10,yay,10,FLOOR-yay,'#fff3d628');
      }
      // kemer pervazı, kilit taşı, söve ayakları
      c.beginPath();c.moveTo(-dis,FLOOR);c.lineTo(-dis,yay);c.arc(0,yay,dis,Math.PI,0);c.lineTo(dis,FLOOR);c.lineTo(ic,FLOOR);c.lineTo(ic,yay);
      c.arc(0,yay,ic,0,Math.PI,true);c.lineTo(-ic,FLOOR);c.closePath();c.fillStyle='#b98660';c.fill();stroke(c,'#8e6246',2);
      c.beginPath();c.arc(0,yay,ic+3,Math.PI*1.04,Math.PI*1.96);stroke(c,'#e9c08f',2.4);line(c,'#e9c08f',2.4,[-ic-3,yay+4,-ic-3,FLOOR-30]);
      box(c,-9,yay-dis-4,18,22,'#a07050',4);box(c,-6,yay-dis-1,12,16,'#d4a476',3);
      for(const s of [-1,1]){box(c,s*a-kal/2-4,FLOOR-34,kal+8,34,'#9b6a4c',3);box(c,s*a-kal/2-4,FLOOR-34,kal+8,4,'#d7a576',2);
        box(c,s*a-kal/2-3,yay-6,kal+6,12,'#a8774f',3);}
      // kemerin üstünde küçük süs: içeride kurutulmuş çiçek çelengi, terasta sarkan sarmaşık
      if(isikli){for(let j=0;j<7;j++){const xx=-dis+8+j*24,yy=yay-dis-2+Math.abs(j-3)*7;oval(c,xx,yy,9,5,j%2?'#7fa36a':'#95b97a',j*.7);
          if(j%3===1)oval(c,xx+3,yy+4,3.4,3.4,'#e6a293');}}
      else{c.beginPath();c.moveTo(-dis+6,yay-dis-42);c.quadraticCurveTo(0,yay-dis-12,dis-6,yay-dis-42);stroke(c,'#a27a55',1.6);
        for(let j=0;j<5;j++){const u=(j+.5)/5,xx=-dis+6+(dis*2-12)*u,yy=yay-dis-42+Math.sin(u*Math.PI)*15;
          oval(c,xx,yy+5,5,4,['#e48f86','#f2c768','#f0a99a','#9bc0d9','#e48f86'][j]);oval(c,xx-5,yy+2,4,2,'#7fae74',-.5);}}
    }); }
  // Sehpaya gelen kahvaltı tepsisi (seçilen kalıp, katık, bal; bardaklar ayrı çizilir ki tokuşabilsin)
  function tepsiResmi() {
    const kalip=(typeof V16!=='undefined'&&V16.kalip)||(window.MutfakOyun16&&MutfakOyun16.durum&&MutfakOyun16.durum.kalip)||'halka';
    const imza=(typeof V16!=='undefined'&&V16.secilenKatik)||(window.MutfakOyun16&&MutfakOyun16.durum&&MutfakOyun16.durum.imza)||'recel';
    const bal=typeof V16!=='undefined'&&V16.bal;
    return sprite('tepsi_'+kalip+imza+(bal?1:0),120,40,60,30,c=>{
      oval(c,0,2,52,8,'#00000018');oval(c,0,0,50,8,'#b98a5e');oval(c,0,-1.5,46,6.4,'#e8c79a');
      pisiTabagi(c,-14,-4,.62,kalip,imza);
      oval(c,22,-4,13,4,'#7aa59a');oval(c,22,-5,11,3,'#fff1d4');for(const [dx,dy] of [[-5,-7],[0,-9],[5,-7]]){oval(c,22+dx,dy,4,3.4,'#984b3b');oval(c,22+dx-1,dy-1,2.5,1.6,'#c77b50');}
      if(bal){face(c,'#e8b65c',[34,-4,44,-4,42,-16,36,-16]);box(c,34,-19,10,4,'#c27960',1.5);oval(c,39,-11,2,3,'#fff1b0');}
    }); }

  // ── canlı katman durumu (yalnız B16, ilk arka çağrısında) ──
  let C = null;
  function canliKur() {
    const ses = (x,o) => Object.assign({x,a:0,v:0,son:-9},o);
    C = {
      tm:null, dt:0, px:null,
      tava: P1.tava.map((x,i)=>ses(O1+x,{y:P1.tavaY,i})),
      kepce: PC.kepce.map((x,i)=>ses(OC+x,{y:PC.rayY,i,dalga:-1,sarki:-9})),
      lamba: [ses(O1+P1.lamba[0],{y:P1.lamba[1]}), ses(O2+P2.lamba[0],{y:P2.lamba[1]})],
      perde: [{o:O1,p:P1.pencere,fl:0}, {o:O2,p:P2.pencere,fl:0}],
      uyanT: (window.MUTFAK16 && MUTFAK16.atla && P.x >= UYANIS_X) ? -99 : null,
      saat: {x:OC+PC.saat[0], y:PC.saat[1], kukT:-99, son:-99},
      kapak: new Array(KAPAK_N).fill(-99), kapakSn: new Array(KAPAK_N).fill(1),   // dolap kapaklarının açılış anı ve süresi
      tabak: [-99, -99],                                                          // süslü tabakların hoplama anı
      koro: {zincir:0, son:-9, buyukT:-99},
      serce: {x:OT+PT.serce[0], x0:0, x1:0, t:-9, hop:0, cik:-9},
      sehpaT: null, cinT: -99, degirmen: 0, hiz: 0, bayrak: 0, sesSon: {}
    };
  }
  const sfx = ad => { if(!C)return; const t=simdi(); if(C.sesSon[ad]>t-.3)return; C.sesSon[ad]=t;
    if(window.MZ16&&typeof MZ16.sfx==='function'){try{MZ16.sfx(ad);}catch(e){hata('sfx',e);}} };
  const fxCagir = (ad,a,b,c2,d) => { const f=window.MUTFAK16&&MUTFAK16.fx&&MUTFAK16.fx[ad]; if(typeof f==='function'){try{f(a,b,c2,d);}catch(e){hata('fx',e);}} };
  const uyandi = () => Boolean(C && C.uyanT !== null);
  const simdi = () => (C && C.tm !== null) ? C.tm : (typeof now === 'number' ? now : 0);   // canlı katmanın saati (henüz kare yoksa oyun saati)
  const canlidaMi = () => P.x > OC && P.x < OC + CANLI_W;
  // Uyanış (§5 Z7b): ışık yayılır, gereçler esner, dolap kapakları sırayla "tak-tak" aralanır, 1,4 sn sonra saat guguklar
  function uyanBasla(tm) {
    if(!C||C.uyanT!==null)return;
    C.uyanT=tm;C.saat.son=tm-7.6;
    for(let i=0;i<KAPAK_N;i++){C.kapak[i]=tm+.45+i*.07;C.kapakSn[i]=.55;}
    sfx('tik');
  }
  // Tencere kapağında her sekiş: yakındaki gereçler şarkıya katılır; zincir sürerse bütün mutfak koro olur
  function koroVur() {
    if(!C||!uyandi()||!canlidaMi())return;
    const tm=simdi(),k=C.koro;
    k.zincir=tm-k.son<KORO_ARA?k.zincir+1:1;k.son=tm;
    C.kepce.forEach((q,i)=>{const d=Math.abs(q.x-P.x);if(d<100){q.sarki=tm+.8;q.v+=(i%2?1:-1)*.7*(1-d/100);}});
    if(k.zincir>=KORO_ZINCIR)buyukKoro();
  }
  function buyukKoro() {
    if(!C||!uyandi())return;
    const tm=simdi(),k=C.koro;if(tm-k.buyukT<3)return;k.buyukT=tm;
    C.kepce.forEach((q,j)=>{q.sarki=tm+1.8;q.dalga=tm+j*.09;});
    for(let i=0;i<KAPAK_N;i++){C.kapak[i]=tm+.1+i*.06;C.kapakSn[i]=.55;}
    C.tabak[0]=tm;C.tabak[1]=tm+.12;sfx('tingir');
    for(const i of [0,3,6])fxCagir('nota',C.kepce[i].x,C.kepce[i].y+GEREC[i].yuz-24,1);   // 3 × 4 = 12 parçacık
  }
  function yay(o,dt,k,d) { o.v+=(-k*o.a-d*o.v)*dt; o.a+=o.v*dt; if(Math.abs(o.a)<.0005&&Math.abs(o.v)<.001){o.a=0;o.v=0;} }
  function canliAdim(tm) {
    if(!C)canliKur();
    const dt=C.tm===null?0:kis(tm-C.tm,0,.05);C.tm=tm;C.dt=dt;
    const px=P.x,once=C.px===null?px:C.px;C.px=px;
    for(const t of C.tava){
      if((once-t.x)*(px-t.x)<0&&P.y>620)t.v+=.55*Math.sign(px-once);   // Feza altından geçince hafifçe sallanır
      yay(t,dt,26,1.6);
    }
    for(const l of C.lamba)yay(l,dt,14,1.2);
    for(const p of C.perde){const x0=p.o+p.p[0],x1=x0+p.p[2],icinde=px>x0&&px<x1&&Math.abs(P.vx||0)>30;p.fl=kis(p.fl+(icinde?dt*1.6:-dt*.5),0,1);}
    // uyanış: Feza x ≥ 21800 (ya da SALON'un mt16Uyan olayı)
    if(C.uyanT===null&&px>=UYANIS_X)uyanBasla(tm);
    const bas=P.y-58;
    C.kepce.forEach((k,i)=>{
      const uc=k.y+GEREC[i].l;
      if(Math.abs(px-k.x)<18&&bas<uc&&bas>k.y&&tm-k.son>.5){k.v+=(P.vx>=0?1:-1)*1.8;k.son=tm;sfx('ting');}
      if(k.dalga>0&&tm>=k.dalga){k.v+=1.4*(i%2?-1:1);k.dalga=-1;}
      yay(k,dt,22,1.4);
    });
    const s=C.saat;
    if(uyandi()&&px>OC&&px<OC+CANLI_W&&tm-s.son>9&&tm-s.kukT>2){s.kukT=tm;s.son=tm;sfx('guguk');}
    // serçe: Feza (ya da Bilbo) yaklaşınca öbür tüneğe hoplar
    const sr=C.serce,yakin=Math.abs(px-sr.x)<130||(window.ESLER16&&ESLER16.bi&&Math.abs(ESLER16.bi.x-sr.x)<90);
    if(sr.hop<=0&&yakin&&tm-sr.t>1.2){const a=OT+PT.serce[0],b=OT+PT.serce[1];sr.x0=sr.x;sr.x1=Math.abs(sr.x-a)<5?b:a;sr.hop=1;sr.t=tm;}
    if(sr.hop>0){const u=kis((tm-sr.t)/.42,0,1);sr.x=sr.x0+(sr.x1-sr.x0)*u;if(u>=1)sr.hop=0;}
    // sehpaya kahvaltı tepsisi gelir
    if(C.sehpaT===null){
      const A=window.MutfakAile16,O=window.MutfakOyun16,E=window.ESLER16,sx=OT+PT.sehpa;
      if((A&&A.final)||(typeof V16!=='undefined'&&V16.final)||(O&&O.tamam&&E&&E.ba&&Math.abs(E.ba.x-sx)<220)){C.sehpaT=tm;fxCagir('yildiz',sx,PT.sehpaY-20);}
    }
    C.hiz=Math.max(0,C.hiz-dt*.6);C.degirmen+=dt*(.10+C.hiz);C.bayrak=Math.max(0,C.bayrak-dt*.5);
  }
  // Yüz: goz 0 kapalı → 1 açık, agiz 0 gülümseme → 1 esneme, bak göz bebeği kayması
  function yuz(x,y,k,goz,agiz,bak) {
    g.fillStyle='#5a3d34';g.strokeStyle='#5a3d34';g.lineWidth=1.3*k;
    for(const s of [-1,1]){const ex=x+s*4.6*k;
      if(goz<.3){g.beginPath();g.arc(ex,y-1*k,2*k,.15*Math.PI,.85*Math.PI);g.stroke();}
      else{g.beginPath();g.ellipse(ex+bak*k,y-1*k,1.8*k,2.4*k*goz,0,0,TAU);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(ex+bak*k+.6*k,y-1.9*k,.6*k,0,TAU);g.fill();g.fillStyle='#5a3d34';}
    }
    g.globalAlpha=.55;g.fillStyle='#f29a9a';g.beginPath();g.ellipse(x-7.5*k,y+2.4*k,2.2*k,1.4*k,0,0,TAU);g.ellipse(x+7.5*k,y+2.4*k,2.2*k,1.4*k,0,0,TAU);g.fill();g.globalAlpha=1;
    if(agiz>.08){g.fillStyle='#8a4a44';g.beginPath();g.ellipse(x,y+4*k,1.6*k*(1+agiz*.4),2.6*k*agiz,0,0,TAU);g.fill();}
    else{g.beginPath();g.arc(x,y+2.2*k,2*k,.2*Math.PI,.8*Math.PI);g.stroke();}
  }
  function sallananCiz(o,s,ek=0) { g.save();g.translate(o.x,o.y);g.rotate(o.a+ek);koy(s,0,0);g.restore(); }
  function golgeOval(x,y,rx,ry,a) { g.globalAlpha=a;g.fillStyle='#5a3d34';g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill();g.globalAlpha=1; }
  function buhar(x,y,tm,n,boy) {
    g.lineWidth=2;g.strokeStyle='#fffaf0';
    for(let i=0;i<n;i++){const u=(tm*.38+i/n)%1,dx=Math.sin(tm*1.3+i*2)*3;g.globalAlpha=.55*Math.sin(u*Math.PI);
      g.beginPath();g.moveTo(x+i*7-7,y-boy*u);g.bezierCurveTo(x+i*7-12+dx,y-boy*u-8,x+i*7-2+dx,y-boy*u-14,x+i*7-7+dx,y-boy*u-22);g.stroke();}
    g.globalAlpha=1;
  }
  function oda1Ciz(tm) {
    for(const p of C.perde.slice(0,1))perdeCiz(p,tm);
    const l=C.lamba[0];g.save();g.translate(l.x,l.y-12);g.rotate(l.a+.02*Math.sin(tm*.9));lambaCiz();g.restore();
    C.tava.forEach((t,i)=>{golgeOval(t.x+5+t.a*30,t.y+TAVA[i].l+TAVA[i].r+6,TAVA[i].r,TAVA[i].r*.9,.07);sallananCiz(t,tavaResmi(i));});
    buhar(O1+P1.tencere[0],P1.tencere[1],tm,2,34);
  }
  function lambaCiz() {
    box(g,-8,-1,16,14,'#af8959',3);
    g.beginPath();g.moveTo(-44,42);g.bezierCurveTo(-32,18,-14,9,0,9);g.quadraticCurveTo(25,10,44,42);g.closePath();g.fillStyle='#769e91';g.fill();
    g.beginPath();g.moveTo(-30,30);g.quadraticCurveTo(-10,14,6,14);g.strokeStyle='#a8cbbf';g.lineWidth=2;g.stroke();
    oval(g,0,42,44,7,'#e9c68c');oval(g,0,43,15,5,'#fff0b7');
  }
  function perdeCiz(p,tm) {
    const [x,y,w,h]=p.p,X=p.o+x;
    curtain(g,X+5,y+5,w*.25,h*.77,1,tm,p.fl);curtain(g,X+w-5,y+5,w*.25,h*.77,-1,tm,p.fl);box(g,X-5,y+2,w+10,5,'#96785f',2);
  }
  // Küçük nota resmi (yazı değil, süs): baş, sap, bayrak
  const NOTA_RENK = ['#e48f86','#6fa898','#e8a34a'];
  function notaCiz(x,y,s,col) {
    g.fillStyle=col;g.beginPath();g.ellipse(x,y,3.4*s,2.5*s,-.4,0,TAU);g.fill();g.fillRect(x+2.3*s,y-12*s,1.5*s,12*s);
    g.beginPath();g.moveTo(x+3.8*s,y-12*s);g.quadraticCurveTo(x+9*s,y-9*s,x+6.5*s,y-4*s);g.lineWidth=1.5*s;g.strokeStyle=col;g.stroke();
  }
  // Üst dolabın i. kapağı aralanır (0..9): içinde fincanlar ve tabaklar; dokununca uzun açılır ve fincan el sallar gibi gülümser
  function kapakCiz(i,tm) {
    const du=(tm-C.kapak[i])/C.kapakSn[i];if(du<0||du>=1)return;
    const [x0,y0,uw]=PC.dolap,j=i%2,dx=OC+x0+Math.floor(i/2)*uw+6+j*54,uzun=C.kapakSn[i]>1;
    const ac=Math.sin(Math.PI*Math.min(1,du*1.15))*(uzun?1:.6);
    box(g,dx,y0+7,52,112,'#3f6b5d',3);for(let n=0;n<3;n++){oval(g,dx+26,y0+104-n*5,18,4,'#f6efe0');}box(g,dx+3,y0+56,46,4,'#2f5247');
    for(const cx of [14,38]){box(g,dx+cx-7,y0+40,14,14,'#f3d0c4',4);oval(g,dx+cx-7,y0+47,3,4,'#e3a593');}
    if(uzun&&ac>.5)yuz(dx+26,y0+26,.8,1,0,0);
    const hw=52*(1-ac*.82),hx=j?dx+52-hw:dx;face(g,'#7cc0a8',[hx,y0+7-(j?0:ac*6),hx+hw,y0+7-(j?ac*6:0),hx+hw,y0+119+(j?ac*6:0),hx,y0+119+(j?0:ac*6)]);
    box(g,hx+hw*.2,y0+20,hw*.6,86,'#a7dcc8',2);
  }
  // Duvardaki süslü tabak; koroda ya da dokununca hoplayıp sallanır
  function tabakResmi() { return sprite('tabak',64,64,32,32,c=>susluTabak(c,0,0)); }
  function canliCiz(tm) {
    const uy=uyandi(),ut=uy?tm-C.uyanT:0;
    // kepçeler: uyurken gözler kapalı ve uyku kabarcıkları; uyanınca esner; sekişte ve koroda şarkı söyler
    C.kepce.forEach((k,i)=>{
      const nefes=uy?0:.035*Math.sin(tm*1.7+i*.8);   // uyurken yavaşça nefes alır gibi sallanır
      sallananCiz(k,gerecResmi(i),nefes);
      g.save();g.translate(k.x,k.y);g.rotate(k.a+nefes);
      const fy=GEREC[i].yuz+(i===6?-1:0),ac=kis((ut-i*.1)/.45,0,1),ya=uy?Math.sin(Math.PI*kis((ut-.25-i*.12)/1.3,0,1)):0;
      const kirp=((tm+i*.77)%(3.4+i*.35))<.13?.1:1,bak=kis((P.x-k.x)/240,-1,1)*1.4,sar=k.sarki>tm;   // §14: oda içi yerel çizim ölçüsü
      const agiz=sar?.35+.4*Math.abs(Math.sin(tm*9+i*1.3)):ya;
      yuz(0,fy,i===3?.9:1.15,uy?ac*kirp:0,agiz,bak);g.restore();
      if(!uy&&i%2===0)for(let j=0;j<2;j++){const u=(tm*.42+i*.3+j*.5)%1;g.globalAlpha=.7*Math.sin(Math.PI*u);
        oval(g,k.x+10+u*14,k.y+GEREC[i].yuz-14-u*34,2.5+u*4,2.5+u*4,'#ffffff');g.globalAlpha=1;}   // uyku kabarcıkları
      if(sar){const u=(tm*1.3+i*.37)%1;g.globalAlpha=Math.sin(Math.PI*u)*.9;notaCiz(k.x+16+u*10,k.y+GEREC[i].yuz-18-u*44,.9,NOTA_RENK[i%3]);g.globalAlpha=1;}
    });
    for(let i=0;i<KAPAK_N;i++)kapakCiz(i,tm);
    PC.tabak.forEach((x,i)=>{const u=tm-C.tabak[i],hop=u>=0&&u<1.6?Math.abs(Math.sin(u*7.5))*(1-u/1.6):0;
      g.save();g.translate(OC+x,PC.tabakY-hop*9);g.rotate(hop*.18*Math.sin(u*11));koy(tabakResmi(),0,0);g.restore();});
    // saat: sarkaç, akrep/yelkovan, guguk kuşu
    const s=C.saat,sa=uy?.3*Math.sin(tm*3.2):0;
    g.save();g.translate(s.x,s.y+50);g.rotate(sa);line(g,'#8a5634',2.4,[0,0,0,62]);oval(g,0,66,8,8,'#e8b65c');oval(g,-2,64,2.5,2.5,'#fff1c4');g.restore();
    const ha=(uy?tm*.02:0)-1.2,ma=(uy?tm*.25:0)-.4;line(g,'#5a3d34',2.2,[s.x,s.y+8,s.x+Math.cos(ha)*9,s.y+8+Math.sin(ha)*9]);line(g,'#5a3d34',1.6,[s.x,s.y+8,s.x+Math.cos(ma)*14,s.y+8+Math.sin(ma)*14]);
    const ku=tm-s.kukT;
    if(ku>=0&&ku<1.6){const cik=Math.min(1,ku/.22,(1.6-ku)/.22),bob=Math.abs(Math.sin(ku*7))*2;
      box(g,s.x-8,s.y-30,16,16,'#3e2416',3);g.save();g.translate(s.x,s.y-22+(1-cik)*4);g.scale(.5+.5*cik,.5+.5*cik);
      oval(g,0,-bob,8,6.5,'#f3d36a');oval(g,4,-4-bob,4.5,4.5,'#f3d36a');oval(g,5.5,-5-bob,1.1,1.2,'#3e2c22');face(g,'#e8834a',[8,-5-bob,12+bob*.6,-3.5-bob,8,-2.5-bob]);oval(g,-5,-bob,4,2.6,'#e2b347');g.restore();}
  }
  // Uyuyan mutfağın loş örtüsü (duvar ya da zemin); uyanınca karanlık sağa çekilir, önünde sıcak bir ışık kenarı yürür
  function uykuOrtusu(tm,zem) {
    if(!C||!gorunur(OC,CANLI_W))return;
    let x0=OC;const x1=OC+CANLI_W;
    if(uyandi()){const u=(tm-C.uyanT)/UYANIS_SN;if(u<0||u>=1)return;x0=OC+CANLI_W*u*u*(3-2*u);}
    const y0=zem?FLOOR:UST,h=zem?ZEMIN_H:FLOOR-UST;
    g.globalAlpha=UYKU_A;g.fillStyle=UYKU_RENK;g.fillRect(x0,y0,x1-x0,h);
    if(x0>OC){g.fillStyle='#fff3c4';g.globalAlpha=.2;g.fillRect(x0-50,y0,50,h);g.globalAlpha=.1;g.fillRect(x0-120,y0,70,h);}
    g.globalAlpha=1;
  }
  // Odalar arası eşik tahtası (yerde, kapı boşluğunun önünden derine doğru)
  function esikCiz(bx) {
    const a=ESIK_YARI,b=a+24,y1=FLOOR+ZEMIN_H;
    face(g,'#a57653',[bx-a,FLOOR,bx+a,FLOOR,bx+b,y1,bx-b,y1]);face(g,'#c08e66',[bx-a+5,FLOOR+4,bx+a-5,FLOOR+4,bx+b-8,y1,bx-b+8,y1]);
    for(const u of [-.34,.34]){g.beginPath();g.moveTo(bx+a*u,FLOOR+4);g.lineTo(bx+b*u,y1);stroke(g,'#9a6c4c66',1.6);}
    box(g,bx-a-2,FLOOR,a*2+4,4,'#e8bf90',2);
  }
  const SINIRLAR = [[OC,false],[O2,false],[OT,true]];   // [sınır x, dışarı mı]
  function oda2Ciz(tm) {
    perdeCiz(C.perde[1],tm);
    const l=C.lamba[1];g.save();g.translate(l.x,l.y-12);g.rotate(l.a+.02*Math.sin(tm*.8+1));lambaCiz();g.restore();
    buhar(O2+P2.ekmek[0]+70,P2.ekmek[1]+44,tm,3,26);
  }
  function terasCiz(tm) {
    millWheel(g,OT+755,660*ridge(755/TERRACE_WIDTH,2)-39,C.degirmen);
    for(const [x,y] of [[2530,276],[2557,265],[2585,280]]){const X=MX(x),xx=X+Math.sin(tm*.17+X)*18,yy=y+Math.cos(tm*.32+X)*3;
      g.beginPath();g.moveTo(xx-6,yy+1);g.quadraticCurveTo(xx-3,yy-3+Math.sin(tm*4+X)*2,xx,yy+1);g.quadraticCurveTo(xx+3,yy-3+Math.sin(tm*4+X)*2,xx+6,yy);stroke(g,'#688e90',1.4);}
    // bayraklar (tentenin altında, iki direk arası)
    const bx0=OT+PT.direk[1]+12,bx1=OT+PT.direk[2]-12,n=13,renk=['#e9a0a0','#f3d27a','#9fd0c0','#b9a7e0','#f5b98a'];
    g.beginPath();for(let i=0;i<=20;i++){const u=i/20,x=bx0+(bx1-bx0)*u,y=246+Math.sin(u*Math.PI)*22;if(i)g.lineTo(x,y);else g.moveTo(x,y);}stroke(g,'#a07a5c',1.4);
    for(let i=0;i<n;i++){const u=(i+.5)/n,x=bx0+(bx1-bx0)*u,y=246+Math.sin(u*Math.PI)*22,a=.1*Math.sin(tm*2.1+i*.9)+C.bayrak*.5*Math.sin(tm*9+i);
      g.save();g.translate(x,y);g.rotate(a);face(g,renk[i%5],[-9,0,9,0,0,20]);face(g,'#ffffff44',[-6,1,0,1,-1,10]);g.restore();}
    // sehpadaki kahvaltı ve çay bardakları
    if(C.sehpaT!==null){const sx=OT+PT.sehpa,sy=PT.sehpaY,al=kis((tm-C.sehpaT)/.5,0,1);g.globalAlpha=al;koy(tepsiResmi(),sx,sy);
      if(!MR.bardakGizle){const cu=tm-C.cinT,w=cu<.7?.3*Math.sin(cu*22)*(1-cu/.7):0;
        for(const [dx,s] of [[-40,1],[38,-1]]){g.save();g.translate(sx+dx,sy-1);g.rotate(w*s);cay(g,0,0,.62);g.restore();}
        buhar(sx-40,sy-18,tm,1,22);
        if(cu<1.2){const u=cu/1.2;g.globalAlpha=al*Math.sin(Math.PI*u)*.85;kalpYol(g,sx,sy-30-u*40,6+u*3);g.fillStyle='#f29a9a';g.fill();}}
      g.globalAlpha=1;}
    // serçe (finalde hayvanları MUTFAK çizer)
    if(!(window.MutfakAile16&&MutfakAile16.final)){const sr=C.serce,u=sr.hop>0?kis((tm-sr.t)/.42,0,1):0,ci=tm-sr.cik;
      g.save();g.translate(sr.x,PT.korkuluk-Math.sin(Math.PI*u)*22-(ci<.3?Math.sin(ci/.3*Math.PI)*6:0));
      if((sr.hop>0&&sr.x1<sr.x0))g.scale(-1,1);koy(serceResmi(),0,0);g.restore();}
  }

  // ════════════ arka / zemin / ön ════════════
  let V0 = 0, V1 = 0;   // bu karede görünen dünya aralığı (büyüme ölçeği hesaba katılmış)
  const MR = {};
  function world() { g.setTransform(S,0,0,S,-cam.x*S,-cam.y*S); }
  // Büyüme geçişi (§9, DEV yazar): MT16_GECIS null → 1; değilse ölçek 1,25 − 0,25·k, (x, 720) çevresinde
  function gecis() {
    const G=window.MT16_GECIS;let k=1,gx=O1;
    if(G){k=1.25-.25*kis(+G.k||0,0,1);if(Number.isFinite(G.x))gx=G.x;}
    if(k!==1){g.translate(gx,FLOOR);g.scale(k,k);g.translate(-gx,-FLOOR);V0=gx+(cam.x-gx)/k;V1=gx+(cam.x+VW-gx)/k;}
    else{V0=cam.x;V1=cam.x+VW;}
  }
  const gorunur = (x,w) => x+w>=V0-2 && x<=V1+2;
  function bosRenk() { const o=cam.x+VW*.5;for(const r of ODALAR)if(o<r.x+r.w)return r.renk;return ODALAR[3].renk; }
  function arka(tm) {
    g.save();g.setTransform(1,0,0,1,0,0);box(g,0,0,cv.width,cv.height,bosRenk());world();gecis();
    isit();
    ODALAR.forEach((o,i)=>{if(gorunur(o.x,o.w))g.drawImage(hazir(i,false),o.x,UST,o.w,FLOOR-UST);});
    if(B16){
      try{
        canliAdim(tm);
        if(gorunur(O1,SPAN))oda1Ciz(tm);
        if(gorunur(OC,CANLI_W)){canliCiz(tm);uykuOrtusu(tm,false);}
        if(gorunur(O2,SPAN))oda2Ciz(tm);
        if(gorunur(OT,TERRACE_WIDTH))terasCiz(tm);
        for(const [bx,isikli] of SINIRLAR)if(gorunur(bx-GECIT_YARI-4,GECIT_YARI*2+8))koy(gecitResmi(isikli),bx,0);
      }catch(e){hata('canli',e);}
    }
    g.restore();
  }
  function zemin(tm) {
    g.save();world();gecis();box(g,V0-20,FLOOR,V1-V0+40,Math.max(320,cv.height/S+40),'#ad8a70');
    ODALAR.forEach((o,i)=>{if(gorunur(o.x,o.w))g.drawImage(hazir(i,true),o.x,FLOOR,o.w,ZEMIN_H);});
    if(B16){uykuOrtusu(Number.isFinite(tm)?tm:simdi(),true);for(const [bx] of SINIRLAR)if(gorunur(bx-ESIK_YARI-30,ESIK_YARI*2+60))esikCiz(bx);}
    box(g,V0-20,FLOOR,V1-V0+40,2.5,'#fff3d6b0');
    g.restore();
  }
  function on(tm) {
    // pencere ışığındaki ince toz zerreleri (çocukların başının üstünde)
    g.save();world();gecis();
    for(const x of [O1+500,OC+PC.pencere[0]-120,O2+P2.pencere[0]+150])if(gorunur(x-104,208))for(let i=0;i<5;i++){
      const u=(tm*.055+i*.183)%1,xx=x-70+32*i+Math.sin(tm*.5+i)*4;
      g.globalAlpha=.52*Math.sin(Math.PI*u);oval(g,xx,435-72*u,1.5,1.5,'#fff9d0');
    }
    g.globalAlpha=1;g.restore();
  }

  // ════════════ dokununca (yutmaz; bolum16 yönlendiricisi en sonda çağırır) ════════════
  function dokun(x,y) {
    if(!B16||!C)return false;
    const tm=simdi(),ic=(x0,y0,x1,y1)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;
    let ad=null;
    C.tava.forEach((t,i)=>{if(!ad&&ic(t.x-TAVA[i].r-6,t.y,t.x+TAVA[i].r+6,t.y+TAVA[i].l+TAVA[i].r*2+6)){t.v+=2.4*(x<t.x?1:-1);sfx('ting');ad='tava';}});
    for(const l of C.lamba)if(!ad&&ic(l.x-46,l.y-14,l.x+46,l.y+44)){l.v+=1.6;ad='lamba';}
    for(const p of C.perde)if(!ad&&ic(p.o+p.p[0],p.p[1],p.o+p.p[0]+p.p[2],p.p[1]+p.p[3])){p.fl=1;sfx('hisir');ad='perde';}
    C.kepce.forEach((k,i)=>{if(!ad&&ic(k.x-22,k.y,k.x+22,k.y+GEREC[i].l+10)){C.kepce.forEach((q,j)=>{q.dalga=tm+Math.abs(j-i)*.09;});
      if(uyandi())k.sarki=tm+.9;sfx('tingir');ad='kepce';}});
    const s=C.saat;if(!ad&&ic(s.x-46,s.y-72,s.x+46,s.y+120)){if(tm-s.kukT>1.7){s.kukT=tm;s.son=tm;sfx('guguk');}ad='saat';}
    const [dx0,dy0,uw,n]=PC.dolap;
    if(!ad&&ic(OC+dx0,dy0,OC+dx0+uw*n,dy0+120)){const k=kis(Math.floor((x-OC-dx0)/uw),0,n-1),j=(x-OC-dx0-k*uw)>uw/2?1:0,i=k*2+j;
      if(tm-C.kapak[i]>=C.kapakSn[i]){C.kapak[i]=tm;C.kapakSn[i]=1.4;sfx('tingir');}ad='dolap';}
    PC.tabak.forEach((px,i)=>{if(!ad&&ic(OC+px-30,PC.tabakY-30,OC+px+30,PC.tabakY+30)){if(tm-C.tabak[i]>.6){C.tabak[i]=tm;sfx('cin');}ad='tabak';}});
    const [ex,ey]=P2.ekmek;if(!ad&&ic(O2+ex,ey,O2+ex+170,ey+232)){fxCagir('pof',x,y,'un',6);sfx('pof');ad='ekmek';}
    if(!ad&&ic(O2+PISI_Y-170,UST,O2+PISI_Y+170,336)){fxCagir('pof',x,330,'pof',5);sfx('tis');ad='davlumbaz';}
    if(!ad&&ic(OT+PT.direk[1],232,OT+PT.direk[2],292)){C.bayrak=1;sfx('hisir');ad='bayrak';}
    if(!ad&&C.sehpaT!==null&&ic(OT+PT.sehpa-58,PT.sehpaY-34,OT+PT.sehpa+58,PT.sehpaY+10)){MR.cin();ad='bardak';}
    const sr=C.serce;if(!ad&&!(window.MutfakAile16&&MutfakAile16.final)&&ic(sr.x-22,PT.korkuluk-34,sr.x+22,PT.korkuluk+4)){sr.cik=tm;sfx('cik');fxCagir('nota',sr.x,PT.korkuluk-36,1);ad='serce';}
    const dy=660*ridge(755/TERRACE_WIDTH,2)-39;if(!ad&&ic(OT+700,dy-55,OT+810,dy+55)){C.hiz=2.5;sfx('vuu');ad='degirmen';}
    if(!ad)for(const [px,py] of [[O1+408,471],[O2+P2.pencere[0]+34,P2.pencere[1]+P2.pencere[3]-4],[OT+250,577],[OT+PT.direk[1]-50,577]])
      if(ic(px-32,py-62,px+32,py+16)){fxCagir('pof',px,py-40,'yaprak',5);sfx('hisir');ad='bitki';break;}
    if(ad&&typeof OLAY!=='undefined')OLAY.emit('mt16Dokun',{ad:'sahne_'+ad});
    return false;
  }
  MR.cin = function () { if(!B16)return; if(!C)canliKur(); C.cinT=simdi(); sfx('cin'); };

  // ════════════ her bölümde: kavanoz, ikon, sabah, hediye, canli, seçim geçişi ════════════
  function kavanoz(c,w,h) {
    if(!c||w<=0||h<=0)return;c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.scale(w/130,h/130);
    box(c,0,0,130,130,'#f4dab3');windowBox(c,11,6,74,77,.85);c.save();c.translate(8,0);curtain(c,5,10,17,49,1,0);c.restore();
    line(c,'#87674f',2,[104,0,104,14]);oval(c,104,24,10,10,'#cd8963');oval(c,104,24,7.5,7.5,'#b97153');
    box(c,0,76,130,54,'#e8c9a4');box(c,0,82,130,48,'#eba794');
    for(let i=0;i<130;i+=19)box(c,i,82,7,48,'#fff3d738');for(let i=84;i<130;i+=14)box(c,0,i,130,4,'#fff3d747');
    vessel(c,107,77,.69,'#82a99c','#f8d9a4','jug');pisiTabagi(c,49,102,1.15,'cicek','recel');cay(c,94,103,.81);c.restore();
  }
  function ikon(c,r) {
    if(!c||r<=0)return;c.save();c.scale(r/35,r/35);
    oval(c,0,13,29,8,'#9a7360');oval(c,0,11,29,7,'#ffedc6');oval(c,0,10,23,5,'#75a39a');
    loaf(c,-3,4,.67);c.beginPath();c.moveTo(0,-10);c.bezierCurveTo(10,-17,-6,-15,2,-23);stroke(c,'#fff0cf',2.8);c.restore();
  }
  let SABAH = null;   // sabah penceresindeki tepeler (bir kez çizilir)
  function sabah(tm,a) {
    if(!(a>.01)||typeof shOdaT!=='function'||typeof shPencereYol!=='function')return;
    const c=g,p=SH_PEN,w=p.x1-p.x0+2,h=p.alt-p.ust+2;
    if(!SABAH||SABAH.w!==w||SABAH.h!==h){const k=Math.max(4,Math.min(48,1200/Math.max(w,h))),el=document.createElement('canvas');
      el.width=Math.ceil(w*k);el.height=Math.ceil(h*k);const x=el.getContext('2d');x.scale(k,k);x.lineJoin=x.lineCap='round';hills(x,0,0,w,h);SABAH={el,w,h};}
    c.save();shOdaT();shPencereYol(c,0);c.clip();c.globalAlpha*=a;c.drawImage(SABAH.el,p.x0-1,p.ust-1,w,h);
    const xx=p.x0+4;face(c,'#edd4b0',[xx,49,xx+2,36,xx+5,36,xx+7,49]);face(c,'#ba8e70',[xx+1,36,xx+3.5,32,xx+6,36]);
    local(c,xx+3.5,36,.09,()=>millWheel(c,0,0,tm*.10));c.restore();
    c.save();shOdaT();c.globalAlpha*=a;box(c,(p.x0+p.x1)*.5-.6,p.ust,1.2,p.alt-p.ust,SH_SABAH.frame);box(c,p.x0,31,p.x1-p.x0,1.2,SH_SABAH.frame);c.restore();
  }
  function patik(c,x,y,a) {   // örgü patik (yandan): ribanalı konç, ponpon
    c.save();c.translate(x,y);c.rotate(a);
    oval(c,0,1,15,6,'#d98aa3');oval(c,-1,0,14,5.4,'#f3a6c0');box(c,-14,-14,12,14,'#f3a6c0',4);
    for(let i=0;i<4;i++)line(c,'#e58fae',1.4,[-12+i*3,-13,-12+i*3,-2]);box(c,-15,-16,14,4,'#fbd3e0',2);
    for(let i=0;i<3;i++)line(c,'#fbd3e0',1,[-2+i*4,-3,1+i*4,3]);oval(c,-4,-18,3.4,3.4,'#fff1f5');c.restore();
  }
  function hediye(tm,a,u) {
    if(!(a>.01&&u>0)||typeof shOdaT!=='function')return;
    const c=g,table=-(W/2+(sh.oxp||0))/sh.k0 < -57.5;
    c.save();shOdaT();c.globalAlpha*=a*u;c.translate(table?-58.5:-36.8,table?SH_KOMODIN.ust-.15:36.9);
    c.scale(.12,.12);face(c,'#c97368',[-42,-3,36,-3,43,6,-41,6]);
    for(let i=-34;i<=30;i+=12)box(c,i,-3,4,9,'#efc49e');
    const d=window.MutfakOyun16&&MutfakOyun16.durum,v=typeof V16!=='undefined'?V16:null;
    const kalip=(v&&v.kalip)||(d&&d.kalip),imza=(v&&v.secilenKatik)||(d&&d.imza);
    pisiTabagi(c,-9,-2,.78,kalip,imza);cay(c,19,-4,.75);
    if(v&&v.patik){patik(c,-40,-4,-.08);patik(c,-29,-2,.06);}
    c.restore();
  }
  function canli(ox,oy,w,h,tm,a,hov) {
    if(!(w>0&&h>0&&a>0))return;
    g.save();g.translate(ox,oy);g.scale(w/130,h/130);g.lineCap='round';
    const base=g.globalAlpha*a;
    for(let i=0;i<2;i++){const u=(tm*.41+i*.5)%1,dx=Math.sin(tm*1.4+i)*1.1;
      g.globalAlpha=base*(.64+.18*(hov||0))*Math.sin(u*Math.PI);
      g.beginPath();g.moveTo(93+i*2,81-12*u);g.bezierCurveTo(88+dx+i*2,76-13*u,99+dx,74-13*u,93+dx+i*2,68-13*u);stroke(g,'#fffae2',1.8);}
    g.restore();
  }
  if(typeof SH_BALON_RENK!=='undefined')SH_BALON_RENK.mutfak='#efb182';
  if(typeof SH_ONBELLEK!=='undefined'&&!SH_ONBELLEK.includes('mutfak'))SH_ONBELLEK.push('mutfak');
  // Seçim ekranı geçişi: 1. oda doğrudan geçiş tuvaline çizilir (önbellek tutulmaz)
  if(typeof SH_KUR!=='undefined')SH_KUR.mutfak=()=>{
    const A={c:null,W,H,adim:[()=>{
      A.c=shTuval();const c=A.c.getContext('2d'),k=Math.max(W/SPAN,H/(FLOOR+65));c.lineJoin=c.lineCap='round';
      c.save();c.translate((W-SPAN*k)/2,(H-(FLOOR+65)*k)/2);c.scale(k,k);
      for(const f of ODALAR[0].adim){c.save();f(c);c.restore();}
      c.translate(0,FLOOR);c.beginPath();c.rect(0,0,SPAN,ZEMIN_H);c.clip();z1(c);c.restore();
    }]};return A;
  };
  Object.assign(MR,{arka,zemin,on,kavanoz,ikon,sabah,hediye,canli,dokun,isit,bardakGizle:false,
    koro: buyukKoro,   // SALON da çağırabilir (OLAY 'mt16Koro' ile aynı)
    teras: XM ? {sedirX:OT+PT.sedir, sedirEn:PT.sedirEn, oturakY:PT.oturak, minderX:OT+PT.minder, sehpaX:OT+PT.sehpa, sehpaY:PT.sehpaY,
      sehpaEn:PT.sehpaEn, korkulukY:PT.korkuluk, bosX0:OT+PT.sehpa+60, bosX1:OT+TERRACE_WIDTH} : null});
  Object.defineProperty(MR,'uyandi',{get:uyandi,enumerable:true});   // canlanan mutfak uyandı mı (salt okunur)
  window.MutfakResim16 = MR;
  if(B16){
    // Mutfak henüz görünmezken (salonun sonu) odaları önceden ısıt; görününce arka() kendisi ısıtır
    if(typeof MUTFAK16.sonra==='function')MUTFAK16.sonra(()=>{ if(typeof cam!=='undefined'&&cam.x+VW<O1&&cam.x+VW>O1-ISIT_ONDE)isit(); });
    if(typeof OLAY!=='undefined'&&OLAY.on){
      OLAY.on('mt16Uyan',()=>{ if(!C)canliKur(); uyanBasla(simdi()); });
      OLAY.on('mt16Zipla',()=>{ try{koroVur();}catch(e){hata('koro',e);} });
      OLAY.on('mt16Koro',()=>{ try{buyukKoro();}catch(e){hata('koro',e);} });
    }
  }
})();
