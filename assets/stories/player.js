import {story} from './scripts.js?v=1';
import {illustrate} from './graphics.js?v=1';
import credits from './credits.js?v=1';

const asset=name=>new URL(name,import.meta.url).href;
const style=await fetch(asset('player.css?v=1')).then(r=>{
 if(!r.ok)throw Error('Missing story style');
 return r.text();
});
const esc=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const svg=shape=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+shape+'</svg>';
const play=svg('<path d="M7 4l12 8-12 8z" fill="currentColor"/>'),pause=svg('<path stroke-width="4" d="M8 5v14M16 5v14"/>');
const replay=svg('<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>');
const labels={lake:'Nachiketa Tal',fort:'Red Fort, Delhi',gate:'India Gate, Delhi',bridge:'Gartang Gali',harsil:'Harsil road',valley:'Harsil valley',uttarkashi:'Uttarkashi',temple:'Rumtek entrance',prayer:'Sikkim prayer flags',gangtok:'Gangtok',tsomgo:'Tsomgo Lake',rumtek:'Rumtek Monastery',road:'Sikkim road',ropeway:'Gangtok panorama',stadium:'Thyagaraj Sports Complex during construction',flight:'Wing above the clouds',islands:'Andaman Islands',goa:'Goa',clinic:'Doctor at work',doctor:'Stethoscope',ambulance:'Emergency team',desk:'Office documents',sign:'Signature',file:'Office records',secretariat:'Central Secretariat',delhi:'Secretariat buildings, Delhi',ministry:'Government architecture, Delhi',chess:'Chess match',knight:'Chessboard',race:'Athletics',hoop:'Basketball',track:'Running track',couple:'Smartphone users',reader:'Newspaper reader',typing:'Laptop keyboard',india:'Indian flag',flag:'Flag and building',lift:'Glass lift'};
const clips={orbit:'circle(0% at 55% 45%)',pulse:'inset(0 0 100% 0)',scan:'inset(0 100% 0 0)',chess:'polygon(0 0,0 0,0 100%,0 100%)',plane:'polygon(0 0,0 0,0 100%,0 100%)',sprint:'polygon(0 0,10% 0,0 100%,0 100%)',network:'inset(40% 0)',lift:'inset(100% 0 0)',honours:'inset(0 50%)',bus:'inset(0 0 0 100%)',cable:'circle(0% at 60% 30%)'};
const icons={bus:'Nature study tour',cable:'Adventure & nature tour',chess:'Civil Services Chess',sprint:'Women’s Sports Meet',scan:'Digital services',pulse:'CGHS emergency care',network:'CSS rotational transfer',lift:'Deputy Secretary',honours:'Director select list',plane:'NPC training calendar',orbit:'Pension services'};

