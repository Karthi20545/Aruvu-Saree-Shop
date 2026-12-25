'use strict';
const $ = (q,el=document)=>el.querySelector(q);
const $$ = (q,el=document)=>Array.from(el.querySelectorAll(q));
const wrap = (n,len)=>((n%len)+len)%len;
const narrow = matchMedia('(max-width: 760px)');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons={
  phone:'M8.4 3.4 10 7.2a1.6 1.6 0 0 1-.4 1.9L8 10.5a15 15 0 0 0 5.5 5.5l1.4-1.6a1.6 1.6 0 0 1 1.9-.4l3.8 1.6a1.6 1.6 0 0 1 1 1.7l-.4 2.5a2 2 0 0 1-2.1 1.7A18.1 18.1 0 0 1 2.5 4.9a2 2 0 0 1 1.7-2.1l2.5-.4a1.6 1.6 0 0 1 1.7 1Z',
  arrow:'M4 12h16m-6-6 6 6-6 6', up:'M5 19 19 5M6 5h13v13',
  plus:'M5 12h14M12 5v14', menu:'M3 6h18M3 12h18M3 18h18',
  left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7', close:'M5 5l14 14m0-14L5 19',play:'M6 4v16l13-8Z'
};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML("afterbegin",icon(el.dataset.icon)));
const arrows=(what,inside='')=>`<button class="round" aria-label="Previous ${what}" data-go="${what}" data-by="-1">${icon('left')}</button>${inside}<button class="round" aria-label="Next ${what}" data-go="${what}" data-by="1">${icon('right')}</button>`;
const pill=(text,attr,red=false,symbol='plus')=>`<button class="pill ${red?'red':''}" ${attr}>${text} <i>${icon(symbol)}</i></button>`;
// Each look shares an index with its hanger and model photo.
const catalogue=[
 ['Arakku Silk','Wedding','#751320'],
 ['Mint & Rose','Festive','#95117a'],
 ['Kesari Gold','Wedding','#d86115'],
 ['Peacock Green','Reception','#36595a'],
 ['Kanchi Rani','Wedding','#ca0842'],
 ['Lilac Moon','Reception','#212180'],
 ['Turquoise Tide','Festive','#078880'],
 ['Ivory Bloom','Wedding','#ead3a0'],
 ['Blush Silk','Engagement','#c00866'],
 ['Mayil Blue','Festive','#115e50'],
 ['Coral Glow','Engagement','#cd5142'],
 ['Pachai Pattu','Festive','#95baa8'],
 ['Temple Crimson','Wedding','#a10f26'],
 ['Powder Blue','Engagement','#9abece'],
 ['Antique Gold','Reception','#43372c'],
 ['Lavender Mist','Reception','#bc97b1'],
 ['Champagne Silk','Wedding','#d1b485'],
 ['Marigold Gold','Festive','#ac621c'],
 ['Ponni Brocade','Wedding','#d59a31']
].map(([name,kind,c],id)=>({name,kind,c,id}));
const get=id=>catalogue[id];
const image=(name,alt='')=>`<img src="assets/${name}.webp" alt="${alt}" draggable="false">`;
let look=2,muse=0,shop=0,rail=4,reel=2,bride=0;
function details([title,caption],gallery){
 return `<div class="details"><h3>${title}</h3><p>${caption}</p><div class="actions">${pill('Next look','data-go="'+gallery+'" data-by="1"',true,'arrow')}</div></div>`;
}
function skip(){ $('#intro')?.remove() }
$('#intro button').onclick=skip;
setTimeout(skip,2850);
if(still||location.hash||scrollY>0)skip();
const bar=$('#bar'),menu=$('#menu'),explore=$('#explore'),home=$('#home');
document.addEventListener('click',e=>{if(!explore.contains(e.target))explore.open=false});
function toggleMenu(open){
 if(!open)explore.open=false;
 bar.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);
 menu.innerHTML=icon(open?'close':'menu');
}
menu.onclick=()=>toggleMenu(!bar.classList.contains('open'));
let lastY=scrollY,showBar;
function scrollNav(){
 const y=scrollY;
 document.documentElement.classList.toggle('on-home',y<home.offsetHeight*.9);
 bar.classList.toggle('away',y>80 && y>lastY && !bar.matches(':focus-visible'));
 lastY=y;
 if(bar.classList.contains('open')||explore.open)toggleMenu(false);
 clearTimeout(showBar);
 showBar=setTimeout(()=>bar.classList.toggle('away',!narrow.matches && y>80 && !bar.matches(':hover,:focus-within')),1600);
 const visible=$$('.stage').find(el=>el.getBoundingClientRect().bottom>innerHeight*.45);
 $$('#navigation a').forEach(a=>a.classList.toggle('active',a.hash==='#'+visible?.id));
}
addEventListener('scroll',scrollNav,{passive:true});
bar.addEventListener('focusin',()=>bar.classList.remove('away'));
addEventListener('pointermove',e=>{if(e.clientY<55)bar.classList.remove('away')});
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute;width:0;height:0"><defs><clipPath id="archShape" clipPathUnits="objectBoundingBox"><path d="M0 1 V.25 Q0 .17 .14 .16 Q.12 .085 .3 .09 Q.31 .04 .5 0 Q.69 .04 .7 .09 Q.88 .085 .86 .16 Q1 .17 1 .25 V1Z"/></clipPath></defs></svg>`);
const windows=['Morning Ceremony','Bridal Classics','Festive Gold','Evening Reception'];
const moodPics=['assets/mood0.jpg','assets/mood1.jpg','assets/mood2.jpg','assets/mood3.jpg'];
$('#arches').innerHTML=windows.map((name,i)=>`<button class="window" style="--pic:url(${moodPics[i]});--h:${[50,-137,-41,77][i]}deg;--cloth:#ae1586" data-window="${i}"><span class="arch"><span class="arch-body"><span class="drape"></span><span class="drape right"></span><span class="arch-cta">${name}<br><span class="pill">View saree ↗</span></span></span></span><b>${name}</b></button>`).join('');
const lookOrder=[2,10,1,13,0];
function drawLook(){
 const p=get(look);
 $('#lookTotal').innerHTML=`<div><strong>${p.name}</strong><br>${p.kind} styling</div>${pill('View drape','data-product='+look,true,'up')}`;
 $$('.line-model').forEach((b,i)=>{
  const prev=b.style.getPropertyValue('--x');
  const d=wrap(i-lookOrder.indexOf(look)+2,5)-2,a=Math.abs(d);
  const jump=prev!==''&&Math.abs(d-+prev)>1;
  b.style.cssText=`${jump?'transition:none;':''}--x:${d};--s:${1-a*.16};--blur:${a*1.3}px;--z:${5-a};--alpha:${a>2?0:1-a*.21}`;
  if(jump){void b.offsetWidth;b.style.transition=''}
  b.classList.toggle('current',d===0);b.disabled=a>2;
 });
}
const lookPics=['assets/look0.jpg','assets/look1.jpg','assets/look2.jpg','assets/look3.jpg','assets/look4.jpg'];
$('#lineup').innerHTML=lookOrder.map((id,i)=>`<button class="line-model" data-model="${id}"><img src="${lookPics[i]}" alt="${get(id).name}" draggable="false"></button>`).join('');
drawLook();
const muses=[
 ['Rose Silver','Silver zari against a soft rose drape.'],
 ['Morning Gold','A golden pallu for the first light of day.'],
 ['Heirloom Gold','Layered necklaces meet a woven border.'],
 ['Powder Blue','Cool silver accents on a sky-blue drape.'],
 ['Lilac Moon','A wide floral border in lilac and silver.'],
 ['Lavender Mist','Delicate embroidery for an evening reception.'],
 ['Peach Silk','Warm gold with a hint of peach.'],
 ['Blush Silk','A rose pallu edged in pale gold.'],
 ['Peacock Green','Deep green silk with a luminous border.']
];
function drawMuse(){
 $('#museDetails').innerHTML=details(muses[muse],'muse');
 window.moveRibbon?.(muse);
}
drawMuse();
const categories=['All','Wedding','Engagement','Reception','Festive'];
const galleryIds=[15,7,13,5,11];
const shades=['Lavender','Ivory','Powder blue','Lilac','Mint'];
let category=0,filtered=[];
$('#colour').innerHTML='<option value="">Colour</option>'+shades.map((s,i)=>`<option value="${i}">${s}</option>`).join('');
$('#colour').onchange=()=>{category=0;shop=0;drawShop()};
function byCategory(id){
 category=id;shop=0;$('#colour').value='';drawShop();
}
const shopPics=['assets/shop0.jpg','assets/shop1.jpg','assets/shop2.jpg','assets/shop3.jpg','assets/shop4.jpg'];
const shopEdges=['#5e3c6b','#41574a','#356684','#573668','#39615e'];
function drawShop(){
 const colour=$('#colour').value;
 filtered=galleryIds.map((id,idx)=>({...get(id),shopImg:shopPics[idx],shopEdge:shopEdges[idx],shade:idx})).filter(p=>(!category||p.kind===categories[category])&&(!colour||p.shade===+colour));
 $('#categories').innerHTML=categories.map((k,i)=>`<button class="${category===i?'active':''}" data-category="${i}">${k}</button>`).join('');
 $('#categories').scrollLeft = $('#categories .active').offsetLeft - 30;
 $('#cards').innerHTML=filtered.length?filtered.map(p=>`<article class="saree-card" style="--edge:${p.shopEdge}"><button class="card-open" data-product="${p.id}"><img src="${p.shopImg}" alt="" draggable="false"><span class="card-label"><i>↗</i><b>${p.name}</b><br>${p.kind} collection</span></button></article>`).join(''):'<div class="m-auto text-center"><h3>No matching silks</h3><button class="pill mt-3" data-category="0">Reset filters</button></div>';
 positionCarousel('.saree-card',shop);
}
function positionCarousel(q,n){
 const cards=$$(q),l=cards.length;
 cards.forEach((el,i)=>{
 const prev=el.style.getPropertyValue('--x');
 const x=wrap(i-n+Math.floor(l/2),l)-Math.floor(l/2);
 const hide=Math.abs(x)>(narrow.matches?1:2);
 const jump=prev!==''&&Math.abs(x-+prev)>1;
 if(jump)el.style.transition='none';
 el.style.setProperty('--x',x);el.style.setProperty('--s',1-Math.abs(x)*.08);
 el.style.opacity=hide?'0':'1';el.inert=hide;el.style.zIndex=10-Math.abs(x);
 if(jump){void el.offsetWidth;el.style.transition=''}
 });
}
drawShop();
const hangs=[0,2,3,4,6,1,5,7,10,17];
let railItems=hangs,railGroup=0;
const rackGroups=['All drapes','Silk Sarees','Soft Sarees','Bridal Silks','Zari & Brocade'];
// Keep the matching photograph and hanger keyed to the product, even when
// changing the order or the rack category.
const rackOriginals=[
 'assets/look4.jpg','assets/look2.jpg','assets/look0.jpg','assets/muse8.jpg','assets/mood1.jpg',
 'assets/shop3.jpg','assets/mood3.jpg','assets/shop1.jpg','assets/muse7.jpg','assets/reel4.jpg',
 'assets/look1.jpg','assets/shop4.jpg','assets/reel0.jpg','assets/look3.jpg','assets/reel3.jpg',
 'assets/muse5.jpg','assets/reel1.jpg','assets/mood2.jpg','assets/muse1.jpg'
];
const rackImage=id=>image('rail'+id,get(id).name);
const rackDescriptions=[
 'Deep maroon with a bronze sheen and an ornate gold border.',
 'Mint and pink checks with a fuchsia border woven with gold motifs.',
 'Mustard yellow with an ivory brocade panel and a patterned hem.',
 'Sea green with a soft metallic sheen and a pale gold border.',
 'Deep pink with gold medallions and a broad copper-toned border.',
 'Lilac with silver floral vines and a woven silver border.',
 'Turquoise with silver floral motifs and a bright woven edge.',
 'Ivory with a fine floral border in pale metallic thread.',
 'Blush pink with delicate stripes and a peach-toned border.',
 'Peacock blue with gold motifs and a contrasting crimson edge.',
 'Coral pink with gold brocade and a copper-toned border.',
 'Pale mint with a silver border and a soft sheen.',
 'Crimson with a wide gold border and a richly woven hem.',
 'Powder blue with silver medallions and an intricate border.',
 'Graphite with a silver weave and a broad antique-gold border.',
 'Dusty lavender with silver floral brocade.',
 'Champagne with a woven metallic border and fine red piping.',
 'Mustard gold with a contrasting pink floral pallu.',
 'Gold floral brocade with a richly patterned border.'
];
function drawRail(){
 $('#rail').innerHTML=railItems.map((id,i)=>{
 const p=get(id);
 return `<button class="hanger" data-product="${id}" style="--x:${i-rail};z-index:${20-Math.abs(i-rail)}">${rackImage(id)}<span><b>${p.name}</b><br>${p.kind} collection</span></button>`;
 }).join('');
 $('#rackNav').innerHTML=arrows('hanger','<div>'+rackGroups.map((g,i)=>`<button data-group="${i}" class="${railGroup===i?'active':''}">${g}</button>`).join('')+'</div>');
 brushRail(rail);
}
function brushRail(index){
 const centre=Math.floor((railItems.length-1)/2);
 const position=i=>wrap(i-rail+centre,railItems.length)-centre;
 $$('.hanger').forEach((el,i)=>{
 const offset=position(i),distance=offset-position(index);
 const x=offset+Math.sign(distance)*.64;
 const wrapEdge=Math.abs(x-Number(el.style.getPropertyValue('--x')))>centre;
 if(wrapEdge)el.style.transition='none';
 el.style.setProperty('--x',x);el.classList.toggle('selected',i===index);
 el.classList.toggle('tag-left',offset>2);
 el.style.zIndex=20-Math.abs(distance);
 if(wrapEdge){void el.offsetWidth;el.style.transition=''}
 });
}
$('#rail').onpointerover=e=>{const item=e.target.closest('.hanger');if(item&&e.pointerType==='mouse')brushRail($$('.hanger').indexOf(item))};
$('#rail').onpointerleave=()=>brushRail(rail);
drawRail();
const filmIds=[12,16,7,14,9];
const reelPics=['assets/reel0.jpg','assets/reel1.jpg','assets/reel2.jpg','assets/reel3.jpg','assets/reel4.jpg'];
$('#films').innerHTML=filmIds.map((id,i)=>`<button class="film" data-story="${i}" aria-label="View ${get(id).name}"><img src="${reelPics[i]}" alt="" draggable="false"><i class="round">${icon('play')}</i></button>`).join('');
// Start with the middle portrait, keeping the original five-card composition.
const films=$$('#films .film'),firstReel=reel,half=Math.floor(films.length/2);
let reelMotion=null;
function filmPose(x){
 return {
  transform:`translateX(${x*110}%) rotateY(${-9*x}deg) scale(${1-Math.abs(x)*.08})`,
  opacity:Math.abs(x)>(narrow.matches?1:half)?0:1
 };
}
function positionFilms(step=0){
 if(reelMotion)reelMotion.finish();
 const animate=step&&!still&&films[0].animate;
 const timing={duration:1150,easing:'cubic-bezier(.38,0,.22,1)'};
 let edge;
 films.forEach((card,i)=>{
  const x=wrap(i-reel+half,films.length)-half;
  const pose=filmPose(x);
  if(animate&&Math.abs(x+step)>half&&!narrow.matches){
   // Keep the outgoing edge visible while the same portrait enters opposite it.
   edge=card.cloneNode(true);
   edge.inert=true;
   edge.removeAttribute('data-story');
   edge.setAttribute('aria-hidden','true');
   edge.style.animation='none';
   card.parentElement.append(edge);
   edge.animate([filmPose(-step*half),filmPose(-step*(half+1))],{...timing,fill:'forwards'});
  }
  card.style.setProperty('--x',x);
  Object.assign(card.style,pose);
  card.style.zIndex=10-Math.abs(x);
  card.inert=!pose.opacity;
  card.setAttribute('aria-current',String(x===0));
  if(animate){
   const motion=card.animate([filmPose(x+step),pose],timing);
   if(x===0)reelMotion=motion;
  }
 });
 if(animate){
  const current=reelMotion;
  current.finished.then(()=>{
   edge?.remove();
   if(reelMotion===current)reelMotion=null;
  });
 }
}
function shiftFilm(step,loop=false){
 if(reelMotion)return true;
 const next=wrap(reel-firstReel,films.length)+step;
 if(!loop&&(next<0||next>=films.length))return false;
 reel=wrap(reel+step,films.length);
 positionFilms(step);
 return true;
}
window.stepFilm=step=>shiftFilm(step);
narrow.addEventListener('change',()=>positionFilms());
positionFilms();
const brides=[
 {
  src:'assets/bridal1.jpg',feature:['Oonjal','Contrasting silks for the bride and her sister.'],eyebrow:'Before the ceremony',
  title:'The Bridal',accent:'Swing.',
  copy:'Turquoise and violet silks catch the light with every sway.',
  alt:'Two women in turquoise and violet sarees share a flower-decked swing.'
 },
 {
  src:'assets/bridal2.jpg',feature:['Bridal Rose','Pink silk with a traditional gold border.'],eyebrow:'In the bridal room',
  title:'Final',accent:'Touches.',
  copy:'A silk pallu over the shoulder, a last look in the mirror.',
  alt:'A bride in pink silk sits beside a carved dressing mirror.'
 },
 {
  src:'assets/bridal3.jpg',feature:['Ivory & Gold','A luminous drape for the wedding vows.'],eyebrow:'At the muhurtham',
  title:'Temple',accent:'Gold.',
  copy:'Layers of gold jewellery echo the border of an ivory drape.',
  alt:'A bride in an ivory saree wears layered gold necklaces and a gold waist belt.'
 }
];
$('#lamps').innerHTML='<button data-go="bride" data-by="-1" aria-label="Previous bridal silk"></button><button data-go="bride" data-by="1" aria-label="Next bridal silk"></button>';
// Keep each portrait and its full-width backdrop together throughout a slide.
const bridalShots=brides.map(({src,alt},i)=>{
 const shot=document.createElement('div'),portrait=new Image();
 shot.className='bridal-shot';
 shot.style.setProperty('--portrait','url("'+src+'")');
 shot.style.visibility=i===bride?'visible':'hidden';
 portrait.src=src;
 portrait.alt=alt;
 portrait.draggable=false;
 shot.append(portrait);
 $('#altar').append(shot);
 return shot;
});
const bridalInfo=$('#brideDetails'),bridalHeading=$('#bridal .heading');
let bridalSliding=false;
function showBridalDetails(){
 $('#bridal').dataset.bride=bride;
 const slide=brides[bride];
 $('small',bridalHeading).textContent=slide.eyebrow;
 $('h2 span',bridalHeading).textContent=slide.title;
 $('h2 em',bridalHeading).textContent=slide.accent;
 $('p',bridalHeading).textContent=slide.copy;
 bridalInfo.innerHTML=details(slide.feature,'bride');
}
showBridalDetails();
function slideBride(step,loop=false){
 // Consume repeated input until the picture and its caption have settled.
 if(bridalSliding)return true;
 const next=loop?wrap(bride+step,brides.length):bride+step;
 if(next<0||next>=brides.length)return false;
 const leaving=bridalShots[bride],entering=bridalShots[next];
 bride=next;
 entering.style.visibility='visible';
 if(still||!entering.animate){
  leaving.style.visibility='hidden';
  showBridalDetails();
  return true;
 }
 bridalSliding=true;
 $('#altar').classList.add('sliding');
 bridalInfo.inert=true;
 entering.style.zIndex='1';
 const duration=1500,easing='cubic-bezier(.42,0,.23,1)';
 const slide=(el,from,to)=>el.animate([
  {transform:'translate3d('+from+'%,0,0)'},
  {transform:'translate3d('+to+'%,0,0)'}
 ],{duration,easing,fill:'both'});
 const outgoing=slide(leaving,0,-34*step);
 const incoming=slide(entering,100*step,0);
 const captions=[bridalHeading,bridalInfo];
 const fades=captions.map(el=>el.animate([
  {opacity:1,transform:'translateX(0)'},
  {opacity:0,transform:'translateX('+(-22*step)+'px)'}
 ],{duration:duration*.3,fill:'forwards',easing:'ease-in'}));
 Promise.all(fades.map(fade=>fade.finished)).then(()=>{
  showBridalDetails();
  fades.forEach(fade=>fade.cancel());
  captions.forEach(el=>el.animate([
   {opacity:0,transform:'translateX('+(30*step)+'px)'},
   {opacity:1,transform:'translateX(0)'}
  ],{duration:duration*.4,delay:duration*.22,fill:'backwards',easing:'ease-out'}));
 });
 incoming.finished.then(()=>{
  leaving.style.visibility='hidden';
  entering.style.zIndex='';
  $('#altar').classList.remove('sliding');
  outgoing.cancel();incoming.cancel();
  bridalInfo.inert=false;
  bridalSliding=false;
 });
 return true;
}
const parts=['Border','Body','Pallu'],threadOptions=[2,5,7,17,8,18,0,3,4];
let threads=[null,null,null],part=0;
function weave(){
 const done=threads.every(i=>i!==null);
 $('#threads').innerHTML=threads.map((id,i)=>`<button class="thread ${part===i?'active':''}" data-part="${i}"><i style="--c:${get(id)?.c||'#fff'}"></i><b>${parts[i]}</b>${get(id)?.name||'Choose a colour'}<span>${id!==null?'×':'+'}</span></button>`).join('')+
 `<div id="choices"><b id="chosen">${done?'Your colour palette':'Choose your '+parts[part].toLowerCase()}</b><br>${done?'':threadOptions.map(id=>`<button class="bobbin" style="--c:${get(id).c}" data-thread="${id}" aria-label="${get(id).name}"></button>`).join('')}</div>`;
 $('#weaveTotal').innerHTML=done?`<div class="actions">${pill('Try new colours','id="resetWeave"',true,'arrow')}</div>`:'';
 window.dispatchEvent(new Event('silkchange'));
}
$('#threads').onpointerover=e=>{const b=e.target.closest('.bobbin');if(b){const p=get(+b.dataset.thread);$('#chosen').textContent=p.name}};
$('#threads').onpointerleave=()=>{if(part>=0)$('#chosen').textContent='Choose your '+parts[part].toLowerCase()};
weave();
const move={
 silk:d=>window.stepTour?.(d),
 look:d=>{look=lookOrder[wrap(lookOrder.indexOf(look)+d,lookOrder.length)];drawLook()},
 muse:d=>{muse=wrap(muse+d,muses.length);drawMuse()},
 saree:d=>{if(filtered.length){shop=wrap(shop+d,filtered.length);positionCarousel('.saree-card',shop)}},
 hanger:d=>{rail=wrap(rail+d,railItems.length);brushRail(rail)},
 film:d=>shiftFilm(d,true),
 bride:d=>slideBride(d,true),
 product:d=>openProduct(wrap(product+d,19)),story:d=>story(wrap(reel+d,5))
};
window.stepLook=step=>{
 const i=lookOrder.indexOf(look)+step;
 if(i<0||i>=lookOrder.length)return false;
 look=lookOrder[i];drawLook();return true;
};
window.stepMuse=step=>{
 const i=muse+step;
 if(i<0||i>=muses.length)return false;
 muse=i;drawMuse();return true;
};
window.stepShop=step=>{
 if(filtered.length<=1)return false;
 const i=shop+step;
 if(i<0||i>=filtered.length)return false;
 shop=i;positionCarousel('.saree-card',shop);return true;
};
window.stepBride=step=>slideBride(step);
function draggable(selector,what){
 const el=$(selector);let start=null,startY=0,block=false;
 el.addEventListener('pointerdown',e=>{start=e.clientX;startY=e.clientY;block=false});
 el.addEventListener('pointermove',e=>{
  if(start===null||!e.buttons||((what==='bride'||what==='film')&&block))return;
  if(e.pointerType==='touch'&&Math.abs(e.clientY-startY)>Math.max(8,Math.abs(e.clientX-start))){
   start=null;return;
  }
  if(Math.abs(e.clientX-start)>12)el.setPointerCapture(e.pointerId);
  if(Math.abs(e.clientX-start)>Math.max(36,innerWidth*.07)){
   move[what](Math.sign(start-e.clientX));block=true;start=e.clientX;
  }
 });
 el.onpointercancel=el.onpointerup=()=>start=null;
 el.addEventListener('click',e=>{if(block){e.stopPropagation();block=false}},true);
}
Object.entries({swipe:'silk',lineup:'look',ribbon:'muse',cards:'saree',rail:'hanger',films:'film',altar:'bride'}).forEach(([id,k])=>draggable('#'+id,k));

