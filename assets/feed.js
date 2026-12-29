'use strict';
const {posts,channel,sports}=window.SARKARI;
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shapes={
 swipe:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M8 1.5h8M8 22.5h8"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
 list:'<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="11" width="18" height="10" rx="2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 save:'<path d="M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z"/>',
 heart:'<path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 22 8c0 6-7 10-10 13Z"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
 health:'<path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 22 8c0 6-7 10-10 13Z"/><path d="M6 11h3l2-4 2 7 2-3h3"/>',
 bank:'<path d="M2 8 12 3l10 5H2m3 3v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
 pc:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3m-4 0h8"/>',
 sports:'<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 2v6m-4 1h8"/>',
 cap:'<path d="m2 9 10-5 10 5-10 5zM6 12v5q6 4 12 0v-5m4-3v8"/>',
 transfer:'<path d="M3 7h17l-4-4m5 14H4l4 4"/>',
 up:'<path d="M3 17 10 10l4 4 7-8m-6 0h6v6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 1 1 8 0v4m-4 5v2"/>',
 wa:'<path d="M3 21l1.3-4.6A9.5 9.5 0 1 1 8 19.8Z"/><path fill="currentColor" stroke="none" d="M8 6.7Q6 8 7.4 11.2q2 4.1 6.5 5.6 2.4.6 3.4-1.5l.2-1.2-2.9-1.4-1.3 1.4q-2.6-1.4-3.6-3.4l1.1-1.4L9.6 6.6Z"/>',
 share:'<path d="m2 10 20-8-7 20-4-9-9-3Zm9 3 11-11"/>',
 more:'<path stroke-width="3.3" d="M5 12h.01m7 0h.01m7 0h.01"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 link:'<path d="M8 16 16 8m-5-2 2-2a5 5 0 0 1 7 7l-2 2m-5 5-2 2a5 5 0 0 1-7-7l2-2"/>',
 out:'<path d="M5 19 19 5M7 5h12v12"/>',close:'<path d="M5 5 19 19M5 19 19 5"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 doc:'<path d="M5 3h10l4 4v14H5ZM9 11h6m-6 4h5m0-12v5h5"/>',
 top:'<path d="M12 21V4m-7 7 7-7 7 7"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>'
};
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+shapes[n]+'</svg>';
all('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon));
const theme={'Health':['health','#087866','#e2f5ed'],'Pensions':['bank','#7651af','#f2ebff'],'Digital services':['pc','#2266ad','#e4f0ff'],'Sports':['sports','#c14a0d','#ffece0'],'Training':['cap','#185e92','#e0f3fd'],'Transfers':['transfer','#027783','#e2f6f9'],'Promotions':['up','#8d5521','#fff1d5']};
const pages={Feed:'home',Saved:'save',Liked:'heart',Calendar:'cal'};
const feeds=$('#feed'),panel=$('#panel'),inner=$('#inner'),search=$('#search'),topics=[...new Set(posts.map(p=>p.topic))];
const topic=t=>theme[t]||['doc','#214968','#ecf2f4'];
const tint=p=>'--tone:'+topic(p.topic)[1]+';--tint:'+topic(p.topic)[2];
const link=p=>channel+'/'+p.update, image=p=>p.embedded||'cards/'+p.image+'?v='+p.revision;
const key=p=>String(p.update);
const get=id=>posts.find(p=>key(p)===String(id));
const date=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const events=posts.flatMap(p=>p.events.map(([day,name,type])=>({day,name,type,p}))).sort((a,b)=>a.day.localeCompare(b.day));
const read=k=>{try{return new Set(JSON.parse(localStorage.getItem('snd-v1-'+k)||'[]'))}catch{return new Set()}};
const groups={Saved:read('saved'),Liked:read('liked')};
const phone=matchMedia('(max-width:705px)');
const portraitFeed=matchMedia('(max-width:705px) and (min-height:480px)');
let mobileMode='swipe',desktopMode='feed',lastList='swipe';
const chosenView=()=>phone.matches?(mobileMode==='swipe'&&!portraitFeed.matches?'feed':mobileMode):desktopMode;
const smaller=new Set(["4f4e670d092d","152ff09891b6","158998063743","e546db313c57","788f9b2f3ecf","df2aa43fc010","9115e0066cef","dda8457ad231","cef170b3a429"]);
const displayImage=p=>phone.matches&&!p.embedded&&smaller.has(p.revision)?'assets/small/'+p.revision+'.webp':image(p);
let page='Feed',filter='',mode=chosenView(),timer,visible=[],activePost=null;
const act=(op,ic,name,cls='')=>`<button class="action ${cls}" data-op="${op}" title="${esc(name)}" aria-label="${esc(name)}">${icon(ic)}</button>`;
const ext=(url,ic,name)=>`<a class="dialogline" href="${esc(url)}" target="_blank" rel="noreferrer noopener">${icon(ic)} ${esc(name)}<i class="end">${icon('out')}</i></a>`;
const option=(op,ic,name)=>`<button class="dialogline" data-op="${op}">${icon(ic)} ${esc(name)}</button>`;
function toast(msg){let el=$('#notice');el.textContent=msg;el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),2000)}
const navigation=Object.entries(pages).map(([n,i])=>`<button class="navbtn" data-page="${n}">${icon(i)}${n}</button>`).join('');
$('#nav').innerHTML=$('#dock').innerHTML=navigation;
$('#topics').innerHTML=topics.map(n=>`<button class="topic" data-filter="${esc(n)}">${icon(topic(n)[0])}${esc(n)}</button>`).join('');
$('#chips').innerHTML=['',...topics].map(n=>`<button class="chip" data-filter="${esc(n)}">${esc(n||'All news')}</button>`).join('');
function eventCard({day,name,type,p},full=false){
 const d=day.split('-');return `<button data-jump="${key(p)}" class="when"><span class="date">${d[2]}<small>${date(day).split(' ')[1].toUpperCase()}</small></span><span><strong>${esc(name)}</strong><span class="tiny">${esc(type)}${full?' · '+d[0]:''}</span></span>${full?icon('arrow'):''}</button>`;
}
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
const future=events.filter(e=>e.day>=today);
$('#dates').innerHTML=(future.length?future:events).slice(0,3).map(e=>eventCard(e)).join('');
function stories(exclude){
 if(phone.matches){$('#stories').replaceChildren();return}
 const list=posts.filter(p=>['portal','chess','women','ehrms','emergency'].includes(p.id)&&p.id!==exclude).slice(0,3);
 $('#stories').innerHTML=list.map(p=>`<button class="side-story" data-jump="${key(p)}" style="${tint(p)}"><span class="thumb thumb-${p.id}"><img src="${image(p)}" alt=""></span><span><strong>${esc(p.title)}</strong><span class="tiny">${esc(p.topic)}</span></span></button>`).join('');
}
function imageTag(p,i){return `<img draggable="false" src="${displayImage(p)}" width="1600" height="2000" alt="${esc(p.title)}" loading="${i<2?'eager':'lazy'}" fetchpriority="${i===0?'high':'auto'}" decoding="async">`}
function item(p,i){
 if(mode==='grid')return `<button class="tile" aria-label="${esc(p.title)}" data-jump="${key(p)}">${imageTag(p,i)}<strong>${esc(p.title)}</strong></button>`;
 return `<article class="post" data-id="${key(p)}" aria-label="${esc(p.title)}" style="${tint(p)}">
 <div class="cardhead"><button class="identity" data-filter="${esc(p.topic)}"><span class="round">${icon(topic(p.topic)[0])}</span><span style="text-align:left"><b>${esc(p.topic)}</b><span class="tiny">${esc(p.issuer)} · ${date(p.date)}</span></span></button>
 <span class="position" aria-label="Post ${i+1} of ${visible.length}">${i+1} / ${visible.length}</span>${act('more','more','Post options')}</div>
 <button class="poster" data-op="zoom" title="Open full-size infographic" aria-label="Enlarge ${esc(p.title)}">${imageTag(p,i)}</button>
 <div class="actionline"><div class="actions">${act('like','heart','Like','heart')}${act('share','share','Share post')}${act('save','save','Save','save')}${act('zoom','expand','Full screen')}</div>
 <button class="read" data-op="read">Read details ${icon('arrow')}</button></div>
 <p class="caption"><strong>${esc(p.title)}</strong> &nbsp;${esc(p.caption)}</p></article>`;
}
function updateMarks(){
 for(let el of all('article')){
  for(let [n,op] of [['Liked','like'],['Saved','save']]){
   const btn=el.querySelector('[data-op="'+op+'"]'),on=groups[n].has(el.dataset.id);
   btn.classList.toggle('chosen',on);btn.setAttribute('aria-pressed',on);
   btn.title=on?'Remove from '+n:(op==='like'?'Like':'Save');btn.setAttribute('aria-label',btn.title);
  }
 }
}
function render(anchor=''){
 cancelTap();
 mode=chosenView();
 const cal=page==='Calendar',terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 visible=posts.filter(p=>(!groups[page]||groups[page].has(key(p)))&&(!filter||filter===p.topic)&&terms.every(t=>[p.title,p.issuer,p.topic,p.caption,p.more,p.issued,date(p.date),JSON.stringify(p.events),p.id==='women'?JSON.stringify(sports):''].join(' ').toLowerCase().includes(t)));
 $('#title').textContent=terms.length?'Search results':(filter|| (page==='Feed'?'Latest news':page));
 all('.navbtn').forEach(b=>{let yes=b.dataset.page===page&&!filter;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 all('[data-mode]').forEach(b=>{let yes=b.dataset.mode===mode;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 $('.toggle').style.display=cal?'none':'';$('#chips').hidden=page!=='Feed';$('#chips').style.cssText=page!=='Feed'?'display:none':'';
 all('.topic,.chip').forEach(b=>{let yes=filter===b.dataset.filter;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 const dates=events.filter(e=>visible.includes(e.p));
 const swiping=mode==='swipe'&&!cal&&visible.length>0;
 document.body.classList.toggle('swiping',swiping);
 const choose=$('#choose-topic');
 choose.hidden=!swiping||page!=='Feed';
 document.body.classList.toggle('topic-picker',!choose.hidden);
 choose.querySelector('span').textContent=filter||'All news';
 choose.setAttribute('aria-label','Topics: '+(filter||'All news'));
 feeds.tabIndex=swiping?0:-1;
 feeds.className=!cal&&mode==='grid'&&visible.length?'grid':'';
 if(cal?dates.length:visible.length){
  feeds.innerHTML=cal?'<div class="datelist">'+dates.map(e=>eventCard(e,true)).join('')+'</div>':visible.map(item).join('');
 }else{
  const msg=terms.length?'Try a department, topic or different keyword.':groups[page]?'Tap the '+(page==='Saved'?'bookmark':'heart')+' on a story to keep it here on this device.':'Try another topic.';
  feeds.innerHTML=`<div class="empty">${icon(pages[page])}<h2>${terms.length?'No results':'Nothing here yet'}</h2><p>${msg}</p><button class="go" data-page="Feed">Browse all news</button></div>`;
 }
 stories(visible[0]?.id);updateMarks();
 const pos=visible.findIndex(p=>key(p)===anchor);
 if(swiping)feeds.scrollTop=Math.max(0,pos)*feeds.clientHeight;
 else{
  feeds.scrollTop=0;
  if(pos>=0)feeds.children[pos]?.scrollIntoView({block:'start'});
 }
 if(swiping&&search.value==='')window.scrollTo(0,0);
}
function change(next,f=''){
 if(phone.matches&&next==='Feed'&&mobileMode==='grid'&&!f&&page!=='Feed')mobileMode=lastList;
 page=next;filter=f;search.value='';document.body.classList.remove('searching');$('#find').innerHTML=icon('search');$('#find').setAttribute('aria-label','Search');render();window.scrollTo(0,0);
}
function jump(id){
 const keep=page!=='Calendar'&&visible.some(p=>key(p)===id);
 if(phone.matches)mobileMode=lastList;else desktopMode='feed';
 if(!keep)change('Feed');else render(id);
 const el=feeds.querySelector('article[data-id="'+id+'"]');
 if(el){
  if(mode==='swipe')feeds.scrollTop=visible.findIndex(p=>key(p)===id)*feeds.clientHeight;
  else el.scrollIntoView({block:'start'});
  el.querySelector('.poster').focus({preventScroll:true});
 }
}
function toggle(p,k){
 const s=groups[k];if(s.has(key(p)))s.delete(key(p));else s.add(key(p));
 let ok=true;try{localStorage.setItem('snd-v1-'+k.toLowerCase(),JSON.stringify([...s]))}catch{ok=false}
 toast((s.has(key(p))?k:'Removed from '+k)+(ok?'':' for this session'));
 if(page===k){
  const i=visible.indexOf(p);
  render(key(visible[i+1]||visible[i-1]||p));
 }else updateMarks();
}
function sportDetail(){
 const s=sports,ul=items=>'<ul>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
 return '<p><b>'+esc(s.eventDate)+' · '+esc(s.eventTime)+'</b><br>'+esc(s.venue)+'</p><h4>How to enter</h4>'+ul(s.registration)+
 '<p>Choose two individual events and two team events on Annexure I.</p><h4>Individual events</h4>'+ul(s.individual.map(i=>i.name+(i.note?' — '+i.note:'')))+
 '<h4>Team events</h4>'+ul(s.team.map(i=>i.name))+'<h4>Who is excluded</h4>'+ul(s.exclusions)+
 '<h4>Leave and attendance</h4>'+ul(s.leave)+'<h4>Participant benefits</h4>'+ul(s.benefits)+'<p>'+esc(s.caveat)+'</p>';
}
function openPanel(p,type){
 if(type==='zoom'){viewer.start(p);return}
 activePost=p;
 let title='',html='';
 const revised=p.id==='women';
  const publicLink=revised?'https://sarkari.newsdekha.com/#post-'+key(p):link(p);
  const update=ext(link(p),'wa',revised?'Original WhatsApp post (old event date)':'Open this post on WhatsApp');
  const copyLabel=revised?'Copy corrected story link':'Copy WhatsApp post link';
  const source=(p.source?ext(p.source,'doc',p.id==='portal'?'Read the PIB release':'Open official PDF'):'')+(p.second?ext(p.second,'out','Read the PIB release'):'');
  const download='<a class="dialogline" href="'+image(p)+'" download="Sarkari-News-Dekha-'+p.id+'.png">'+icon('down')+'Download infographic</a>';
  if(type==='read'){
   title='Story details';
   html=`<div class="detail"><div class="tiny">${esc(p.issuer)} · ${esc(p.issued||date(p.date))}</div><h3>${esc(p.title)}</h3><p>${esc(p.caption)}</p>
    ${p.id==='women'?sportDetail():p.more?'<p>'+esc(p.more)+'</p>':''}
    ${p.events.length?'<h4>Key dates</h4>'+p.events.map(e=>'<p><b>'+date(e[0])+'</b> · '+esc(e[2])+'</p>').join(''):''}
    <p class="note">Check the original notice and any amendments before acting.</p>
    <hr>${source}${update}${download}</div>`;
  }else if(type==='share'){
   title='Share this post';
   html='<p>'+esc(p.title)+'</p>'+ext('https://wa.me/?text='+encodeURIComponent(p.title+'\n'+publicLink),'wa','Share on WhatsApp')+option('copy','link',copyLabel)+download;
  }else{
   title='Post options';html=update+option('copy','link',copyLabel)+download+source+option('read','doc','Read story details');
  }
  html='<div class="dialogbody">'+html+'</div>';
 panel.className='';
 inner.innerHTML='<div class="dialogtop"><h2 id="dtitle">'+esc(title)+'</h2>'+act('close','close','Close')+'</div>'+html;
 if(!panel.open)panel.showModal();panel.scrollTop=0;
 inner.querySelector('[data-op=close]').focus({preventScroll:true});
}
async function copyLink(p){
 const shareURL=p.id==='women'?'https://sarkari.newsdekha.com/#post-'+key(p):link(p);
 try{await navigator.clipboard.writeText(shareURL);panel.close();toast('Link copied')}
 catch{const area=document.createElement('input');area.value=shareURL;area.readOnly=true;area.setAttribute('aria-label','Post link');area.style.width='100%';$('.dialogbody').append(area);area.select()}
}
function currentId(){
 if(!visible.length||page==='Calendar')return '';
 if(document.body.classList.contains('swiping')){
  return feeds.children[Math.round(feeds.scrollTop/feeds.clientHeight)]?.dataset.id||'';
 }
 const y=$('header').getBoundingClientRect().bottom+40;
 const row=[...feeds.children].find(el=>el.getBoundingClientRect().bottom>y);
 return row?.dataset.id||row?.dataset.jump||'';
}
function changeMode(next){
 const current=currentId();
 if(phone.matches){mobileMode=next;if(next!=='grid')lastList=next}
 else desktopMode=next;
 if(!current)window.scrollTo(0,0);
 render(current);
 if(next==='grid'&&current)feeds.querySelector('[data-jump="'+current+'"]')?.scrollIntoView({block:'nearest'});
}
function adjustLayout(){
 const next=chosenView();
 if(mode!==next||document.body.classList.contains('swiping')!== (next==='swipe'&&page!=='Calendar'&&visible.length>0)){
  render(currentId());
 }
}
portraitFeed.addEventListener('change',adjustLayout);
phone.addEventListener('change',()=>{
 if(!phone.matches)document.body.classList.remove('searching');
 render(currentId());
});
$('#choose-topic').onclick=()=>{
 const choices=['',...topics].map(t=>'<button class="dialogline" data-topic="'+esc(t)+'">'+icon(t?topic(t)[0]:'home')+esc(t||'All news')+(t===filter?'<i class="end">'+icon('check')+'</i>':'')+'</button>').join('');
 panel.className='topicsheet';
 inner.innerHTML='<div class="dialogtop"><h2 id="dtitle">Browse topics</h2>'+act('close','close','Close')+'</div><div class="dialogbody">'+choices+'</div>';
 panel.showModal();panel.scrollTop=0;
};
let tapTimer=null,postTapped=null;
function cancelTap(){clearTimeout(tapTimer);tapTimer=null;postTapped=null}
function photoTap(p,post){
 if(postTapped===post){
  cancelTap();
  if(!groups.Liked.has(key(p)))toggle(p,'Liked');
  const burst=document.createElement('span');burst.className='likeburst';burst.setAttribute('aria-hidden','true');burst.innerHTML=icon('heart');
  post.querySelector('.poster').append(burst);
  setTimeout(()=>burst.remove(),660);return;
 }
 cancelTap();postTapped=post;
 tapTimer=setTimeout(()=>{cancelTap();if(post.isConnected&&!panel.open)openPanel(p,'zoom')},285);
}
feeds.addEventListener('scroll',cancelTap,{passive:true});
window.addEventListener('scroll',cancelTap,{passive:true});
feeds.addEventListener('error',e=>{
 const img=e.target;if(img.tagName!=='IMG'||!img.getAttribute('src')?.startsWith('assets/small/'))return;
 const owner=img.closest('[data-id],[data-jump]'),p=get(owner?.dataset.id||owner?.dataset.jump);
 if(p)img.src=image(p);
},true);
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
document.addEventListener('click',e=>{
 if(document.body.classList.contains('swiping')&&e.target.closest('.caption')){openPanel(get(e.target.closest('article').dataset.id),'read');return}
 const b=e.target.closest('button,[data-op]');
 if(!b)return;
 const d=b.dataset;
 if(d.page){change(d.page);return}
 if(d.jump){jump(d.jump);return}
 if(d.topic!==undefined){panel.close();change('Feed',d.topic);return}
 if(d.mode){changeMode(d.mode);return}
 if(d.filter!==undefined){change('Feed',d.filter);return}
 const post=b.closest('article'),p=post?get(post.dataset.id):activePost;
 if(phone.matches&&b.classList.contains('poster')&&e.detail!==0){photoTap(p,post);return}
 cancelTap();
 switch(d.op){
 case 'save':toggle(p,'Saved');break;case 'like':toggle(p,'Liked');break;
 case 'close':panel.close();break;
 case 'share':case 'more':case 'read':case 'zoom':openPanel(p,d.op);break;
 case 'copy':copyLink(p);break;

 }
});
function findNews(){
 const isMobile=matchMedia('(max-width:705px)').matches;
 if(isMobile&&document.body.classList.contains('searching')){change('Feed');return}
 if(isMobile){document.body.classList.add('searching');$('#find').innerHTML=icon('close');$('#find').setAttribute('aria-label','Close search')}
 search.focus();search.select();
}
$('#find').onclick=findNews;
search.oninput=()=>{page='Feed';filter='';render();window.scrollTo(0,0)};
document.onkeydown=e=>{
 if(panel.open||viewer.isOpen())return;
 if(e.key==='Escape'){change('Feed');search.blur()}
 if(document.body.classList.contains('swiping')&&e.target!==search&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  const dir={ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1}[e.key];
  if(dir){
   e.preventDefault();const pos=Math.round(feeds.scrollTop/feeds.clientHeight);
   feeds.scrollTo({top:(pos+dir)*feeds.clientHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
 }
 if(e.key==='/'&&e.target!==search&&!e.metaKey&&!e.ctrlKey){e.preventDefault();findNews()}
};
// Full-screen edition. The viewer owns exactly one settled poster. A second
// image exists only during a transition, never as part of a scroll strip.
const viewer=(()=>{
 const dlg=$('#reader'),stage=$('#stage'),print=$('#print'),spark=$('#spark');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const cover=$('meta[name="theme-color"]');
 const arrows={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};
 const colors={'Health':'36,125,137','Sports':'180,84,39','Promotions':'191,116,56','Pensions':'104,88,162','Transfers':'40,115,140','Digital services':'40,115,191','Training':'48,105,170'};
 let list=[],index=0,generation=0,travelling=false,vertical=false,w=0,h=0;
 let zoom=1,dx=0,dy=0,swipe=null,initialPinch,ignoreTap=false,timer,lastTap,wheelUntil=0,wheelSum=0,wheelAt=0;
 let transition=[],preload=[],messageTimer,hasHistory=false;
 const pointers=new Map(),clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 const current=()=>list[index];
 const button=(selector,label,pressed)=>{
  const b=$(selector);b.title=label;b.setAttribute('aria-label',label);
  if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));
 };
 const format=n=>String(n).padStart(2,'0');
 function message(text,ms=1500){
  clearTimeout(messageTimer);$('#readerMsg').textContent=text;
  if(text&&ms)messageTimer=setTimeout(()=>message(''),ms);
 }
 function refresh(){
  const story=current(),saved=groups.Saved.has(key(story)),liked=groups.Liked.has(key(story));
  $('#storyCount').innerHTML='<b>'+format(index+1)+'</b><span>/</span>'+format(list.length);
  $('#storyCount').setAttribute('aria-label','Poster '+(index+1)+' of '+list.length+'. '+story.title);
  $('#storyTopic').textContent=story.topic;
  $('#storyDate').textContent=story.issuer+' · '+date(story.date);
  $('.meter div').style.width=(index+1)*100/list.length+'%';
  dlg.style.setProperty('--glow',colors[story.topic]||'52,119,150');
  $('#previous').disabled=index===0;$('#next').disabled=index===list.length-1;
  $('.swipehint').textContent=list.length===1?'Tap to zoom':index===list.length-1?'Swipe down for previous':'Swipe up for next';
  button('#rSave',saved?'Remove from Saved':'Save',saved);
  button('#rLike',liked?'Remove from Liked':'Like',liked);
  preload=[list[index-1],list[index+1]].filter(Boolean).map(p=>{
   const img=new Image();img.decoding='async';img.fetchPriority='low';img.src=displayImage(p);return img;
  });
 }
 function clearTap(){clearTimeout(timer);lastTap=null}
 function clearMotion(){
  transition.forEach(a=>a.cancel());transition=[];spark.replaceChildren();
 }
 function fit(){
  if(!dlg.open)return;
  vertical=!!getComputedStyle(dlg).getPropertyValue('--roof').trim();
  const room=stage.clientHeight,windowWidth=stage.clientWidth;
  w=Math.min(windowWidth,room*.8);
  if(!vertical){
   const margin=windowWidth>970?Math.max(206,windowWidth*.19):windowWidth<=600?Math.min(134,windowWidth*.265):159;
   w=Math.min(w,windowWidth-2*margin);
  }
  w=Math.max(1,Math.floor(w));h=w*1.25;
  dlg.style.setProperty('--w',w+'px');dlg.style.setProperty('--h',h+'px');
  dlg.style.setProperty('--spare',Math.max(0,room-h)+'px');
  dlg.classList.toggle('tight',room-h<58);
  transform();
 }
 function transform(){
  const node=print.lastElementChild;if(!node||travelling)return;
  const maxX=Math.max(0,(w*zoom-stage.clientWidth)/2);
  const maxY=Math.max(0,(h*zoom-stage.clientHeight)/2);
  dx=clamp(dx,-maxX,maxX);dy=clamp(dy,-maxY,maxY);
  node.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+zoom+')';
  dlg.classList.toggle('enlarged',zoom>1);
  $('#rFit').textContent=Math.round(zoom*100)+'%';
  $('#rOut').disabled=zoom<=1;$('#rIn').disabled=zoom>=5;
 }
 function setZoom(z,x,y){
  if(travelling)return;
  const target=clamp(z,1,5),k=target/zoom,rect=stage.getBoundingClientRect();
  const focusX=x===undefined?0:x-rect.left-rect.width/2;
  const focusY=y===undefined?0:y-rect.top-rect.height/2;
  dx=target===1?0:k*dx+(1-k)*focusX;
  dy=target===1?0:k*dy+(1-k)*focusY;
  zoom=target;transform();
  if(target>1){
   const img=print.lastElementChild;
   if(img&&img.getAttribute('src')!==image(current())){
    const hd=new Image();hd.onload=()=>{if(img.isConnected&&zoom>1)img.src=hd.src};hd.src=image(current());
   }
  }
 }
 function makePhoto(story){
  const img=new Image();img.alt=story.title;img.draggable=false;img.decoding='async';img.fetchPriority='high';
  img.src=displayImage(story);return img;
 }
 async function loadPhoto(story){
  const img=makePhoto(story);
  try{await img.decode()}catch{
   if(img.getAttribute('src')!==image(story)){img.src=image(story);await img.decode()}
   else if(!img.naturalWidth)throw Error('Image unavailable');
  }
  return img;
 }
 function streaks(dir){
  const count=vertical?26:40;
  const travel=vertical?-dir:dir;
  for(let i=0;i<count;i++){
   const el=document.createElement('b'),side=i%2?1:-1,phase=i/count;
   const distance=(vertical?h:w)*(.18+Math.random()*.34);
   const cross=(vertical?w:h)*(.31+Math.random()*.20)*side;
   const pos=distance*travel,angle=vertical?(dir>0?-90:90):(dir>0?0:180);
   const move=(f,s)=>'translate3d('+(vertical?cross*f:pos*s)+'px,'+(vertical?pos*s:cross*f)+'px,0) rotate('+angle+'deg) scaleX('+(.6+Math.abs(s))+')';
   const len=20+Math.random()*(vertical?50:94);
   el.style.cssText='left:calc(50% - '+len/2+'px);top:50%;--len:'+len+'px;--beam:'+['#ff8c37','#ffe0ab','#81e1ff','#ffba75'][i%4];
   spark.append(el);
   transition.push(el.animate([{transform:move(.74,-1),opacity:0},{transform:move(.99,.02),opacity:.88,offset:.47},{transform:move(1.12,1.32),opacity:0}],{duration:395+phase*100,delay:Math.random()*95,easing:'ease-out',fill:'both'}));
  }
 }
 async function turn(old,photo,dir){
  if(!photo.animate||reduce.matches){print.replaceChildren(photo);return}
  // Two complementary tilts create a depth exchange. Each pose shrinks
  // before translation so the new poster always enters as a whole sheet.
  const normal='perspective(1800px) translate3d(0,0,0) rotateX(0deg) rotateY(0deg) scale(1)';
  function pose(factor){
   const n=factor*dir;
   const step=vertical?Math.min(.21*h,130):Math.min(stage.clientWidth*.21,(stage.clientWidth-w)/2+w*.16);
   const x=vertical?0:n*step,y=vertical?-n*step:0;
   return 'perspective(1800px) translate3d('+x+'px,'+y+'px,-145px) rotateX('+(vertical?n*32:0)+'deg) rotateY('+(vertical?0:n*34)+'deg) scale(.58)';
  }
  photo.style.opacity='0';print.append(photo);old.setAttribute('aria-hidden','true');
  const leaving=old.animate([
   {transform:normal,opacity:1},{opacity:.94,offset:.63},{transform:pose(1),opacity:0}
  ],{duration:218,easing:'cubic-bezier(.36,.05,.73,.74)',fill:'both'});
  const arriving=photo.animate([
   {transform:pose(-1),opacity:0},{opacity:1,offset:.29},{transform:normal,opacity:1}
  ],{duration:355,delay:216,easing:'cubic-bezier(.22,.71,.26,1)',fill:'both'});
  transition.push(leaving,arriving);
  streaks(dir);
  await arriving.finished.catch(()=>{});
  photo.style.opacity='';old.remove();
 }
 async function move(dir){
  if(!dlg.open||panel.open||travelling)return;
  clearTap();
  const next=index+dir;
  if(next<0||next>=list.length){
   message(next<0?'First poster':'Last poster',850);return;
  }
  const token=++generation;
  setZoom(1);travelling=true;message('');
  const loading=setTimeout(()=>{if(token===generation)message('Loading poster…',0)},270);
  try{
   const photo=await loadPhoto(list[next]);
   if(generation!==token||!dlg.open)return;
   clearTimeout(loading);message('');
   const previous=print.lastElementChild;
   if(!previous)print.replaceChildren(photo);
   else await turn(previous,photo,dir);
   if(generation!==token||!dlg.open)return;
   index=next;refresh();
   if(!dlg.contains(document.activeElement)&&!panel.open)dlg.focus({preventScroll:true});
  }catch{if(token===generation)message('Could not load this poster. Try again.')}
  finally{
   clearTimeout(loading);
   if(token===generation){clearMotion();travelling=false;transform()}
  }
 }
 function start(p,initial=false){
  cancelTap();clearTap();clearMotion();message('');
  list=visible.includes(p)?visible.slice():posts.slice();
  index=Math.max(0,list.indexOf(p));activePost=current();travelling=false;
  zoom=1;dx=dy=0;wheelUntil=wheelSum=wheelAt=0;pointers.clear();
  const stamp=++generation;
  if(!dlg.open)dlg.showModal();
  cover.content='#080f1b';fit();refresh();
  const img=makePhoto(current());print.replaceChildren(img);transform();
  img.onerror=()=>{
   if(stamp!==generation)return;
   if(img.getAttribute('src')!==image(p))img.src=image(p);
   else message('Could not load this image. Try the next poster.',0);
  };
  $('#exitReader').focus({preventScroll:true});
  if(!initial&&history.state?.reader!==true){
   try{history.pushState({reader:true},'',location.href);hasHistory=true}catch{}
  }
 }
 function exit(fromBack=false){
  if(!dlg.open)return;
  const story=current();generation++;travelling=false;clearTap();clearMotion();message('');
  pointers.clear();preload=[];dlg.close();print.replaceChildren();cover.content='#ffffff';
  if(hasHistory&&!fromBack)history.back();
  hasHistory=false;
  if(page==='Saved'||page==='Liked')render(key(story));
  const card=feeds.querySelector('article[data-id="'+key(story)+'"]');
  if(card){
   if(mode==='swipe')feeds.scrollTop=[...feeds.children].indexOf(card)*feeds.clientHeight;
   else card.scrollIntoView({block:'start'});
   card.querySelector('[data-op="zoom"].action')?.focus({preventScroll:true});
  }
 }
 function mark(k){
  const s=groups[k],id=key(current());
  if(s.has(id))s.delete(id);else s.add(id);
  let persistent=true;
  try{localStorage.setItem('snd-v1-'+k.toLowerCase(),JSON.stringify([...s]))}catch{persistent=false}
  if(k==='Saved'||!persistent)message((s.has(id)?k:'Removed from '+k)+(persistent?'':' for this session'));
  updateMarks();refresh();
 }
 function like(){
  if(!groups.Liked.has(key(current())))mark('Liked');
  const burst=document.createElement('span');burst.className='popLike';burst.innerHTML=icon('heart');stage.append(burst);
  if(!reduce.matches&&burst.animate)burst.animate([{opacity:0,transform:'scale(.34)'},{opacity:1,transform:'scale(1.15)',offset:.33},{opacity:1,transform:'scale(1)',offset:.68},{opacity:0,transform:'translateY(-20px)'}],{duration:570});
  setTimeout(()=>burst.remove(),570);
 }
 function tap(x,y){
  if(zoom>1){setZoom(1);return}
  if(lastTap&&Math.hypot(lastTap.x-x,lastTap.y-y)<46){clearTap();like();return}
  clearTap();lastTap={x,y};
  timer=setTimeout(()=>{clearTap();if(dlg.open&&!panel.open)setZoom(2.25,x,y)},275);
 }
 function pinchData(){
  const [a,b]=pointers.values();return {gap:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 }
 stage.addEventListener('pointerdown',e=>{
  if(travelling||e.button!==0)return;
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1){
   ignoreTap=false;
   swipe={x:e.clientX,y:e.clientY,dx,dy,zoom,poster:print.contains(e.target),time:performance.now()};
  }else{
   clearTap();ignoreTap=true;initialPinch={...pinchData(),zoom};
  }
 });
 stage.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId)||!swipe)return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){
   const pos=pinchData();
   setZoom(initialPinch.zoom*pos.gap/initialPinch.gap,pos.x,pos.y);return;
  }
  if(ignoreTap)return;
  const x=e.clientX-swipe.x,y=e.clientY-swipe.y;
  if(Math.hypot(x,y)>8)clearTap();
  if(zoom>1){dx=swipe.dx+x;dy=swipe.dy+y;transform()}
 });
 function endPointer(e){
  if(!pointers.delete(e.pointerId))return;
  if(e.type!=='pointerup')ignoreTap=true;
  if(pointers.size||!swipe)return;
  const s=swipe;swipe=null;if(ignoreTap||travelling)return;
  const x=e.clientX-s.x,y=e.clientY-s.y,distance=Math.hypot(x,y);
  const verticalGesture=Math.abs(y)>Math.abs(x);
  if(distance<9&&s.poster&&performance.now()-s.time<600){tap(e.clientX,e.clientY);return}
  if(s.zoom>1||distance<Math.min(55,Math.max(28,(verticalGesture?h:w)*.068)))return;
  move((verticalGesture?y:x)<0?1:-1);
 }
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>stage.addEventListener(n,endPointer));
 dlg.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||panel.open)return;
  e.preventDefault();
  const delta=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1);
  const now=performance.now();
  if(!delta)return;
  if(now-wheelAt>155||Math.sign(delta)!==Math.sign(wheelSum))wheelSum=0;
  wheelAt=now;
  if(travelling||now<wheelUntil){wheelUntil=now+150;return}
  wheelSum+=delta;
  if(Math.abs(wheelSum)<16)return;
  wheelUntil=now+180;wheelSum=0;move(Math.sign(delta));
 },{passive:false});
 document.addEventListener('keydown',e=>{
  if(!dlg.open||panel.open||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key in arrows){
   e.preventDefault();if(!e.repeat)move(arrows[e.key]);
  }else if(['+','=','-','0'].includes(e.key)){
   e.preventDefault();setZoom(e.key==='0'?1:e.key==='-'?zoom/1.5:zoom*1.5);
  }
 });
 dlg.addEventListener('cancel',e=>{e.preventDefault();exit()});
 dlg.addEventListener('click',e=>{
  if(travelling&&e.target.closest('.readerActions'))e.stopImmediatePropagation();
 },true);
 dlg.addEventListener('click',e=>e.stopPropagation());
 window.addEventListener('popstate',()=>{if(dlg.open&&hasHistory)exit(true)});
 $('#exitReader').onclick=()=>exit();
 $('#next').onclick=()=>move(1);$('#previous').onclick=()=>move(-1);
 $('#rIn').onclick=()=>setZoom(zoom*1.5);$('#rOut').onclick=()=>setZoom(zoom/1.5);$('#rFit').onclick=()=>setZoom(1);
 $('#rSave').onclick=()=>mark('Saved');$('#rLike').onclick=()=>mark('Liked');
 $('#rShare').onclick=()=>openPanel(current(),'share');
 $('#rMore').onclick=()=>openPanel(current(),'more');
 $('#rDetails').onclick=()=>openPanel(current(),'read');
 new ResizeObserver(fit).observe(stage);
 window.addEventListener('resize',fit);
 panel.addEventListener('close',()=>{if(dlg.open)fit()});
 return {start,isOpen:()=>dlg.open,exit};
})();
$('#follow').href=channel;
render();
function openHash(){
 const id=location.hash.match(/^#post-([1-9][0-9]*)$/)?.[1];
 if(id&&get(id)){
  if(panel.open)panel.close();
  change('Feed');viewer.start(get(id),true);
 }
}
window.addEventListener('hashchange',openHash);
const firstPost=get(location.hash.match(/^#post-([1-9][0-9]*)$/)?.[1])||posts[0];
if(firstPost&&location.hash!=='#feed'){
 history.scrollRestoration='manual';
 viewer.start(firstPost,true);
}
