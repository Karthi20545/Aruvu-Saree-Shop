'use strict';

// One continuous camera position for both directions of the showroom tour.
const boutique=(()=>{
  const scenes=[
    ['Step inside','Aruvi.','The entrance to the Aruvi silk showroom'],
    ['Enter the','showroom.','A view through the carved teak doorway into the shop'],
    ['Find your','colour.','An aisle lined with shelves of jewel-toned silk sarees'],
    ['Feel the','silk.','A woman in a powder blue and silver saree between shelves of folded silks in the showroom'],
    ['Trace the','zari.','A close-up of a gold floral zari border on magenta silk'],
    ['Draped in','grace.','A woman in a turquoise and silver saree with layered gold jewellery in the silk showroom']
  ];
  const stage=$('#swipe'), house=$('#house');
  const showcase=stage.parentElement;
  const shots=$$('.shot'), heading=$('#campaign h1');
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  let position=0,label=0,frame=0;

  function render(p){
    position=p;
    const index=Math.round(p);
    if(index!==label){
      label=index;
      showcase.classList.toggle('portrait-scene',index===3||index===5);
      const [line,accent,description]=scenes[index];
      heading.firstChild.textContent=line;
      heading.lastElementChild.textContent=accent;
      stage.setAttribute('aria-label',description);
    }
    const fade=1-smooth((Math.abs(p-index)-.12)/.38);
    showcase.style.setProperty('--caption',fade);
    heading.style.opacity=fade;
    heading.style.transform='translateY('+((index-p)*24)+'px)';
    stage.style.setProperty('--shade',(.92*smooth(p/1.24)-.44*smooth(p-2)).toFixed(3));
    if(p<=3){
      const d=Math.min(2.65,p);
      house.style.transform='scale('+(1+.24*d+.099*d*d)+')';
    }
    // Each opaque photograph covers the preceding shot before it is hidden.
    shots.forEach((shot,i)=>{
      const delta=p-(i+2);
      shot.style.visibility=delta>=1||i&&delta<=-1?'hidden':'visible';
      if(!i)return;
      shot.style.opacity=smooth(delta+1);
      const zoom=i===2?1.08+.08*delta:1.01+.11*Math.abs(delta);
      shot.firstElementChild.style.transform='scale('+Math.max(1,zoom)+')';
    });
  }
  function show(step,instant=false){
    cancelAnimationFrame(frame);
    if(instant||still){render(step);return}
    const from=position,start=performance.now(),duration=step<=2&&from<=2?1260:1140;
    function tick(now){
      const t=clamp((now-start)/duration);
      render(from+(step-from)*smooth(t));
      if(t<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  render(0);
  return {show,steps:scenes.length-1};
})();
