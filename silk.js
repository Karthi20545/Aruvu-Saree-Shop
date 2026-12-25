'use strict';
// Draw the texture and type on the same surface before displacing its folds.
(async function(){
 const load=name=>new Promise((resolve,reject)=>{
 const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src='assets/'+name+(name.startsWith('muse')?'.jpg':'.webp');
 });
 const [cloth,border,red,...portraits]=await Promise.all(['silk','border','curtain','muse0','muse1','muse2','muse3','muse4','muse5','muse6','muse7','muse8'].map(load));
 await Promise.all([document.fonts.load('900 160px DM'),document.fonts.load('900 160px Cinzel')]);
 function surface(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c;
 }
 const sign=$('#sign'),ribbon=$('#ribbon');
 let footer,lettering;
 const footerStage=$('#footer'), museStage=$('#muse');
 const sin=Math.sin,cos=Math.cos;
 function makeTexture(w,h,lettersOnly=false){
 const small=narrow.matches;
 const c=surface(w,h),ctx=c.getContext('2d');
 if(!lettersOnly){
 ctx.save();
 ctx.filter='grayscale(1) contrast(1.16)';
 if(small)ctx.drawImage(cloth,450,0,710,cloth.height,0,0,w,h*1.06);
 else ctx.drawImage(cloth,0,0,w,h*1.06);
 ctx.filter='none';ctx.globalCompositeOperation='color';
 ctx.fillStyle='#891423';ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='screen';ctx.globalAlpha=.32;
 ctx.fillRect(0,0,w,h);
 ctx.restore();
 ctx.drawImage(border,0,h*.895,w,h*.12);
 ctx.fillStyle='#49010977';ctx.fillRect(0,0,w,h*.895)
 }
 function word(str,x,y,width,height){
 ctx.save();ctx.font='900 220px Cinzel';ctx.letterSpacing='-10px';
 const m=ctx.measureText(str);
 ctx.translate(w*x,h*y);ctx.scale(w*width/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),h*height/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
 const gold=ctx.createLinearGradient(0,0,m.width,0);
 ['#f9df96','#b37730','#ffedab','#f6d37e','#d5a349','#fff2ae','#ac6c28','#f4cb73','#fff2ac','#cb8c3a'].forEach((col,i)=>gold.addColorStop(i/9,col));
 ctx.shadowColor='#2b100580';ctx.shadowOffsetY=5;ctx.shadowBlur=5;
 ctx.fillStyle=gold;ctx.fillText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
 ctx.shadowColor='transparent';
 const thread=surface(3,5),tc=thread.getContext('2d');tc.fillStyle='#703d0744';tc.fillRect(0,0,3,2);tc.fillStyle='#ffffe452';tc.fillRect(0,3,3,1);
 ctx.fillStyle=ctx.createPattern(thread,'repeat');ctx.fillText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
 ctx.restore();
 }
 if(lettersOnly)word('ARUVI',.07,small?.1:.065,.86,small?.17:.39);
 return c;
 }
 function measure(c){
 const dpr=Math.min(devicePixelRatio,2,2100/c.clientWidth);
 c.width=Math.round(c.clientWidth*dpr);c.height=Math.round(c.clientHeight*dpr);
 }
 function resize(){
 [sign,ribbon].forEach(measure);
 footer=makeTexture(sign.width,sign.height);
 lettering=makeTexture(sign.width,sign.height,true);
 }
 resize();
 let timer;
 addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(resize,140)});
 function wave(c,tex,t,reveal){
 const ctx=c.getContext('2d'),w=c.width,h=c.height,small=narrow.matches;
 // Variable-width source strips simulate compression at the sides of each fold.
 const step=Math.max(1,Math.round(w/900)),k=small?.38:1;
 for(let x=0;x<w;x+=step){
 const u=x/w,p=u*24+t*.86;
 const dy=h*k*(.009*sin(p)+.006*cos(u*43-t)+.005*sin(u*13+t));
 const dx=w*(.005*sin(18*u+t)+.002*cos(p*2))*sin(Math.PI*u);
 const source=Math.max(0,x+dx),target=dy-.022*h;
 ctx.drawImage(tex,source,0,step,h,x,target,step,h*1.045);
 if(reveal>0){
   // Each gold thread grows to a different length and follows the fabric fold.
   const thread=sin(x*76.47)*.063+sin(x*191.83)*.037;
   const front=reveal*1.53-.25+thread+.075*sin(12*u+reveal*3);
   const depth=small?.1+.17*front:.065+.41*front;
   const cut=h*Math.min(1,Math.max(0,depth));
   if(cut>0)ctx.drawImage(lettering,source,0,step,cut,x,target,step,cut*1.045);
 }
 }
 const shine=ctx.createLinearGradient(0,0,w,0);
 for(let j=0;j<=36;j++){
 const v=sin(j*.92+t*.87)+.33*cos(j*1.73-t*.53);
 shine.addColorStop(j/36,v>0?'rgba(255,223,170,'+v*.072+')':'rgba(36,1,21,'+(-v*.119)+')');
 }
 ctx.fillStyle=shine;ctx.fillRect(0,0,w,h);
 }
 const n=portraits.length,film=surface(n*700,940),f=film.getContext('2d');
 for(let j=0;j<n;j++){
 const x=j*700;
 f.drawImage(red,420,230,780,670,x,0,700,940);
 f.drawImage(border,x,0,700,71);f.drawImage(border,x,869,700,71);
 f.fillStyle='#fdcd77';f.fillRect(x+62,76,576,788);
 f.drawImage(portraits[j],x+68,82,564,776);
 f.font='58px serif';f.textAlign='center';
 for(let i=0;i<6;i++)f.fillText('❀',x,170+i*123);
 }
 let offset=muse,dest=muse;
 window.moveRibbon=i=>dest+=wrap(i-wrap(dest,n)+Math.floor(n/2),n)-Math.floor(n/2);
 function drawRibbon(t,open){
 const ctx=ribbon.getContext('2d'),w=ribbon.width,h=ribbon.height;
 ctx.clearRect(0,0,w,h);
 const size=narrow.matches?w*.59:Math.min(w*.258,h*.5);
 const phase=(offset+open*1.32)*700+350+Number(museStage.style.getPropertyValue('--offset'))*340;
 // Arc length, tilt, shading and height vary across the unfurled pallu.
 for(let x=0;x<w;x+=2){
 const u=(x/w-.5)*2;
 const edge=Math.abs(u);
 const bend=sin(u*3.5+t*.32);
 const y=h*(.49+(-u*.3+.085*sin(u*4.7+t*.4)+.025*cos(u*10+t))*(narrow.matches?.4:1));
 const len=size*1.4*(1-.48*edge*edge+.07*bend)*(1-open*.73);
 const pos=wrap(phase+(x-w/2)*700/size*(1+.45*edge*edge)+26*sin(u*8+t*.45),n*700);
 ctx.drawImage(film,Math.floor(pos),0,Math.ceil(1400/size),940,x,y-len/2,2,len);
 ctx.fillStyle='rgba(20,0,0,'+(.32*edge*edge+.23*Math.pow(sin(u*8+t*.45),4))+')';
 ctx.fillRect(x,y-len/2,2,len);
 }
 }
 const observed=new Set();
 let last=0, drawing=false;
 const watcher=new IntersectionObserver(items=>{
   items.forEach(item=>item.isIntersecting?observed.add(item.target):observed.delete(item.target));
   if(observed.size && !drawing){drawing=true;requestAnimationFrame(frame)}
 });
 [ribbon,sign].forEach(c=>watcher.observe(c));
 function frame(now){
 if(!observed.size){drawing=false;return}
 requestAnimationFrame(frame);if(now-last<32)return;last=now;
 const t=still?0:now*.00095;
 if(observed.has(sign)){
   const start=footerStage.weaveStart;
   const reveal=still?1:start?Math.min(1,Math.max(0,(now-start)/1070)):0;
   wave(sign,footer,t,reveal);
 }
 offset=still?dest:offset+(dest-offset)*.12;
 if(observed.has(ribbon)){
   const start=museStage.unrollStart;
   const open=still?0:start?Math.max(0,1-(now-start)/1080)**3:1;
   drawRibbon(t,open);
 }
 }
})();


