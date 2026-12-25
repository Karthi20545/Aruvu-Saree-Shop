'use strict';

// All the mechanical parts use the same clock. A pick is one pass of the weft.
(()=>{
  const loom=$('#weaver'),photo=$('img',loom);
  const cloth=$('#fabric').getContext('2d'), c=$('#mechanism').getContext('2d');
  const surface=(w,h)=>{
    const canvas=document.createElement('canvas');
    canvas.width=w; canvas.height=h;
    return canvas.getContext('2d');
  };
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ramp=(x,a,b)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
  const grad=(ctx,y,h,stops)=>{
    const g=ctx.createLinearGradient(0,y,0,y+h);
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));
    return g;
  };
  const W=736,H=750;
  const raw=surface(W,H),silver=surface(W,H),zari=surface(W,H),dyed=surface(W,H);
  const bed=surface(900,900);
  let visible=false,ready=false,raf=0,prev=0,phase=0,boost=0;
  let lastFeed=-1,feed=0,colour='#a20c28';

  // Map the sloping bed and the front of the roller to one continuous roll.
  const depth=y=>y>=430?280+y-430:280*(y-240)/(190+.44*(430-y));
  const edge=y=>y<430?182-(y-240)*.485:89.85-5*Math.min(1,(y-430)/35)-5*(y-430)/470;
  function prepare(){
    bed.drawImage(photo,0,0,900,900);
    for(let y=240;y<470;y++){
      const x=edge(y),t=depth(y);
      raw.drawImage(bed.canvas,x,y,900-2*x,1,0,t,W,depth(y+1)-t+.55);
    }
    // Separate the bright gold thread from the dark ground before dyeing.
    raw.drawImage(photo,115,655,1024,599,0,320,W,430);
    silver.filter='grayscale(1) brightness(260%)';
    silver.drawImage(raw.canvas,0,0);
    zari.filter='grayscale(1) contrast(180%) brightness(128%)';
    zari.drawImage(raw.canvas,0,0);
    zari.filter='none';
    zari.globalCompositeOperation='multiply';
    zari.fillStyle='#ffbb4c';zari.fillRect(0,0,W,H);
    ready=true;
    updateSilks();
    schedule();
  }
  function updateSilks(){
    if(!ready)return;
    const colors=threads.map(id=>get(id)?.c);
    colour=colors[1]||colors[2]||colors[0]||'#a20c28';
    dyed.drawImage(raw.canvas,0,0);
    const regions=[[[0,0,66,H],[W-66,0,66,H]],[[66,0,W-132,434]],[[66,434,W-132,H-434]]];
    colors.forEach((color,i)=>{
      if(!color)return;
      dyed.save();
      dyed.beginPath();regions[i].forEach(r=>dyed.rect(...r));dyed.clip();
      dyed.fillStyle=color;dyed.fillRect(0,0,W,H);
      dyed.globalCompositeOperation='multiply';
      dyed.drawImage(silver.canvas,0,0);
      dyed.globalCompositeOperation='screen';
      dyed.drawImage(zari.canvas,0,0);
      dyed.restore();
    });
    if(feed>110)feed=0;
    lastFeed=-1;
    draw();
  }
  function drawFabric(){
    const offset=Math.round(feed*2)/2;
    if(offset===lastFeed)return;
    lastFeed=offset;
    cloth.clearRect(0,0,900,900);
    // Feed is in cloth coordinates, so the pattern expands towards the roller.
    function strip(y,end){
      const x=edge((y+end)/2),t=(depth(y)-offset+H)%H;
      const h=depth(end)-depth(y),width=900-2*x;
      const first=Math.min(h,H-t),cut=(end-y)*first/h;
      cloth.drawImage(dyed.canvas,0,t,W,first,x,y,width,cut+.42);
      if(first<h)cloth.drawImage(dyed.canvas,0,0,W,h-first,x,y+cut,width,end-y-cut+.42);
    }
    for(let y=240;y<430;y+=2)strip(y,y+2);
    for(let y=430;y<470;y+=4)strip(y,y+4);
    for(let y=470;y<900;y+=20)strip(y,Math.min(900,y+20));
    cloth.globalCompositeOperation='source-atop';
    cloth.fillStyle=grad(cloth,411,64,['#33000000','#fff5c528','#ffdda010','#14000238','#14000200']);
    cloth.fillRect(0,411,900,64);
    cloth.globalCompositeOperation='source-over';
  }
  function line(x,y,u,v,width,color){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);
    c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function rail(x,y,w,h){
    c.save();
    c.fillStyle='#240c05';c.beginPath();c.roundRect(x-1,y-1,w+2,h+3,3);c.fill();
    c.clip();
    c.drawImage(bed.canvas,304,29,130,26,x-1,y-1,w+2,h+2);
    c.fillStyle=grad(c,y,h,['#ffca8470','#6d30081a','#2b0a007f']);c.fillRect(x,y,w,h);
    line(x,y+1,x+w,y+1,1,'#f5b775');
    for(const u of [x+11,x+w-11]){
      c.fillStyle='#371502';c.beginPath();c.arc(u,y+h*.55,3.2,0,7);c.fill();
      c.fillStyle='#d99949';c.beginPath();c.arc(u,y+h*.5,2,0,7);c.fill();
    }
    c.restore();
  }
  function shuttle(x,y,turn){
    c.save();c.translate(x,y);c.rotate(turn*.034);
    c.fillStyle='#20090077';c.beginPath();c.ellipse(0,13,73,8,0,0,7);c.fill();
    const shape=new Path2D('M-77 0 Q-60 -11 -38 -13 L38 -13 Q60 -11 77 0 Q52 13 35 14 L-35 14 Q-54 13 -77 0Z');
    c.save();c.translate(0,5);c.fillStyle='#391407';c.fill(shape);c.restore();
    c.fillStyle=grad(c,-14,28,['#ffc481','#ab511c','#662203','#b25822','#e39a56']);
    c.strokeStyle='#451706';c.lineWidth=1.4;c.fill(shape);c.stroke(shape);
    c.save();c.clip();
    for(const side of [-1,1]){
      c.fillStyle='#edbc69';c.fillRect(side*62-2,-9,4,18);c.fillRect(side*72-5,-9,10,18);
      line(side*54,-1,side*45,-1,1.5,'#ffe4a7');
    }
    c.restore();
    c.fillStyle='#2d1107';c.beginPath();c.roundRect(-40,-10,80,20,10);c.fill();
    line(-40,0,40,0,3,'#ecb974');
    c.fillStyle=colour;c.beginPath();c.roundRect(-29,-8,58,16,6);c.fill();
    for(let i=-26;i<=26;i+=2)line(i,-7,i-1,7,1,'#ffedcc66');
    c.fillStyle=grad(c,-8,16,['#17000044','#fffbc288','#fff3ce22','#1f010199']);c.fillRect(-28,-8,56,16);
    c.restore();
  }

  function draw(){
    if(!ready)return;
    drawFabric();
    const t=phase%1,side=phase<1?1:-1;
    const pass=ramp(t,.13,.60),open=ramp(t,.01,.145)-ramp(t,.6,.74);
    const beat=ramp(t,.63,.796)-ramp(t,.82,1);
    const x=450+side*(pass*600-300),y=264-5*Math.sin(pass*Math.PI);
    c.clearRect(0,0,900,326);
    // Two harnesses exchange height, opening a shed for the boat shuttle.
    const lift=side*open*17;
    c.drawImage(bed.canvas,242,110,415,43,178,157,544,86);
    c.fillStyle=grad(c,160,125,['#2d0d06bb','#1d06099c','#49060d40','#23050900']);
    c.fillRect(178,160,544,83);
    for(const layer of [-1,1]){
      const high=146+layer*lift;
      for(const u of [278,450,622]){
        line(u,58,u+layer*6,high,3.7,'#976334');
        line(u-1,58,u-1+layer*6,high,1.7,'#ffe7b9');
      }
      rail(198,high,504,9);
      for(let i=0;i<118;i++){
        const u=(i+.25*layer)/117-.5;
        line(450+u*488,high+10,450+u*560,235+layer*lift,.95,i%3?'#ffe4b68c':'#fff2cea3');
      }
    }
    // A lower and upper set of longitudinal threads converges at the fell.
    const w=584;
    c.fillStyle=colour;c.globalAlpha=.92;c.beginPath();
    c.moveTo(178,237);c.lineTo(722,237);c.lineTo(742,287);c.lineTo(158,287);c.fill();
    c.globalAlpha=1;
    c.fillStyle=grad(c,234,52,['#0c0104c9','#26040986','#38000900']);c.fill();
    for(let i=0;i<160;i++){
      const u=i/159-.5;
      line(450+u*535,226+open*9,450+u*w,287,1,i%5?'#ffc19647':'#ffd391a1');
    }
    const weft=267+18*beat;
    line(450-side*290,weft,x,weft,2.2,'#511b0a');
    line(450-side*290,weft-1,x,weft-1,1.5,'#ffd487');
    shuttle(x,y,side*(1-2*pass));
    for(let i=0;i<108;i++){
      const u=(i+.5)/108-.5;
      line(450+u*536,233-open*22,450+u*w,287,1,i%6?'#ffe8bc4d':'#ffdda56b');
    }
    // The beater swings forward only after the shuttle clears the shed.
    const top=166+beat*50,base=224+beat*52,left=166-beat*22;
    for(const u of [194,706]){
      const lower=u+(u<450?-1:1)*beat*17;
      line(u,56,lower,top+7,6,'#815430');line(u-1,56,lower-1,top+7,3.8,'#f9dfb8');
    }
    for(let i=0;i<156;i++){
      const u=i/155-.5;
      line(450+u*(536+beat*39),top+11,450+u*(549+beat*40),base,1.5,i%3?'#977754':'#eac79f');
      line(451+u*(536+beat*39),top+11,451+u*(549+beat*40),base,.7,'#f2daba');
    }
    for(const u of [left,900-left-14])rail(u,top,14,base-top+6);
    rail(left-7,top,914-left*2,13);
    rail(left-9,base-3,918-left*2,10);
    c.fillStyle=grad(c,base+8,10,['#26060085','#27080200']);
    c.fillRect(left,base+8,900-2*left,10);
  }
