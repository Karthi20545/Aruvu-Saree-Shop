'use strict';
const $ = (q,el=document)=>el.querySelector(q);
const $$ = (q,el=document)=>Array.from(el.querySelectorAll(q));
const wrap = (n,len)=>((n%len)+len)%len;
const money = n=>'₹'+n.toLocaleString('en-IN');
const narrow = matchMedia('(max-width: 760px)');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons={
  heart:'M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z',
  bag:'M5 7h14l1 14H4ZM9 9V6a3 3 0 0 1 6 0v3',
  arrow:'M4 12h16m-6-6 6 6-6 6', up:'M5 19 19 5M6 5h13v13',
  plus:'M5 12h14M12 5v14', menu:'M3 6h18M3 12h18M3 18h18',
  left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7', close:'M5 5l14 14m0-14L5 19',play:'M6 4v16l13-8Z'
};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML("afterbegin",icon(el.dataset.icon)));
const arrows=(what,inside='')=>`<button class="round" aria-label="Previous ${what}" data-go="${what}" data-by="-1">${icon('left')}</button>${inside}<button class="round" aria-label="Next ${what}" data-go="${what}" data-by="1">${icon('right')}</button>`;
const pill=(text,attr,red=false,symbol='plus')=>`<button class="pill ${red?'red':''}" ${attr}>${text} <i>${icon(symbol)}</i></button>`;
const catalogue=[
 ['Arakku Temple Silk',35900,'Maroon with temple zari','#751320','#ecad56','Kanjivaram',0,0],
 ['Magenta Shot Silk',29800,'Shot silk, magenta on violet','#95117a','#452479','Kanjivaram',1,0],
 ['Kesari Zari Checks',18400,'Saffron silk, fine gold checks','#d86115','#1b6049','Cotton',2,3],
 ['Monsoon Teal Silk',22900,'Soft silk, teal border','#36595a','#153934','Soft Silk',3,1],
 ['Kanchi Rani Silk',31400,'Kanjivaram, green border','#ca0842','#17583b','Kanjivaram',4,0],
 ['Nilavu Banarasi',29900,'Violet body with a woven floral pallu','#212180','#b52947','Banarasi & Paithani',5,1],
 ['Turquoise Tide',32500,'Peacock silk with gold zari','#078880','#c58e40','Kanjivaram',6,1],
 ['Sundaram Organza',21400,'Ivory drape, antique gold border','#ead3a0','#336545','Organza',7,2],
 ['Rani Pink Temple Border',29400,'Pure silk, temple border','#c00866','#b58747','Bridal',4,0],
 ['Mayil Paithani',24900,'Teal body with a red paisley pallu','#115e50','#bb3246','Banarasi & Paithani',6,3],
 ['Agni Tissue Silk',32700,'Red and gold tissue that catches every flame','#941022','#ebb555','Bridal',0,3],
 ['Pachai Muhurtham Silk',43900,'Emerald bridal silk with temple gold','#155d42','#bf7e50','Bridal',6,1],
 ['Ponni Kanjivaram',38400,'Crimson with antique zari','#a10f26','#f1aa36','Bridal',0,0],
 ['Marina Morning',26300,'River green, soft gold pallu','#0b785e','#e09d58','Soft Silk',6,1],
 ['Kaali Banarasi',34200,'Midnight silk with silver brocade','#242125','#b89475','Banarasi & Paithani',3,1],
 ['Pachai Pattu',24600,'Mint silk with rose zari','#6f9a7c','#cc4256','Soft Silk',6,2],
 ['Gali Sindoor',28500,'Vermilion with a gold border','#b41622','#dcab61','Kanjivaram',0,0],
 ['Madras Heritage Checks',26500,'Handwoven multicolour checks','#ac621c','#87352a','Cotton',2,3],
 ['Temple Gold Brocade',22400,'Golden floral brocade','#d59a31','#653222','Kanjivaram',7,2]
].map(([name,price,desc,c,edge,kind,model,rack],id)=>({name,price,desc,c,edge,kind,model,rack,id,img:'model'+model}));
const shades=['Ruby red','Magenta','Saffron','Charcoal','Rani pink','Royal blue','Turquoise','Ivory'];
const accents=['#efb637','#a170d6','#f5ac54','#92b9c9','#64cfc8','#ecbe64','#6acfc3','#bc8bde'];
const get=id=>catalogue[id];
const image=(name,alt='')=>`<img src="assets/${name}.webp" alt="${alt}" draggable="false">`;
const read=k=>{try{return JSON.parse(localStorage.getItem('aruvi-'+k))||[]}catch{return []}};
const save=(k,v)=>{try{localStorage.setItem('aruvi-'+k,JSON.stringify(v))}catch{}};
let saved=read('saved'),bag=read('bag'),panel='bag',look=0,muse=0,shop=0,rail=4,reel=2,bride=0;
const heart=id=>`<button class="round ${saved.includes(id)?'liked':''}" data-like="${id}" aria-label="Save ${get(id).name}" aria-pressed="${saved.includes(id)}">${icon('heart')}</button>`;
const details=(id,red=false)=>{const p=get(id);return `<div class="details"><h3>${p.name}</h3><p>${p.desc}　<b>${money(p.price)}</b></p><div class="actions">${heart(id)}${pill('Add to bag','data-add='+id,red)}</div></div>`};
let noteTimer;
function notifyShop(msg){
 const el=$('#notice');el.textContent=msg;el.classList.add('show');
 clearTimeout(noteTimer);noteTimer=setTimeout(()=>el.classList.remove('show'),2100);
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
const windows=['Wedding Edit','Kanchipuram Icons','Banarasi Heirlooms','Festive Radiance'];
const moodPics=['assets/mood0.jpg','assets/mood1.jpg','assets/mood2.jpg','assets/mood3.jpg'];
$('#arches').innerHTML=windows.map((name,i)=>`<button class="window" style="--pic:url(${moodPics[i]});--h:${[50,-137,-41,77][i]}deg;--cloth:#ae1586" data-window="${i}"><span class="arch"><span class="arch-body"><span class="drape"></span><span class="drape right"></span><span class="arch-cta">Shop the edit<br><span class="pill">View saree ↗</span></span></span></span><b>${name}</b></button>`).join('');
const lookOrder=[0,5,4,6,1];
const extras=['Silk Blouse','Gold and Pearl Choker','Gold Jhumka Pair','Gold Bangle Stack','Classic Gold Oddiyanam'];
function registerLook(look){
 const p=get(look);

 const pieces=[p,...extras.map((name,i)=>{
  let id=20+look*5+i;
  return catalogue[id]={name:i===0?['Green','Violet','Green','Orange','Pink','Pink','Coral','Ruby'][look]+' '+name:name, price:[3200,4200,2400,3500,4600][i],img:'piece'+(i+1),id}
 })];
 const total=pieces.reduce((s,p)=>s+p.price,0);
 catalogue[100+look]={name:p.name+' • Full look',price:total,img:p.img,id:100+look};
 catalogue[100+look].price=Math.round(total*.9);
 return {pieces,total};
}
lookOrder.forEach(registerLook);
function drawLook(){
 const {pieces,total}=registerLook(look);
 $('#lookTotal').innerHTML=`<div><strong>${money(get(100+look).price)}</strong> <s>${money(total)}</s><br>Full look, 10% less</div>${pill('Add full look to bag','data-add='+(100+look),true)}${heart(100+look)}`;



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
const muses=[12,10,1,9,5,4,7,14,15];
function drawMuse(){
 $('#museDetails').innerHTML=details(muses[muse],true);
 window.moveRibbon?.(muse);
}
drawMuse();
const categories=['All','Kanjivaram','Banarasi & Paithani','Bridal','Soft Silk','Organza','Cotton'];
let category=0,filtered=[];
$('#colour').innerHTML='<option value="">Colour</option>'+shades.map((s,i)=>`<option value="${i}">${s}</option>`).join('');
$('#price').onchange=$('#colour').onchange=()=>{shop=0;drawShop()};
function byCategory(id){
 category=id;shop=0;$('#price').value='0';$('#colour').value='';drawShop();
}
const shopPics=['assets/shop0.jpg','assets/shop1.jpg','assets/shop2.jpg','assets/shop3.jpg','assets/shop4.jpg'];
const shopEdges=['#5e3c6b','#41574a','#356684','#573668','#39615e'];
function drawShop(){
 const colour=$('#colour').value,price=+$('#price').value;
 filtered=[0,4,1,2,3].map((id,idx)=>({...get(id),shopImg:shopPics[idx],shopEdge:shopEdges[idx]})).filter(p=>(!category||p.kind===categories[category])&&(!colour||p.model===+colour)&&(!price||(price===1?p.price<25000:price===2?p.price>=25000&&p.price<=35000:p.price>35000)));
 $('#categories').innerHTML=categories.map((k,i)=>`<button class="${category===i?'active':''}" data-category="${i}">${k}</button>`).join('');
 $('#categories').scrollLeft = $('#categories .active').offsetLeft - 30;
 $('#cards').innerHTML=filtered.length?filtered.map((p,i)=>`<article class="saree-card" style="--c:${accents[p.model]};--edge:${p.shopEdge}"><button class="card-open" data-product="${p.id}"><img src="${p.shopImg}" alt="" draggable="false"><span class="card-label"><i>+</i><b>${p.name}</b><br>${money(p.price)}</span></button>${heart(p.id)}</article>`).join(''):'<div class="m-auto text-center"><h3>No matching silks</h3><button class="pill mt-3" data-category="0">Reset filters</button></div>';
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
const rackGroups=['All pieces','Silk Sarees','Soft Sarees','Bridal Silks','Zari & Brocade'];
// Keep the matching photograph and hanger keyed to the product, even when
// changing the order or the rack category. Store only IDs in shopping data.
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
 return `<button class="hanger" data-product="${id}" style="--x:${i-rail};z-index:${20-Math.abs(i-rail)}">${rackImage(id)}<span>${p.name}<br><b>${money(p.price)}</b></span></button>`;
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
const filmIds=[12,13,14,15,16];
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
  src:'assets/bridal1.jpg',product:6,eyebrow:'Before the ceremony',
  title:'The Bridal',accent:'Swing.',
  copy:'Turquoise and violet silks catch the light with every sway.',
  alt:'Two women in turquoise and violet sarees share a flower-decked swing.'
 },
 {
  src:'assets/bridal2.jpg',product:11,eyebrow:'In the bridal room',
  title:'Final',accent:'Touches.',
  copy:'A silk pallu over the shoulder, a last look in the mirror.',
  alt:'A bride in pink silk sits beside a carved dressing mirror.'
 },
 {
  src:'assets/bridal3.jpg',product:7,eyebrow:'At the muhurtham',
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
 bridalInfo.innerHTML=details(slide.product,true);
}
showBridalDetails();
function slideBride(step,loop=false){
 // Consume repeated input until the picture and its product card have settled.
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
 const total=threads.reduce((s,id)=>s+(get(id)?.price||0),0);
 $('#threads').innerHTML=threads.map((id,i)=>`<button class="thread ${part===i?'active':''}" data-part="${i}"><i style="--c:${get(id)?.c||'#fff'}"></i><b>${parts[i]}</b>${get(id)?.name||'Waiting for a silk'}<span>${id!==null?'×':'+'}</span></button>`).join('')+
 `<div id="choices"><b id="chosen">${done?'Your three silks are ready.':'Choose your '+parts[part].toLowerCase()}</b><br>${done?'':threadOptions.map(id=>`<button class="bobbin" style="--c:${get(id).c}" data-thread="${id}" aria-label="${get(id).name}"></button>`).join('')}</div>`;
 $('#weaveTotal').innerHTML=`<strong>${money(total*.9)}</strong> <s>${money(total)}</s>　${done?'10% off':'Choose '+threads.filter(i=>i===null).length+' more'}<div class="actions mt-2">${done?pill('Add all 3 to bag','id="addWeave"',true)+pill('Weave another','id="resetWeave"',false,'arrow'):''}</div>`;
 window.dispatchEvent(new Event('silkchange'));
}
$('#threads').onpointerover=e=>{const b=e.target.closest('.bobbin');if(b){const p=get(+b.dataset.thread);$('#chosen').textContent=p.name+', '+money(p.price)}};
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

const drawer=bootstrap.Offcanvas.getOrCreateInstance($('#drawer'));
const modal=bootstrap.Modal.getOrCreateInstance($('#dialog'));
let product=0,selectedSize=null;
const closeButton='<button class="round" data-bs-dismiss="modal" aria-label="Close">'+icon('close')+'</button>';
function showDialog(type,content){

 $('#dialog').className='modal fade '+type+($('#dialog').classList.contains('show')?' show':'');
 $('.modal-content').innerHTML=content;
 modal.show();
}
function openProduct(id){
 product=id;selectedSize=null;
 const p=get(id);
 showDialog('product-view',`<div class="close-bar controls">${arrows('product')}${closeButton}</div>
 <div class="product-img">${rackImage(id)}</div>
 <div class="product-info"><small>${p.kind}</small><h2>${p.name}</h2><h4 class="my-3">${money(p.price)}</h4>
 <div class="choice"><button class="active" aria-pressed="true" data-side="hanger">On hanger</button><button aria-pressed="false" data-side="model">On model</button></div>
 <p class="mt-3 mb-2">Blouse size</p><div class="sizes">${[34,36,38,40,42].map(n=>`<button class="round" data-size="${n}">${n}</button>`).join('')}</div>
 <div class="actions mt-4">${pill('Select a size','id="productAdd" disabled',true)}${heart(id)}</div>
 <p class="mt-3">${rackDescriptions[id]||p.desc}</p></div>`);
}
function story(index){
 reel=index;positionFilms();
 const p=get(filmIds[index]);
 showDialog('story-view',`<div class="story"><div class="duration"></div><img src="${reelPics[index]}" alt="${p.name}" draggable="false"><div class="story-caption"><h3>${p.name}</h3><p>${p.desc}</p><div class="actions">${money(p.price)} ${pill('Add to bag','data-add='+p.id,true)} ${heart(p.id)}</div></div><div class="close-bar controls"><button class="round" id="pause" aria-label="Pause story">Ⅱ</button>${closeButton}</div></div><div class="story-arrows controls">${arrows('story')}</div>`);
 const line=$('.duration');
 line.onanimationend=()=>move.story(1);
 $('#pause').onclick=e=>{
 const paused=$('.story').classList.toggle('paused');
 e.currentTarget.innerHTML=paused?icon('play'):'Ⅱ';e.currentTarget.setAttribute('aria-label',paused?'Play story':'Pause story');
 };
}
$('#dialog').addEventListener('hide.bs.modal',()=>{if($('.duration'))$('.duration').onanimationend=null});
const sumBag=()=>bag.reduce((s,p)=>s+p.qty*p.price,0);
function updateCount(){
 const n=bag.reduce((s,p)=>s+p.qty,0);
 $('#count').hidden=!n;$('#count').textContent=n;save('bag',bag);
}
function addItem(id,size='',discount=0){
 const p=get(id),price=Math.round(p.price*(1-discount));
 const found=bag.find(item=>item.id===id&&item.size===size&&item.price===price);
 if(found)found.qty++;
 else bag.push({...p,price,size,qty:1});
 updateCount();
}
function fillDrawer(){
 $$('.offcanvas-header [data-panel]').forEach(btn=>{const isBag=btn.dataset.panel==='bag';btn.textContent=(isBag?'Bag ':'Wishlist ')+(isBag?$('#count').textContent:saved.length);btn.classList.toggle('active',btn.dataset.panel===panel)});
 const isBag=panel==='bag',items=isBag?bag:saved.map(get).filter(Boolean);
 $('.offcanvas-body').innerHTML=items.length?items.map((p,i)=>`<div class="item">${rackOriginals[p.id]?rackImage(p.id):image(p.img)}<div><b>${p.name}</b><p>${money(p.price)} ${p.size?' • '+p.size:''}</p>
 ${isBag?`<div class="controls"><button class="round" data-qty="${i}" data-by="-1" aria-label="Decrease quantity">−</button>${p.qty}<button class="round" data-qty="${i}" data-by="1" aria-label="Increase quantity">+</button><button data-remove="${i}">Remove</button></div>`:`<div class="actions">${pill('Add to bag','data-add='+p.id,true)}${heart(p.id)}</div>`}</div></div>`).join(''):`<h4 class="my-4">Your ${isBag?'bag':'wishlist'} is empty.</h4><a href="#shop" class="pill red" id="browse">Browse sarees ↗</a>`;
 $('#subtotal').innerHTML=isBag&&items.length?`<div class="d-flex justify-content-between"><b>Subtotal</b><b>${money(sumBag())}</b></div><p class="my-2">Shipping calculated at checkout</p>${pill('Checkout　'+money(sumBag()),'id="checkout"',true,'arrow')}`:'';
}
function showPanel(name){
 panel=name;fillDrawer();toggleMenu(false);
 if($('#dialog').classList.contains('show')){
 $('#dialog').addEventListener('hidden.bs.modal',()=>drawer.show(),{once:true});modal.hide();
 }else drawer.show();
}
function like(id){
 if(saved.includes(id))saved=saved.filter(i=>i!==id);
 else saved.push(id);
 save('saved',saved);
 $$('[data-like="'+id+'"]').forEach(btn=>{btn.classList.toggle('liked',saved.includes(id));btn.setAttribute('aria-pressed',saved.includes(id))});
 if($('#drawer').classList.contains('show'))fillDrawer();
 notifyShop(saved.includes(id)?'Added to wishlist':'Removed from wishlist');
}
const info={
 'Contact':'This storefront is a local preview. Store contact details have not been configured.',
 'Shipping & delivery':'Shipping is unavailable in this preview. No orders will be dispatched.',
 'Returns & exchanges':'The preview does not process purchases, returns or exchanges.',
 'Terms & conditions':'The products, photos and prices illustrate a demo catalogue. Checkout simulates an order.',
 'Privacy policy':'The bag and wishlist are saved in this browser. No personal details or payment information are sent to a server.'
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');if(!btn)return;
 const d=btn.dataset;
 if(btn.matches('#bar a'))toggleMenu(false);
 if(d.panel)showPanel(d.panel);
 if(d.go)move[d.go](+d.by);
 if(d.window){
 if(matchMedia('(hover: none)').matches&&!btn.classList.contains('open')){
 $$('.window').forEach(b=>b.classList.toggle('open',b===btn));return;
 }
 openProduct([10,6,5,2][+d.window]);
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
 if(d.size){
 selectedSize=+d.size;$$('[data-size]').forEach(b=>b.classList.toggle('active',b===btn));
 $('#productAdd').disabled=false;$('#productAdd').innerHTML='Add to bag <i>'+icon('plus')+'</i>';
 }
 if(btn.id==='productAdd'&&selectedSize){addItem(product,'Size '+selectedSize);showPanel('bag')}
 if(d.part){part=+d.part;threads[part]=null;weave()}
 if(d.thread){
 threads[part]=+d.thread;part=threads.indexOf(null);
 weave();
 }
 if(btn.id==='resetWeave'){threads=[null,null,null];part=0;weave()}
 if(btn.id==='addWeave'){threads.forEach((id,i)=>addItem(id,parts[i]+' • 10% off',.1));showPanel('bag')}
 if(d.add){addItem(+d.add);showPanel('bag')}
 if(d.like)like(+d.like);
 if(d.qty){bag[+d.qty].qty+=+d.by;bag=bag.filter(p=>p.qty>0);updateCount();fillDrawer()}
 if(d.remove){bag.splice(+d.remove,1);updateCount();fillDrawer()}
 if(btn.id==='browse')drawer.hide();
 if(btn.id==='checkout'){
 $('#drawer').addEventListener('hidden.bs.offcanvas',()=>showDialog('plain',`${closeButton}<small>Demo checkout</small><h3>Order summary</h3><div class="my-4">${bag.map(p=>`<p class="mb-2">${p.qty} × ${p.name}<b class="float-end">${money(p.qty*p.price)}</b></p>`).join('')}</div><h4>Total ${money(sumBag())}</h4><p class="my-3">Free shipping in this preview. No payment will be taken or order sent.</p>${pill('Complete demo order','id="complete"',true,'arrow')}`),{once:true});drawer.hide();
 }
 if(btn.id==='complete'){bag=[];updateCount();modal.hide();notifyShop('Demo complete. No payment was taken.')}
 if(d.info)showDialog('plain',closeButton+'<h3>'+d.info+'</h3><p class="mt-4">'+info[d.info]+'</p>');
});
$('#newsletter').onsubmit=e=>{e.preventDefault();e.target.reset();notifyShop('Demo only • Email subscriptions are offline')};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){skip();toggleMenu(false)}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input,select')||$('#drawer').classList.contains('show'))return;
 const k=$('#dialog').classList.contains('show')?($('.story')?'story':$('.product-img')?'product':''):({home:'silk',looks:'look',shop:'saree',rack:'hanger',reels:'film',bridal:'bride',muse:'muse'})[$('.stage:has(:focus-visible)')?.id||$$('.stage').find(el=>el.getBoundingClientRect().bottom>innerHeight/2)?.id];
 if(k)move[k](e.key==='ArrowRight'?1:-1);
});
updateCount();scrollNav();





