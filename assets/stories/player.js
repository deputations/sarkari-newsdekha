import {story} from './scripts.js?v=6';
import {illustrate} from './graphics.js?v=1';
import credits from './credits.js?v=1';

const asset=name=>new URL(name,import.meta.url).href;
const style=await fetch(asset('player.css?v=3')).then(r=>{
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
const beatNotes=beats=>beats.map(b=>'<h4>'+esc(b.title)+'</h4><p>'+esc(b.body)+'</p>').join('');
// Custom films by post. end: last drawn second. stills: one picture per chapter for reduced motion.
const films={
 transfers:{end:30.3,stills:[2.95,8.5,14.1,23.5,27.77,30.3],notes(post,beats,film){
  const units=film.groups.map((group,i)=>'<h4>Group '+('ABCD'[i])+' · '+group.length+'</h4><p>'+group.map(esc).join(' · ')+'</p>').join('');
  return '<p>DoPT · 23 December 2026 · OM 6/6/2026-CS-I(S)</p>'+beatNotes(beats)+'<p><a href="https://e-hrms.gov.in/home" target="_blank" rel="noopener">e-HRMS 2.0</a></p><details><summary>All 53 cadre units in the annexure</summary>'+units+'</details>';
 }},
 emergency:{end:33,stills:[3.6,8.8,13.9,19.8,23.6,31],notes(post,beats){
  return '<p>Ministry of Health and Family Welfare, EHS Section · Office Memorandum F. No. Z.16025/298/2026/CGHS-III/EHS · 22 December 2026</p>'+beatNotes(beats)+
  '<p><a target="_blank" rel="noopener noreferrer" href="'+esc(post.source)+'">Official notice</a></p><p><a href="cards/'+post.image+'" target="_blank" rel="noopener">Open original infographic</a></p>'
 }},
 ehrms:{end:39,stills:[4.8,10.4,15.4,21.15,26.6,36.6],notes(post,beats){
  const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+label+'</a>';
  return '<p>Ministry of Health and Family Welfare, EHS Section · Office Memorandum F. No. 44/69/MCTC/CGHS2022(Part1)/EHS(8407722)/I/3924959/2026 · 21 December 2026</p><p>PIB release 2355311 · 25 December 2026</p>'+beatNotes(beats)+
  '<h4>What the memorandum expects</h4><p>Fewer delays, less paperwork, no repeat data entry, and CGHS benefits available immediately on joining service. Ministries and Departments have been asked to tell their serving employees about this facility.</p>'+
  '<h4>Also launched on 25 December</h4><p>Cadre Management Portal for All India Services · National Capacity Building Plan Dashboard · Foundational Domain Competency Dictionary, Naipunya Kosh</p>'+
  '<p>'+link('https://e-hrms.gov.in/home','e-HRMS 2.0')+' · '+link('https://cghs.mohfw.gov.in/','CGHS portal')+'</p><p>'+link(post.source,'Official memorandum')+' · '+link(post.second,'PIB release')+'</p><p><a href="cards/'+post.image+'" target="_blank" rel="noopener">Open original infographic</a></p>'
 }}
};
function notes(post,beats,mode,film){
 if(film)return films[post.id].notes(post,beats,film);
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
 const drawFilm=actions.drawFilm;
 const post=actions.post,{beats,mode,ink,accent}=story(post.id),root=host.attachShadow({mode:'open'});
 const $=s=>root.querySelector(s);
 const starts=[],tabs=[];let length=0;
 beats.forEach((b,i)=>{starts.push(length);if(b.nav)tabs.push({i,title:b.nav,at:length});length+=b.seconds});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const film=drawFilm?films[post.id]:null;
 root.innerHTML=`<style>${style}</style><section id="edition" class="${mode}${film?' film':''}" style="--ink:${ink};--accent:${accent}">
 <div id="visual"><canvas id="illustration" width="880" height="332" aria-hidden="true"></canvas></div>
 <header><img src="assets/auli-header.png" alt="Sarkari News Dekha"></header>
 <div id="story" aria-label="${esc(post.title)}"></div>
 <div id="cue"></div><span id="source">${esc(icons[mode])} &nbsp; / &nbsp; ${esc(post.issued||post.date)}</span>
 <footer><div id="chapters" aria-label="Story chapters">${tabs.map(s=>'<button aria-label="Jump to '+esc(s.title)+'"><i></i>'+esc(s.title)+'</button>').join('')}</div>
 <div id="controls"><button id="info">All details</button><button id="play" class="transport"></button><button class="transport" id="restart" title="Replay" aria-label="Replay">${replay}</button></div></footer></section>`;
 const photo=$('#visual'),plot=$('#illustration'),content=$('#story'),buttons=[...$('#chapters').children];
 let age=0,index=-1,visible=false,wants=actions.autoplay&&!(film&&reduced),last=0,rid=0,disposed=false,photoToken=0,preload,actual=null;
 const fx=(el,frames,settings)=>{if(wants&&visible&&!reduced&&el.animate)return el.animate(frames,{...settings,duration:settings.duration/actions.speed,delay:(settings.delay||0)/actions.speed})};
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
 let area,quality=Math.min(2,window.devicePixelRatio||1);
 // Only the raster size changes. The story clock, chapter and camera keep running.
 // A single slow frame or a pause must not trigger a density change.
 let windowMs=0,frameCount=0,late=0;
 function resetSample(){windowMs=frameCount=late=0}
 function sampleCost(ms){
  if(quality<=1||reduced||summary.active||age>=length-3||!ms)return;
  if(!frameCount&&ms<=30)return;
  windowMs+=ms;frameCount++;if(ms>30)late++;
  if(windowMs<500||frameCount<3)return;
  if(late*3>=frameCount*2&&windowMs/frameCount>33){
   quality=quality>1.5?1.5:1;
   measure()
  }
  resetSample()
 }
 function measure(){
  const r=host.getBoundingClientRect(),header=$('header').getBoundingClientRect(),footer=$('footer').getBoundingClientRect();
  const dpr=Math.min(quality,window.devicePixelRatio||1),toggle=$('#autoNext');
  const w=r.width,h=r.height;
  area={w,h,top:Math.ceil(header.bottom-r.top)+8,bottom:Math.floor(Math.min(footer.top,toggle?.offsetWidth?toggle.getBoundingClientRect().top:footer.top)-r.top)-10};
  // Keep the actor and labels inside the art-directed portrait composition.
  if(host.classList.contains('immersive')&&film){
   const extra=Math.max(0,(area.bottom-area.top-w*1.44)/2);
   area.top+=extra;area.bottom-=extra;
  }
  const pw=Math.round(w*dpr),ph=Math.round(h*dpr);
  if(plot.width!==pw||plot.height!==ph){plot.width=pw;plot.height=ph}
 }
 function layout(){
  if(film){if(!summary.active){measure();draw()}return}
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
  actions.timeline?.(age,length);
  let i=starts.length-1;while(i>0&&starts[i]>age)i--;
  if(film){
   if(index!==i){index=i;content.removeAttribute('aria-label');content.setAttribute('role','status');content.setAttribute('aria-live','polite');content.textContent=beats[i].title+'. '+beats[i].body}
   if(!area)measure();
   if(area.w&&area.h&&area.bottom>area.top){
    const time=reduced?film.stills[i]:Math.min(age,film.end);
    if(area.painted!==time){drawFilm(plot,time,area);area.painted=time}
   }
  }else{
  if(index!==i)enter(i);
  const u=(age-starts[i])/beats[i].seconds;
  if(actual&&!reduced)actual.style.transform='scale('+(1.03+.075*(i%2?1-u:u))+') translateX('+(.9*Math.sin(age*.43))+'%)';
  illustrate(plot,mode,accent,reduced?0:age,u,i,beats[i].cue);
  }
  buttons.forEach((btn,j)=>{
   const at=tabs[j].at,end=tabs[j+1]?.at??length,active=age>=at&&age<end;
   if(btn.getAttribute('aria-current')!==String(active))btn.setAttribute('aria-current',String(active));
   const value=String(Math.min(1,Math.max(0,(age-at)/(end-at))));
   if(btn.style.getPropertyValue('--played')!==value)btn.style.setProperty('--played',value)
  })
 }
 const summary=actions.posterChapter();
 function go(i){
  if(summary.active){summary.leave();wants=!film||!reduced;run()}
  if(film)resetSample();
  age=starts[i];index=-1;last=0;draw()
 }
 function frame(now){
  if(disposed||!wants||!visible||document.hidden)return;
  if(film||!last||now-last>32){
   if(film&&last)sampleCost(now-last);
   const elapsed=last?Math.min(.35,(now-last)/1000):0;
   last=now;
   if(!summary.active){
    // Preserve three real seconds for reading the contact card at every speed.
    if(film&&age>=length-3)age+=elapsed;
    else if(film)age=Math.min(length-3,age+elapsed*actions.speed);
    else age+=elapsed*actions.speed;
   }
   if(summary.active||age>=length){
    if(!summary.step(elapsed)){wants=false;run();return}
   }else draw()
  }
  rid=requestAnimationFrame(frame)
 }
 function run(){
  cancelAnimationFrame(rid);last=0;if(film)resetSample();
  const on=visible&&wants&&!document.hidden&&!disposed;
  summary.status(wants);
  const btn=$('#play');btn.title=film&&reduced?'Next chapter':wants?'Pause':'Play';btn.setAttribute('aria-label',btn.title);btn.innerHTML=wants?pause:play;
  root.getAnimations?.().forEach(a=>{if(a.playState!=='finished')on?a.play():a.pause()});
  if(on)rid=requestAnimationFrame(frame)
 }
 buttons.forEach((btn,j)=>btn.onclick=()=>go(tabs[j].i));
 $('#restart').onclick=()=>{wants=!film||!reduced;go(0);run()};
 $('#play').onclick=()=>{if(film&&reduced){if(summary.active)go(0);else if(index<beats.length-1)go(index+1);else summary.jump();return}if(summary.replay){go(0);return}wants=!wants;if(!wants)summary.hold();run()};
 $('#info').onclick=()=>actions.details(notes(post,beats,mode,drawFilm));

 const observer=new ResizeObserver(layout);observer.observe(host);
 if(film){observer.observe($('footer'));observer.observe($('header'))}
 document.fonts.ready.then(()=>{if(!disposed)layout()});
 visible=true;draw();visible=false;run();
 return {
  chapters:tabs.map(({title,at})=>({title,at})),
  get playing(){return wants},
  get manual(){return !!film&&reduced},
  step(delta){go(Math.min(beats.length-1,Math.max(0,index+Math.sign(delta))))},
  seek(t){
   if(t>=length){summary.jump(false);return}
   if(summary.active)summary.leave();
   age=Math.max(0,t);last=0;if(film)resetSample();draw();
  },
  visible(v){
   if(visible!==v){
    visible=v;
    run();
   }
  },
  motion(v){wants=v&&!(film&&reduced);run()},
  dispose(){disposed=true;cancelAnimationFrame(rid);observer.disconnect();preload=null;actual=null}
 }
}
