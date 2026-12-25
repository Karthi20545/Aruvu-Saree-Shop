'use strict';

// The first five scroll gestures move through the boutique.
(() => {
  const root = document.documentElement;
  const stages = $$('.stage');
  const heroSteps = boutique.steps;
  const clamp = n => Math.max(0, Math.min(1,n));
  const curve = u => u*u*(3-2*u);
  const playing = new Set();
  const footer = $('#footer'), museStage = $('#muse');
  let frame=0, previous=scrollY, progress=0;
  function paint(){
    frame=0;
    const y=scrollY, up=y<previous;
    previous=y;
    const positions=stages.map(stage=>stage.getBoundingClientRect());
    const view=Math.min(innerHeight,positions[1].height);
    if(still)return;
    home.style.setProperty('--push',clamp(-positions[0].top/positions[0].height).toFixed(4));
    for(const [j,stage] of stages.entries()){
      const {top,bottom,height}=positions[j];
      const visible=clamp((Math.min(view,bottom)-Math.max(0,top))/view);
      if(visible*view<2){
        if(playing.delete(stage)){
          stage.classList.remove('entered','returning');
          stage.style.removeProperty('--offset');
          if(stage===footer) footer.weaveStart=null;
          if(stage===museStage) museStage.unrollStart=null;
        }
        continue;
      }
      if(!playing.has(stage)){
        playing.add(stage);
        stage.classList.toggle('returning',up);
      }
      stage.style.setProperty('--offset',Math.max(-1,Math.min(1,top/height)).toFixed(4));
      const threshold=up?.17:(['rack','shop'].includes(stage.id)?.53:.32);
      if(visible>=threshold&&!stage.classList.contains('entered')){
        stage.classList.add('entered');
        if(stage===footer)footer.weaveStart=performance.now()+370;
        if(stage===museStage)museStage.unrollStart=performance.now();
      }
    }
  }
  function requestPaint(){
    if(!frame)frame=requestAnimationFrame(paint);
  }
  if(!still){
    root.classList.add('motion');
    $$('.window').forEach((el,i)=>el.style.setProperty('--order',i));
  }
  paint();
  addEventListener('scroll',()=>{
    if(progress&&scrollY>=home.offsetHeight-2){
      progress=0;
      boutique.show(0,true);
    }
    requestPaint();
  },{passive:true});
  addEventListener('resize',requestPaint);
  addEventListener('pageshow',requestPaint);

  // Each gesture advances at most one section. The easing is symmetric,
  // allowing the camera to ease into and out of the destination.
  let journey=0,direction=0;
  function cancel(){
    if(journey)cancelAnimationFrame(journey);
    journey=0;
    root.classList.remove('gliding');
  }
  function glide(stage,step,duration=1420){
    cancel();
    direction=step;
    const from=scrollY, distance=stage.getBoundingClientRect().top;
    if(still||Math.abs(distance)<2){
      stage.scrollIntoView({behavior:'instant'});
      return;
    }
    const start=performance.now();
    root.classList.add('gliding');
    function tick(now){
      const u=clamp((now-start)/duration);
      window.scrollTo({top:from+distance*curve(u),behavior:'instant'});
      if(u===1)cancel();
      else journey=requestAnimationFrame(tick);
    }
    journey=requestAnimationFrame(tick);
  }
  for(const event of ['pointerdown','resize','hashchange']){
    addEventListener(event,cancel,{passive:true});
  }
  function goTo(stage){
    cancel();toggleMenu(false);
    const distance=stage.getBoundingClientRect().top;
    if(Math.abs(distance)<=innerHeight*1.1){
      glide(stage,Math.sign(distance));
    }else{
      // Long jumps use a single change of view instead of racing through
      // every intermediate section in a fraction of a second.
      const jump=()=>{stage.scrollIntoView({behavior:'instant'});paint()};
      if(!still&&document.startViewTransition) document.startViewTransition(jump);
      else jump();
    }
    if(location.hash!=='#'+stage.id)history.pushState(null,'','#'+stage.id);
  }
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    const link=event.target.closest('a[href^="#"]');
    if(!link||link.closest('.offcanvas,.modal'))return;
    const target=stages.find(stage=>link.hash==='#'+stage.id);
    if(!target)return;
    event.preventDefault();
    goTo(target);
  });
  function busy(){
    return bar.classList.contains('open') || document.body.style.overflow==='hidden' ||
      document.querySelector('.modal.show,.offcanvas.show') || (window.visualViewport?.scale??1)>1;
  }
  function fits(){
    return innerHeight>=stages[1].offsetHeight-8;
  }
  function atHero(){return scrollY<=1&&!journey}
  const looksStage=$('#looks'),shopStage=$('#shop'),reelsStage=$('#reels'),brideStage=$('#bridal');
  const atStage=el=>!journey&&Math.abs(el.getBoundingClientRect().top)<=20;
  function nextStage(step){
    const order=step>0?stages:stages.slice().reverse();
    return order.find(el=>el.getBoundingClientRect().top*step>2);
  }
  function advance(step){
    if($('#intro'))skip();
    if(atHero()){
      if(step<0&&!progress)return;
      if(step<0||progress<heroSteps){
        progress+=step;
        boutique.show(progress);
        return;
      }
    }
    if(atStage(looksStage)&&window.stepLook?.(step))return;
    if(atStage(museStage)&&window.stepMuse?.(step))return;
    if(atStage(shopStage)&&window.stepShop?.(step))return;
    if(atStage(reelsStage)&&window.stepFilm?.(step))return;
    if(atStage(brideStage)&&window.stepBride?.(step))return;
    const target=nextStage(step);
    if(target)glide(target,step);
  }
  window.stepTour=step=>{if(atHero()&&!busy())advance(step)};
  addEventListener('keydown',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||busy()||
       event.target.closest('input,select,textarea,[contenteditable]'))return;
    const space=event.key===' '&&!event.target.closest('button,a,summary');
    const down=['ArrowDown','PageDown'].includes(event.key)||(space&&!event.shiftKey);
    const up=['ArrowUp','PageUp'].includes(event.key)||(space&&event.shiftKey);
    if(!down&&!up){if(['Home','End','Escape'].includes(event.key))cancel();return}
    if(!atHero()&&(still||!fits()))return;
    event.preventDefault();
    if(!event.repeat&&!journey)advance(down?1:-1);
  });

  // On a phone the initial five swipes stay in the hero. Subsequent swipes
  // drag the camera a short distance and settle to the nearest chosen stop.
  let touch=null;
  addEventListener('touchstart',event=>{
    if(touch?.locked)cancel();
    touch=null;
    if(event.touches.length!==1||busy()||(!atHero()&&(still||!fits()))||
       event.target.closest('select,input,.offcanvas,.modal'))return;
    cancel();
    const p=event.touches[0];
    touch={x:p.clientX,y:p.clientY,dy:0,locked:false,top:scrollY,hero:atHero(),stage:atStage(looksStage)||atStage(museStage)||atStage(shopStage)||atStage(reelsStage)||atStage(brideStage)};
  },{passive:true});
  addEventListener('touchmove',event=>{
    if(!touch||event.touches.length!==1)return;
    const point=event.touches[0],dx=touch.x-point.clientX,dy=touch.y-point.clientY;
    if(!touch.locked){
      if(Math.abs(dx)>Math.abs(dy)){touch=null;return}
      touch.locked=true;
      if(!touch.hero&&!touch.stage)root.classList.add('gliding');
    }
    if(event.cancelable)event.preventDefault();
    touch.dy=dy;
    if(!touch.hero&&!touch.stage){
      const distance=Math.min(innerHeight*.32,Math.abs(dy)*.45);
      window.scrollTo({top:touch.top+Math.sign(dy)*distance,behavior:'instant'});
    }
  },{passive:false});
  function release(abort){
    if(!touch?.locked){touch=null;return}
    const {dy,top,hero:startedHome,stage:startedStage}=touch;
    touch=null;
    const step=Math.sign(dy);
    const use=!abort&&Math.abs(dy)>=38;
    if(startedHome||startedStage){if(use)advance(step);return}
    const stops=stages.map(el=>el.getBoundingClientRect().top+scrollY);
    const closest=stops.reduce((a,y,i)=>Math.abs(y-top)<Math.abs(stops[a]-top)?i:a,0);
    const end=Math.max(0,Math.min(stages.length-1,closest+(use?step:0)));
    glide(stages[end],step,use?1110:440);
  }
  addEventListener('touchend',()=>release(false),{passive:true});
  addEventListener('touchcancel',()=>release(true),{passive:true});

  const tracks={swipe:'silk',lineup:'look',ribbon:'muse',cards:'saree',rail:'hanger',films:'film',altar:'bride'};
  let lastWheel=-Infinity,total=0,sideways=0,lastSide=-Infinity,selectedAt=-Infinity;
  let consumed=false,priorSign=0;
  addEventListener('wheel',event=>{
    if(!(event.target instanceof Element)||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||
        event.defaultPrevented||!event.cancelable||busy()||event.target.closest('select,input,.modal,.offcanvas'))return;
    const now=performance.now();
    const {deltaX,deltaY,deltaMode}=event;
    if(Math.abs(deltaX)>Math.abs(deltaY)){
      const action=tracks[event.target.closest('.drag')?.id];
      if(!action||journey)return;
      event.preventDefault();
      if(now-lastSide>200)sideways=0;
      lastSide=now;
      if(now-selectedAt<580)return;
      sideways+=deltaX;
      if(Math.abs(sideways)>95){
        move[action](Math.sign(sideways));
        selectedAt=now;
        sideways=0;
      }
      return;
    }
    if(!deltaY||(!atHero()&&(still||!fits())))return;
    event.preventDefault();
    const step=Math.sign(deltaY),quiet=now-lastWheel>165;
    if(quiet||step!==priorSign){total=0;consumed=false}
    lastWheel=now;priorSign=step;
    if(journey){
      if(step===direction||!quiet){consumed=true;return}
      cancel();
    }
    if(consumed||now-selectedAt<540)return;
    total+=deltaY*(deltaMode===1?32:deltaMode===2?innerHeight:1);
    if(Math.abs(total)<30)return;
    total=0;consumed=true;selectedAt=now;
    advance(step);
  },{passive:false});
})();
