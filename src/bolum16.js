/* Babaannemin Mutfağı: tezgâhlar aynı evin içinde. Rüya rafı kendi kaydını tutar. */
'use strict';
const ROWS = 30, COLS = 88;
const grid = Array.from({length:ROWS}, (_, row) => new Uint8Array(COLS).fill(row >= 18 ? 1 : 0));
const topOf = c => c < 0 || c >= COLS ? ROWS : 18;
const cell = (c, r) => c < 0 || c >= COLS || r >= 18 ? 1 : 0;
const yuzey = c => topOf(c) * T;
const nx = c => c * T + T / 2;
const FLOWERS = [], TREE = null;
const BOLUM = {
  ad:'Babaannemin Mutfağı', baslangic:{x:240,y:720}, gol:null, gollar:[],
  bolgeler:[{ad:'mutfak',x0:0,x1:1160},{ad:'pisi',x0:1160,x1:2300},{ad:'sofra',x0:2300,x1:COLS*T}],
  kamera:[{x0:0,x1:COLS*T,zoom:.89,yOfs:-23}], final:{tip:'mutfakSofra',x:3200,y:720}
};
P.x = P.safeX = BOLUM.baslangic.x; P.y = P.safeY = 720; P.ground=true;
D.x=P.x-44; D.y=P.y-112;
light=lightTarget=1;

