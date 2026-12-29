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
let page='Feed',filter='',mode=chosenView(),timer,zoom=1,visible=[],activePost=null;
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
function zoomTo(z,x=.5,y=.5){
 zoom=Math.max(1,Math.min(6,z));const st=$('.zoomstage'),img=st.querySelector('img');
 img.style.width=Math.round(Math.min(st.clientWidth,st.clientHeight*.8)*zoom)+'px';
 img.style.cursor=zoom>1?'zoom-out':'zoom-in';
 $('#ratio').textContent=Math.round(zoom*100)+'%';
 st.scrollLeft=img.offsetWidth*x-st.clientWidth/2;st.scrollTop=img.offsetHeight*y-st.clientHeight/2;
}
function openPanel(p,type){
 activePost=p;
 let title='',html='',tools='';
 if(type==='zoom'){
  title=p.title;
  tools='<div class="tools">'+act('minus','minus','Zoom out')+'<small id="ratio"></small>'+act('plus','plus','Zoom in')+'</div>';
  html='<div class="zoomstage"><img data-op="magnify" src="'+image(p)+'" alt="'+esc(p.title)+'" draggable="false"></div>';
 }else{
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
 }
 panel.className=type==='zoom'?'zoom':'';
 inner.innerHTML='<div class="dialogtop"><h2 id="dtitle">'+esc(title)+'</h2>'+tools+act('close','close','Close')+'</div>'+html;
 if(!panel.open)panel.showModal();panel.scrollTop=0;
 if(type==='zoom')zoomTo(1);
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
 case 'plus':case 'minus':{
  const st=$('.zoomstage');zoomTo(d.op==='plus'?zoom*1.6:zoom/1.6,(st.scrollLeft+st.clientWidth/2)/st.scrollWidth,(st.scrollTop+st.clientHeight/2)/st.scrollHeight);break}
 case 'magnify':{const r=b.getBoundingClientRect();zoomTo(zoom>1?1:2.5,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);break}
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
 if(panel.open){
  if(panel.classList.contains('zoom')&&['+','=','-'].includes(e.key)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();zoomTo(e.key==='-'?zoom/1.6:zoom*1.6)}
  return;
 }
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
window.addEventListener('resize',()=>{if(panel.open&&panel.classList.contains('zoom'))zoomTo(zoom)});
$('#follow').href=channel;
render();
function openHash(){
 const id=location.hash.match(/^#post-([1-9][0-9]*)$/)?.[1];
 if(id&&get(id))jump(id);
}
window.addEventListener('hashchange',openHash);
if(location.hash.startsWith('#post-')){
 history.scrollRestoration='manual';
 if(document.readyState==='complete')openHash();
 else window.addEventListener('load',()=>requestAnimationFrame(openHash),{once:true});
}