function rowsHTML(beat,mode){
 return beat.rows.map(row=>{
  const person=mode==='lift'&&row.length===3;
  return '<div class="row'+(person?' person':'')+'"><b>'+esc(row[0])+'</b><span>'+esc(row[1])+'</span>'+(row[2]?'<strong>'+esc(row[2])+'</strong>':'')+'</div>'
 }).join('')
}
function notes(post,beats,mode){
 const links=[...new Set(beats.map(s=>s.pic))].map(k=>{
  const [url,credit]=credits[k];
  return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(labels[k])+'</a> · '+esc(credit)
 });
 const list=beats.map(b=>'<h4>'+esc(b.title.replace('|',' '))+'</h4><p>'+esc(b.body)+'</p>'+b.rows.map(r=>'<p>'+r.map(esc).join(' · ')+'</p>').join('')).join('');
 const extra=post.topic==='Tours'?
 '<p>Eligible participants may receive Special Casual Leave. File original receipts, tickets, office ID, completion certificate, leave order and bank details with CCSCSB within 15 days of completion. Participation is voluntary. Verify seat availability and payment instructions before booking. See circular 125/1/2023-24-CCSCSB, pp. 5–9.</p>':
 '<p>Refer to the original poster for the complete tables and instructions. Check the circular for changes.</p>';
 return '<p>'+esc(post.issuer)+' · '+esc(post.issued||post.date)+'</p>'+list+extra+
 (post.source?'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(post.source)+'">Official notice</a></p>':'')+
 '<p><a href="cards/'+post.image+'" target="_blank" rel="noopener">Open original infographic</a></p>'+
 '<h4>Photography</h4><p>Photographs illustrate the subject. People shown are not identified as participants or listed officers. Route scenes are illustrative.</p><small>'+links.join('<br>')+
 (mode==='bus'?'<br><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">Nachiketa Tal image licence · CC BY-SA 4.0</a>':'')+'</small>'
}
export function mount(host,actions){
 const speed=actions.speed||1;
 const post=actions.post,{beats,mode,ink,accent}=story(post.id),root=host.attachShadow({mode:'open'});
 const $=s=>root.querySelector(s);
 const starts=[],tabs=[];let length=0;
 beats.forEach((b,i)=>{starts.push(length);if(b.nav)tabs.push({i,title:b.nav,at:length});length+=b.seconds});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 root.innerHTML=`<style>${style}</style><section id="edition" class="${mode}" style="--ink:${ink};--accent:${accent}">
 <div id="visual"><canvas id="illustration" width="880" height="332" aria-hidden="true"></canvas></div>
 <header><img src="assets/auli-header.png" alt="Sarkari News Dekha"><button id="original">View original poster</button></header>
 <div id="story" aria-label="${esc(post.title)}"></div>
 <div id="cue"></div><span id="source">${esc(icons[mode])} &nbsp; / &nbsp; ${esc(post.issued||post.date)}</span>
 <footer><div id="chapters" aria-label="Story chapters">${tabs.map(s=>'<button aria-label="Jump to '+esc(s.title)+'"><i></i>'+esc(s.title)+'</button>').join('')}</div>
 <div id="controls"><button id="info">All details</button><button id="play" class="transport"></button><button class="transport" id="restart" title="Replay" aria-label="Replay">${replay}</button></div></footer></section>`;
 const photo=$('#visual'),plot=$('#illustration'),content=$('#story'),buttons=[...$('#chapters').children];
 let age=0,index=-1,visible=false,wants=actions.autoplay,last=0,rid=0,disposed=false,photoToken=0,preload,actual=null;
 const fx=(el,frames,settings)=>{if(wants&&visible&&!reduced&&el.animate)return el.animate(frames,{...settings,duration:settings.duration/speed,delay:(settings.delay||0)/speed})};
 function displayPicture(b,i){
  const serial=++photoToken,img=preload?.dataset.pic===b.pic?preload:new Image();
  function show(){
   img.onload=null;
   if(serial!==photoToken||disposed||!img.naturalWidth)return;
   const old=actual;actual=img;img.alt=labels[b.pic]+' · illustrative photograph';img.className='photo';
   photo.insertBefore(img,plot);
   if(old){
    const clip=clips[mode],end=clip.startsWith('circle')?clip.replace('0% at','130% at'):clip.startsWith('polygon')?'polygon(0 0,100% 0,100% 100%,0 100%)':'inset(0)';
    const a=fx(img,[{clipPath:clip,opacity:.2},{clipPath:end,opacity:1}],{duration:950,easing:'cubic-bezier(.22,.73,.24,1)'});
    if(a)a.finished.then(()=>old.remove(),()=>old.remove());else old.remove()
   }
   const next=beats[(i+1)%beats.length];preload=new Image();preload.dataset.pic=next.pic;preload.fetchPriority='low';preload.src=asset(next.pic+'.webp')
  }
  img.onload=show;img.onerror=()=>{if(serial===photoToken&&!disposed&&actual){actual.remove();actual=null}};
  if(!img.src)img.src=asset(b.pic+'.webp');
  if(img.complete&&img.naturalWidth){img.onload=null;show()}
 }
 function layout(){
  const top=$('header').getBoundingClientRect().bottom,bot=$('footer').getBoundingClientRect().top;
  content.style.fontSize='';
  const size=parseFloat(getComputedStyle(content).fontSize);
  if(!size||!host.clientWidth)return;
  const bounds=host.getBoundingClientRect(),center=bounds.top+content.offsetTop;
  const tall=host.clientHeight>=host.clientWidth;
  const available=Math.min(center-(tall?bounds.top+bounds.height*.421:top), (tall?bot:Math.min(bot,bounds.top+bounds.height*.85))-center)*2-10;
  if(available>0&&content.offsetHeight>available){
   let n=size;
   while(n>10&&content.offsetHeight>available){
    n=Math.max(10,n-.5);content.style.fontSize=n+'px'
   }
  }
 }
 function enter(i){
  index=i;const beat=beats[i],parts=beat.title.split('|');
  content.className=(beat.rows.length?'dense ':'')+(beat.title.length>30?'long':'');
  content.innerHTML='<div class="kicker">'+esc(beat.tag)+'</div><h1>'+esc(parts[0])+(parts[1]?'<span>'+esc(parts[1])+'</span>':'')+'</h1><p>'+esc(beat.body)+'</p>'+(beat.rows.length?'<div class="rows">'+rowsHTML(beat,mode)+'</div>':'');
  $('#cue').textContent=beat.cue;
  displayPicture(beat,i);layout();
  const offset=mode==='lift'?'translateY(28px)':mode==='sprint'?'translateX(-48px) skew(-10deg)':mode==='honours'?'scale(.9)':'translateY(15px)';
  [...content.querySelectorAll('.kicker,h1,p,.row')].forEach((el,j)=>fx(el,[{opacity:0,transform:offset},{opacity:1,transform:'none'}],{duration:560,delay:j*120,easing:'cubic-bezier(.17,.74,.25,1)',fill:'backwards'}));
  fx($('#cue'),[{opacity:0,transform:'translateX(20px)'},{opacity:1,transform:'none'}],{duration:570});
 }
 function draw(){
  let i=starts.length-1;while(i>0&&starts[i]>age)i--;
  if(index!==i)enter(i);
  const u=(age-starts[i])/beats[i].seconds;
  if(actual&&!reduced)actual.style.transform='scale('+(1.03+.075*(i%2?1-u:u))+') translateX('+(.9*Math.sin(age*.43))+'%)';
  illustrate(plot,mode,accent,reduced?0:age,u,i,beats[i].cue);
  buttons.forEach((btn,j)=>{
   const at=tabs[j].at,end=tabs[j+1]?.at??length,active=age>=at&&age<end;
   if(btn.getAttribute('aria-current')!==String(active))btn.setAttribute('aria-current',String(active));
   btn.style.setProperty('--played',Math.min(1,Math.max(0,(age-at)/(end-at))))
  })
 }
 let ended=false;
 function go(i){ended=false;age=starts[i];index=-1;last=0;draw()}
 function frame(now){
  if(disposed||!wants||!visible||document.hidden)return;
  if(!last||now-last>32){
   if(last)age+=Math.min(.35,(now-last)/1000)*speed;
   if(age>=length){
    const result=actions.finish();
    if(result==='repeat'){age=0;index=-1}
    else{
     age=length-.001;last=now;draw();
     if(result==='wait'){rid=requestAnimationFrame(frame);return}
     ended=true;wants=false;run();return;
    }
   }
   last=now;draw()
  }
  rid=requestAnimationFrame(frame)
 }
 function run(){
  cancelAnimationFrame(rid);last=0;
  const on=visible&&wants&&!document.hidden&&!disposed;
  const btn=$('#play');btn.title=wants?'Pause':'Play';btn.setAttribute('aria-label',btn.title);btn.innerHTML=wants?pause:play;
  root.getAnimations?.().forEach(a=>{if(a.playState!=='finished')on?a.play():a.pause()});
  if(on)rid=requestAnimationFrame(frame)
 }
 buttons.forEach((btn,j)=>btn.onclick=()=>go(tabs[j].i));
 $('#restart').onclick=()=>{wants=true;go(0);run()};
 $('#play').onclick=()=>{wants=!wants;if(ended&&wants)go(0);run()};
 $('#info').onclick=()=>actions.details(notes(post,beats,mode));
 $('#original').onclick=actions.original;
 const observer=new ResizeObserver(layout);observer.observe(host);
 document.fonts.ready.then(()=>{if(!disposed)layout()});
 visible=true;draw();visible=false;run();
 return {
  visible(v){
   if(visible!==v){
    visible=v;
    if(v&&ended){wants=true;go(0)}
    run();
   }
  },
  motion(v){wants=v;if(v&&ended)go(0);run()},
  dispose(){disposed=true;cancelAnimationFrame(rid);observer.disconnect();preload=null;actual=null}
 }
}