window.Mutfak16 = (() => {
  const ziller = [0,0,0], kasikX=[374,430,486], sapY=470;
  const kucukRenkler=['#c57a46','#67a8ad','#d3a03d'];
  const tutulan=new Set();
  function ses(adim,tur) {
    if (window.MZ16) MZ16.dokun(tur,adim);
  }
  function kasigaVur(i) {
    ziller[i]=1;
    ses(i,'kasik');
  }
  function kasiklariCiz(tm) {
    if (cam.x > 560) return;
    g.save(); g.lineCap='round'; g.lineJoin='round';
    g.strokeStyle='#65412f'; g.lineWidth=10; g.beginPath();
    g.moveTo(342,sapY-8);g.lineTo(518,sapY-8);g.stroke();
    for(let i=0;i<3;i++) {
      g.save();g.translate(kasikX[i],sapY);
      g.rotate(Math.sin((1-ziller[i])*17)*ziller[i]*.49+.017*Math.sin(tm*1.7+i));
      const alt=48+8*i;
      g.strokeStyle='#684639';g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(0,alt);g.stroke();
      g.strokeStyle='#ffe0a8';g.lineWidth=3.5;g.stroke();
      g.fillStyle=kucukRenkler[i];g.strokeStyle='#744e3a';g.lineWidth=2.4;
      g.beginPath();g.ellipse(0,alt+12,10+i,17+i,0,0,Math.PI*2);g.fill();g.stroke();
      g.strokeStyle='#fff3ce';g.lineWidth=2;g.beginPath();g.ellipse(-2,alt+11,4,9,.12,2.65,5);g.stroke();
      if(ziller[i]>.05) {
        const u=1-ziller[i];g.globalAlpha=Math.sin(Math.PI*u)*.94;
        g.fillStyle='#b64a43';g.beginPath();g.ellipse(18+u*8,alt-15-u*37,4.6,3.2,-.3,0,Math.PI*2);g.fill();
        g.strokeStyle='#b64a43';g.beginPath();g.moveTo(22+u*8,alt-15-u*37);g.lineTo(22+u*8,alt-29-u*37);g.lineTo(28+u*8,alt-26-u*37);g.stroke();
      }
      g.restore();
    }
    g.restore();
  }
  function aileMi() {return Boolean(window.MutfakAile16 && MutfakAile16.final);}
  const tezgahlar=[840,1820,2750,3200], kadraj={x:0,pay:0};
  function kamera(px) {
    let merkez=tezgahlar[0];
    for(const x of tezgahlar)if(Math.abs(px-x)<Math.abs(px-merkez))merkez=x;
    kadraj.x=merkez;
    kadraj.pay=1-smooth(clamp((Math.abs(px-merkez)-100)/165,0,1));
    return kadraj;
  }
  function oyunGirdisi() {return DURUM==='oyun' && !aileMi();}
  const konum=e=>{const r=cv.getBoundingClientRect();return {x:cam.x+(e.clientX-r.left)*W/(r.width*S),y:cam.y+(e.clientY-r.top)*H/(r.height*S)};};
  function yut(e) {e.preventDefault();e.stopPropagation();}
  window.addEventListener('pointerdown',e=>{
    if(e.target!==cv || !oyunGirdisi() || (e.pointerType==='mouse' && e.button!==0)) return;
    // Görünür zıplama düğmesi öncelikli. Düğmenin geniş görünmez toleransı
    // ancak tezgâhta gerçek bir nesneye dokunulmadıysa oyuna bırakılır.
    const d=GIRDI.dugme;
    if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<d.r+5)return;
    const p=konum(e);
    const i=kasikX.findIndex((x,i)=>Math.abs(x-p.x)<24 && p.y>sapY-9 && p.y<sapY+84+i*8);
    if(i>=0){kasigaVur(i);yut(e);return;}
    if(MutfakOyun16.dokun(p.x,p.y,e.pointerId)){
      tutulan.add(e.pointerId);
      try {cv.setPointerCapture(e.pointerId);} catch {}
      yut(e);
    }
  },true);
  window.addEventListener('pointermove',e=>{
    if(!tutulan.has(e.pointerId))return;
    const p=konum(e);MutfakOyun16.surukle(p.x,p.y,e.pointerId);yut(e);
  },true);
  function birak(e){
    if(!tutulan.delete(e.pointerId))return;
    const p=konum(e);MutfakOyun16.birak(p.x,p.y,e.pointerId,e.type!=='pointerup');yut(e);
  }
  for(const tip of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(tip,birak,true);
  function temizle(){for(const id of tutulan)MutfakOyun16.birak(-1000,-1000,id,true);tutulan.clear();}
  window.addEventListener('blur',temizle);window.addEventListener('resize',temizle);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)temizle();});
  OLAY.on('durum',temizle);
  window.addEventListener('keydown',e=>{
    if(!oyunGirdisi() || !['KeyE','Enter','Space'].includes(e.code))return;
    if(e.target?.closest?.('button,input,select,textarea,a'))return;
    if(e.repeat){if(!keys[e.code])yut(e);return;}
    if(MutfakOyun16.tus(e.code)){yut(e);return;}
    if(e.code!=='Space'&&P.x>290 && P.x<565){kasigaVur(Math.max(0,Math.min(2,Math.round((P.x-kasikX[0])/56))));yut(e);}
  },true);
  OLAY.on('mutfakSabah16',()=>{if(DURUM==='oyun')omFinalPlanla(.45);});
  TUR.kaydet('mutfakAilesi',{
    kur(){MutfakOyun16.kur();MutfakAile16.kur();},
    guncelle(o,dt){
      o.x=P.x;
      if(DURUM!=='oyun')return;
      for(let i=0;i<ziller.length;i++)ziller[i]=Math.max(0,ziller[i]-dt*1.3);
      MutfakOyun16.adim(dt);MutfakAile16.adim(dt);
      if(MutfakOyun16.tamam && !aileMi() && Math.abs(P.x-BOLUM.final.x)<120 && P.ground)MutfakAile16.finalBasla();
    },
    ciz(o,tm){
      kasiklariCiz(tm);g.save();MutfakOyun16.ciz(tm);g.restore();g.save();MutfakAile16.ciz(tm);g.restore();
    },
    cizOn(){MutfakOyun16.cizOn();}
  });
  NESNELER.push({tip:'mutfakAilesi',x:P.x,y:720});
  return {ses,kamera};
})();

