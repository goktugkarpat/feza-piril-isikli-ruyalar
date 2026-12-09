/* İlk beş rüyanın yol üstünde bulunabilen oyuncakları. Her durak bağımsızdır:
   yürüyerek/yüzerek veya doğrudan dokunarak oynanır, sonra yeniden canlanır. */
(() => {
  'use strict';
  if (BOLUM_NO < 1 || BOLUM_NO > 5) return;
  const tau = Math.PI * 2;
  const colours = ['#8cebd1', '#ffabd1', '#ffda83'];
  const mushroomCrowns = new Map(), shells=[];
  const stations = [];
  const columns = {
    1: [11, 196, 412], 2: [72, 216, 395], 3: [13, 84, 570],
    4: [12, 195, 459], 5: [13, 237, 467]
  };
  const waterCols = [605, 535, 565];

  function oval(x, y, rx, ry, colour, rotation = 0) {
    g.fillStyle = colour;
    g.beginPath(); g.ellipse(x, y, rx, ry, rotation, 0, tau); g.fill();
  }
  function line(x1, y1, x2, y2, width, colour) {
    g.lineWidth = width; g.strokeStyle = colour; g.beginPath();
    g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  }
  function diamond(x, y, r, colour) {
    g.fillStyle = colour; g.beginPath(); g.moveTo(x, y-r);
    g.quadraticCurveTo(x+1,y-1,x+r*.72,y); g.quadraticCurveTo(x+1,y+1,x,y+r);
    g.quadraticCurveTo(x-1,y+1,x-r*.72,y); g.quadraticCurveTo(x-1,y-1,x,y-r); g.fill();
  }
  function note(o, step) {
    if (SESSIZ || typeof AU === 'undefined') return;
    const notes = [72, 76, 79, 84];
    AU.sfx('sarki', {n: notes[step % notes.length] + o.variant * 2, g: .68,
      x: clamp(((o.x-cam.x)/VW-.5)*1.2,-.65,.65)});
  }
  function sparks(x,y,colour,n) {
    burst(x, y, n, [colour, '#fff1cb'], 48, .72, 3.2);
  }
  function musicNote(x,y,t,colour) {
    g.save(); g.translate(x,y); g.rotate(-.12 + Math.sin(t*1.5)*.15);
    oval(-2,3,4.6,3.3,colour,-.32);
    line(1.8,2,1.8,-9,1.8,colour);
    g.fillStyle=colour;g.beginPath();g.moveTo(1,-10);
    g.quadraticCurveTo(5,-10,9,-5);g.quadraticCurveTo(5,-7,1,-6);
    g.closePath();g.fill();g.restore();
  }
  const capsX = [-42,0,42], capsY = [-24,-38,-27];
  function crown(colour) {
    if(mushroomCrowns.has(colour))return mushroomCrowns.get(colour);
    const sprite=document.createElement('canvas');sprite.width=88;sprite.height=56;
    const c=sprite.getContext('2d');c.scale(2,2);c.translate(22,19);
    const paint=c.createLinearGradient(-4,-16,4,6);
    paint.addColorStop(0,'#f6f7d9');paint.addColorStop(.29,colour);paint.addColorStop(.74,colour);paint.addColorStop(1,'#527784');
    c.beginPath();c.moveTo(-17,3);c.bezierCurveTo(-15,-10,-5,-19,3,-16);
    c.bezierCurveTo(10,-15,12,-5,18,1);c.bezierCurveTo(12,7,-6,6,-17,3);
    c.fillStyle=paint;c.fill();c.strokeStyle='#48586c';c.lineWidth=1.1;c.stroke();
    c.beginPath();c.moveTo(-16,2);c.quadraticCurveTo(1,0,17,1);c.bezierCurveTo(13,6,-5,7,-16,2);
    c.fillStyle='#d4c3af';c.fill();
    c.strokeStyle='rgba(85,92,116,.65)';c.lineWidth=.75;
    for(let j=-3;j<=3;j++){c.beginPath();c.moveTo(j*5,2);c.quadraticCurveTo(j*3.6,4,j*1.9,5);c.stroke();}
    c.fillStyle='#fffaec';
    for(const [x,y,r] of [[-6,-8,2.8],[-1,-12,1.3],[6,-4,1.8],[-11,-2,1.3],[9,-2,.8]]) {
      c.beginPath();c.ellipse(x,y,r,r*.64,-.35,0,tau);c.fill();
    }
    mushroomCrowns.set(colour,sprite);return sprite;
  }
  function mushrooms(o,t) {
    // Moss and the three amber veins form one instrument. When the last cap
    // sings, the visible veins carry the flourish underneath the caps.
    for(let j=0;j<13;j++) {
      const x=(j-6)*9;
      oval(x,-2+Math.cos(j)*1.4,10,3.8,j%2?'#367b78':'#2e5c64',Math.sin(j)*.13);
    }
    if(o.phrase>0) {
      g.lineWidth=1.5;g.strokeStyle='#c6f2cf';g.beginPath();g.moveTo(-52,-5);
      g.bezierCurveTo(-30,-11,-17,1,0,-5);g.bezierCurveTo(19,-13,36,0,54,-6);g.stroke();
      const u=(3.2-o.phrase)*.9%1;
      diamond(-50+u*100,-5-Math.sin(u*Math.PI*3)*3,4,'#ffedb3');
    }
    for (let i=0;i<3;i++){
      const x=capsX[i], lit=!!(o.mask & (1<<i));
      const c=colours[(i+o.variant)%3];
      const y=capsY[i]+Math.sin(t*2+i)*1.3 + o.pulse[i]*4;
      line(x+2,0,x,y,5,'#507c82'); line(x,0,x-1,y,2,'#a7d8c7');
      dglow(c,x,y,lit?36:23,lit?.46:.21);
      g.drawImage(crown(c),x-22,y-19,44,28);
      if (lit || o.phrase > 0) {
        const lift=o.phrase>0?20:0;
        musicNote(x+Math.cos(t*1.6+i)*10,y-29-lift+Math.sin(t*2+i)*7,t+i,c);
      }
    }
  }
  function stone(o,t) {
    // The launch shelf belongs to the shore; the skips travel over the lake surface.
    const surface = BOLUM.gollar.find(l=>o.x<=l.x1 && l.x0<o.x+T*3);
    const water=surface ? surface.su-o.y : 9;
    const shine=colours[o.variant];
    oval(-9,-4,26,7,'#526f89'); oval(-12,-8,19,5,'#8fb4c0',-.15);
    for(let i=0;i<3;i++) {
      const x=-32+i*5, y=-28-i%2*9;
      g.lineWidth=1.4;g.strokeStyle='#789b91';g.beginPath();g.moveTo(-21+i*3,0);
      g.quadraticCurveTo(x-2,-14,x,y);g.stroke();oval(x,y,2.3,5,'#bab28a',-.12);
    }
    if (o.flight<=0) {
      dglow('#a7dfff',2,-17,31,.33); oval(2,-15,13,4.8,'#c2e8fa',-.23);
      diamond(4,-19+Math.sin(t*2)*2,4,'#fff2a9');
    }
    const step=58, duration=.51;
    for (let i=1;i<=3;i++){
      const x=step*i, age=o.flight>0?o.flight-i*duration:-1;
      const pulse=age>=0 && age<.75 ? 1-age/.75 : 0;
      g.strokeStyle=pulse?'rgba(255,227,155,'+pulse+')':'rgba(131,209,232,.40)';
      g.lineWidth=pulse?2.2:1.4;g.beginPath();
      g.ellipse(x,water,pulse?10+(1-pulse)*24:9, pulse?2.5+(1-pulse)*4:2.7,0,0,tau);g.stroke();
      if (o.flight<=0) diamond(x,water-7+Math.sin(t*2+i)*2,2.2,shine);
      if(pulse>0) {
        const p=1-pulse;
        for(let j=-2;j<=2;j++)oval(x+j*(3+p*8),water-p*(1-p)*72+Math.abs(j)*p*3,1.4,2.2,shine,j*.21);
      }
    }
    if (o.flight>0 && o.flight<duration*3) {
      const progress=o.flight/duration, f=progress%1;
      const x=progress*step, y=water-(1-progress/3)*18-Math.sin(f*Math.PI)*(54-9*Math.floor(progress));
      g.save();g.translate(x,y);g.rotate(progress*6);
      dglow('#b7edff',0,0,18,.42);oval(0,0,8,3.3,'#effaff');g.restore();
    }
  }
  function kiteX(o,t) { return 38+38*Math.min(1,o.lift)+Math.sin(t*1.4)*6; }
  function kiteY(o,t) { return -15-97*Math.min(1,o.lift)+Math.cos(t*1.9)*3; }
  function kite(o,t) {
    const cx=0,cy=-65, speed=Math.min(1,o.spin/4);
    line(-2,0,cx,cy,4,'#956f72'); line(0,-1,cx+1,cy,1.4,'#ffe8b3');
    g.save();g.translate(cx,cy);g.rotate(o.angle);
    for(let i=0;i<4;i++) {
      const paper=['#ffb8ca','#ffdd9c','#8de7d2','#aac9ff'];
      g.fillStyle=paper[(i+o.variant)%4];g.beginPath();g.moveTo(0,0);g.lineTo(3,-26);
      g.quadraticCurveTo(23,-25,23,-12);g.closePath();g.fill();
      g.fillStyle='rgba(126,101,147,.25)';g.beginPath();g.moveTo(0,0);g.lineTo(23,-12);
      g.quadraticCurveTo(18,-17,12,-16);g.closePath();g.fill();
      line(0,0,3,-25,1.1,'rgba(255,255,255,.67)');g.rotate(Math.PI/2);
    }
    oval(0,0,4,4,'#c3a186');oval(-1,-1,2.6,2.6,'#fff3c3');g.restore();
    const x=kiteX(o,t), y=kiteY(o,t);
    g.lineWidth=1.4;g.strokeStyle='#a3a2aa';g.beginPath();g.moveTo(0,-7);
    g.quadraticCurveTo(25,y+24,x,y);g.stroke();
    g.save();g.translate(x,y);g.rotate(.1+Math.sin(t*2)*.12);
    g.fillStyle='#ec899f';g.beginPath();g.moveTo(0,-15);g.lineTo(15,0);g.lineTo(-2,20);g.lineTo(-12,0);g.closePath();g.fill();
    g.fillStyle='#ffe4a1';g.beginPath();g.moveTo(0,-15);g.lineTo(15,0);g.lineTo(-2,20);g.closePath();g.fill();
    line(-12,0,15,0,1,'#ffefcf');line(-2,20,0,-15,1,'#ffefcf');
    for(let i=1;i<5;i++) {
      const dx=-2+Math.sin(t*(2+speed)+i*.6)*i*1.8;
      line(-2+Math.sin(t*(2+speed)+(i-1)*.6)*(i-1)*1.8,20+(i-1)*5,dx,20+i*5,1.2,'#cc8a89');
      if(i%2===0) oval(dx,20+i*5,4,2,'#f7aec9',.45);
    }
    g.restore();
  }
  function fish(x,y,s,t,colour) {
    g.save();g.translate(x,y);g.scale(s,s);
    const tail=Math.sin(t*8)*2;
    g.fillStyle='#eaaa84';g.beginPath();g.moveTo(-7,0);g.lineTo(-17,-6+tail);g.quadraticCurveTo(-13,0,-17,7+tail);g.closePath();g.fill();
    oval(0,0,11,7,colour);oval(2,-2,2.1,4.7,'#ffe2bf',-.28);oval(7,-2,1.6,1.6,'#243a51');g.restore();
  }
  const bubbleX=[0,50,94],bubbleY=[-3,-29,-61];
  function shellArt(variant) {
    if(shells[variant])return shells[variant];
    const sprite=document.createElement('canvas');sprite.width=160;sprite.height=126;
    const c=sprite.getContext('2d');c.scale(2,2);c.translate(39,39);
    const palettes=[['#ad708b','#f6b4ab'],['#957698','#e6bad4'],['#b37f72','#efd2aa']];
    const [edge,face]=palettes[variant];
    const outline=()=>{
      c.beginPath();c.moveTo(-7,18);c.bezierCurveTo(-18,13,-28,4,-32,-9);
      c.quadraticCurveTo(-38,-20,-27,-22);c.quadraticCurveTo(-24,-32,-14,-29);
      c.quadraticCurveTo(-7,-38,1,-31);c.quadraticCurveTo(12,-34,15,-24);
      c.quadraticCurveTo(27,-25,27,-14);c.quadraticCurveTo(36,-10,29,-2);
      c.quadraticCurveTo(24,9,2,20);c.closePath();
    };
    outline();const wash=c.createLinearGradient(-12,-34,8,19);
    wash.addColorStop(0,'#fbe8dc');wash.addColorStop(.25,face);wash.addColorStop(.54,'#d4a4b5');wash.addColorStop(.75,face);wash.addColorStop(1,edge);
    c.fillStyle=wash;c.fill();c.save();c.clip();
    for(let j=0;j<8;j++){
      const theta=(-167+j*21)*Math.PI/180;
      const x=-3+Math.cos(theta)*66,y=17+Math.sin(theta)*66;
      c.beginPath();c.moveTo(-3,17);c.quadraticCurveTo(x*.66,y*.35,x,y);c.lineWidth=2.8;c.strokeStyle='rgba(117,82,117,.38)';c.stroke();
      c.beginPath();c.moveTo(-3,16);c.quadraticCurveTo(x*.66+2,y*.35,x+2,y);c.lineWidth=1.3;c.strokeStyle='rgba(255,247,222,.82)';c.stroke();
    }
    for(let j=0;j<4;j++){
      c.beginPath();c.ellipse(-3,17,12+j*8,7+j*7,-.08,-Math.PI+.17,-.13);
      c.strokeStyle='rgba(255,238,220,.39)';c.lineWidth=.8;c.stroke();
    }
    c.restore();outline();c.lineWidth=1.35;c.strokeStyle=edge;c.stroke();
    c.fillStyle=edge;c.beginPath();c.ellipse(-3,17,9,3.3,-.06,0,tau);c.fill();
    c.fillStyle='#f9debe';c.beginPath();c.ellipse(-4,15.6,6,1.5,-.06,0,tau);c.fill();
    shells[variant]=sprite;return sprite;
  }
  function reef(o,t) {
    const phase=o.phrase>0?1-o.phrase/3.2:0;
    const bob=Math.sin(t*1.4)*2;
    // A feather kelp grows up from the sea floor and cradles the shell.
    const depth=o.bed-o.y, sway=9*Math.sin(t*.8);
    g.strokeStyle='#5aa39d';g.lineWidth=2.4;g.beginPath();g.moveTo(-34,depth);
    g.bezierCurveTo(-60+sway,depth*.66,8-sway,depth*.38,-20,13);g.stroke();
    for(let j=1;j<=8;j++) {
      const u=j/9, ix=1-u;
      const x=ix**3*-34+3*ix**2*u*(-60+sway)+3*ix*u**2*(8-sway)+u**3*-20;
      const y=depth*(ix**3+3*ix**2*u*.66+3*ix*u**2*.38)+u**3*13;
      const side=j%2?1:-1;
      oval(x+side*6,y-5,10,2.9,j%2?'#549c91':'#457f8b',side*-.56);
    }
    g.drawImage(shellArt(o.variant),-54,-40,80,63);
    for(let i=0;i<3;i++) {
        const x=bubbleX[i],y=bubbleY[i]+bob,filled=!!(o.mask&(1<<i));
      if(!filled) {
        g.beginPath();g.ellipse(x,y,12,13,0,0,tau);g.strokeStyle='#a5e8ed';g.lineWidth=1.7;g.stroke();
        g.beginPath();g.arc(x-1,y-1,8,3.5,4.7);g.strokeStyle='#fff3d7';g.stroke();
        fish(x,y,.44,t+i,colours[(i+o.variant)%3]);
      } else {
        fish(x+18+phase*72+12*Math.sin(t*1.8+i),y-14-phase*27+Math.sin(t*3+i)*7,.9,t+i,colours[(i+o.variant)%3]);
      }
    }
  }
  function crystalPetal(x,y,h,w,tilt,colour) {
    g.save();g.translate(x,y);g.rotate(tilt);
    g.fillStyle=colour;g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h*.63);g.lineTo(0,-h);g.lineTo(w,-h*.69);g.lineTo(w*.8,0);g.closePath();g.fill();
    g.fillStyle='rgba(255,249,207,.53)';g.beginPath();g.moveTo(-w,-h*.63);g.lineTo(0,-h);g.lineTo(-1,0);g.lineTo(-w,0);g.fill();
    g.restore();
  }
  function geode(o,t) {
    const bloom=o.open;
    oval(-8,-1,29,5,'#6a5167');oval(16,-1,20,4,'#966171');
    dglow('#ffb583',0,-21-bloom*22,34+bloom*49,.26+bloom*.24);
    if(bloom>.01) for(let i=-2;i<=2;i++){
      const h=(65-Math.abs(i)*11)*bloom;
      crystalPetal(i*4,-9,h,6+bloom*2.5,i*.26,['#f8a198','#f4d695','#ba9cfe','#95e1d1','#faaf9d'][(i+2+o.variant)%5]);
    }
    for(const side of [-1,1]){
      g.save();g.translate(side*bloom*10,0);g.rotate(side*bloom*.23);g.scale(side,1);
      g.fillStyle='#584e68';g.beginPath();g.moveTo(-1,0);g.lineTo(21,-1);g.lineTo(29,-12);g.lineTo(23,-32);g.lineTo(8,-42);g.lineTo(-1,-37);g.closePath();g.fill();
      g.fillStyle='#8b7383';g.beginPath();g.moveTo(8,-42);g.lineTo(23,-32);g.lineTo(17,-27);g.lineTo(2,-31);g.closePath();g.fill();
      g.fillStyle='#a46e72';g.beginPath();g.moveTo(17,-27);g.lineTo(29,-12);g.lineTo(20,-6);g.lineTo(9,-15);g.closePath();g.fill();
      g.restore();
    }
    const depth=2+o.hits*2;
    const crack=[[-2,-39],[3,-32],[-5,-27],[2,-21],[-3,-15],[5,-9],[-1,-3]];
    g.beginPath();g.moveTo(...crack[0]);
    for(let i=1;i<Math.min(crack.length,depth);i++)g.lineTo(...crack[i]);
    g.lineWidth=2;g.strokeStyle='#ffd997';g.stroke();
    diamond(1,-38-bloom*37+Math.sin(t*2)*2,3+bloom*2,'#fff3bf');
  }

  const drawers=[null,mushrooms,stone,kite,reef,geode];
  function play(o,index) {
    if(o.cool>0 || o.phrase>0) return false;
    const i=index||0;
    if (BOLUM_NO===1 || BOLUM_NO===4) {
      if(o.mask&(1<<i))return false;
      o.mask |= 1<<i; o.pulse[i]=1;
      const x=BOLUM_NO===1?capsX[i]:bubbleX[i], y=BOLUM_NO===1?capsY[i]:bubbleY[i];
      sparks(o.x+x,o.y+y,colours[(i+o.variant)%3],8);note(o,i);
      if(o.mask===7)o.phrase=3.2;
      o.cool=.09;
    } else if(BOLUM_NO===2) {
      if(o.flight>0)return false;
      o.flight=.001;o.bounces=0;note(o,0);o.cool=.2;
    } else if(BOLUM_NO===3) {
      o.spin=Math.min(12,o.spin+5);o.cool=.22;note(o,Math.min(3,Math.floor(o.spin/3)));
    } else {
      o.hits++;note(o,o.hits-1);sparks(o.x,o.y-30,'#ffbe8e',4+o.hits*2);o.cool=.25;
      if(o.hits===3)o.phrase=4;
    }
    return true;
  }
  function partAt(o,dx,dy,walking) {
    if (BOLUM_NO===1 || BOLUM_NO===4) {
      const xs=BOLUM_NO===1?capsX:bubbleX,ys=BOLUM_NO===1?capsY:bubbleY;
      let found=-1, best=1;
      for(let i=0;i<3;i++) {
        const d=((dx-xs[i])/(walking?19:27))**2+((dy-ys[i])/(walking?48:29))**2;
        if(d<best){best=d;found=i;}
      }
      return found;
    }
    if(BOLUM_NO===3 && !walking) {
      const kx=dx-kiteX(o,now), ky=dy-kiteY(o,now);
      if(Math.abs(kx)<24 && ky>-25 && ky<42)return 0;
    }
    const cy=BOLUM_NO===3?-65:BOLUM_NO===2?-15:-22;
    return Math.abs(dx)<(walking?26:35) && Math.abs(dy-cy)<(walking?55:38) ? 0 : -1;
  }
  TUR.kaydet('ruyaOyuncagi',{
    guncelle(o,dt) {
      o.cool=Math.max(0,o.cool-dt);
      for(let i=0;i<3;i++)o.pulse[i]=Math.max(0,o.pulse[i]-dt*3);
      if(o.phrase>0){o.phrase=Math.max(0,o.phrase-dt);if(!o.phrase){o.mask=0;o.hits=0;}}
      if(o.flight>0){
        o.flight+=dt;
        const bounces=Math.min(3,Math.floor(o.flight/.51));
        if(bounces>o.bounces){o.bounces=bounces;note(o,bounces);}
        if(o.flight>2.45)o.flight=0;
      }
      o.angle=(o.angle+(o.spin+.2)*dt)%tau;
      o.spin=Math.max(0,o.spin-dt*1.35);
      o.lift+=(Math.min(1,o.spin/5)-o.lift)*Math.min(1,dt*2.7);
      o.open+=((o.hits===3?1:o.hits*.14)-o.open)*Math.min(1,dt*4.5);
      if(DURUM!=='oyun'||P.ucus||P.fade>0)return;
      const i=partAt(o,P.x-o.x,P.y-PH*.5-o.y,true);
      if(i!==o.last && i>=0) play(o,i);
      if(BOLUM_NO===3 && i===0 && o.ground && !P.ground) play(o,0);
      o.last=i;o.ground=P.ground;
    },
    ciz(o,t) {
      g.save();g.translate(o.x,o.y);g.lineCap='round';g.lineJoin='round';
      drawers[BOLUM_NO](o,t);g.restore();
    }
  });
  columns[BOLUM_NO].forEach((col,i)=>{
    const o=nesne('ruyaOyuncagi',col,BOLUM_NO===4?waterCols[i]:yuzey(col),{
      variant:i,bed:yuzey(col),pulse:[0,0,0],mask:0,cool:0,phrase:0,flight:0,bounces:0,
      angle:i*.8,spin:0,lift:0,hits:0,open:0,last:-1,ground:true
    });
    stations.push(o);
  });

  // The original discoveries also change their surroundings. Attach these to
  // the real story events so the results persist when Feza walks back.
  if(BOLUM_NO===1) {
    const beds=new Map();
    for(const fl of NESNELER.filter(n=>n.tip==='cicek')){
      const col=Math.floor(fl.x/T);
      if(Math.abs(yuzey(col)-fl.y)>12) continue; // hanging branch flowers have no forest floor
      const stems=[];
      for(let j=0;j<7;j++){
        const x=fl.x+27+j*12, y=yuzey(x/T);
        if(Math.abs(y-fl.y)<=T)stems.push({x,y,h:12+(j*7)%19});
      }
      const bed=nesne('cicekIsikIzi',col,fl.y,{stems,lit:null,colour:colours[beds.size%3]});
      beds.set(fl,bed);
    }
    OLAY.on('cicek',fl=>{const bed=beds.get(fl);if(bed && bed.lit===null)bed.lit=now;});
    TUR.kaydet('cicekIsikIzi',{ciz(o,t){
      if(o.lit===null)return;
      const age=Math.max(0,now-o.lit);
      g.save();g.lineCap='round';
      for(let i=0;i<o.stems.length;i++){
        const stem=o.stems[i],u=smooth(clamp((age-i*.13)/.58,0,1));
        if(!u)continue;
        const x=stem.x+Math.sin(t*1.5+i)*2,y=stem.y-stem.h*u;
        g.lineWidth=1.5;g.strokeStyle='#67af9e';g.beginPath();g.moveTo(stem.x,stem.y);
        g.quadraticCurveTo(stem.x-6,y+4,x,y);g.stroke();
        oval(x-3,y+5,4.1,2,'#78b9a7',.6);
        g.fillStyle=o.colour;g.beginPath();g.moveTo(x-4*u,y+3);g.quadraticCurveTo(x-3*u,y-7*u,x,y-6*u);g.quadraticCurveTo(x+5*u,y-5*u,x+5*u,y+3);g.quadraticCurveTo(x+1,y+1,x-4*u,y+3);g.fill();
        if(age<2.4)diamond(x+2,y-11-age*2,3*Math.max(0,1-age/2.4), '#ffefcb');
      }
      if(o.stems.length && age>.4) {
        const u=(t*.17)%1,st=o.stems[Math.min(o.stems.length-1,Math.floor(u*o.stems.length))];
        diamond(st.x+Math.sin(t*1.8)*8,st.y-st.h-13+Math.cos(t*1.5)*5,4+Math.sin(t*2)*1.5,o.colour);
      }
      g.restore();
    }});
  }
  if(BOLUM_NO===2) {
    const stars=NESNELER.filter(n=>n.tip==='yildiz');
    for(const lake of BOLUM.gollar){
      const bank=lake.x0+4*T;
      NESNELER.push({tip:'golTakimAynasi',x:bank,y:lake.su+20});
    }
    TUR.kaydet('golTakimAynasi',{ciz(o,t){
      g.save();g.translate(o.x,o.y);g.lineCap='round';
      let previous=null;
      for(const star of stars) {
        if(star.durum!=='yerlesti')continue;
        const x=(star.gokX-.3)*290,y=(.32-star.gokY)*110+Math.sin(t*1.45+star.gokX*13)*1.5;
        if(previous && Math.abs(x-previous.x)<48)line(previous.x,previous.y,x,y,1,'rgba(176,216,248,.32)');
        const brightness=Math.max(0,1-star.t*.38);
        oval(x,y,4.5+brightness*3,1.25,'#97cfdf');
        diamond(x,y,2.6+brightness*2,'#fff3c9');
        if(brightness>.01){g.strokeStyle='rgba(199,236,255,'+brightness*.52+')';g.lineWidth=1;
          g.beginPath();g.ellipse(x,y,9+star.t*13,2+star.t*1.8,0,0,tau);g.stroke();}
        previous={x,y};
      }
      g.restore();
    }});
  }
  if(BOLUM_NO===3) {
    const looms=new Map();
    for(const sheep of NESNELER.filter(n=>n.tip==='kuzu')){
      const loom={tip:'bulutDokumasi',x:sheep.x,y:sheep.y-12,dyed:null};
      looms.set(sheep,loom); NESNELER.push(loom);
    }
    OLAY.on('kuzu',event=>{
      const loom=looms.get(event.o);
      if(loom && loom.dyed===null) {loom.dyed=now;loom.wool=KZ_RENK[event.renkI].a;}
    });
    TUR.kaydet('bulutDokumasi',{ciz(o,t){
      if(o.dyed===null)return;
      const growth=clamp((now-o.dyed)/2.25,0,1);
      g.save();g.translate(o.x+32,o.y-19);
      for(let row=0;row<3;row++){
        g.beginPath();const count=24;
        for(let j=0;j<=count;j++){
          const u=j/count*growth, x=u*125, y=10*Math.sin(u*4+t*.8)-Math.sin(u*Math.PI)*26+row*4;
          if(j)g.lineTo(x,y);else g.moveTo(x,y);
        }
        g.strokeStyle=row===1?'#fff2d7':o.wool;g.lineWidth=row===1?1.4:2.4;
        g.globalAlpha=.74-row*.11;g.stroke();
      }
      for(let i=0;i<6;i++){
        const u=(i+.3)/6;if(u>growth)continue;
        const x=u*125,y=10*Math.sin(u*4+t*.8)-Math.sin(u*Math.PI)*26+8;
        g.globalAlpha=.84;g.beginPath();g.moveTo(x,y);g.lineTo(x+10,y+2);g.lineTo(x+6,y+12+Math.sin(t*2+i)*2);g.closePath();
        g.fillStyle=i%2?'#fbe6b6':o.wool;g.fill();
      }
      g.restore();
    }});
  }
  if(BOLUM_NO===4) {
    const friends=NESNELER.filter(n=>n.tip==='denizati');
    const destinations=NESNELER.filter(n=>n.tip==='ahtapot'||n.tip==='buyukInci');
    for(const target of destinations){
      const x=target.x-195;
      NESNELER.push({tip:'inciMercanDali',x,y:target.y+24,bed:yuzey(x/T)});
    }
    TUR.kaydet('inciMercanDali',{ciz(o,t){
      g.save();g.translate(o.x,o.y);g.lineCap='round';
      const depth=o.bed-o.y;
      g.lineWidth=4;g.strokeStyle='#518985';g.beginPath();g.moveTo(9,depth);
      g.bezierCurveTo(-32,depth*.62,19,depth*.32,0,0);g.stroke();
      for(let i=0;i<friends.length;i++){
        const s=friends[i], k=s.dnz;
        if(!k)continue;
        const dx=(i-2)*13,dy=-52+Math.abs(i-2)*8;
        const sway=Math.sin(t*1.3+i*.5)*2.2;
        g.strokeStyle=s.done?'#d49a92':'#739999';g.lineWidth=3.3;g.beginPath();
        g.moveTo(0,0);g.quadraticCurveTo(dx*.35,-16,dx+sway,dy);g.stroke();
        line(dx*.7,-20,dx+4+sway,dy+12,2.1,'#8f9fa0');
        if(s.done){
          dglow(k.renk,dx+sway,dy,20,.34);
          oval(dx+sway,dy,5,6,k.renk);oval(dx+sway-1.7,dy-1.8,1.6,2,'#fff5dc');
          const u=(t*.42+i*.29)%1;
          g.strokeStyle='rgba(195,243,241,'+Math.sin(u*Math.PI)*.74+')';
          g.lineWidth=1;g.beginPath();g.arc(dx+sway+Math.sin(u*7)*4,dy-u*32,2+u*2,0,tau);g.stroke();
        }else oval(dx+sway,dy,3.7,4.6,'#739797');
      }
      g.restore();
    }});
  }
  addEventListener('pointerdown',e=>{
    if(e.target!==cv || (e.pointerType==='mouse'&&e.button!==0) ||
      DURUM!=='oyun'||P.ucus||P.fade>0||dugmede(e.clientX,e.clientY))return;
    const wx=cam.x+e.clientX*DPR/S,wy=cam.y+e.clientY*DPR/S;
    for (const o of stations) {
      if(Math.abs(P.x-o.x)>VW*.8)continue;
      const i=partAt(o,wx-o.x,wy-o.y,false);
      if(i<0)continue;
      play(o,i); e.preventDefault();e.stopPropagation();return;
    }
  },true);
})();
