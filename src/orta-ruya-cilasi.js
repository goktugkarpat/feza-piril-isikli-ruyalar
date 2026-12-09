/* Yol üstündeki isteğe bağlı oyuncaklar. Her rüyanın kendi çalgısı, hareketi ve karşılığı var.
   Çocuk yaklaştığında oyuncak örnek verir. Dokunma, yürüme ve zıplama birlikte kullanılabilir. */
'use strict';
(() => {
  const layouts = {
    6: [19, 172],
    7: [16, 275],
    8: [27, 318],
    9: [28, 442],
    11: [34, 478]
  };
  if (!layouts[BOLUM_NO]) return;

  const tau = Math.PI * 2;
  const places = [];
  const paths = new Map();
  const material = ['#e57c93','#50baae','#9986c7'];
  const lights = ['#ffd099','#a7ffe6','#ead3ff'];
  const pressed = [-53, 0, 53];
  function path(d, fill, edge, weight = 2) {
    let shape = paths.get(d);
    if (!shape) { shape = new Path2D(d); paths.set(d, shape); }
    if (fill) { g.fillStyle = fill; g.fill(shape); }
    if (edge) { g.strokeStyle = edge; g.lineWidth = weight; g.stroke(shape); }
  }
  function oval(x,y,rx,ry,color) {
    g.fillStyle=color; g.beginPath(); g.ellipse(x,y,rx,ry,0,0,tau); g.fill();
  }
  function stroke(points, color, width) {
    g.strokeStyle=color; g.lineWidth=width; g.beginPath(); g.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2) g.lineTo(points[i],points[i+1]);
    g.stroke();
  }
  function sparkle(x,y,r,col) {
    g.save();g.translate(x,y);g.scale(r,r);
    path('M0 -1 Q.1 -.12 1 0 Q.12 .1 0 1 Q-.13 .1 -1 0 Q-.12 -.12 0 -1Z',col);
    g.restore();
  }
  function wood(x, y, height) {
    g.save();g.translate(x,y);g.scale(1,height/100);
    path('M-5 0 L-4 -96 Q0 -103 5 -98 L5 0Z','#674456','#3b2c46');
    path('M-1 -5 Q1 -41 -1 -91',null,'#c28c70',1.5);
    g.restore();
  }
  function halo(x,y,r,color,a) {
    g.save();g.globalAlpha*=a;g.drawImage(glow(color),x-r,y-r,2*r,2*r);g.restore();
  }
  const chime = (id,value) => { if (typeof AU!=='undefined') AU.sfx(id,value); };
  function usable() { return DURUM==='oyun' && !P.ucus && P.fade<=0 && !(P.kilit>.05); }
  function nearestKey(dx) { return dx < -26 ? 0 : dx > 26 ? 2 : 1; }

  // Lacquered fairground chimes. Each bell plays its own note and hoists its pennant.
  function bells(o,t) {
    wood(-85,0,140);wood(85,0,140);
    path('M-91 -137 Q-76 -161 -57 -150 Q0 -136 59 -152 Q80 -160 92 -136 Q0 -120 -91 -137Z','#6a4564','#432e48',3);
    path('M-85 -139 Q-71 -153 -57 -147 Q0 -133 58 -149 Q76 -154 85 -141',null,'#f2c789',2.5);
    for(let i=0;i<3;i++) {
      const x=pressed[i], y=-132+i%2*5, swing=o.pulse[i];
      g.save();g.translate(x,y);g.rotate(Math.sin(t*21+i)*swing*.17 + Math.sin(t*1.7+i)*.018);
      stroke([0,0,0,23], '#f0cda4',2);
      path('M-2 19 Q-15 20 -16 37 Q-17 50 -23 53 Q0 65 23 53 Q16 44 16 36 Q14 19 2 19Z',material[i],'#523b53',2.7);
      path('M-10 29 Q-13 34 -13 41',null,lights[i],3.5);
      path('M-21 52 Q0 59 21 52',null,'#efd39d',3);
      oval(0,58,4.2,5.8,'#f7c775');g.restore();
      g.save();g.translate(x,-134);g.rotate(Math.sin(t*1.8+i)*.09);
      const rise=(o.seen & (1<<i))?1:.35;
      g.scale(1,rise);path('M0 0 L0 -26 Q10 -29 23 -22 L13 -16 0 -14Z',material[i],'#4c3553',1.3);
      g.restore();
      if(swing>.03) {
        const age=1-swing;
        halo(x,-85,47,lights[i],swing*.27);
        g.save();g.globalAlpha*=swing;g.translate(x+14*age,-112-54*age);g.rotate(-.13);
        oval(-4,2,5,3.5,lights[i]);stroke([0,1,0,-13,8,-10],lights[i],2.5);g.restore();
      }
    }
    if(o.seen===7) for(let i=0;i<7;i++) {
      const u=(t*.23+i/7)%1;
      g.save();g.globalAlpha*=.67*Math.sin(u*Math.PI);
      sparkle(-75+25*i+8*Math.sin(t+i),-146-37*u,3.1,lights[i%3]);g.restore();
    }
  }

  // Snow globe. The miniature village stays fixed in the glass while loose snow tumbles around it.
  function globe(o,t) {
    const strength=o.energy, tilt=Math.sin(o.motion*14)*strength*.085;
    path('M-51 -18 Q0 -29 51 -18 L58 -6 Q53 4 0 4 Q-55 4 -58 -6Z','#6b77a2','#303e66',2.6);
    path('M-55 -8 Q0 2 55 -8',null,'#e5c799',2.5);
    g.save();g.translate(0,-19);g.rotate(tilt);g.translate(0,-53);
    halo(0,-2,74,'#9aeff2',.16+strength*.13);
    oval(0,0,61,61,'#b8e1e5');oval(0,0,58,58,'#263958');
    g.save();g.beginPath();g.arc(0,0,57,0,tau);g.clip();
    const band=['#77e8c4','#8ed2ed','#c9a9ee'];
    for(let i=0;i<3;i++) {
      g.save();g.translate(-70,-32+12*i);g.globalAlpha*=.33+strength*.46;
      g.beginPath();g.moveTo(0,8);g.bezierCurveTo(32,-20+i*4,80,25*Math.sin(t*.8+i),144,-12);
      g.bezierCurveTo(81,16*Math.sin(t*.8+i)+15,37,-5+i*4,0,19);g.fillStyle=band[i];g.fill();g.restore();
    }
    path('M-66 29 Q-44 7 -18 24 Q11 1 33 15 Q55 9 67 27 L67 64 -67 64Z','#a2cdd8');
    path('M-39 27 L-26 5 -13 27 M-36 14 L-26 -4 -16 14','#4b7c81');
    path('M-5 30 L-5 13 8 3 23 13 23 30Z','#8c6269','#5b535e',1.2);
    path('M-11 14 L7 -3 29 14 24 16 7 4 -7 17Z','#f0f5ec');
    oval(8,17,3.8,4.5,'#ffd888');
    path('M-66 33 Q-22 20 4 32 Q42 18 65 25 L65 65 -65 65Z','#e5eff1');
    for(let i=0;i<31;i++) {
      const yy=((i*19.63+t*5+o.motion*(27+i%6))%124)-63;
      const xx=(i*37%110)-55+Math.sin(t*.8+i+yy*.045)*(4+strength*12);
      oval(xx,yy,i%4===0?1.8:1,i%4===0?1.8:1,'#f4fcff');
    }
    g.restore();
    path('M-41 -27 Q-33 -44 -15 -48 M-46 -11 L-45 -15',null,'#efffff',3.4);
    g.restore();
    if(strength>.08) for(let i=0;i<4;i++) {
      const u=(o.motion*.42+i*.23)%1;
      g.save();g.globalAlpha*=strength*Math.sin(u*Math.PI);
      sparkle(-42+i*27+Math.sin(t+i)*6,-145-u*31,2.5+2*strength,band[i%3]);g.restore();
    }
  }

  const puppets = [
    'M-24 15 Q-41 7 -29 -4 Q-28 5 -18 6 Q-19 -2 -10 -9 L-12 -25 -2 -19 Q3 -22 9 -18 L17 -24 15 -8 Q22 -1 16 10 L22 17 -23 17Z',
    'M-2 -8 L-6 -15 -8 -6 Q-21 -22 -37 -15 Q-23 -11 -25 1 Q-14 -4 -12 8 Q-7 3 -4 8 Q0 23 5 8 Q9 1 14 7 Q15 -5 26 1 Q24 -11 37 -15 Q18 -23 7 -5 L6 -15 2 -8Z',
    'M-17 2 Q-22 -5 -19 -20 L-10 -14 Q0 -20 10 -14 L19 -20 Q22 -6 16 2 Q25 14 15 18 L-14 18 Q-25 12 -17 2Z'
  ];
  function theatre(o,t) {
    wood(-72,0,133);wood(72,0,133);
    path('M-68 -126 L68 -126 68 -32 -68 -32Z','#ffd698','#663e55',3.4);
    path('M-68 -125 Q-60 -85 -46 -80 Q-58 -62 -54 -32 L-69 -32Z M68 -125 Q60 -85 46 -80 Q58 -62 54 -32 L69 -32Z','#a84f68','#63344d',2);
    path('M-81 -129 Q-46 -140 0 -160 Q45 -139 81 -129 L78 -119 Q61 -117 50 -128 Q30 -114 16 -132 Q0 -119 -15 -132 Q-32 -113 -52 -127 Q-67 -116 -78 -120Z','#67517b','#493653',3);
    sparkle(0,-143,7,'#ffe3a3');
    const lift=o.pulse[o.choice], flutter=Math.sin(t*4)*(.08+lift*.1);
    g.save();g.translate(0,-56-11*lift);g.rotate(flutter);
    stroke([0,12,1,26],'#805369',2);path(puppets[o.choice],'#55425f');
    if(o.choice!==1){oval(-4,-9,1.8,2.1,'#ffddb1');oval(7,-9,1.8,2.1,'#ffddb1');}
    g.restore();
    path('M-78 -30 Q0 -39 78 -30 L75 -17 Q6 -24 -76 -17Z','#9b6472','#653e55',2);
    for(let i=0;i<3;i++){
      g.save();g.translate(pressed[i],-25);oval(0,0,14,13,i===o.choice?'#ffdb9c':'#c79077');
      g.scale(.28,.28);path(puppets[i],'#59415e');g.restore();
    }
  }

  // A little dragon kite rises in the slipstream as Feza runs past the spool.
  function kite(o,t) {
    const energy=o.energy, drift=Math.sin(t*1.5), x=10+drift*(10+15*energy), y=-94-94*energy;
    path('M-49 0 Q-32 -17 -22 -1 M-62 1 Q-51 -16 -43 -2','#648169');
    g.save();g.translate(-29,-14);g.rotate(-.45);
    path('M-14 -14 L-9 -17 -8 -7 9 -7 10 -17 15 -15 15 15 10 17 8 7 -8 7 -9 16 -14 14Z','#ae8067','#5d5259',2);
    for(let j=-5;j<7;j+=3)stroke([-9,j,9,j-1],'#f1cb8e',1.4);g.restore();
    g.strokeStyle='#e5d5ab';g.lineWidth=1.7;g.beginPath();g.moveTo(-29,-14);g.quadraticCurveTo(x+14,-36-energy*43,x,y+8);g.stroke();
    g.save();g.translate(x,y);g.rotate(.14*drift);
    const flap=Math.sin(t*(2.7+1.6*energy))*.1;
    for(const side of [-1,1]){
      g.save();g.scale(side,1);g.rotate(flap);
      path('M0 5 Q15 -14 47 -23 Q40 -12 42 -2 Q30 -7 28 7 Q17 4 11 18Z','#68b9b1','#565775',2.3);
      path('M6 6 L41 -19 M8 9 L28 5',null,'#b8f0ce',1.5);g.restore();
    }
    path('M0 -26 Q12 -17 14 -1 L0 33 -13 -1 Q-9 -16 0 -26Z','#ef9b78','#775269',2.3);
    path('M0 -19 L8 -1 0 16 -8 -1Z','#ffda93');
    oval(-4,-5,1.6,1.8,'#60485e');oval(4,-5,1.6,1.8,'#60485e');
    let tx=0,ty=28;
    for(let i=0;i<4;i++){
      const next=Math.sin(t*2.6-i*.7)*(6+2.3*i);
      stroke([tx,ty,next,ty+9],'#dcc5a6',1.3);tx=next;ty+=9;
      g.save();g.translate(tx,ty);path('M-6 -3 L0 0 6 -3 5 4 0 1 -5 4Z',material[i%3]);g.restore();
    }
    g.restore();
    if(energy>.22) for(let i=0;i<3;i++){
      const u=(t*.52+i/3)%1;g.save();g.globalAlpha*=energy*Math.sin(Math.PI*u)*.55;
      const sx=x-64+32*u,sy=y+16+i*14;
      g.beginPath();g.moveTo(sx-16,sy+3);g.quadraticCurveTo(sx,sy-3,sx+14,sy);g.strokeStyle='#d9f8d9';g.lineWidth=1.4;g.stroke();g.restore();
    }
  }

  const stars=[
    [[-37,-3],[-23,-16],[0,-20],[23,-15],[36,-3],[17,-7],[0,-10],[-18,-7],[-37,-3]],
    [[-30,-15],[-6,-4],[0,-25],[9,-4],[30,-15],[18,7],[-19,7],[-30,-15]],
    [[-29,4],[-18,-12],[-4,-8],[0,-19],[9,-8],[23,-13],[28,3],[8,9],[-9,9],[-29,4]]
  ];
  function orrery(o,t) {
    const wave=o.pulse[o.choice];
    path('M-38 -2 Q-32 -13 -14 -15 L-7 -37 7 -37 14 -15 Q30 -13 38 -2 Q0 5 -38 -2Z','#8b7489','#4c3d5f',2.6);
    oval(0,-68,39,39,'#c8a471');oval(0,-68,33,33,'#3e425f');
    g.save();g.translate(0,-68);g.rotate(o.angle);
    for(let i=0;i<6;i++){
      g.rotate(tau/6);
      path('M0 -28 Q20 -17 10 -4 L0 0 -6 -9Z',material[i%3],'#e8cc93',1.1);
      oval(0,-38,3.3,3.3,'#fff1c5');
    }
    oval(0,0,5.4,5.4,'#fff1c1');g.restore();
    g.save();g.globalAlpha*=.21+wave*.3;
    path('M-12 -101 L-60 -168 Q0 -200 60 -168 L12 -101Z','#abace9');g.restore();
    g.save();g.translate(0,-151+Math.sin(t)*2);g.scale(1.2,1.2);
    const points=stars[o.choice];
    g.globalAlpha*=.64+wave*.36;g.beginPath();g.moveTo(...points[0]);
    for(let i=1;i<points.length;i++)g.lineTo(...points[i]);
    g.strokeStyle='#e5d3ff';g.lineWidth=1.4;g.stroke();
    for(let i=0;i<points.length-1;i++) sparkle(points[i][0],points[i][1],2.5+1.6*Math.sin(t*1.4+i)**2,'#fff1cd');
    g.restore();
  }

  const draw={6:bells,7:globe,8:theatre,9:kite,11:orrery};
  function play(o,i) {
    if(!usable() || o.cool>0)return;
    o.cool=.16;o.choice=i;o.pulse[i]=1;o.seen|=1<<i;
    if(BOLUM_NO===6)chime('halkaNota',{n:1+i*2});
    if(BOLUM_NO===7){o.energy=Math.min(1,o.energy+.47);chime('kizakTane',{n:i+1});}
    if(BOLUM_NO===8)chime(['kediMiyav','yarasaPir','baykusHu'][i]);
    if(BOLUM_NO===9){o.energy=Math.min(1,o.energy+.46);chime('kanatCirp',o.energy);}
    if(BOLUM_NO===11){o.target+=Math.PI/3;chime('orgNota',i*2);}
  }
  function next(o) { return (o.choice+1)%3; }
  TUR.kaydet('ruyaAtolyesi',{
    guncelle(o,dt) {
      o.cool=Math.max(0,o.cool-dt);
      for(let i=0;i<3;i++)o.pulse[i]=Math.max(0,o.pulse[i]-dt*.82);
      o.angle+=(o.target-o.angle)*Math.min(1,dt*6);
      const dx=P.x-o.x, near=usable() && Math.abs(dx)<98 && Math.abs(P.y-o.y)<170;
      if(BOLUM_NO===9 && near)o.energy=Math.min(1,o.energy+Math.min(320,Math.abs(P.vx||0))*dt*.002);
      o.motion+=dt*o.energy;o.energy=Math.max(0,o.energy-dt*.16);
      // Walking the chimes plays the notes from left to right (and back again).
      const cell=near && Math.abs(dx)<75 ? nearestKey(dx) : -1;
      if(cell>=0 && (o.cell<0 || (BOLUM_NO===6 && cell!==o.cell)))
        play(o,BOLUM_NO===6?cell:next(o));
      o.cell=cell;
    },
    ciz(o,t) {
      g.save();g.translate(o.x,o.y);g.lineJoin='round';g.lineCap='round';
      oval(0,0,BOLUM_NO===9?48:72,5,'rgba(42,35,64,.19)');
      draw[BOLUM_NO](o,t);
      g.restore();
    }
  });
  for(const c of layouts[BOLUM_NO]){
    const o=nesne('ruyaAtolyesi',c,yuzey(c),{choice:0,seen:0,cell:-1,pulse:[0,0,0],cool:0,energy:0,motion:0,angle:0,target:0});
    places.push(o);
  }
  function pointer(e){
    if(!usable() || e.target!==cv || e.button!==0 || dugmede(e.clientX,e.clientY))return;
    const rect=cv.getBoundingClientRect(),wx=cam.x+(e.clientX-rect.left)*DPR/S,wy=cam.y+(e.clientY-rect.top)*DPR/S;
    for(const o of places){
      const dx=wx-o.x,dy=wy-o.y;
      if(Math.abs(dx)>(BOLUM_NO===6?91:BOLUM_NO===8?79:66) || dy>4 || dy<-(BOLUM_NO===9?219:BOLUM_NO===11?187:155))continue;
      play(o,BOLUM_NO===6?nearestKey(dx):BOLUM_NO===8 && dy>-45?nearestKey(dx):next(o));
      e.preventDefault();e.stopPropagation();return;
    }
  }
  addEventListener('pointerdown',pointer,true);
  addEventListener('keydown',e=>{
    if(!usable() || e.repeat || !['Space','ArrowUp','KeyW','Enter'].includes(e.code) ||
        (e.target && /^(BUTTON|INPUT|SELECT|TEXTAREA|A)$/.test(e.target.tagName)))return;
    const o=places.find(p=>Math.abs(p.x-P.x)<103 && Math.abs(p.y-P.y)<180);
    if(o)play(o,BOLUM_NO===6?nearestKey(P.x-o.x):next(o));
  });
})();