const modal=bootstrap.Modal.getOrCreateInstance($('#dialog'));
let product=0;
const closeButton='<button class="round" data-bs-dismiss="modal" aria-label="Close">'+icon('close')+'</button>';
function showDialog(type,content){

 $('#dialog').className='modal fade '+type+($('#dialog').classList.contains('show')?' show':'');
 $('.modal-content').innerHTML=content;
 modal.show();
}
function openProduct(id){
 product=id;
 const p=get(id);
 showDialog('product-view',`<div class="close-bar controls">${arrows('product')}${closeButton}</div>
 <div class="product-img">${rackImage(id)}</div>
 <div class="product-info"><small>Aruvi ${p.kind.toLowerCase()} collection</small><h2 class="mb-4">${p.name}</h2>
 <div class="choice"><button class="active" aria-pressed="true" data-side="hanger">On hanger</button><button aria-pressed="false" data-side="model">On model</button></div>
 <p class="mt-3">${rackDescriptions[id]}</p><p class="mt-3">Discover this drape at Aruvi in Kanchipuram.</p></div>`);
}
function story(index){
 reel=index;positionFilms();
 const p=get(filmIds[index]);
 showDialog('story-view',`<div class="story"><div class="duration"></div><img src="${reelPics[index]}" alt="${p.name}" draggable="false"><div class="story-caption"><h3>${p.name}</h3><p>${rackDescriptions[p.id]}</p></div><div class="close-bar controls"><button class="round" id="pause" aria-label="Pause story">Ⅱ</button>${closeButton}</div></div><div class="story-arrows controls">${arrows('story')}</div>`);
 const line=$('.duration');
 line.onanimationend=()=>move.story(1);
 $('#pause').onclick=e=>{
 const paused=$('.story').classList.toggle('paused');
 e.currentTarget.innerHTML=paused?icon('play'):'Ⅱ';e.currentTarget.setAttribute('aria-label',paused?'Play story':'Pause story');
 };
}
$('#dialog').addEventListener('hide.bs.modal',()=>{if($('.duration'))$('.duration').onanimationend=null});
const info={
 'About Aruvi':'At Aruvi in Kanchipuram, we bring wedding silks, festive colours and soft everyday drapes together under one roof. Our favourite part is watching a family unfold a saree and imagine the day it will be worn.',
 'Zari borders':'Look closely at the edges of an Aruvi silk. A narrow line of zari adds a glint to each pleat, while a broad floral border frames the entire drape.',
 'The pallu':'The pallu is the end of a saree that falls over the shoulder. Spread it out to see the motifs in full, or pleat it to bring the border into focus.'
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');if(!btn)return;
 const d=btn.dataset;
 if(btn.matches('#bar a'))toggleMenu(false);
 if(d.go)move[d.go](+d.by);
 if(d.window){
 if(matchMedia('(hover: none)').matches&&!btn.classList.contains('open')){
 $$('.window').forEach(b=>b.classList.toggle('open',b===btn));return;
 }
 openProduct([13,4,17,6][+d.window]);
 }
 if(d.model){look=+d.model;drawLook()}
 if(d.category)byCategory(+d.category);
 if(d.product)openProduct(+d.product);
 if(d.group){
 railGroup=+d.group;railItems=[hangs,[0,1,4,5,6,9,14,16,17,18],[3,13,15,7,2,1,5,9,14,18],[10,8,11,12,0,4,6,9,16,1],[7,17,18,5,2,0,6,10,11,12]][railGroup];rail=Math.floor(railItems.length/2);drawRail();
 }
 if(d.story)story(+d.story);
 if(d.side){
 $('.product-img').innerHTML=d.side==='model'
  ?`<img src="${rackOriginals[product]}" alt="${get(product).name} on model" draggable="false">`
  :rackImage(product);
 $$('[data-side]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
 }
 if(d.part){part=+d.part;threads[part]=null;weave()}
 if(d.thread){
 threads[part]=+d.thread;part=threads.indexOf(null);
 weave();
 }
 if(btn.id==='resetWeave'){threads=[null,null,null];part=0;weave()}
 if(d.info)showDialog('plain',closeButton+'<h3>'+d.info+'</h3><p class="mt-4">'+info[d.info]+'</p>');
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){skip();toggleMenu(false)}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input,select'))return;
 const k=$('#dialog').classList.contains('show')?($('.story')?'story':$('.product-img')?'product':''):({home:'silk',looks:'look',shop:'saree',rack:'hanger',reels:'film',bridal:'bride',muse:'muse'})[$('.stage:has(:focus-visible)')?.id||$$('.stage').find(el=>el.getBoundingClientRect().bottom>innerHeight/2)?.id];
 if(k)move[k](e.key==='ArrowRight'?1:-1);
});
scrollNav();