function advance(amount){
    const progress=p=>Math.floor(p)+ramp(p%1,.8,.95);
    feed=(feed+(progress(phase+amount)-progress(phase))*3)%H;
    phase=(phase+amount)%2;
  }
  function tick(now){
    raf=0;
    if(!visible||still||document.hidden)return;
    const elapsed=prev?Math.min(64,now-prev):0;
    if(!prev||elapsed>=1000/48){
      prev=now;
      const amount=elapsed*(boost>0?1/680:1/1130);
      advance(amount);boost=Math.max(0,boost-amount);draw();
    }
    schedule();
  }
  function schedule(){
    if(ready&&!still&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(tick);
  }
  function sync(){
    prev=0;cancelAnimationFrame(raf);raf=0;
    schedule();
  }
  function throwShuttle(){
    if(still){advance(1);draw()}
    else boost=1;
  }
  loom.onclick=throwShuttle;
  let lastSide=0;
  loom.addEventListener('pointermove',e=>{
    if(still||e.pointerType!=='mouse')return;
    const rect=loom.getBoundingClientRect(),u=(e.clientX-rect.left)/rect.width;
    const next=u<.38?-1:u>.62?1:0;
    if(next&&lastSide&&next!==lastSide)throwShuttle();
    if(next)lastSide=next;
  });
  addEventListener('silkchange',()=>{updateSilks();if(!still)boost=1});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe($('#loom'));
  if(photo.complete&&photo.naturalWidth)prepare();
  else photo.addEventListener('load',prepare,{once:true});
})();
