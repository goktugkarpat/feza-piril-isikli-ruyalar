/* Babaannemin Mutfağı. Oyun alanı üç bitişik oda olarak boyanır. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, FLOOR = 720, SPAN = 1152, TERRACE_WIDTH = 1216;
  const panels = [], floors = [];
  function oval(c,x,y,rx,ry,fill,rot=0) {
    c.fillStyle=fill; c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,TAU); c.fill();
  }
  function rounded(c,x,y,w,h,r) {
    if(typeof c.roundRect==='function'){c.roundRect(x,y,w,h,r);return;}
    r=Math.min(r,w*.5,h*.5);c.moveTo(x+r,y);c.lineTo(x+w-r,y);
    c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);
    c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);
    c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();
  }
  function box(c,x,y,w,h,fill,r=0) {
    c.fillStyle=fill;
    if (!r) { c.fillRect(x,y,w,h); return; }
    c.beginPath(); rounded(c,x,y,w,h,r); c.fill();
  }
  function gradient(c,x,y,xx,yy,stops) {
    const gr=c.createLinearGradient(x,y,xx,yy);
    for (const [t,color] of stops) gr.addColorStop(t,color);
    return gr;
  }
  function line(c,col,size,points,close=false) {
    c.beginPath(); c.moveTo(points[0],points[1]);
    for(let n=2;n<points.length;n+=2) c.lineTo(points[n],points[n+1]);
    if(close)c.closePath(); c.strokeStyle=col; c.lineWidth=size; c.stroke();
  }
  function face(c,col,points) {
    c.fillStyle=col; c.beginPath(); c.moveTo(points[0],points[1]);
    for(let n=2;n<points.length;n+=2)c.lineTo(points[n],points[n+1]);
    c.closePath(); c.fill();
  }
  function local(c,x,y,k,fn) {c.save();c.translate(x,y);c.scale(k,k);fn();c.restore();}
  function stroke(c,col,w) {c.strokeStyle=col;c.lineWidth=w;c.stroke();}
  function tulip(c,x,y,k,col,leaf) {
    local(c,x,y,k,()=>{
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(3,-13,0,-31);stroke(c,leaf,2.8);
      for(const s of [-1,1]) {
        c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(12*s,-18,15*s,-20);c.quadraticCurveTo(12*s,-4,0,-3);c.fillStyle=leaf;c.fill();
      }
      c.beginPath();c.moveTo(-10,-42);c.quadraticCurveTo(-6,-39,-5,-34);c.lineTo(0,-46);c.lineTo(4,-34);c.lineTo(11,-42);
      c.quadraticCurveTo(12,-26,0,-24);c.quadraticCurveTo(-10,-25,-10,-42);c.fillStyle=col;c.fill();
    });
  }
  function plate(c,x,y,r,colour) {
    oval(c,x+2,y+3,r,r,'#967451');oval(c,x,y,r,r,'#fff1d4');
    c.beginPath();c.arc(x,y,r*.84,0,TAU);stroke(c,colour,r*.07);
    for(let j=0;j<10;j++) {const a=j*TAU/10;oval(c,x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7,r*.065,r*.035,colour,a);}
    tulip(c,x,y+r*.33,r*.025,colour,'#497f77');
  }
  function vessel(c,x,y,k,body,neck,shape) {
    local(c,x,y,k,()=>{
      if(shape==='jug'){
        c.beginPath();c.moveTo(8,-36);c.bezierCurveTo(36,-43,32,-11,13,-12);stroke(c,'#674e48',7);stroke(c,neck,3.3);
      }
      c.beginPath();c.moveTo(-10,-44);c.lineTo(10,-44);c.quadraticCurveTo(7,-36,12,-29);c.bezierCurveTo(25,-20,22,-4,14,0);
      c.quadraticCurveTo(0,4,-14,0);c.bezierCurveTo(-22,-7,-23,-19,-13,-29);c.quadraticCurveTo(-8,-36,-10,-44);
      c.fillStyle=body;c.fill();stroke(c,'rgba(63,49,42,.45)',1.6);
      box(c,-11,-45,22,5,neck,2);c.beginPath();c.moveTo(-16,-14);c.quadraticCurveTo(0,-7,18,-14);stroke(c,neck,3);
      oval(c,-11,-21,2.6,5,'#ffffff69',.45);
    });
  }
  function jars(c,x,y,n,k=1) {
    const colours=['#bb6650','#c99a46','#738a6b','#8d6373'];
    for(let i=0;i<n;i++)local(c,x+i*44*k,y,k,()=>{
      const h=30+(i%3)*6;box(c,-14,-h,28,h,'#ccbfa4',6);box(c,-12,-h+3,24,h-4,'#eee2bd',5);
      box(c,-10,-h*.65,20,h*.63,colours[i%4],4);box(c,-16,-h-4,32,7,'#927351',3);box(c,-9,-h+4,3,h-10,'#fff9e8a6',1.5);
    });
  }
  function shelf(c,x,y,w) {
    for(const a of [x+19,x+w-29]){face(c,'#ac7453',[a,y+3,a+15,y+4,a,y+23]);}
    box(c,x,y,w,8,'#8f604e',2);box(c,x-2,y,w+4,4,'#d29868',2);
  }
  function pot(c,x,y,k,body) {
    local(c,x,y,k,()=>{
      c.beginPath();c.moveTo(-38,-20);c.bezierCurveTo(-67,-45,-78,-15,-40,-11);stroke(c,'#7e4938',6);
      c.beginPath();c.moveTo(38,-20);c.bezierCurveTo(67,-45,78,-15,40,-11);stroke(c,'#7e4938',6);
      c.beginPath();c.moveTo(-46,-29);c.bezierCurveTo(-42,4,-34,6,0,6);c.bezierCurveTo(36,6,43,4,46,-29);c.closePath();c.fillStyle=body;c.fill();
      c.beginPath();c.moveTo(-48,-28);c.quadraticCurveTo(-22,-44,0,-40);c.quadraticCurveTo(26,-39,48,-28);c.closePath();c.fillStyle='#dd9e68';c.fill();
      oval(c,0,-41,8,4,'#62483e');box(c,-48,-29,96,4,'#936247',2);oval(c,-26,-14,4,8,'#ffe2a671',.32);
    });
  }
  function loaf(c,x,y,k) {
    local(c,x,y,k,()=>{
      oval(c,0,1,31,13,'#bc703c',-.13);oval(c,-2,-3,30,13,'#efb766',-.13);
      for(const p of [-13,0,12]){c.beginPath();c.moveTo(p-2,-10);c.quadraticCurveTo(p+4,-6,p+5,-1);stroke(c,'#bb824b',2.7);}
    });
  }
  function ridge(t,i) {
    return [.56,.69,.82][i]+Math.sin(t*5+i*1.4)*.077+Math.sin(t*12+i*.65)*.021;
  }
  function cypress(c,x,y,k,col) {
    local(c,x,y,k,()=>{
      box(c,-1.5,-13,3,14,'#718b71');
      c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(-5,-29,-9,-5,-2,-4);c.quadraticCurveTo(9,-1,4,-21);c.quadraticCurveTo(3,-27,0,-34);c.fillStyle=col;c.fill();
    });
  }
  function hillsideHouse(c,x,y,k,colour) {
    local(c,x,y,k,()=>{
      face(c,'#e4c7a2',[-20,-17,7,-17,7,1,-20,-1]);face(c,'#cfb18f',[7,-17,19,-22,19,-4,7,1]);
      face(c,colour,[-23,-16,-12,-29,11,-29,7,-16]);face(c,'#ab7f69',[7,-16,11,-29,22,-22,19,-18]);
      box(c,2,-31,3,7,'#bc977c');box(c,-15,-11,5,6,'#8d9e94',1);box(c,-4,-11,4,10,'#9f9a7e',1);
    });
  }
  function hills(c,x,y,w,h) {
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    const gr=gradient(c,x,y,x,y+h,[[0,'#83d2d7'],[.57,'#e6e9c9'],[1,'#ffe0a7']]);box(c,x,y,w,h,gr);
    oval(c,x+w*.71,y+h*.26,h*.09,h*.09,'#fff0b1');oval(c,x+w*.70,y+h*.25,h*.066,h*.066,'#fff6cf');
    for(let i=0;i<3;i++){
      c.fillStyle=gradient(c,x,y+h*.53,x,y+h,[[0,['#b1c8b6','#9bbca4','#83a78e'][i]],[1,['#b9cbb4','#9bb694','#6e9a81'][i]]]);
      c.beginPath();c.moveTo(x,y+h);
      for(let j=0;j<=60;j++){const t=j/60;c.lineTo(x+w*t,y+h*ridge(t,i));}
      c.lineTo(x+w,y+h);c.closePath();c.fill();
      if(i===0)continue;
      for(let band=0;band<3;band++){
        const begin=(i===1?.18:.54)+band*.015,end=begin+.15;
        c.beginPath();
        for(let j=0;j<=13;j++){const t=begin+(end-begin)*j/13,yy=y+h*(ridge(t,i)+.036+band*.013+.013*Math.sin(j*Math.PI/13));
          if(j)c.lineTo(x+w*t,yy);else c.moveTo(x+w*t,yy);}
        stroke(c,i===1?'#c5cda44f':'#b7bf9161',Math.max(.6,h*.0045));
      }
      // Roots, thresholds and shadows share the same hillside height as the painted ridge.
      const houseGroups=i===1?[.12,.147,.436,.706]:[.26,.29,.79,.817];
      for(const t of houseGroups){
        const by=y+h*ridge(t,i)+h*.027,hk=h*(i===1?.00085:.00128);
        oval(c,x+w*t+3*hk,by,23*hk,2.8*hk,'#5f866d40');hillsideHouse(c,x+w*t,by,hk,i===1?'#bd907b':'#bf806b');
      }
      const trees=i===1?[.085,.106,.48,.52,.55,.89,.95]:[.21,.235,.37,.66,.73,.85,.88];
      for(const t of trees)cypress(c,x+w*t,y+h*(ridge(t,i)+.02),h*(i===1?.00079:.00118),i===1?'#87a58f':'#658e79');
      if(i===2){
        c.beginPath();c.moveTo(x+w*.36,y+h);c.bezierCurveTo(x+w*.51,y+h*.93,x+w*.20,y+h*.92,x+w*.275,y+h*(ridge(.275,i)+.03));
        stroke(c,'#d2c69a',h*.01);
      }
    }
    c.restore();
  }
  function windowBox(c,x,y,w,h) {
    const r=14;box(c,x+5,y+8,w,h,'#c18f6d',r);box(c,x,y,w,h,'#97664f',r);
    box(c,x+5,y+5,w-10,h-10,'#f7e4b8',r-2);c.save();c.beginPath();rounded(c,x+12,y+12,w-24,h-24,5);c.clip();
    hills(c,x+12,y+12,w-24,h-24);c.restore();
    box(c,x+w*.5-3,y+8,6,h-15,'#fcf1cd');box(c,x+9,y+h*.51,w-18,6,'#f9eaca');
    box(c,x-13,y+h-4,w+26,12,'#af7956',4);box(c,x-16,y+h-7,w+32,6,'#f5d59c',3);
  }
  function curtain(c,x,y,w,h,side,tm) {
    c.save();c.translate(x,y);c.scale(side,1);
    const s=Math.sin(tm*1.35+x*.014)*3;
    c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.bezierCurveTo(w-5,h*.21,w*.45+s,h*.45,w*.34+s,h*.63);c.lineTo(w*.53+s,h*.97);
    c.quadraticCurveTo(w*.37+s,h+7,w*.21+s,h-2);c.quadraticCurveTo(w*.075+s,h+5,-2,h*.97);c.closePath();c.fillStyle='#f9eee1';c.fill();
    for(let i=1;i<4;i++){c.beginPath();c.moveTo(w*(i-.3)/4,1);c.quadraticCurveTo(w*(i-.4)/4,h*.35,w*.25+s,h*.61);stroke(c,'#e3afa3',2);}
    line(c,'#b86b5d',3,[1,h*.60,w*.31+s,h*.64]);line(c,'#ddb980',2,[2,h*.62,w*.31+s,h*.66]);c.restore();
  }
  function tileBand(c,x,y,w,teal) {
    box(c,x,y,w,70,'#c5b7a1');const step=45;
    for(let i=0;i<Math.ceil(w/step);i++){const xx=x+i*step;
      box(c,xx+1,y+2,43,65,i%3===0?'#f4dfb8':'#fae9c8',2);
      if(i%2===0){tulip(c,xx+22,y+52,.65,teal?'#57918c':'#c27960','#72987f');}
      else{for(const sy of [18,44]){face(c,'#d5b781',[xx+22,y+sy-4,xx+26,y+sy,xx+22,y+sy+4,xx+18,y+sy]);}}
    }
    box(c,x,y-2,w,4,'#c89c75');box(c,x,y+68,w,4,'#bc916f');
  }
  function dresser(c,x,y,w,h,col,light) {
    c.save();c.translate(x,y);
    box(c,6,7,w,h,'#947a63',5);box(c,0,0,w,h,col,5);
    const doorW=(w-19)/2;
    for(let i=0;i<2;i++){const dx=7+i*(doorW+5);
      box(c,dx,9,doorW,h-19,light,4);box(c,dx+3,12,doorW-6,h-25,col,3);
      box(c,dx+9,18,doorW-18,h-37,'#ffffff10',3);
      line(c,'#f6e5ba40',1.8,[dx+8,h-18,dx+8,17,dx+doorW-8,17]);
      c.beginPath();c.moveTo(dx+15,30);c.bezierCurveTo(dx+17,49,dx+12,h-51,dx+14,h-37);stroke(c,'#466e651c',1.4);
      c.beginPath();c.moveTo(dx+doorW-21,22);c.quadraticCurveTo(dx+doorW-17,h*.42,dx+doorW-20,h*.63);stroke(c,'#e5d9b51e',1.4);
      oval(c,dx+(i?9:doorW-9),h*.40,3.1,3.1,'#edc577');
    }
    box(c,-5,-6,w+10,9,'#ac7656',3);box(c,-7,-7,w+14,4,'#e7ba8a',2);c.restore();
  }
  function spiceHutch(c,x,y,k) {
    local(c,x,y,k,()=>{
      box(c,0,0,230,192,'#92634c',7);box(c,6,5,218,182,'#d29d67',5);
      box(c,12,13,206,123,'#a77856',5);box(c,17,19,195,115,'#b68b64',3);
      for(let n=0;n<10;n++){const xx=21+n*20;line(c,'#94674046',1.2,[xx,19,xx-2,62,xx,128]);}
      for(const [px,pr,pc] of [[45,22,'#688c98'],[93,27,'#ae6f64'],[145,22,'#688c98']])plate(c,px,48,pr,pc);
      vessel(c,183,74,.63,'#e7d7b8','#62988e','jug');shelf(c,9,76,212);
      jars(c,35,131,3);vessel(c,182,128,.74,'#67a39c','#f1cd90','jug');shelf(c,9,132,212);
      for(let i=0;i<2;i++){const dx=12+i*106;box(c,dx,149,100,31,'#d9aa77',3);
        line(c,'#edd09a91',1.3,[dx+4,175,dx+4,153,dx+94,153]);line(c,'#a7795247',1.2,[dx+8,177,dx+91,177]);
        oval(c,60+i*107+.8,164,4,3.5,'#b68b57');oval(c,60+i*107,162,3,3,'#ca9e58');}
      box(c,-8,-8,246,13,'#aa7653',3);box(c,-10,-9,250,5,'#edc293',2);
    });
  }
  function hangingPans(c,x,y) {
    box(c,x,y,204,5,'#79604f',2);
    ['#cd8963','#dbac79','#b97153'].forEach((col,i)=>{
      const xx=x+34+i*65,yy=y+37+(i===1?16:0),r=[23,29,20][i];
      line(c,'#87674f',4,[xx,y,xx,yy]);oval(c,xx+1,yy+r*.65,r+2,r+3,'#96694f');oval(c,xx,yy+r*.65,r,r,col);
      c.beginPath();c.ellipse(xx,yy+r*.65,r*.77,r*.74,-.25,Math.PI*.96,Math.PI*1.71);stroke(c,'#f3c19a',2.5);
    });
  }
  function millWheel(c,x,y,tm) {
    c.save();c.translate(x,y);c.rotate(tm*.10);for(let i=0;i<4;i++){c.rotate(Math.PI/2);face(c,'#f0dfb1',[0,0,8,-1,51,-15,43,-22,16,-12]);}
    oval(c,0,0,3,3,'#ac805e');c.restore();
  }
  function plant(c,x,y,k,tm,flower) {
    local(c,x,y,k,()=>{
      for(let i=-2;i<=2;i++){
        const xx=i*12+Math.sin(tm*1.1+i)*2, yy=-44-10*(2-Math.abs(i));
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(xx*.25,-25,xx,yy);stroke(c,'#587b57',2.8);
        oval(c,xx*.65+4,yy*.7,8,3.3,'#7c9e67',-.58);oval(c,xx*.65-4,yy*.6,7,3,'#597f5f',.47);
        if(flower){for(let j=0;j<6;j++){const a=j*TAU/6;oval(c,xx+5*Math.cos(a),yy+5*Math.sin(a),4.4,2.8,flower,a);}
          oval(c,xx,yy,3,3,'#9a693f');}
        else oval(c,xx,yy,7,4,'#7b9e68',xx*.03);
      }
      face(c,'#b97852',[-17,-3,17,-3,12,19,-11,19]);box(c,-20,-6,40,7,'#d8996a',2);
      line(c,'#e1ac78',2,[-13,6,13,6]);
    });
  }
  function wall(c,kind) {
    box(c,0,0,SPAN,720,gradient(c,0,0,0,720,[[0,kind?'#deb38e':'#e9c98d'],[.45,kind?'#f8d9b1':'#ffe5af'],[1,kind?'#edc5a1':'#f6d59f']]));
    // Subtle lime-wash near the back wall carries the window light across both rooms.
    for(let j=0;j<13;j++)oval(c,39+j*95,226+(j%4)*44,26+(j%3)*11,2.2,'#fff3d61f',-.03);
    box(c,0,595,SPAN,125,kind?'#8ba398':'#95b0a1');box(c,0,593,SPAN,7,kind?'#b3c7af':'#c1d3ae');
    for(let j=0;j<13;j++){const xx=j*96+9;box(c,xx,609,83,85,'#ebeee01e',3);line(c,'#738f822b',2,[xx,692,xx,610,xx+82,610]);}
    box(c,0,699,SPAN,13,'#729185');box(c,0,712,SPAN,8,'#b79c7d');
  }
  function lamp(c,x,y) {
    line(c,'#896d52',3,[x,0,x,y]);box(c,x-8,y-13,16,16,'#af8959',3);
    c.beginPath();c.moveTo(x-46,y+30);c.bezierCurveTo(x-34,y+6,x-14,y-3,x,y-3);c.quadraticCurveTo(x+25,y-2,x+46,y+30);
    c.closePath();c.fillStyle='#769e91';c.fill();oval(c,x,y+30,46,7,'#e9c68c');oval(c,x,y+31,15,5,'#fff0b7');
  }
  function kitchenOne(c) {
    wall(c,0); spiceHutch(c,55,265,1.05);
    windowBox(c,372,225,257,252);
    plant(c,408,471,.62,0,'#d27e69');vessel(c,590,471,.65,'#e3b76b','#a77857','jug');
    hangingPans(c,795,265);tileBand(c,675,463,459,true);
    dresser(c,45,574,248,119,'#65988e','#8cb2a1');
    pot(c,133,558,.72,'#be7d56');vessel(c,252,562,.76,'#e7d2a9','#5f8a83','jug');
    shelf(c,818,441,216); jars(c,842,438,3,.86);vessel(c,1001,439,.63,'#9fb2a2','#f3d2a3','jug');
    lamp(c,735,156);
  }
  function kitchenTwo(c) {
    wall(c,1);tileBand(c,7,456,240,false);
    shelf(c,29,371,180);plate(c,72,332,35,'#4e8f92');vessel(c,141,368,.79,'#c87f65','#efd7a4','jug');
    box(c,244,194,305,46,'#c68d67',12);face(c,'#b6825e',[260,235,531,235,558,287,229,287]);
    box(c,224,281,340,19,'#a06d52',6);box(c,229,282,330,6,'#eac69b',2);
    box(c,254,300,279,204,'#e7ba94');tileBand(c,260,408,271,true);
    hangingPans(c,288,300);
    windowBox(c,613,194,313,256);
    plant(c,642,446,.6,0,'#d77d68');plant(c,889,446,.55,0,'#edb45e');
    shelf(c,942,479,182);vessel(c,980,474,.81,'#95aaa1','#f6d4a1','jug');jars(c,1040,475,2,.8);
    dresser(c,43,572,187,118,'#9c7c72','#bb9690');loaf(c,111,554,.74);
    lamp(c,1002,168);
  }
  function canopy(c,x,y,w) {
    face(c,'#987b63',[x,y,x+w,y,x+w-16,y+34,x-20,y+34]);
    for(let n=0;n<Math.ceil(w/40);n++){const xx=x+n*40, col=n%2?'#eddbac':'#d58970';
      face(c,col,[xx,y,xx+40,y,xx+23,y+53,xx-17,y+53]);
      c.beginPath();c.moveTo(xx-17,y+52);c.lineTo(xx+23,y+52);c.lineTo(xx+22,y+59);
      c.quadraticCurveTo(xx+3,y+77,xx-17,y+59);c.closePath();c.fillStyle=col;c.fill();}
  }
  function pergolaRose(c,x,y,k) {
    local(c,x,y,k,()=>{
      c.beginPath();c.moveTo(-12,196);c.bezierCurveTo(16,141,-8,99,67,48);c.bezierCurveTo(121,23,164,33,201,8);
      stroke(c,'#8a8564',3.7);
      for(let i=0;i<26;i++){
        const t=i/25,xx=t*t*204-10, yy=188-173*Math.sqrt(t);
        const d=(i%2?1:-1),tx=xx+d*(11+(i%5)*2),ty=yy-5-i%4;
        line(c,'#81916c',1.4,[xx,yy,tx,ty]);oval(c,tx,ty,8.3,3.5,i%3?'#7d9e73':'#9eaf79',d*.56);
        if(i%4===2){for(const [dx,dy] of [[-3,0],[2,-2],[1,2]])oval(c,xx+4+dx,yy+dy,3.5,2.4,i%3?'#d98e85':'#e6a293',i*.35);oval(c,xx+4,yy,1.2,1.2,'#e8bc85');}
      }
    });
  }
  function terrace(c) {
    hills(c,0,0,TERRACE_WIDTH,660);box(c,0,640,TERRACE_WIDTH,80,'#abb997');
    const my=660*ridge(755/TERRACE_WIDTH,2)+13;face(c,'#e7cda3',[740,my,749,my-60,764,my-60,778,my]);
    face(c,'#af876b',[743,my-58,755,my-74,770,my-58]);box(c,752,my-16,7,16,'#a59775',3);
    for(let i=0;i<7;i++){const x=i*197-46,y=565+i%3*12;
      line(c,'#7b9275',7,[x,y+45,x+4,y-8]);oval(c,x+5,y-15,21,35,'#829e78');oval(c,x-8,y-5,17,20,'#8ca881');}
    box(c,0,593,TERRACE_WIDTH,74,'#f1d7ac');box(c,0,584,TERRACE_WIDTH,18,'#c99470');
    for(let i=0;i<19;i++){const x=i*71-7;box(c,x,602,62,63,'#e8c89f');
      box(c,x+12,608,38,52,'#b8bd94',15);box(c,x+16,611,30,47,'#a5b594',12);}
    box(c,0,664,TERRACE_WIDTH,8,'#ba9778');
    box(c,0,672,TERRACE_WIDTH,48,gradient(c,0,672,0,720,[[0,'#bca084'],[.2,'#d9b693'],[1,'#e7bf98']]));
    for(let x=-30;x<TERRACE_WIDTH+40;x+=99){line(c,'#b79b802e',1.8,[x+12,672,x,720]);}
    line(c,'#f2d1ad65',1.7,[0,695,TERRACE_WIDTH,695]);canopy(c,-30,160,400);canopy(c,882,160,380);
    for(const x of [59,901]){box(c,x,144,18,451,'#bd9370');box(c,x+3,150,4,438,'#e8be8b');}
    pergolaRose(c,905,213,1.06);pergolaRose(c,63,206,.68);
    // A small cushioned alcove at the family end of the terrace.
    oval(c,1053,693,87,6,'#77665323');
    for(const x of [984,1111]){
      face(c,'#a48068',[x,615,x+9,615,x+5,688,x-1,688]);
      line(c,'#ceaa81',1.6,[x+2,628,x+1,679]);
    }
    box(c,974,583,152,42,'#b48167',6);box(c,970,576,161,13,'#d6a27b',4);
    for(const [x,shade,hi,angle] of [[997,'#95b1a1','#decc9f',-.08],[1033,'#d89180','#f2c99f',.045],[1085,'#8caaa6','#efd2a4',-.11]]){
      c.save();c.translate(x,570);c.rotate(angle);box(c,-21,-18,43,23,shade,5);
      line(c,hi,1.6,[-17,-14,16,-14,18,1]);face(c,hi,[-4,-7,0,-10,4,-7,0,-4]);c.restore();
    }
    // Two tea glasses on an inlaid low table, just beyond the family hug.
    local(c,1052,649,1,()=>{
      oval(c,0,49,65,6,'#866a592a');
      for(const n of [-1,1]){face(c,'#956e59',[n*48,2,n*40,2,n*45,46,n*50,46]);}
      oval(c,0,1,61,12,'#9c7257');oval(c,0,-1,62,11,'#d4a173');oval(c,0,-2,56,8,'#e9c294');
      face(c,'#f6ddbc',[-30,-4,11,-7,30,7,17,17,-10,2]);
      line(c,'#bc7770',1.6,[4,-5,23,8,17,13]);
      for(let j=0;j<6;j++)line(c,'#ebd0a8',1,[17+j*2,17-j*1.55,18+j*2,19-j*1.55]);
      cay(c,-22,-3,.68);cay(c,19,-4,.58);
    });
    for(const x of [136,795,1154]){plant(c,x,577,.77,0,x===795?'#e8aa49':'#d9876e');}
  }
  function artPanel(i) {
    if(panels[i])return panels[i];
    const el=document.createElement('canvas');el.width=i===2?TERRACE_WIDTH:SPAN;el.height=720;const c=el.getContext('2d');c.lineJoin=c.lineCap='round';
    if(i===0)kitchenOne(c);else if(i===1)kitchenTwo(c);else terrace(c);
    if(i===1||i===2){box(c,0,115,13,604,i===2?'#a58363':'#bf946a');box(c,4,117,3,595,'#e4c79a');}
    panels[i]=el;return el;
  }
  function floorPanel(i) {
    if(floors[i])return floors[i];
    const el=document.createElement('canvas');el.width=i===2?TERRACE_WIDTH:SPAN;el.height=260;const c=el.getContext('2d');
    const colors=i===2?['#e7bf98','#d5a787','#be967e']:i===1?['#dbb293','#c3977e','#a27d70']:['#ddb780','#cc9d70','#ac8262'];
    box(c,0,0,el.width,260,gradient(c,0,0,0,260,[[0,colors[0]],[.52,colors[1]],[1,colors[2]]]));
    let top=0;
    for(let row=0;row<6;row++){const h=26+row*9, wid=86+row*24, off=(row%2)*wid*.5;
      for(let x=-wid+off;x<el.width;x+=wid){box(c,x+2,top+2,wid-3,h-3,(Math.round(x/wid)+row)%3?'#fff5d20c':'#775c4f10',3);}
      top+=h;
    }
    box(c,0,1,el.width,3,'#f6dbb184');
    const mid=i===0?409:i===1?751:544,w=i===2?436:338,y=25;
    c.save();c.translate(mid,y);c.scale(1,.34);
    face(c,'#896f6038',[-w/2+2,7,w/2+2,7,w/2+20,75,-w/2-15,75]);
    for(let j=-w/2+3;j<w/2;j+=8){line(c,'#e5ce9e',3,[j,0,j-2,-7]);line(c,'#e8cf9f',3,[j,66,j+3,77]);}
    face(c,i===1?'#9a7668':'#aa7861',[-w/2,0,w/2,0,w/2+13,67,-w/2-13,67]);
    for(const yy of [9,17,50,58])line(c,'#ecc49c',yy%2?2:3,[-w/2-yy*.15,yy,w/2+yy*.15,yy]);
    for(let x=-w/2+20;x<w/2-9;x+=30){face(c,'#d9ab85',[x-8,32,x,23,x+8,32,x,41]);}c.restore();
    floors[i]=el;return el;
  }
  function visible(x,r) {return x+r>=cam.x&&x-r<=cam.x+VW;}
  function world(){g.setTransform(S,0,0,S,-cam.x*S,-cam.y*S);}
  function arka(tm) {
    g.save();g.setTransform(1,0,0,1,0,0);box(g,0,0,cv.width,cv.height,cam.x+VW*.5>2400?'#b6dcd6':'#f1d4a7');world();
    for(let i=0;i<3;i++)if(visible((i+.5)*SPAN,SPAN*.5)){g.drawImage(artPanel(i),i*SPAN,0);}
    // Drapery and shadows breathe slowly; no animation competes with the work surface.
    for(const [x,y,w,h] of [[372,225,257,252],[SPAN+613,194,313,256]])if(visible(x+w/2,w/2+15)){
      curtain(g,x+5,y+5,w*.25,h*.77,1,tm);curtain(g,x+w-5,y+5,w*.25,h*.77,-1,tm);
      box(g,x-5,y+2,w+10,5,'#96785f',2);
    }
    if(visible(SPAN*2+755,70))millWheel(g,SPAN*2+755,660*ridge(755/TERRACE_WIDTH,2)-39,tm);
    for(const [x,y] of [[2530,276],[2557,265],[2585,280]]){
      const xx=x+Math.sin(tm*.17+x)*18,yy=y+Math.cos(tm*.32+x)*3;if(!visible(xx,10))continue;
      g.beginPath();g.moveTo(xx-6,yy+1);g.quadraticCurveTo(xx-3,yy-3+Math.sin(tm*4+x)*2,xx,yy+1);
      g.quadraticCurveTo(xx+3,yy-3+Math.sin(tm*4+x)*2,xx+6,yy);stroke(g,'#688e90',1.4);
    }
    g.restore();
  }
  function zemin() {
    g.save();world();box(g,cam.x,FLOOR,VW+3,Math.max(260,cv.height/S+24),'#ad8a70');
    for(let i=0;i<3;i++)if(visible((i+.5)*SPAN,SPAN*.5))g.drawImage(floorPanel(i),i*SPAN,FLOOR);
    g.restore();
  }
  function on(tm) {
    // Fine motes gather in the two pools of light above the children's heads.
    g.save();world();
    for(const x of [480,SPAN+773])if(visible(x,104))for(let i=0;i<5;i++){
      const u=(tm*.055+i*.183)%1,xx=x-70+32*i+Math.sin(tm*.5+i)*4;
      oval(g,xx,435-72*u,1.5,1.5,'rgba(255,249,208,'+(.52*Math.sin(Math.PI*u))+')');
    }
    g.restore();
  }
  function cay(c,x,y,k) {
    local(c,x,y,k,()=>{
      oval(c,0,0,16,4,'#ad7362');oval(c,0,-1,15,3,'#fff1d5');
      c.beginPath();c.moveTo(-7,-24);c.bezierCurveTo(-10,-18,-1,-14,-6,-8);c.quadraticCurveTo(-11,0,0,-1);
      c.quadraticCurveTo(11,0,6,-8);c.bezierCurveTo(1,-14,10,-18,7,-24);c.closePath();c.fillStyle='#faead0';c.fill();stroke(c,'#aa7966',1.2);
      c.beginPath();c.moveTo(-6,-19);c.quadraticCurveTo(-3,-14,-4,-10);c.quadraticCurveTo(-10,-1,0,-2);c.quadraticCurveTo(10,-1,4,-10);c.quadraticCurveTo(3,-14,6,-19);c.closePath();c.fillStyle='#b65b34';c.fill();
      line(c,'#fff0be',1.2,[-5,-22,-4,-18]);oval(c,0,-19,6.1,1.2,'#d78946');
    });
  }
  function pisiTabagi(c,x,y,k,kalip,imza) {
    local(c,x,y,k,()=>{
      oval(c,0,2,33,9,'#927452');oval(c,0,-1,34,9,'#fff0ce');oval(c,0,-2,26,5.8,'#89a9a0');oval(c,0,-2.5,24,4.8,'#f8dfad');
      for(const [xx,yy] of [[-10,-6],[5,-9]]){
        if(kalip==='cicek'){
          for(let i=0;i<5;i++){const a=i*TAU/5;
            oval(c,xx+Math.cos(a)*5,yy+Math.sin(a)*3,4.5,3,'#ba753d',a);
            oval(c,xx+Math.cos(a)*5,yy-1.4+Math.sin(a)*3,4.4,3,'#eab063',a);}
          oval(c,xx,yy-1.7,3,2.4,'#d99650');
        }else{
          oval(c,xx,yy,9,5,'#ba753d',-.12);oval(c,xx-.4,yy-1.4,8.4,4.7,'#e6a954',-.12);
          oval(c,xx-.4,yy-1.4,3.2,1.7,'#a37047',-.12);oval(c,xx-.3,yy-.8,2.7,1,'#f8dfad',-.12);
        }
        oval(c,xx-4,yy-3,1.6,.7,'#fae3a0');
      }
      if(imza==='recel'){
        oval(c,18,-4,6,2.6,'#ead7af');oval(c,18,-4.6,4.4,2,'#aa5354');oval(c,17,-5.3,1,.5,'#ee9492');
      }else if(imza==='peynir'){
        face(c,'#e8c485',[13,-4,21,-6,24,-3,15,-1]);face(c,'#fff0bb',[13,-5,22,-7,24,-4,14,-2]);
      }else if(imza==='zeytin'){
        oval(c,17,-4,3,2.1,'#46584b',.25);oval(c,21,-6,2.5,1.8,'#53684f',-.24);
      }
    });
  }
  function kavanoz(c,w,h) {
    if(!c||w<=0||h<=0)return;c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.scale(w/130,h/130);
    box(c,0,0,130,130,'#f4dab3');windowBox(c,11,6,74,77);c.save();c.translate(8,0);curtain(c,5,10,17,49,1,0);c.restore();
    box(c,0,76,130,54,'#e8c9a4');box(c,0,82,130,48,'#eba794');
    for(let i=0;i<130;i+=19){box(c,i,82,7,48,'#fff3d738');}for(let i=84;i<130;i+=14)box(c,0,i,130,4,'#fff3d747');
    vessel(c,107,77,.69,'#82a99c','#f8d9a4','jug');pisiTabagi(c,49,102,1.15,'cicek','recel');cay(c,94,103,.81);c.restore();
  }
  function ikon(c,r) {
    if(!c||r<=0)return;c.save();c.scale(r/35,r/35);
    oval(c,0,13,29,8,'#9a7360');oval(c,0,11,29,7,'#ffedc6');oval(c,0,10,23,5,'#75a39a');
    loaf(c,-3,4,.67);c.beginPath();c.moveTo(0,-10);c.bezierCurveTo(10,-17,-6,-15,2,-23);stroke(c,'#fff0cf',2.8);
    c.restore();
  }
  function sabah(tm,a) {
    if(!(a>.01)||typeof shOdaT!=='function'||typeof shPencereYol!=='function')return;
    const c=g,p=SH_PEN;c.save();shOdaT();shPencereYol(c,0);c.clip();c.globalAlpha*=a;
    hills(c,p.x0-1,p.ust-1,p.x1-p.x0+2,p.alt-p.ust+2);
    const xx=p.x0+4;
    face(c,'#edd4b0',[xx,49,xx+2,36,xx+5,36,xx+7,49]);face(c,'#ba8e70',[xx+1,36,xx+3.5,32,xx+6,36]);
    local(c,xx+3.5,36,.09,()=>millWheel(c,0,0,tm));c.restore();
    c.save();shOdaT();c.globalAlpha*=a;box(c,(p.x0+p.x1)*.5-.6,p.ust,1.2,p.alt-p.ust,SH_SABAH.frame);box(c,p.x0,31,p.x1-p.x0,1.2,SH_SABAH.frame);c.restore();
  }
  function hediye(tm,a,u) {
    if(!(a>.01&&u>0)||typeof shOdaT!=='function')return;
    const c=g,table=-(W/2+(sh.oxp||0))/sh.k0 < -57.5;
    c.save();shOdaT();c.globalAlpha*=a*u;c.translate(table?-58.5:-36.8,table?SH_KOMODIN.ust-.15:36.9);
    c.scale(.12,.12);face(c,'#c97368',[-42,-3,36,-3,43,6,-41,6]);
    for(let i=-34;i<=30;i+=12)box(c,i,-3,4,9,'#efc49e');
    const tarif=window.MutfakOyun16&&window.MutfakOyun16.durum;
    pisiTabagi(c,-9,-2,.78,tarif&&tarif.kalip,tarif&&tarif.imza);cay(c,19,-4,.75);c.restore();
  }
  function canli(ox,oy,w,h,tm,a,hov) {
    if(!(w>0&&h>0&&a>0))return;
    g.save();g.translate(ox,oy);g.scale(w/130,h/130);g.lineCap='round';
    const base=g.globalAlpha*a;
    for(let i=0;i<2;i++){
      const u=(tm*.41+i*.5)%1, dx=Math.sin(tm*1.4+i)*1.1;
      g.globalAlpha=base*(.64+.18*(hov||0))*Math.sin(u*Math.PI);
      g.beginPath();g.moveTo(93+i*2,81-12*u);g.bezierCurveTo(88+dx+i*2,76-13*u,99+dx,74-13*u,93+dx+i*2,68-13*u);
      stroke(g,'#fffae2',1.8);
    }
    g.restore();
  }
  if(typeof SH_BALON_RENK!=='undefined')SH_BALON_RENK.mutfak='#efb182';
  if(typeof SH_ONBELLEK!=='undefined'&&!SH_ONBELLEK.includes('mutfak'))SH_ONBELLEK.push('mutfak');
  if(typeof SH_KUR!=='undefined')SH_KUR.mutfak=()=>{
    const A={c:null,W,H,adim:[()=>{
      A.c=shTuval();const c=A.c.getContext('2d'),k=Math.max(W/SPAN,H/(FLOOR+65));
      c.save();c.translate((W-SPAN*k)/2,(H-(FLOOR+65)*k)/2);c.scale(k,k);
      c.drawImage(artPanel(0),0,0);c.drawImage(floorPanel(0),0,FLOOR);c.restore();
    }]};return A;
  };
  window.MutfakResim16={arka,zemin,on,kavanoz,ikon,sabah,hediye,canli};
})();
