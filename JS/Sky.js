(()=>{
 const weather=document.querySelector('#weather'),sound=document.querySelector('#sound'),light=document.querySelector('#light');
 const layer=document.createElement('canvas');
 layer.className='sky';land.after(layer);
 const ctx=layer.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let low=Hub.get('lite',reduced),mode=Hub.get('climate',0),frame,last=0;
 const climates=['World','Rain','Snow','Clear'];
 const particles=Array.from({length:135},()=>({x:Math.random(),y:Math.random(),speed:.5+Math.random(),r:Math.random()*2+1}));
 function resize(){layer.width=innerWidth;layer.height=innerHeight}
 resize();addEventListener('resize',resize);
 function paint(now){
  frame=requestAnimationFrame(paint);
  if(now-last<33)return;
  last=now;
  const w=layer.width,h=layer.height,t=now/1000;
  ctx.clearRect(0,0,w,h);
  const rain=mode===1,snow=mode===2,petal=mode===0&&current===2;
  ctx.fillStyle=rain?'#cceaff':snow?'#fff':current===0?'#ffca69':petal?'#ffc2dd':'#79ffdc';
  for(const [i,p] of particles.entries()){
   if(!rain&&!snow&&i>48)break;
   const x=((p.x*w+Math.sin(t*.7+p.r*6)*18+t*(rain?-80:14))%w+w)%w;
   const y=((p.y*h+t*p.speed*(rain?510:snow?48:petal?26:-14))%h+h)%h;
   ctx.globalAlpha=rain?.26:.44+.34*Math.sin(t+p.x*40);
   ctx.fillRect(x,y,rain?1:petal?5:p.r,rain?14:p.r);
  }
 }
 function apply(){
  weather.textContent='Weather · '+climates[mode];weather.disabled=low;
  light.textContent=low?'Effects off':'Effects on';
  document.body.classList.toggle('lite',low);
  cancelAnimationFrame(frame);ctx.clearRect(0,0,layer.width,layer.height);
  if(!low&&mode!==3)frame=requestAnimationFrame(paint);
 }
 weather.onclick=()=>{mode=(mode+1)%4;Hub.set('climate',mode);apply()};
 light.onclick=()=>{low=!low;Hub.set('lite',low);apply()};
 apply();
 let audio;
 const notes=[[146.83,220,293.66,369.99,440],[110,164.81,220,261.63,329.63],[196,293.66,392,493.88,587.33]];
 let timer,beat=0;
 function pulse(){
  const start=audio.currentTime;
  const wave=audio.createOscillator(),gain=audio.createGain();
  wave.frequency.value=notes[current][[0,2,1,3,0,4,2,1][beat++%8]];
  gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.042,start+.45);gain.gain.exponentialRampToValueAtTime(.0001,start+4);
  wave.connect(gain).connect(audio.destination);wave.start();wave.stop(start+4);
 }
 sound.onclick=async()=>{
  if(audio){clearInterval(timer);audio.close();audio=null;sound.textContent='Sound off';return}
  try{audio=new AudioContext();await audio.resume();if(!audio)return;pulse();timer=setInterval(pulse,1450);sound.textContent='Sound on'}
  catch{sound.textContent='Audio unavailable'}
 };
 addEventListener('pagehide',()=>{if(audio)sound.click()});
})();
(()=>{
 const btn=document.querySelector('#time'),labels=['Original','Local time','Moonlight'];
 let setting=Hub.get('time',0);
 function update(){
  const hour=new Date().getHours();
  const night=setting===2||(setting===1&&(hour<7||hour>=19));
  land.classList.toggle('moon',night);
  btn.textContent=labels[setting];
 }
 btn.onclick=()=>{setting=(setting+1)%3;Hub.set('time',setting);update()};
 setInterval(update,60000);update();
})();
