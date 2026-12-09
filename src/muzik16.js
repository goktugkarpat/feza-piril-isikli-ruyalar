/* Sofra ezgisi: kaşık sesleriyle cevaplaşan, iki vuruşlu özgün mutfak teması. */
'use strict';
window.MZ16 = (() => {
  let K=null, olcu=0, son=false, sonSes=-1;
  const kokler=[48,53,55,48,57,53,55,48];
  const ezgi=[
    [72,76,79,76],[77,76,72,null],[74,79,77,74],[76,null,72,null],
    [76,81,79,76],[77,74,72,69],[71,74,79,77],[76,74,72,null]
  ];
  const sesler=[72,76,79];
  function dokun(tur,n) {
    if(!K || !K.calabilir())return;
    const t=K.zaman(); if(t-sonSes<.042)return; sonSes=t;
    const i=Math.floor(Math.abs(Number(n)||0))%3, bus=K.sfxG;
    if(tur==='kasik'||tur==='sofra'){
      const f=K.NOTE(sesler[i]+12);
      K.ton(t,'sine',f,f*.995,.165,.07,.003,-.12+i*.12,.1,bus);
      K.ton(t+.001,'sine',f*2.64,f*2.52,.064,.018,.002,0,.08,bus);
    } else if(tur==='pisi'){
      K.gur(t,.24,'bandpass',1800,2600,1.5,.029,.015,0,.08,bus);
      K.arp(sesler[i],t+.09,.045,0,.8,bus);
    } else {
      K.ton(t,'sine',248,104,.115,.075,.009,0,.04,bus);
      K.gur(t,.07,'lowpass',570,330,.8,.044,.005,0,.03,bus);
    }
  }
  function cubuk(t,d) {
    if(!K)return 2;
    if(d.durum==='final'){
      K.tus(72,t,.048,1.8,0,false,K.B.tus);son=true;return 2;
    }
    const evre=P.x<1300?0:P.x<2300?1:2;
    const beat=60/[100,112,94][evre], sat=olcu%8, notalar=ezgi[sat];
    K.bas(kokler[sat],t,.045,'pizz',0);
    K.arp(kokler[sat]+(sat===4?3:7)+12,t+beat,.032,-.18,1.1,K.B.arp);
    for(let i=0;i<4;i++)if(notalar[i]!==null){
      const at=t+i*beat*.5, n=notalar[i];
      if(evre===2)K.flut(n,at,beat*.42,.031,.16,K.B.flut,true);
      else K.tus(n,at,.042,beat*.88,.14,false,K.B.tus);
    }
    if(evre===1)K.arp(kokler[sat]+19,t+beat*1.5,.027,.24,.8,K.B.arp);
    olcu++;return beat*2;
  }
  function karisim(t){
    if(!K)return;
    for(const n in K.TEMEL)if(K.B[n]){
      const v=({bas:.64,tus:.8,arp:.88,flut:.85})[n]||0;
      K.hedefle(K.B[n].gain,K.TEMEL[n]*v,t,.65);
    }
    if(K.revMuzik)K.hedefle(K.revMuzik.gain,.28,t,1);
  }
  return {bagla(kit){K=kit;olcu=0;son=false;sonSes=-1;},cubuk,karisim,dokun,birak(){son=true;},get bitti(){return son;}};
})();
OLAY.on('mutfakIs16',e=>{MZ16.dokun(e.tur,e.adim);if(e.bitti && typeof SES!=='undefined')SES.soyle('p_aferin'+({kofte:1,pisi:4,sofra:2}[e.tur]||1));});

