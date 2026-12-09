/* Babaannemin Mutfağı — Feza'nın babaannesi ve Bilbo, tarif tepkileri ve aile sofrası. */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16) return;
  const DURAK = [{x:840,tur:'kofte'},{x:1820,tur:'pisi'},{x:2750,tur:'sofra'}];
  const SOFRA = 3200, ZEMIN = 720, PI2 = Math.PI*2;
  const sinir = x => Math.max(0,Math.min(1,x));
  function gecis(t,a,b) { const u=sinir((t-a)/(b-a));return u*u*(3-2*u); }
  const kar = (a,b,u) => a+(b-a)*u;
  const ba = {x:0, v:0, yon:1, faz:0, poz:'dur', once:'dur', karisim:1, yuz:'gulum'};
  const kopek = {x:0,v:0,yon:1,yw:1,poz:'dur'};
  const mutfakPozu = {kofte:'mutfak_yogur',pisi:'mutfak_cevir',sofra:'mutfak_sun'};
  const baCiz = {mutfak:true,sepet:false,don:1}, biCiz = {kuyruk:.8};
  const hatira = {basladi:false,bitti:false,t:0,fx:0,el:null,pirilX:0,pirilY:0,atX:0,atY:0};
  const etkinlik = {tur:'',sure:0,bitti:false,adim:0};
  const eller={tur:'',sure:0,yog:0,ac:0}, calismaPozu={};
  let zaman=0,hazir=false,basamak=null;
  const koltuk = {tip:'k16AileSofrasi',adim(){P.vx=0;P.vy=0;P.ground=true;}};
  // Sabah sahnesi gelene dek sarılma pozu Feza'nın ve Pırıl'ın çizimini devralır.
  OLAY.on('durum',durum=>{if(durum==='son' && P.ucus===koltuk)P.ucus=null;});

  function kur() {
    zaman=0;hazir=true;basamak=null;
    ba.x=P.x+110;ba.v=0;ba.faz=0;ba.yon=-1;ba.poz=ba.once='dur';ba.karisim=1;
    kopek.x=P.x-70;kopek.v=0;kopek.yw=kopek.yon=1;kopek.poz='dur';
    etkinlik.tur='';etkinlik.sure=0;
    eller.tur='';eller.sure=0;eller.yog=eller.ac=0;
    if(P.ucus===koltuk)P.ucus=null;
    hatira.basladi=false;hatira.bitti=false;hatira.t=0;hatira.el=null;
  }
  function yaklas(k,hedef,hiz,dt,tepki) {
    const dx=hedef-k.x, istenen=Math.sign(dx)*Math.min(hiz,Math.abs(dx)*4.4);
    k.v=kar(k.v,istenen,1-Math.exp(-dt*tepki)); k.x+=k.v*dt;
    if(Math.abs(dx)<.7 && Math.abs(k.v)<3) {k.x=hedef;k.v=0;}
  }
  function durakBul() {
    let en=DURAK[0];
    for(const d of DURAK) if(Math.abs(P.x-d.x)<Math.abs(P.x-en.x)) en=d;
    return en;
  }
  // Çalışma basamağı kâse ile merdanenin yanında durur; Feza'nın başı
  // yoğrulacak malzemeyi kapatmadan elleri tezgâha yetişir.
  function basamakOrtasi(d) {return d.x+(d.tur==='sofra'?0:40);}
  function basamakEni(d){return d.tur==='sofra'?1:.78;}
  function ayakYuksekligi(px) {
    if(!basamak || hatira.basladi)return 0;
    const mesafe=Math.abs(px-basamakOrtasi(basamak))/basamakEni(basamak);
    return (1-gecis(mesafe,98,113))*17+(1-gecis(mesafe,76,90))*19+(1-gecis(mesafe,52,68))*22;
  }
  function babaannePoz(p,ifade) {
    if(p!==ba.poz) {ba.once=ba.poz;ba.poz=p;ba.karisim=0;}
    ba.yuz=ifade||'gulum';
  }
  OLAY.on('mutfakIs16',e=>{
    if (!e || !mutfakPozu[e.tur] || hatira.basladi) return;
    etkinlik.tur=e.tur;etkinlik.bitti=!!e.bitti;etkinlik.sure=e.bitti?2.55:1.85;etkinlik.adim=e.adim;
    eller.tur=e.tur;eller.sure=1.15;
  });
  function finalBasla() {
    if(!hazir)kur();
    if(hatira.basladi || DURUM!=='oyun' || P.ucus || P.ground===false) return false;
    hatira.basladi=true;hatira.t=0;hatira.fx=P.x;hatira.pirilX=D.x;hatira.pirilY=D.y;
    hatira.atX=P.x-28;hatira.atY=ZEMIN-67;
    if(typeof omHepsiniBirak==='function')omHepsiniBirak();
    P.ucus=koltuk;P.vx=P.vy=0;P.buf=0;P.ground=true;
    return true;
  }
  function adim(dt) {
    if(!Number.isFinite(dt)||dt<=0||DURUM!=='oyun'||hatira.bitti)return;
    if(!hazir)kur();
    dt=Math.min(dt,.08);zaman+=dt;ba.karisim=Math.min(1,ba.karisim+dt*3.5);
    if(hatira.basladi) {
      const t=hatira.t+=dt;
      const sar=gecis(t,9.4,11.8);
      P.x=hatira.fx;P.y=ZEMIN;P.vx=P.vy=0;P.ground=true;
      P.f=t<5.6?-1:1;
      yaklas(ba,hatira.fx+83-53*sar,210,dt,7);
      yaklas(kopek,hatira.fx-110,275,dt,8);
      ba.yon=Math.abs(ba.v)>15&&t<2?Math.sign(ba.v):-1;
      babaannePoz(Math.abs(ba.v)>18?'yuru':t<3.3?'mutfak_sun':t<6.9?'alkis':t<9.3?'opucuk':'saril',t>9?'sevgi':'mutlu');
      kopek.yon=1;kopek.poz=Math.abs(kopek.v)>28?'kos':t<3?'otur':t<4.7?'pati':t<7.6?'kokla':t<10?'silkelen':'otur';
      hatira.pirilX=kar(hatira.pirilX,hatira.fx+112-18*sar,1-Math.exp(-dt*2));
      const pirilHedefY=ZEMIN-134+Math.sin(t*1.8)*8-13*gecis(t,9,12);
      hatira.pirilY=kar(hatira.pirilY,pirilHedefY,1-Math.exp(-dt*2));
      D.x=hatira.pirilX;D.y=hatira.pirilY;
      if(t>=17) {
        hatira.bitti=true;
        P.safeX=P.x;P.safeY=P.y;
        OLAY.emit('mutfakSabah16');
      }
    } else {
      const tarif=window.MutfakOyun16?.durum;
      if(tarif){
        if(tarif.yogurma>eller.yog){eller.tur='kofte';eller.sure=1.15;}
        if(tarif.acma>eller.ac){eller.tur='pisi';eller.sure=1.15;}
        eller.yog=tarif.yogurma;eller.ac=tarif.acma;
      }
      eller.sure=Math.max(0,eller.sure-dt);
      etkinlik.sure=Math.max(0,etkinlik.sure-dt);
      const d=durakBul(),tezgahta=Math.abs(d.x-P.x)<305;
      if(basamak && Math.abs(P.x-basamakOrtasi(basamak))>520)basamak=null;
      const aktifTur=tarif&&!tarif.tamam?(tarif.kofte<3?'kofte':tarif.pisi<2?'pisi':'sofra'):'';
      if(!basamak && d.tur===aktifTur && Math.abs(P.x-d.x)<780)basamak=d;
      if(eller.sure>1.02 && P.ground && Math.abs(P.vx)<15 && Math.abs(P.x-d.x)<136) {
        const elHedefi=d.x-(d.tur==='sofra'?0:56);
        if(Math.abs(elHedefi-P.x)>7)P.f=Math.sign(elHedefi-P.x);
      }
      const yon=P.vx<-15?-1:P.vx>15?1:(P.f||1);
      const hedef=P.x>3000?SOFRA+59:tezgahta?d.x+(d.tur==='sofra'?122:154):P.x+yon*100;
      yaklas(ba,hedef,Math.max(245,Math.abs(P.vx)+90),dt,6.5);
      const yuruyor=Math.abs(ba.v)>24;
      ba.yon=yuruyor?Math.sign(ba.v):P.x<ba.x?-1:1;
      const calis=etkinlik.sure>0&&etkinlik.tur===d.tur&&tezgahta;
      babaannePoz(yuruyor?'yuru':calis?(etkinlik.bitti?'alkis':mutfakPozu[d.tur]):tezgahta?'mutfak_sun':(zaman<2.9?'el_salla':'dur'),calis||zaman<3?'mutlu':'gulum');
      const patiX=tezgahta?d.x-147:P.x-yon*80;
      yaklas(kopek,patiX,Math.max(290,Math.abs(P.vx)+112),dt,7.5);
      kopek.yon=Math.abs(kopek.v)>18?Math.sign(kopek.v):ba.x>kopek.x?1:-1;
      kopek.poz=Math.abs(kopek.v)>100?'kos':Math.abs(kopek.v)>18?'yuru':calis?(etkinlik.bitti?'pati':d.tur==='pisi'?'hapsir':'kokla'):tezgahta?'otur':'dur';
    }
    ba.faz=(ba.faz+Math.abs(ba.v)*dt/62)%1;
    kopek.yw=kar(kopek.yw,kopek.yon,1-Math.exp(-dt*12));
  }
  function oval(x,y,rx,ry,renk) {g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI2);g.fillStyle=renk;g.fill();}
  function basamakCiz() {
    if(!basamak || hatira.basladi)return;
    const x=basamakOrtasi(basamak);
    oval(x,ZEMIN+1,110*basamakEni(basamak),5,'rgba(83,55,43,.12)');
    g.save();g.translate(x,ZEMIN);g.scale(basamakEni(basamak),1);
    for(const [en,y,renk] of [[110,-14,'#789d92'],[87,-33,'#6a968f'],[64,-55,'#548b85']]){
      g.fillStyle=renk;g.strokeStyle='#4d6f68';g.lineWidth=1.7;
      g.beginPath();g.roundRect(-en+5,y+3,en*2-10,15,3);g.fill();g.stroke();
      g.fillStyle='#e0b780';g.strokeStyle='#936d52';g.beginPath();g.roundRect(-en,y-3,en*2,8,3);g.fill();g.stroke();
      g.strokeStyle='#f3d4a0';g.lineWidth=1.3;g.beginPath();g.moveTo(-en+4,y-.4);g.lineTo(en-4,y-.4);g.stroke();
      oval(-en+13,y+8,1.2,1.2,'#e0ccad');oval(en-13,y+8,1.2,1.2,'#e0ccad');
    }
    // İki küçük çorap izi üst basamağa çıkılabildiğini gösterir.
    for(const yon of [-1,1]){g.save();g.translate(yon*13,-55);g.rotate(yon*.16);oval(0,0,4.5,1.6,'#ad8263');oval(6,-.1,1.7,1.2,'#ad8263');g.restore();}
    g.restore();
  }
  function kopekBiskuvit(x,y,olcek,aci) {
    g.save();g.translate(x,y);g.rotate(aci);g.scale(olcek,olcek);
    g.fillStyle='#ce8e50';g.strokeStyle='#945e3b';g.lineWidth=1.2;
    g.beginPath();g.moveTo(-7,-2);g.bezierCurveTo(-14,-10,-18,-2,-13,1);g.bezierCurveTo(-17,7,-10,10,-6,3);
    g.lineTo(6,3);g.bezierCurveTo(12,10,18,5,13,0);g.bezierCurveTo(17,-7,10,-10,6,-2);g.closePath();g.fill();g.stroke();
    oval(-3,-.5,.8,.8,'#f6c581');oval(3,1,.8,.8,'#f6c581');g.restore();
  }
  function mamaKabi(t) {
    const x=hatira.fx-84,y=ZEMIN;
    oval(x,y,20,4,'rgba(87,48,41,.18)');g.fillStyle='#548a88';g.strokeStyle='#3d6465';g.lineWidth=1.4;
    g.beginPath();g.moveTo(x-14,y-10);g.lineTo(x-19,y-2);g.quadraticCurveTo(x,y+3,x+18,y-2);g.lineTo(x+14,y-10);g.closePath();g.fill();g.stroke();
    oval(x,y-9,15,4,'#b5dbbd');oval(x,y-9,11,2.3,'#525457');
    if(t>=1.5&&t<7.2) {
      const u=gecis(t,3.5,4.7);
      kopekBiskuvit(kar(hatira.atX,x,u),kar(hatira.atY,y-12,u)-Math.sin(u*Math.PI)*30,gecis(t,1.5,1.9)*(1-gecis(t,6.1,7.2)),-.1+u*.65);
    }
  }
  function tarifKarti(x,y,olc) {
    g.save();g.translate(x,y);g.rotate(-.1);g.scale(olc,olc);
    g.fillStyle='#ffebc5';g.strokeStyle='#a97550';g.lineWidth=1.2;g.fillRect(-15,-11,30,22);g.strokeRect(-15,-11,30,22);
    g.strokeStyle='#d69a80';g.lineWidth=.7;g.strokeRect(-13,-9,26,18);
    for(let i=0;i<4;i++)oval(-9+i*2.2,-2.2-Math.sin(i)*1.3,.95,1.9,'#bf6d67');
    oval(-5.8,2,3,2.5,'#bf6d67');
    const secim=window.MutfakOyun16?.durum;
    if(secim?.kalip==='cicek') {
      for(let j=0;j<5;j++){const a=j*PI2/5;oval(6+2.4*Math.cos(a),-3+2*Math.sin(a),1.7,1.65,'#cf9856');}
      oval(6,-3,1.4,1.3,'#edb265');
    } else {oval(6,-3,3.8,2.7,'#ce8f55');oval(6,-3,1.45,.9,'#ffebc5');}
    if(secim?.imza==='zeytin') {oval(5,4,2.3,1.5,'#535457');oval(8,3.2,1.7,1.3,'#708665');}
    else if(secim?.imza==='peynir') {g.fillStyle='#f3d577';g.beginPath();g.moveTo(2,5);g.lineTo(9,2);g.lineTo(10,6);g.closePath();g.fill();}
    else {oval(6,4,2.9,2,'#c65c62');oval(6.7,2.1,1.3,.65,'#719360');}
    g.restore();
  }
  function mutfakEldekiler(tm) {
    const e=window.mutfakBabaanne16Eller;
    if(!e || !Number.isFinite(e.onX) || hatira.basladi) return;
    if(ba.poz==='mutfak_yogur') {
      const ez=.5+.5*Math.cos(tm*5.6);
      const x=(e.onX+e.arkaX)*.5,y=(e.onY+e.arkaY)*.5-2;
      oval(x,y,5+ez,5-.7*ez,'#ba7652');oval(x-1,y-1.4,4.4+ez,3.9-.5*ez,'#db9d70');
      oval(x+1.4,y-2,1,.65,'#71855d');
    } else if(ba.poz==='mutfak_cevir') {
      g.save();g.translate(e.onX,e.onY);g.scale(ba.yon,1);g.rotate(-.57-.32*Math.max(0,Math.sin(tm*3.4)));
      g.strokeStyle='#916445';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-2,1);g.lineTo(18,0);g.stroke();
      oval(20,0,5.5,2.7,'#c29260');g.restore();
    } else if(ba.poz==='mutfak_sun' && etkinlik.tur==='sofra' && etkinlik.sure>0) {
      const x=(e.onX+e.arkaX)*.5,y=Math.min(e.onY,e.arkaY)-2;
      oval(x,y,14,3.4,'#47776f');oval(x,y-1,13,2.8,'#f7dfae');
      oval(x-4,y-2.7,3.6,2,'#c77954');oval(x+4,y-2.4,2.6,1.7,'#799364');
    }
  }
  function sofraAilesi(tm) {
    const t=hatira.t,fx=P.x;
    if(typeof fezaCizPoz==='function'){
      if(t<6.5) {
        const el=fezaCizPoz(g,fx,ZEMIN,-1,'meyveUzat',tm,null,{u:gecis(t,1.6,4.1),hy:-.15,mutfakOnluk:true});
        if(el&&t<3.5){hatira.atX=el.x;hatira.atY=el.y;}
      }
      else if(t<10) {
        const el=fezaCizPoz(g,fx,ZEMIN,1,'meyveUzat',tm,null,{u:gecis(t,6.6,8.2),mutfakOnluk:true});
        if(el)hatira.el={x:el.x,y:el.y};
      } else fezaCizPoz(g,fx,ZEMIN,1,'sarilYumurta',tm,null,{u:.44+.05*Math.sin(t*2),r:17,d:29,h:49,mutfakOnluk:true});
    }
    if(t>=6.6&&t<11.4&&hatira.el) {
      const el=window.mutfakBabaanne16Eller,u=gecis(t,8.1,9.3);
      const x=kar(hatira.el.x,el?.onX||fx+51,u),y=kar(hatira.el.y,el?.onY||ZEMIN-65,u);
      tarifKarti(x,y-4,gecis(t,6.6,7)*(1-gecis(t,10.4,11.4)));
    }
    if(typeof pirilCizPoz==='function')pirilCizPoz(g,hatira.pirilX,hatira.pirilY,.78,'ucus',tm);
    if(t>11.6 && t<15.5) {
      const u=gecis(t,11.6,15.5);g.save();g.globalAlpha=Math.sin(u*Math.PI)*.85;
      g.translate(fx+17+Math.sin(u*Math.PI)*7,ZEMIN-103-u*35);g.scale(.75+u*.3,.75+u*.3);
      g.beginPath();g.moveTo(0,8);g.bezierCurveTo(-18,-3,-8,-13,0,-5);g.bezierCurveTo(9,-14,18,-3,0,8);g.fillStyle='#df7c75';g.fill();g.restore();
    }
  }
  function ciz(tm) {
    if(!hazir || (hatira.bitti && DURUM==='son')) return;
    basamakCiz();
    biCiz.poz=kopek.poz;biCiz.yon=kopek.yon;biCiz.yw=kopek.yw;
    biCiz.faz=.85;biCiz.kuyruk=etkinlik.sure>0||hatira.basladi?1:.72;
    if(typeof bilbo15Ciz==='function')bilbo15Ciz(g,kopek.x,ZEMIN,1,tm,biCiz);
    baCiz.poz=ba.poz;baCiz.pozB=ba.once;baCiz.gecis=ba.karisim;baCiz.faz=ba.faz;
    baCiz.ifade=ba.yuz;baCiz.yon=ba.yon;baCiz.pozT=hatira.basladi?hatira.t-6.9:zaman;
    baCiz.u=ba.poz==='saril'?gecis(hatira.t,9.4,11.8):0;
    if(typeof babaanne15Ciz==='function')babaanne15Ciz(g,ba.x,ZEMIN-6,.98,tm,baCiz);
    mutfakEldekiler(tm);
    if(hatira.basladi){mamaKabi(hatira.t);sofraAilesi(tm);}
  }
  function elPoz(R,tm) {
    if(!eller.sure || P.ucus || !P.ground || Math.abs(P.vx)>45 || DURUM!=='oyun')return R;
    const d=durakBul();
    if(d.tur!==eller.tur || Math.abs(d.x-P.x)>190)return R;
    const bas=1.15-eller.sure,agirlik=gecis(bas,0,.13)*(1-gecis(bas,.78,1.15)),s=Math.sin(bas*9),p=Object.assign(calismaPozu,R);
    const yak=eller.tur==='sofra' ? 1.44+.4*gecis(bas,.07,.43) : 1.14+.2*s;
    p.la1=kar(R.la1,yak,agirlik);p.ba1=kar(R.ba1,1.07-.18*s,agirlik);
    p.la2=kar(R.la2,eller.tur==='sofra'?.5:1.12+.21*Math.cos(bas*9),agirlik);
    p.ba2=kar(R.ba2,1.14-.23*Math.cos(bas*9),agirlik);
    p.hOpen=kar(R.hOpen,.86,agirlik);p.head+=.10*agirlik;p.lean+=.065*agirlik;
    return p;
  }
  // Kalça ve omuzlarla aynı yerel dönüşümde; eller, baş ve saç üst katmandan geçer.
  function onluk(c,on,R,tm) {
    if(DURUM!=='oyun' && DURUM!=='mola' && !(DURUM==='final' && hatira.basladi))return;
    const es=R.breath||0,etek=Math.sin(tm*6)*Math.min(.7,Math.abs(P.vx||0)/230);
    c.save();c.scale(on?1:.88,1);c.translate(on?0:1,es*-.13);
    c.lineCap='round';c.lineJoin='round';c.strokeStyle='#f8ce99';c.lineWidth=.82;
    c.beginPath();c.moveTo(-2.35,-14.0);c.quadraticCurveTo(-2,-11, -2.8,-9.6);c.moveTo(2.3,-14);c.lineTo(3.2,-9.6);c.stroke();
    if(!on) {c.strokeStyle='#a54c55';c.lineWidth=.85;c.beginPath();c.moveTo(-3.3,-3.8);c.quadraticCurveTo(-6.9,-5.3,-7.6,-3.1+etek);c.quadraticCurveTo(-6.2,-2.8,-4.4,-3.85);c.lineTo(-6.7,-1.5+etek);c.stroke();}
    c.beginPath();c.moveTo(-3,-10.7);c.quadraticCurveTo(0,-9.8,3.2,-10.7);c.lineTo(4.55,-4.6);c.lineTo(5.9+etek,3.0);
    c.quadraticCurveTo(.4+etek,5.0,-5.7+etek,3.2);c.lineTo(-4.2,-4);c.closePath();
    c.fillStyle='#458e91';c.fill();c.strokeStyle='#37676c';c.lineWidth=.38;c.stroke();
    c.strokeStyle='#ffe1ba';c.lineWidth=.72;c.beginPath();c.moveTo(-4.4,-3.9);c.quadraticCurveTo(0,-3.2,4.5,-4);c.moveTo(-5.3+etek,2.3);c.quadraticCurveTo(.5+etek,3.7,5.5+etek,2.1);c.stroke();
    c.fillStyle='#fff1ce';c.beginPath();c.moveTo(-1.9,-2.2);c.lineTo(2.6,-2.2);c.lineTo(2.3,-.2);c.quadraticCurveTo(.3,1.3,-1.55,-.2);c.closePath();c.fill();
    c.fillStyle='#d26567';c.beginPath();c.arc(.15,-.95,.78,0,PI2);c.fill();c.restore();
  }
  window.MutfakAile16={kur,adim,ciz,finalBasla,elPoz,onluk,ayakYuksekligi,get final(){return hatira.basladi;},get finalT(){return hatira.t;}};
})();
