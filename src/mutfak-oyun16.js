/* Feza'nın mutfağı. Dünya koordinatları, üç gerçek tezgâh ve yazısız mutfak oyuncakları. */
'use strict';
(() => {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16) return;
  const TAU = Math.PI*2;
  const isler = ['kofte','pisi','sofra'], yerler = [840,1820,2750], zemin = 720;
  const koyu = '#694756', ahsap = '#bb795e', cini = '#397786', un = '#ffebba';
  const oturanlar = [-86,0,86];
  const kahvaltiliklar = ['recel','zeytin','peynir'];
  const hedefler = isler.map((tip,i)=>({tip,x:yerler[i],y:zemin-124}));
  const aileHedefi = {tip:'aile',x:3200,y:zemin-75};
  let s, zaman, parmak, gecis, parilti, tasima, ipucuBekle;

  function kur() {
    s = {kofte:0,yogurma:0,pisi:0,acma:0,kalip:null,sofra:0,tabaklar:[false,false,false],imza:null,sonTabak:-1,pisiyor:false,tamam:false};
    zaman=0; parmak=null; gecis=0; parilti=null;tasima=null;ipucuBekle=0;
  }
  function etkin() {return s.kofte<3 ? 0 : s.pisi<2 ? 1 : 2;}
  function yakinda(i,mesafe=265) {return Math.abs(P.x-yerler[i])<=mesafe && Math.abs(P.y-zemin)<220;}
  function haber(i,adim,bitti) {
    const olay={tur:isler[i],adim,bitti:!!bitti};
    if(i===2 && bitti)Object.assign(olay,{imza:s.imza,kalip:s.kalip,sonTabak:s.sonTabak});
    OLAY.emit('mutfakIs16',olay);
  }
  function puf(x,y,renk) {parilti={x,y,renk,t:0};}
  function sinir(n,a,b){return Math.max(a,Math.min(b,n));}
  function oval(x,y,rx,ry,renk,kenar,kal=2) {
    g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);
    if(renk){g.fillStyle=renk;g.fill();}if(kenar){g.strokeStyle=kenar;g.lineWidth=kal;g.stroke();}
  }
  function yol(d,renk,kenar,kal=2) {
    let p=yollar.get(d);if(!p){p=new Path2D(d);yollar.set(d,p);}
    if(renk){g.fillStyle=renk;g.fill(p);}if(kenar){g.strokeStyle=kenar;g.lineWidth=kal;g.stroke(p);}
  }
  const yollar=new Map();
  function cizgi(x1,y1,x2,y2,renk,kal) {
    g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=renk;g.lineWidth=kal;g.stroke();
  }
  function yildiz(x,y,r,renk) {
    g.save();g.translate(x,y);g.scale(r,r);yol('M0 -1 Q.12 -.15 .86 0 Q.16 .08 0 1 Q-.14 .12 -.86 0 Q-.12 -.14 0 -1Z',renk);g.restore();
  }
  function cicek(x,y,r,renk,kenar) {
    g.beginPath();
    for(let j=0;j<=48;j++){
      const a=j/48*TAU,rr=r*(.81+.19*Math.cos(6*a));
      if(j===0)g.moveTo(x+rr,y);else g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.77);
    }
    g.closePath();if(renk){g.fillStyle=renk;g.fill();}if(kenar){g.strokeStyle=kenar;g.lineWidth=2;g.stroke();}
  }
  function somun(x,y,r,olgun) {
    oval(x,y+1,r,r*.7,olgun?'#984b3b':'#be6a60','#75434b',1.7);
    oval(x-r*.09,y-r*.14,r*.81,r*.46,olgun?'#c77b50':'#da9381');
    for(let j=0;j<4;j++){const a=j*2.36+.4;oval(x+Math.cos(a)*r*.46,y+Math.sin(a)*r*.3,r*.09,r*.064,j%2?'#787c51':'#975a4c');}
  }
  function pisi(x,y,r,tur,pismis) {
    const edge=pismis?'#b96d38':'#c19463', ren=pismis?'#eeb35f':'#f7d79d';
    if(tur==='cicek'){
      cicek(x,y,r,ren,edge);oval(x,y,r*.23,r*.16,pismis?'#df9345':'#efd091');
    }else{
      g.save();g.translate(x,y);g.scale(1,.72);
      g.beginPath();g.arc(0,0,r,0,TAU);g.moveTo(r*.38,0);g.arc(0,0,r*.38,0,TAU,true);
      g.fillStyle=ren;g.fill('evenodd');g.strokeStyle=edge;g.lineWidth=2;g.stroke();g.restore();
    }
    for(let j=0;j<5;j++){const a=j/5*TAU+.2;oval(x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.46,1.7,.9,pismis?'#fcdb91':'#fff1c4');}
  }
  function tabak(x,y,r,bos) {
    oval(x,y+2,r,r*.34,'#afc3bf','#787b80',1.2);
    oval(x,y,r,r*.33,'#fbf0d5',cini,2);oval(x,y,r*.78,r*.23,null,'#72b3ae',1);
    for(let j=0;j<7;j++){const a=Math.PI*(.1+j*.135);oval(x+Math.cos(a)*r*.88,y+Math.sin(a)*r*.26,1.7,1,'#558eaa');}
    if(bos){g.save();g.globalAlpha=.35;oval(x,y,r*.38,r*.12,'#b9c5b5');g.restore();}
  }
  function tezgah(i) {
    const sofra=i===2;
    oval(0,-3,sofra?146:139,10,'rgba(84,54,68,.16)');
    yol('M-118 -73 L-104 -73 -107 -3 Q-110 1 -118 -2Z',ahsap,koyu);
    yol('M103 -73 L117 -73 120 -3 Q115 1 107 -3Z',ahsap,koyu);
    yol('M-138 -83 Q-139 -89 -125 -91 L123 -91 Q138 -90 140 -83 L138 -66 Q0 -59 -138 -67Z',sofra?'#df9094':'#c98a68',koyu,2.5);
    yol('M-138 -83 Q-135 -99 -111 -101 L113 -101 Q135 -99 140 -83 Q3 -74 -138 -83Z',sofra?'#f8d4bd':'#f0c49b',sofra?'#c98d88':'#ad785a',1.8);
    if(sofra){
      yol('M-140 -83 Q0 -74 140 -83 L137 -56 Q122 -50 110 -56 Q95 -46 82 -54 Q67 -44 53 -53 Q38 -44 24 -52 Q9 -41 -5 -51 Q-20 -42 -34 -52 Q-49 -44 -62 -53 Q-76 -45 -89 -54 Q-104 -47 -117 -55 Q-132 -50 -138 -56Z','#d8848d','#b26c78',1.5);
      for(let j=-6;j<=6;j++)yildiz(j*20,-65+Math.cos(j*.45)*2,3.6,'#ffe6c7');
    }else{
      cizgi(-108,-64,105,-64,'#a77257',2);
      for(const x of [-111,112]){oval(x,-72,2,2,'#83564d');}
    }
  }
  function kase(x,y,r) {
    g.save();g.translate(x,y);g.scale(r/36,r/36);
    yol('M-36 0 Q-32 24 -18 28 Q0 34 18 27 Q32 21 36 0Z','#6dadb3','#416775',2.4);
    oval(0,0,36,9,'#d3dad0','#427787',2);oval(0,0,30,5.6,'#896057');
    for(let j=-2;j<=2;j++)yildiz(j*11,13+2*Math.cos(j),3.2,'#f6e3b4');
    g.restore();
  }
  function tava(x,y,aktif) {
    g.save();g.translate(x,y);
    yol('M20 -3 Q32 -9 48 -17 Q54 -20 56 -16 Q57 -13 51 -9 L25 3Z','#765956',koyu);
    oval(0,1,31,9,'#67545b',koyu,2);oval(0,-1,28,6.8,aktif?'#d69b55':'#92817a');
    g.restore();
  }
  function buhar(x,y,t) {
    g.save();g.lineCap='round';
    for(let j=0;j<3;j++){
      const u=(t*.7+j*.33)%1,xx=x+(j-1)*9;
      g.globalAlpha=.7*Math.sin(Math.PI*u);g.strokeStyle='#fcf0d6';g.lineWidth=2.2;
      g.beginPath();g.moveTo(xx,y-3-u*32);g.bezierCurveTo(xx+7,y-u*32-7,xx-6,y-u*32-10,xx+2,y-u*32-16);g.stroke();
    }g.restore();
  }
  function birakIsi(i,n,yerX,yerY) {
    gecis=.36;puf(yerX,yerY,i===0?'#f2ba83':i===1?'#ffdf8f':'#a1ded1');
    haber(i,n,i===0?n===3:i===1?n===2:n===3);
  }
  function yogur(miktar) {
    if(s.kofte>=3||gecis>0)return;
    s.yogurma=Math.min(1,s.yogurma+miktar);
    if(s.yogurma<.995){
      puf(yerler[0]-52,zemin-115,'#f7c7a9');
      if(window.MZ16)MZ16.dokun('hamur',s.kofte);
      return;
    }
    s.yogurma=0;s.kofte++;
    tasima={tur:0,i:s.kofte-1,t:0};
    birakIsi(0,s.kofte,yerler[0]+32+(s.kofte-1)*24,zemin-109);
  }
  function ac(miktar) {
    if(s.pisi>0||s.acma>=1||gecis>0)return;
    s.acma=Math.min(1,s.acma+miktar);
    if(s.acma>.995){s.acma=1;s.pisi=1;birakIsi(1,1,yerler[1]-32,zemin-109);}
    else{
      puf(yerler[1]-50,zemin-115,'#ffe4b4');
      if(window.MZ16)MZ16.dokun('hamur',0);
    }
  }
  function kalipSec(kalip) {
    if(s.pisi!==1||s.pisiyor||gecis>0)return;
    s.kalip=kalip;s.pisiyor=true;s.tavaT=0;puf(yerler[1]+50,zemin-109,'#ffdfa5');
    OLAY.emit('mutfakIs16',{tur:'pisi',adim:1,pisir:true,bitti:false});
  }
  function servis(i,imza,kaynak) {
    if(gecis>0||i<0||i>=oturanlar.length||s.tabaklar[i]||s.tamam)return;
    if(kaynak)tasima={tur:2,i,t:0,kaynak,imza};
    s.tabaklar[i]=true;s.sofra++;
    if(s.sofra===3){s.imza=imza||kahvaltiliklar[i];s.sonTabak=i;s.tamam=true;}
    birakIsi(2,s.sofra,yerler[2]+oturanlar[i],zemin-113);
  }
  function adim(dt) {
    if(!Number.isFinite(dt)||dt<=0)return;
    dt=Math.min(dt,.1);zaman+=dt;gecis=Math.max(0,gecis-dt);
    if(parilti && (parilti.t+=dt)>.7)parilti=null;
    if(tasima && (tasima.t+=dt)>.41)tasima=null;
    if(parmak || s.pisiyor || !yakinda(etkin()) || Math.abs(P.vx)>30)ipucuBekle=0;
    else ipucuBekle+=dt;
    if(s.pisiyor && (s.tavaT+=dt)>1.45){
      s.pisiyor=false;s.pisi=2;birakIsi(1,2,yerler[1]+50,zemin-110);
    }
  }
  function kofteTezgahi() {
    const u=Math.min(1,s.yogurma+(parmak?.i===0 ? parmak.birikim : 0)), x=-61,y=-118;
    kase(x,y,38);
    if(s.kofte<3){
      somun(x,y-2-6*u,15+u*6,false);
      if(u<.9){somun(x-(20-12*u),y-3,8*(1-u)+3,false);somun(x+(20-12*u),y-4,8*(1-u)+3,false);}
    }
    tabak(57,-94,52);
    for(let j=0;j<3;j++){
      const xx=32+j*24, yy=-99+(j===1?-4:0);
      if(j<s.kofte && (tasima?.tur!==0||tasima.i!==j))somun(xx,yy,13,true);
      else oval(xx,yy+2,10,4,null,'#c59d87',1.3);
    }
    if(tasima?.tur===0){
      const u=sinir(tasima.t/.41,0,1);
      const xx=x+(32+tasima.i*24-x)*u, yy=y+19*u-Math.sin(u*Math.PI)*40;
      somun(xx,yy,16-3*u,u>.7);
    }
  }
  function hamurTezgahi(t) {
    oval(-49,-95,70,13,'#e3b68a','#a77b5d',1.6);
    for(let j=0;j<12;j++){const a=j*2.399;oval(-50+Math.cos(a)*58,-97+Math.sin(a)*9,1.8,.9,'#fff1cb');}
    if(s.pisi<2&&!s.pisiyor){
      const duz=!!parmak && parmak.i===1 && parmak.birikim!==undefined;
      const oran=Math.min(1,s.acma+(duz?parmak.birikim:0));
      oval(-50,-105,22+23*oran,17-8*oran,un,'#be9567',1.8);
      const px=-56+(duz?Math.sin(oran*19)*17:0),py=-124+oran*8;
      g.save();g.translate(px,py);g.rotate(-.19);
      cizgi(-38,0,38,0,'#9d6554',7);cizgi(-23,0,23,0,'#a7644c',17);cizgi(-23,-1,23,-1,'#e4a76a',12);cizgi(-18,-4,17,-4,'#f6c897',2);g.restore();
    }
    tava(65,-98,s.pisiyor);
    if(s.pisiyor||s.pisi===2){
      const u=s.pisiyor?s.tavaT/1.45:1, tavaya=sinir(u/.27,0,1);
      const yy=-99-Math.sin(Math.PI*tavaya)*27-(s.pisiyor&&u>.4?Math.sin((u-.4)/.6*Math.PI)*14:0);
      const xx=-50+115*tavaya;
      g.save();g.translate(xx,yy);
      if(u>.4 && u<.89)g.scale(1,.38+.62*Math.abs(Math.cos((u-.4)/.49*Math.PI)));
      pisi(0,0,20,s.kalip,u>.56);g.restore();
      if(s.pisiyor){
        buhar(65,-118,t);
        g.save();g.translate(82,-105);g.rotate(-.25-.48*Math.sin(u*Math.PI));
        cizgi(0,0,30,-12,'#915e49',5);oval(-3,0,8,3.3,'#dfaf75','#91694e',1.4);g.restore();
      }
    }
    if(s.pisi===1 && !s.pisiyor){
      for(let i=0;i<2;i++){
        const x=-82+i*61,y=-162;
        oval(x,y,24,22,'#fff3d8','#b48c72',1.8);pisi(x,y,15,i?'cicek':'halka',false);
      }
    }
  }
  function katik(x,y,tur,olcek) {
    g.save();g.translate(x,y);g.scale(olcek,olcek);
    if(tur==='recel'){
      oval(0,0,12,7,'#bf4857','#94394c',1.4);
      oval(-3,-2,5,3,'#e77378');
      for(const a of [-1.1,.8,2.5])oval(Math.cos(a)*7,Math.sin(a)*3,.9,.7,'#f8c28c');
      yol('M-4 -5 Q-4 -12 0 -9 L1 -14 Q5 -13 3 -8 Q9 -11 8 -7 L2 -3Z','#80a36d');
    }else if(tur==='zeytin'){
      for(const [xx,yy] of [[-5,0],[6,-2],[3,3]]){
        oval(xx,yy,5.5,4.2,'#4f4655','#403b42',1.25);oval(xx-2,yy-1,1.8,.9,'#aaa0a1');
      }
      yol('M1 -4 Q5 -15 14 -11 Q8 -4 1 -4Z','#82996b');
    }else{
      yol('M-12 2 L-7 -6 11 -9 13 0 -1 7Z','#fff0bf','#c39266',1.5);
      yol('M-12 2 L-1 2 11 -9 -7 -6Z','#fff8d9');cizgi(-1,2,-1,6,'#bc9169',1);
      oval(5,0,1.7,1.1,'#d5b183');
    }
    g.restore();
  }
  function sofra(t) {
    for(let i=0;i<3;i++){
      const x=oturanlar[i], y=-98;
      tabak(x,y,35,!s.tabaklar[i]);
      if(s.tabaklar[i] && !(tasima?.tur===2 && tasima.i===i)){
        pisi(x-7,y-3,13,s.kalip||'halka',true);somun(x+11,y,8,true);
        oval(x+8,y-7,4,3,'#e87663');oval(x+5,y-8,3,1.2,'#80a45f');
        if(i===s.sonTabak)katik(x-15,y+2,s.imza,.7);
      }
    }
    if(tasima?.tur===2){
      const u=sinir(tasima.t/.41,0,1),k=tasima.kaynak;
      const x=k.x+(oturanlar[tasima.i]-k.x)*u,y=k.y+(-98-k.y)*u-26*Math.sin(u*Math.PI);
      if(tasima.imza)katik(x,y,tasima.imza,1);
      else{pisi(x-7,y-3,13,s.kalip||'halka',true);somun(x+11,y,8,true);}
    }
    if(s.sofra===2){
      for(let j=0;j<3;j++){
        const x=-78+j*78, y=-158;
        g.save();g.translate(x,y);
        yol('M-17 0 Q-14 13 0 13 Q13 13 16 0Z','#a0c8ba','#71938d',1.5);
        oval(0,0,16.5,5,'#f8eed5','#829f96',1.2);katik(0,-3,kahvaltiliklar[j],.95);
        // Üç küçük kâse sunum rafının üzerinde durur.
        cizgi(0,13,0,35,'#a67861',3);g.restore();
      }
      cizgi(-82,-122,82,-122,'#b08367',4);cizgi(-60,-122,-60,-102,'#a67861',3);cizgi(60,-122,60,-102,'#a67861',3);
      yildiz(-78+78*(Math.floor(t/.95)%3),-181,4.7,'#fff0aa');
    }else if(s.sofra<2){
      tabak(-14,-143,35);
      pisi(-21,-145,13,s.kalip||'halka',true);somun(-3,-143,8,true);
      // Sunum tepsisi küçük bir ahşap ayakta, üç tabaktan ayrı durur.
      cizgi(-14,-132,-14,-105,'#a77a60',5);oval(-14,-104,11,2.8,'#c08d6c');
    }
  }
  function hedef() {
    if(s.tamam)return aileHedefi;
    const i=etkin(),h=hedefler[i];
    h.y=zemin-(i===1&&s.pisi===1&&!s.pisiyor?163:124);
    h.x=yerler[i]+(i===0?-61:i===1?(s.pisiyor?65:-50):oturanlar[s.tabaklar.indexOf(false)]);
    return h;
  }
  function elIpucu(){
    if(s.tamam || ipucuBekle<2.5 || parmak || !yakinda(etkin()))return;
    const t=(ipucuBekle-2.5)%6;
    if(t>2.45)return;
    const i=etkin(),u=sinir((t-.3)/1.7,0,1),x0=yerler[i], hedef=oturanlar[s.tabaklar.indexOf(false)];
    let x,y;
    if(i===0 || i===1 && !s.pisi){
      x=x0+(i===0?-61:-50)+18*Math.sin(u*TAU);y=zemin-123;
    }else if(i===1){
      x=x0+(Math.floor((ipucuBekle-2.5)/6)%2?-21:-82);y=zemin-162;
    }else{
      const bas=s.sofra===2?-78:-14;
      x=x0+bas+(hedef-bas)*u;y=zemin-(s.sofra===2?158:145)*(1-u)-98*u-12*Math.sin(Math.PI*u);
    }
    g.save();g.translate(x,y);g.rotate(-.37);g.lineJoin='round';
    g.globalAlpha=.85*Math.min(1,t/.3,(2.45-t)/.4);
    yol('M0 1 Q-3 -1 -4 3 L-5 15 -9 12 Q-13 10 -13 14 Q-10 22 -4 27 Q1 31 9 27 Q13 25 14 20 L15 11 Q15 7 12 8 L10 11 Q10 6 7 7 L5 10 Q5 5 2 6 L1 10 2 4 Q2 2 0 1Z','#fff4dd','#866452',1.4);
    g.restore();
  }
  function hareketIzi(i,t) {
    if((s.tamam&&i===2) || (i!==etkin()) || !yakinda(i,360) || s.pisiyor)return;
    const u=(t*.63)%1;
    const basX=i===0?-85:i===1?(s.pisi===1?-82:-80):s.sofra===2?-78+78*(Math.floor(t/.95)%3):-14;
    const sonX=i===0?-41:i===1?(s.pisi===1?-21:-24):oturanlar[s.tabaklar.indexOf(false)];
    const y=i===0?-144:i===1?(s.pisi===1?-194:-147):-157;
    g.save();
    if(i===0||i===1&&s.pisi===0){
      const q=.5-.5*Math.cos(u*TAU);
      g.globalAlpha=.66;g.strokeStyle='#fef1b0';g.lineWidth=2.2;g.setLineDash([2,7]);g.beginPath();g.moveTo(basX,y);g.quadraticCurveTo((basX+sonX)/2,y-12,sonX,y);g.stroke();g.setLineDash([]);
      yildiz(basX+(sonX-basX)*q,y-Math.sin(Math.PI*q)*6,5,'#fff3b4');
    }else if(i===1){
      const secim=Math.floor(t/.95)%2;yildiz(secim?-21:-82,y+1,5.6,'#ffe48b');
    }else{
      const x=basX+(sonX-basX)*u,yy=y+49*u-Math.sin(Math.PI*u)*13;
      g.globalAlpha=.7*Math.sin(Math.PI*u);yildiz(x,yy,5.5,'#fff2b5');
    }
    g.restore();
  }
  function yolIpucu(t) {
    const h=hedef(), fark=h.x-P.x;
    // Çocuk henüz hazırlanacak yemeği geçip mutfağın öbür ucuna varabilir. Bakması
    // gereken yanda, gerçek aracın resmiyle küçük bir düşünce balonu belirir.
    if(Math.abs(fark)<325 || t<2 || (s.tamam && P.x>3070))return;
    const yon=Math.sign(fark),u=(t%5.4);
    if(u>4)return;
    g.save();g.translate(P.x+yon*88,Math.min(P.y,zemin)-125+Math.sin(t*2)*2.5);
    g.globalAlpha=.88*Math.min(1,u/.35,(4-u)/.45);
    oval(-yon*24,16,3.5,3,'#fff0d7','#c49d83',1);oval(-yon*18,12,5,4,'#fff0d7','#c49d83',1);
    oval(0,0,27,20,'#fff1d7','#bf9781',1.6);
    if(h.tip==='kofte'){somun(-5,0,8,true);somun(5,3,7,true);}
    else if(h.tip==='pisi')pisi(0,1,13,s.kalip||'halka',true);
    else tabak(0,0,16,false);
    g.translate(yon*33,0);g.scale(yon,1);g.fillStyle='#5f9188';g.beginPath();g.moveTo(-2,-7);g.lineTo(9,0);g.lineTo(-2,7);g.closePath();g.fill();
    g.restore();
  }
  function ciz(tm) {
    for(let i=0;i<3;i++){
      const x=yerler[i];if(x<cam.x-250 || x>cam.x+VW+250)continue;
      g.save();g.translate(x,zemin);g.lineCap='round';g.lineJoin='round';
      tezgah(i);
      if(i===0)kofteTezgahi();else if(i===1)hamurTezgahi(tm);else sofra(tm);
      if(i===2 && s.tamam){
        g.save();g.translate(178,-90);
        cizgi(-2,1,-2,85,'#a67459',7);
        const v=2*Math.sin(tm*2.3);g.translate(v,0);
        yol('M-26 -15 L9 -15 9 -23 33 -2 9 18 9 10 -26 10 Q-31 -2 -26 -15Z','#a8dad0','#537d79',2);
        tabak(-7,-2,12,false);g.restore();
      }
      hareketIzi(i,tm);
      g.restore();
    }
    yolIpucu(tm);
  }
  function cizOn(){
    elIpucu();
    if(parmak&&parmak.i===2&&parmak.tasiyor){
      g.save();
      if(parmak.imza)katik(parmak.x,parmak.y-6,parmak.imza,1.12);
      else{pisi(parmak.x-7,parmak.y-5,14,s.kalip||'halka',true);somun(parmak.x+9,parmak.y-5,9,true);}
      g.restore();
    }
    if(parilti){
      g.save();const u=parilti.t/.7;g.globalAlpha=Math.sin(Math.PI*u)*.9;
      for(let j=0;j<7;j++){const a=Math.PI*(1+j/6);yildiz(parilti.x+Math.cos(a)*(12+28*u),parilti.y+Math.sin(a)*(14+34*u),Math.max(1,4*(1-u)),parilti.renk);}
      g.restore();
    }
  }
  function tus(code) {
    if(!['KeyE','Enter','Space'].includes(code) || !yakinda(etkin()) || gecis>0 || s.pisiyor || s.tamam || parmak)return false;
    const i=etkin();
    if(i===0)yogur(.5);
    else if(i===1){if(s.pisi===0)ac(.34);else if(!s.pisiyor)kalipSec(Math.floor(zaman/.95)%2?'cicek':'halka');}
    else servis(s.tabaklar.indexOf(false),kahvaltiliklar[Math.floor(zaman/.95)%3]);
    return true;
  }
  function dokun(x,y,id) {
    const i=etkin(), dx=x-yerler[i], dy=y-zemin;
    if(s.tamam || !yakinda(i,360) || dy> -52 || dy< -222 || Math.abs(dx)>145)return false;
    if(parmak)return true; // Tezgâhtaki ikinci parmak Feza'yı sürükleme sırasında yürütmez.
    if(i===0){
      if(Math.abs(dx+61)>60||Math.abs(dy+114)>52)return false;
      parmak={i,id,x,y,mesafe:0,birikim:0};return true;
    }
    if(i===1){
      if(s.pisiyor)return false;
      if(s.pisi===1){
        if(Math.abs(dy+162)>36 || dx< -122 || dx>16)return false;
        parmak={i,id,x,y,basX:x,basY:y,kalip:dx< -51?'halka':'cicek'};return true;
      }
      if(dx>10||dx< -131||Math.abs(dy+114)>57)return false;
      parmak={i,id,x,y,mesafe:0,birikim:0};return true;
    }
    if(s.sofra===2){
      const j=kahvaltiliklar.findIndex((_,n)=>Math.abs(dx+78-n*78)<31 && Math.abs(dy+158)<30);
      if(j>=0){parmak={i,id,x,y,basX:x,basY:y,tasiyor:true,imza:kahvaltiliklar[j]};return true;}
    }else if(Math.abs(dx+14)<47&&Math.abs(dy+145)<29){parmak={i,id,x,y,basX:x,basY:y,tasiyor:true};return true;}
    const j=oturanlar.findIndex(xx=>Math.abs(dx-xx)<40 && Math.abs(dy+98)<32);
    if(j<0)return false;
    parmak={i,id,x,y,tabak:j};return true;
  }
  function surukle(x,y,id) {
    const p=parmak;if(!p||p.id!==id)return false;
    const dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;
    if(p.i===2||p.kalip)return true;
    if(p.i!==etkin()||s.pisi>0&&p.i===1)return true;
    const mesafe=Math.min(45,Math.hypot(dx,dy));
    if(mesafe<1 || Math.abs(x-yerler[p.i]+55)>105 || Math.abs(y-zemin+115)>67)return true;
    p.mesafe+=mesafe;
    p.birikim=Math.min(1,p.birikim+mesafe/(p.i===0?112:160));
    return true;
  }
  function birak(x,y,id,iptal) {
    const p=parmak;if(!p||p.id!==id)return false;
    parmak=null;
    if(iptal)return true;
    if(p.i===2){
      const j=oturanlar.findIndex(xx=>Math.abs(x-yerler[2]-xx)<50&&Math.abs(y-zemin+98)<42);
      if(p.tasiyor && Math.hypot(x-p.basX,y-p.basY)<22)
        servis(s.tabaklar.indexOf(false),p.imza,{x:p.basX-yerler[2],y:p.basY-zemin});
      else if(j>=0 && (p.tasiyor || j===p.tabak))servis(j,p.imza);
    }else if(p.kalip){
      if(Math.hypot(x-p.basX,y-p.basY)<52)kalipSec(p.kalip);
    }else if(Math.abs(x-yerler[p.i]+55)<=105 && Math.abs(y-zemin+115)<=67){
      if(p.i===0)yogur(p.mesafe<16 ? .5 : p.birikim);
      else ac(p.mesafe<16 ? .34 : p.birikim);
    }
    return true;
  }
  kur();
  window.MutfakOyun16={kur,adim,ciz,cizOn,dokun,surukle,birak,tus,hedef,get tamam(){return s.tamam;},get durum(){return s;}};
})();
