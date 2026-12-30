'use strict';
const {posts:updates,channel,sports,tours=[]}=window.SARKARI;
// Keep the three tours together in departure order, below later channel updates.
const posts=[...updates.filter(p=>p.update>126),...tours,...updates.filter(p=>p.update<=126)];
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shapes={
 bell:'<path d="M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20q2 3 4 0"/>',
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
const theme={Tours:['sports','#096356','#e5f6ee'],'Health':['health','#087866','#e2f5ed'],'Pensions':['bank','#7651af','#f2ebff'],'Digital services':['pc','#2266ad','#e4f0ff'],'Sports':['sports','#c14a0d','#ffece0'],'Training':['cap','#185e92','#e0f3fd'],'Transfers':['transfer','#027783','#e2f6f9'],'Promotions':['up','#8d5521','#fff1d5']};
const pages={Feed:'home',Browse:'grid',Saved:'save',Liked:'heart',Calendar:'cal'};
const feeds=$('#feed'),panel=$('#panel'),inner=$('#inner'),search=$('#search'),topics=[...new Set(posts.map(p=>p.topic))];
const topic=t=>theme[t]||['doc','#214968','#ecf2f4'];
const tint=p=>'--tone:'+topic(p.topic)[1]+';--tint:'+topic(p.topic)[2];
const image=p=>p.embedded||'cards/'+p.image+'?v='+p.revision;
const key=p=>String(p.update??p.id);
const posterPath=p=>'/p/'+key(p)+'/';
const shareLink=p=>'https://sarkari.newsdekha.com'+posterPath(p);
const online=/^https?:$/.test(location.protocol);
if(online&&!$('base')){
 const base=document.createElement('base');base.href='/';document.head.prepend(base);
}
function address(p,push=false){
 if(!online)return;
 const path=p?posterPath(p):'/';
 const title=p?p.title+' | Sarkari News Dekha':'Sarkari News Dekha';
 try{
  history[push?'pushState':'replaceState'](p?{reader:true}:{},'',path);
  document.title=title;
  $('link[rel="canonical"]').href=location.origin+path;
 }catch{}
}
const tourRules='For Central Government civil employees only. Up to 30 places per programme, first come, first served. Pay the full fee upfront. The poster shows estimates after eligible reimbursement. The ₹20,000 ceiling per person per camp includes the fee refund, eligible travel and equipment hire. Submit claims to CCSCSB within 15 days of completion. See circular 125/1/2023-24-CCSCSB, 16 October 2026.';
const byId=new Map(posts.map(p=>[key(p),p]));
const get=id=>byId.get(String(id));
const date=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const events=posts.flatMap(p=>p.events.map(([day,name,type])=>({day,name,type,p}))).sort((a,b)=>a.day.localeCompare(b.day));
const read=k=>{try{return new Set(JSON.parse(localStorage.getItem('snd-v1-'+k)||'[]'))}catch{return new Set()}};
const groups={Saved:read('saved'),Liked:read('liked')};
const phone=matchMedia('(max-width:705px)');
const portraitFeed=matchMedia('(max-width:705px) and (min-height:480px)');
let mobileMode='swipe',desktopMode='feed',lastList='swipe';
const chosenView=()=>phone.matches?(mobileMode==='swipe'&&!portraitFeed.matches?'feed':mobileMode):desktopMode;
const smaller=new Set(["4f4e670d092d","152ff09891b6","158998063743","e546db313c57","788f9b2f3ecf","df2aa43fc010","9115e0066cef","dda8457ad231","cef170b3a429"]);
const displayImage=p=>phone.matches&&!p.embedded&&(smaller.has(p.revision)||!p.update)?'assets/small/'+p.revision+'.webp':image(p);
let page='Feed',filter='',mode=chosenView(),timer,visible=[],activePost=null;
const act=(op,ic,name,cls='')=>`<button class="action ${cls}" data-op="${op}" title="${esc(name)}" aria-label="${esc(name)}">${icon(ic)}</button>`;
const ext=(url,ic,name)=>`<a class="dialogline" href="${esc(url)}" target="_blank" rel="noreferrer noopener">${icon(ic)} ${esc(name)}<i class="end">${icon('out')}</i></a>`;
const option=(op,ic,name)=>`<button class="dialogline" data-op="${op}">${icon(ic)} ${esc(name)}</button>`;
// A view belongs to this version of a poster, on this browser only.
const seenKey='snd-seen-v1';
let seen=new Map(),sessionOnly=false,watcher,pausedId='',reading=null;
const seenAt=p=>seen.get(key(p))?.revision===p.revision?seen.get(key(p)).at:0;
function loadSeen(){
 try{
  const items=JSON.parse(localStorage.getItem(seenKey)||'[]');
  seen=new Map(items.filter(([id,v])=>get(id)&&Number.isFinite(v?.at)));
 }catch{sessionOnly=true}
}
loadSeen();
function saveSeen(){
 try{localStorage.setItem(seenKey,JSON.stringify([...seen]));sessionOnly=false}catch{sessionOnly=true}
}
let meterItems=[];
function updateMeter(){
 const completed=meterItems.filter(seenAt).length;
 const bar=$('.meter');
 bar.setAttribute('role','progressbar');bar.setAttribute('aria-label','Posters seen in this list');
 bar.setAttribute('aria-valuenow',completed);bar.setAttribute('aria-valuemax',meterItems.length||1);
 bar.title=completed+' of '+meterItems.length+' seen';
 bar.querySelector('div').style.width=100*completed/(meterItems.length||1)+'%';
}
function syncSeen(){
 updateMeter();
 const count=posts.filter(p=>!seenAt(p)).length;
 all('.newCount').forEach(b=>{b.hidden=!count;b.textContent=count||'';b.title=count+' unseen'});
 $('#browseReader').setAttribute('aria-label','Browse posters, '+count+' unseen');
 all('[data-seen]').forEach(b=>{
  const p=get(b.dataset.seen),yes=p&&seenAt(p);
  b.textContent=yes?'✓ Seen':'Unseen';
  b.classList.toggle('seen',!!yes);
 });
}
function markSeen(p){
 if(!p||pausedId===key(p))return;
 if(!sessionOnly)loadSeen();
 seen.set(key(p),{revision:p.revision,at:Date.now()});
 saveSeen();syncSeen();
}
let delaySeen=0;
function stopWatching(){
 clearTimeout(delaySeen);reading=null;
}
function watchPoster(p,img){
 stopWatching();
 if(!p||!img||pausedId===key(p)||document.hidden||panel.open)return;
 reading=img;
 const ready=()=>{
  if(reading!==img||!img.isConnected||document.hidden||panel.open||!img.naturalWidth)return;
  const frame=$('#print');
  if(frame.contains(img)){
   if(!$('#reader').open||frame.childElementCount!==1)return;
   const intro=frame.getAnimations?.().find(a=>a.playState==='running'||a.pending);
   if(intro){intro.finished.then(ready,ready);return}
  }else if($('#reader').open)return;
  delaySeen=setTimeout(()=>{
   if(reading===img&&!document.hidden&&!panel.open&&img.isConnected&&!frame.getAnimations?.().length){
    markSeen(p);reading=null;
   }
  },1200);
 };
 if(img.complete&&img.naturalWidth)ready();else img.addEventListener('load',ready,{once:true});
}
function watchFeed(){
 watcher?.disconnect();
 if($('#reader').open||panel.open||document.hidden||!window.IntersectionObserver)return;
 watcher=new IntersectionObserver(entries=>{
  if($('#reader').open||panel.open)return;
  for(const entry of entries){
   const img=entry.target;
   if(!img.isConnected)continue;
   if(entry.intersectionRatio>=.65){
    const id=img.closest('article').dataset.id;
    if(pausedId!==id)pausedId='';
    watchPoster(get(id),img);
   }else if(reading===img)stopWatching();
  }
 },{threshold:[.65]});
 all('#feed article .poster img').forEach(img=>watcher.observe(img));
}
function resumeViewing(){
 if(panel.open||document.hidden)return;
 if($('#reader').open){
  const img=$('#print img');
  if(img&&$('#print').childElementCount===1)watchPoster(get($('#readFlag').dataset.seen),img);
 }else watchFeed();
}
document.addEventListener('visibilitychange',()=>{stopWatching();if(!document.hidden)resumeViewing()});
window.addEventListener('storage',e=>{if(e.key===seenKey||e.key===null){loadSeen();syncSeen()}});
panel.addEventListener('close',()=>{if(!panel.open){panel.className='';resumeViewing()}});
const less=read('less');
const monthKey=p=>p.date.slice(0,7);
const monthName=m=>new Date(m+'-01T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'});
const months=[...new Set(posts.map(monthKey))].sort().reverse();
// Only dates explicitly identified as deadlines are actionable. Compare India
// calendar dates as whole days, independent of the reader's time zone.
const indiaDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'});
let today=indiaDay.format(new Date());
const daysFromNow=day=>(Date.parse(day)-Date.parse(today))/86400000;
const isCutoff=e=>/\b(deadline|last date|closes|closing date|cutoff)\b/i.test(e.type);
const cutoffs=events.filter(isCutoff);
const upcoming=()=>cutoffs.filter(e=>e.day>=today);
const urgent=()=>upcoming().filter(e=>daysFromNow(e.day)<=7);
const countdown=e=>{
 const days=daysFromNow(e.day);
 return days===0?'Due today':days===1?'Due tomorrow':days<0?'Deadline passed':days+' days left';
};
const deadlinesById=new Map();
for(const e of cutoffs){
 const id=key(e.p);
 if(!deadlinesById.has(id))deadlinesById.set(id,[]);
 deadlinesById.get(id).push(e);
}
function nextDue(p){return deadlinesById.get(key(p))?.find(e=>e.day>=today)}
function dueLabel(p){
 const e=nextDue(p);
 return e&&daysFromNow(e.day)<=7?'<span class="duePill">'+countdown(e)+'</span>':'';
}
function pastOpportunity(p){
 const dates=deadlinesById.get(key(p));
 if(dates?.length)return !nextDue(p);
 return !!p.events.length&&p.events.every(e=>e[0]<today);
}
function priority(p){
 const end=p.priorityUntil||p.events.map(e=>e[0]).sort().at(-1);
 if(end&&end<today)return 0;
 return p.priority==='Critical'?2:p.priority==='Important'?1:0;
}
function labelPriority(p){
 const level=priority(p);
 return level?'<span class="priority level'+level+'">'+(level===2?'Critical':'Important')+'</span>':'';
}
// Keep a stable order throughout one swipe session, even when a user reacts.
function affinities(){
 const scores=new Map();
 for(const p of posts){
  const id=key(p),weight=less.has(id)?-4:(groups.Liked.has(id)?3:0)+(groups.Saved.has(id)?5:0);
  scores.set(p.topic,(scores.get(p.topic)||0)+weight);
 }
 return scores;
}
function ordered(items,personal=true){
 const affinity=affinities();
 const ranking=items.map(p=>{
  const level=priority(p),id=key(p),due=nextDue(p),days=due?daysFromNow(due.day):Infinity;
  const tier=level===2?5:pastOpportunity(p)?0:level===1?4:days<=7?3:personal&&less.has(id)?1:2;
  const interest=personal?Math.max(-5,Math.min(6,affinity.get(p.topic)||0)):0;
  const age=Math.max(0,-daysFromNow(p.date));
  const score=interest+3.5*Math.exp(-age/10)+(days<=7?8-days:0);
  return {p,tier,score,read:!!seenAt(p),days};
 });
 ranking.sort((a,b)=>Number(a.read)-Number(b.read)||b.tier-a.tier||
  (a.days<=7||b.days<=7?a.days-b.days:0)||b.score-a.score||b.p.date.localeCompare(a.p.date));
 // Mix in a different topic after two similar recommendations. Keep the
 // same read state and priority, never delaying a critical or urgent item.
 if(personal)for(let i=2;i<ranking.length;i++){
  const row=ranking[i];
  if(row.tier!==2||row.p.topic!==ranking[i-1].p.topic||row.p.topic!==ranking[i-2].p.topic)continue;
  for(let j=i+1;j<Math.min(i+9,ranking.length);j++){
   const next=ranking[j];
   if(next.tier!==2||next.read!==row.read)break;
   if(next.p.topic!==row.p.topic&&(affinity.get(next.p.topic)||0)>=0){ranking.splice(i,0,...ranking.splice(j,1));break}
  }
 }
 return ranking.map(row=>row.p);
}
function why(p,scores){
 const due=nextDue(p);
 if(priority(p)===2)return 'Critical notice';
 if(pastOpportunity(p))return 'Past date';
 if(due&&daysFromNow(due.day)<=7)return countdown(due);
 if(priority(p))return 'Editor’s pick';
 if(less.has(key(p)))return 'Lower priority for you';
 if(scores.get(p.topic)>0)return 'Based on your '+p.topic.toLowerCase()+' interests';
 return seenAt(p)?'Previously viewed':daysFromNow(p.date)>=-7?'Recent post':'From the archive';
}
function calendarFile(e){
 const escapeICS=s=>s.replace(/\\/g,'\\\\').replace(/\r\n?|\n/g,'\\n').replace(/[,;]/g,'\\$&');
 const format=d=>d.replaceAll('-','');
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const day=format(e.day),end=format(new Date(Date.parse(e.day)+86400000).toISOString().slice(0,10));
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//News Dekha//Deadlines//EN','BEGIN:VEVENT',
  'UID:'+key(e.p)+'-'+day+'@sarkari.newsdekha.com','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+day,'DTEND;VALUE=DATE:'+end,
  'SUMMARY:'+escapeICS(e.name+' — '+e.type),'URL:'+shareLink(e.p),'DESCRIPTION:'+escapeICS('Confirm the exact cutoff in the notice. '+shareLink(e.p)),
  'TRANSP:TRANSPARENT','BEGIN:VALARM','TRIGGER:-PT15H','ACTION:DISPLAY','DESCRIPTION:Deadline tomorrow','END:VALARM','END:VEVENT','END:VCALENDAR'];
 const fold=line=>{
  let bytes=0,out='';
  for(const ch of line){
   const n=encodeURIComponent(ch).replace(/%../g,'x').length;
   if(bytes+n>74){out+='\r\n ';bytes=1}
   bytes+=n;out+=ch;
  }
  return out;
 };
 const data=lines.map(fold).join('\r\n')+'\r\n';
 return '<a class="addDate" download="newsdekha-'+key(e.p)+'-'+day+'.ics" href="data:text/calendar;charset=utf-8,'+encodeURIComponent(data)+'">'+icon('cal')+' Add to calendar</a>';
}
function updateAlert(){
 const count=urgent().length,btn=$('#dueReader');
 btn.querySelector('b').textContent=String(count);
 btn.classList.toggle('hot',!!count);
 btn.title='Closing soon · '+count+' within 7 days';
 btn.setAttribute('aria-label',btn.title);
 $('#browseReader').classList.toggle('hasDue',!!count);
 const future=events.filter(e=>e.day>=today);
 $('#dates').innerHTML=future.slice(0,3).map(e=>eventCard(e)).join('')||'<p class="tiny">No upcoming dates</p>';
}
function checkDate(){
 const now=indiaDay.format(new Date());
 if(now===today)return;
 today=now;
 updateAlert();
 const p=get($('#readFlag').dataset.seen);
 if(p)updateReaderDate(p);
 if(panel.open&&panel.classList.contains('library'))$('#libQuery').dispatchEvent(new Event('input'));
}
function updateReaderDate(p){
 $('#storyDate').innerHTML=(dueLabel(p)||labelPriority(p))+esc(p.issuer+' · '+date(p.date));
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDate()});
setInterval(checkDate,60000);

const feedback=document.createElement('div');
feedback.id='reactionNotice';feedback.hidden=true;
feedback.innerHTML='<span role="status"></span><button type="button">Undo</button>';
let feedbackTimer;
function dismissReaction(){clearTimeout(feedbackTimer);feedback.hidden=true}
function showReaction(text,undo){
 dismissReaction();
 const host=$('#reader').open?$('#reader'):document.body;
 host.append(feedback);
 feedback.hidden=false;feedback.querySelector('span').textContent=text;
 feedback.querySelector('button').onclick=()=>{dismissReaction();undo()};
 feedbackTimer=setTimeout(dismissReaction,5500);
}
function applyChoice(p,kind,force=true){
 const id=key(p),liked=groups.Liked,saved=groups.Saved;
 const sets=kind==='Saved'?[saved]:[liked,less];
 const before=sets.map(s=>s.has(id));
 const target=kind==='Saved'?saved:kind==='Liked'?liked:less;
 const enable=force||!target.has(id);
 if(enable){target.add(id);if(target===liked)less.delete(id);if(target===less)liked.delete(id)}
 else target.delete(id);
 function commit(){
  let ok=true;
  for(const s of sets){
   const field=s===liked?'liked':s===less?'less':'saved';
   try{localStorage.setItem('snd-v1-'+field,JSON.stringify([...s]))}catch{ok=false}
  }
  if(!viewer.isOpen()&&(page==='Liked'||page==='Saved'))render(id);
  else updateMarks();
  viewer.refreshMarks();
  return ok;
 }
 const ok=commit();
 if(sets.every((s,i)=>s.has(id)===before[i])){
  if(!feedback.hidden&&feedback.dataset.id===id)return;
  dismissReaction();
  const msg=kind==='Liked'?'Already liked':kind==='Saved'?'Already saved':'Already marked not interested';
  if(viewer.isOpen())viewer.notify(msg);else toast(msg);
  return;
 }
 const label=kind==='Less'?(enable?'Not interested':'Preference removed'):kind==='Saved'?(enable?'Saved':'Removed from saved'):(enable?'Liked':'Like removed');
 feedback.dataset.id=id;
 showReaction(label+(ok?'':' · this session only'),()=>{
  sets.forEach((s,i)=>before[i]?s.add(id):s.delete(id));commit();
 });
}
function swipeChoice(x,y,width){
 if(Math.abs(x)<Math.max(52,Math.min(100,width*.18))||Math.abs(x)<Math.abs(y)*1.45)return '';
 return x>0?'Liked':'Less';
}
function reactionEffect(el,kind){
 if(!el?.animate||matchMedia('(prefers-reduced-motion: reduce)').matches||$('#reader').classList.contains('effects-off'))return;
 const side=kind==='Liked'?1:kind==='Less'?-1:0;
 el.animate([{transform:'none',opacity:1},{transform:'translateX('+side*7+'%) rotate('+side*2+'deg) scale(.94)',opacity:side<0 ? .42 : .95},{transform:'none',opacity:1}],{duration:480,easing:'ease-out'});
}
window.addEventListener('storage',e=>{
 for(const [name,group] of [['liked',groups.Liked],['saved',groups.Saved],['less',less]]){
  if(e.key!==null&&e.key!=='snd-v1-'+name)continue;
  group.clear();for(const value of read(name))group.add(value);
  updateMarks();viewer.refreshMarks();
 }
});

function openLibrary(view='foryou'){
 checkDate();
 dismissReaction();
 stopWatching();watcher?.disconnect();
 let section='All',limit=30;
 panel.className='library';
 inner.innerHTML=`<div class="dialogtop"><h2 id="dtitle">Browse posters</h2>${act('close','close','Close')}</div>
 <div class="libSections" role="group" aria-label="Browse sections">
 <button data-section="foryou">For You</button>
 <button data-section="deadlines">Closing soon <b></b></button>
 <button data-section="progress">Progress</button></div>
 <div class="libControls">
 <div class="libTabs"></div>
 <div class="libFind"><label>${icon('search')}<input type="search" id="libQuery" aria-label="Search posters" placeholder="Search"></label>
 <select id="libTopic" aria-label="Filter by topic"><option value="">All topics</option>${topics.map(t=>'<option>'+esc(t)+'</option>').join('')}</select></div>
 <div class="archiveRow">
 <select id="libMonth" aria-label="Monthly archive by publication date"><option value="">All months</option>${months.map(m=>'<option value="'+m+'">'+monthName(m)+'</option>').join('')}</select>
 <select id="libFocus" aria-label="Priority or interest"><option value="">All posts</option><option value="must">Must read</option><option value="critical">Critical</option><option value="important">Important</option><option value="regular">Regular</option><option value="liked">Liked</option><option value="less">Not interested</option></select>
 </div><div id="monthStats"><span></span><progress max="1" value="0"></progress></div>
 <div class="libLine"><span role="status" id="libSummary"></span><select id="libSort" aria-label="Sort posters"><option value="foryou">For You</option><option value="priority">Priority first</option><option value="interest">My interests</option><option value="recent">Newest first</option><option value="old">Oldest first</option><option value="viewed">Last viewed</option></select></div>
 </div><div class="libList"></div>
 <div class="libFoot"><span></span><button type="button" id="clearViews">Clear history</button></div>`;
 const query=$('#libQuery'),type=$('#libTopic'),sort=$('#libSort'),box=$('.libList'),clear=$('#clearViews');
 const month=$('#libMonth'),focus=$('#libFocus');
 const controls=$('.libControls'),tabs=$('.libSections');
 const setTab=(id)=>{
  view=id;
  if(id==='foryou'){section='All';sort.value='foryou'}
  results();
  tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 };
 const showCollection=(rows,p=rows[0])=>{
  if(!p)return;
  panel.close();pausedId='';viewer.start(p,false,rows);
 };
 function deadlines(){
  const upcomingDates=upcoming();
  let html='<div class="deadlineIntro"><strong>Next 7 days</strong><p>Deadlines follow India time. Check the notice for the exact cutoff.</p></div>';
  if(!urgent().length)html+='<p class="libEmpty">No deadlines in the next seven days.</p>';
  let later=false;
  for(const [i,e] of upcomingDates.entries()){
   if(!later&&daysFromNow(e.day)>7){html+='<h3 class="later">Later deadlines</h3>';later=true}
   html+=`<div class="deadlineEntry"><button class="deadlineOpen" data-event="${i}">
    <span class="eventDate"><strong>${e.day.slice(-2)}</strong>${date(e.day).split(' ')[1]}</span>
    <span><strong>${esc(e.name)}</strong><small>${esc(e.type)} · ${date(e.day)}</small></span>
    ${icon('arrow')}</button><div class="deadlineActions"><span class="duePill ${later?'laterDue':''}">${countdown(e)}</span>${calendarFile(e)}</div></div>`;
  }
  box.innerHTML=html+'<p class="libNote">Add a date to your calendar to import a reminder for the day before. Alerts depend on your calendar settings.</p>';
  const collection=[...new Set(upcomingDates.map(e=>e.p))];
  box.querySelectorAll('[data-event]').forEach(b=>b.onclick=()=>showCollection(collection,upcomingDates[Number(b.dataset.event)].p));
 }
 function progress(){
  const completed=posts.filter(seenAt).sort((a,b)=>seenAt(b)-seenAt(a));
  const unread=ordered(posts.filter(p=>!seenAt(p)));
  const percent=Math.round(completed.length*100/posts.length);
  const recent=completed[0];
  let html=`<div class="progressHero"><div class="progressRing" style="--read:${percent}%"><b>${percent}%</b></div>
   <div><strong>${unread.length?completed.length+' of '+posts.length+' seen':'All caught up'}</strong>
   <p>${unread.length?unread.length+' unseen · '+unread.filter(priority).length+' must read':'You’ve seen all '+posts.length+' posters.'}</p></div></div>`;
  if(unread.length)html+='<button class="resumeBtn" id="resumeUnread">Continue with unseen '+icon('arrow')+'</button>';
  if(recent)html+='<button class="resumeLast" id="resumeLast"><small>Last viewed</small><strong>'+esc(recent.title)+'</strong></button>';
  const groupsToShow=[];
  function row(name,pool){
   const n=pool.filter(seenAt).length;
   const i=groupsToShow.push(pool)-1;
   return `<button class="progressRow" data-progress="${i}"><strong>${esc(name)}</strong><small>${n} / ${pool.length} seen</small>
   <progress max="${pool.length}" value="${n}"></progress><span>${n===pool.length?'Review':'Continue'} →</span></button>`;
  }
  html+='<h3 class="later">By month</h3>'+months.map(m=>row(monthName(m),posts.filter(p=>monthKey(p)===m))).join('');
  html+='<h3 class="later">By topic</h3>'+topics.map(t=>row(t,posts.filter(p=>p.topic===t))).join('');
  box.innerHTML=html;
  if(unread.length)$('#resumeUnread').onclick=()=>showCollection(unread);
  if(recent)$('#resumeLast').onclick=()=>showCollection(posts,recent);
  box.querySelectorAll('[data-progress]').forEach(b=>b.onclick=()=>{
   const pool=groupsToShow[Number(b.dataset.progress)],left=pool.filter(p=>!seenAt(p));
   showCollection(left.length?ordered(left):pool);
  });
 }

 function results(reset=true){
  if(reset){limit=30;box.scrollTop=0}
  tabs.querySelectorAll('button').forEach(b=>{
   b.setAttribute('aria-pressed',String(b.dataset.section===view));b.onclick=()=>setTab(b.dataset.section);
  });
  tabs.querySelector('b').textContent=urgent().length||'';
  controls.hidden=view!=='foryou';
  $('.libFoot span').textContent=sessionOnly?'History lasts for this session.':'History and interests stay in this browser.';
  clear.hidden=view==='deadlines'||!posts.some(seenAt);
  if(view==='deadlines'){deadlines();return}
  if(view==='progress'){progress();return}
  const scores=affinities();
  const words=query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const pool=posts.filter(p=>!month.value||monthKey(p)===month.value);
  const viewedCount=pool.filter(seenAt).length;
  $('#monthStats span').textContent=(month.value?monthName(month.value):'All months')+' · '+viewedCount+' of '+pool.length+' seen';
  $('#monthStats progress').max=pool.length||1;$('#monthStats progress').value=viewedCount;
  const matches=p=>{
   switch(focus.value){
    case 'must':return priority(p)>0;
    case 'critical':return priority(p)===2;
    case 'important':return priority(p)===1;
    case 'regular':return priority(p)===0;
    case 'liked':return groups.Liked.has(key(p));
    case 'less':return less.has(key(p));
    default:return true;
   }
  };
  const filtered=pool.filter(p=>matches(p)&&(!type.value||type.value===p.topic)&&words.every(w=>[p.title,p.topic,p.caption,p.more,p.issuer,date(p.date),JSON.stringify(p.events)].join(' ').toLowerCase().includes(w)));
  const sets={All:filtered,Unseen:filtered.filter(p=>!seenAt(p)),Seen:filtered.filter(seenAt),Saved:filtered.filter(p=>groups.Saved.has(key(p)))};
  let rows=sets[section].slice();
  if(sort.value==='foryou')rows=ordered(rows);
  else if(sort.value==='priority'||sort.value==='interest')rows=ordered(rows,sort.value==='interest');
  else if(sort.value==='viewed')rows.sort((a,b)=>seenAt(b)-seenAt(a));
  else if(sort.value==='old')rows.sort((a,b)=>a.date.localeCompare(b.date));
  else rows.sort((a,b)=>b.date.localeCompare(a.date));
  const filterTabs=$('.libTabs');
  filterTabs.innerHTML=Object.keys(sets).map(k=>`<button aria-pressed="${section===k}" data-scope="${k}">${k} <small>${sets[k].length}</small></button>`).join('');
  filterTabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   section=b.dataset.scope;sort.value=section==='Seen'?'viewed':'foryou';results();
   filterTabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  });
  $('#libSummary').textContent=rows.length+' poster'+(rows.length===1?'':'s');
  box.innerHTML=rows.slice(0,limit).map(p=>{
   const viewed=seenAt(p);
   const thumb=(!p.embedded&&(smaller.has(p.revision)||!p.update))?'assets/small/'+p.revision+'.webp':image(p);
   const stamp=viewed?'Viewed '+new Date(viewed).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):date(p.date);
   return `<button class="libItem" data-pick="${key(p)}"><img alt="" loading="lazy" src="${thumb}"><span><small>${labelPriority(p)}${esc(p.topic)} · ${stamp}</small><strong>${esc(p.title)}</strong>${sort.value==='foryou'?'<em class="reason">'+esc(why(p,scores))+'</em>':''}</span><span class="readFlag ${viewed?'seen':''}">${viewed?'✓ Seen':'Unseen'}</span></button>`;
  }).join('')||'<p class="libEmpty">'+(words.length||type.value||focus.value||month.value?'No matches. Try another topic or search.':section==='Seen'?'Posters you view will appear here.':section==='Saved'?'Bookmark a poster to find it here.':'You’re all caught up. Choose Seen to revisit a poster.')+'</p>';
  box.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
   showCollection(rows,get(b.dataset.pick));
  });
  if(rows.length>limit){
   const more=document.createElement('button');more.className='libNext';more.textContent='Show more';
   more.onclick=()=>{limit+=30;results(false)};box.append(more);
  }
 }
 clear.onclick=()=>{
  if(!confirm('Clear viewing history in this browser? Your saved and liked posters will stay.'))return;
  pausedId=$('#reader').open?$('#readFlag').dataset.seen:currentId();
  seen.clear();saveSeen();syncSeen();results();
 };
 query.oninput=type.onchange=month.onchange=focus.onchange=sort.onchange=()=>results();
 results();panel.showModal();panel.scrollTop=0;
 tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
}
$('#browseReader').onclick=()=>openLibrary();
$('#dueReader').onclick=()=>openLibrary('deadlines');

function toast(msg){let el=$('#notice');el.textContent=msg;el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),2000)}
const navigation=Object.entries(pages).map(([n,i])=>`<button class="navbtn" data-page="${n}">${icon(i)}${n}</button>`).join('');
$('#nav').innerHTML=$('#dock').innerHTML=navigation;
$('#topics').innerHTML=topics.map(n=>`<button class="topic" data-filter="${esc(n)}">${icon(topic(n)[0])}${esc(n)}</button>`).join('');
$('#chips').innerHTML=['',...topics].map(n=>`<button class="chip" data-filter="${esc(n)}">${esc(n||'All news')}</button>`).join('');
function eventCard({day,name,type,p},full=false){
 const d=day.split('-');return `<button data-jump="${key(p)}" class="when"><span class="date">${d[2]}<small>${date(day).split(' ')[1].toUpperCase()}</small></span><span><strong>${esc(name)}</strong><span class="tiny">${esc(type)}${full?' · '+d[0]:''}${isCutoff({type})?' · '+countdown({day}):''}</span></span>${full?icon('arrow'):''}</button>`;
}
updateAlert();
let feedOrder=ordered(posts);
function stories(exclude){
 if(phone.matches){$('#stories').replaceChildren();return}
 const list=feedOrder.filter(p=>p.id!==exclude).slice(0,3);
 $('#stories').innerHTML=list.map(p=>`<button class="side-story" data-jump="${key(p)}" style="${tint(p)}"><span class="thumb thumb-${p.id}"><img src="${image(p)}" alt=""></span><span><strong>${esc(p.title)}</strong><span class="tiny">${esc(p.topic)}</span></span></button>`).join('');
}
function imageTag(p,i){return `<img draggable="false" src="${displayImage(p)}" width="1600" height="2000" alt="${esc(p.title)}" loading="${i<2?'eager':'lazy'}" fetchpriority="${i===0?'high':'auto'}" decoding="async">`}
// Opt in only when a corresponding animated edition has been authored.
const animatedIds=new Set(['emergency','portal','ehrms','chess','women','training','transfers','deputy','director','auli','uttarkashi-harsil','sikkim-gangtok']);
const hasStory=p=>online&&animatedIds.has(p?.id);
const controlEvent=e=>e.composedPath().some(el=>el?.matches?.('button,a,input,select'));
const feedPlayers=new Set();
let readerPlayer=null;
// A shared playback setting for both types of animated story.
const storySpeed=1.25;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const viewKey='snd-view-v1';
const defaultView=()=>online&&!motionPreference.matches?'explainer':'poster';
let storyView=defaultView();
try{
 const saved=localStorage.getItem(viewKey);
 if(online&&['poster','explainer'].includes(saved))storyView=saved;
}catch{}
const showExplainer=p=>storyView==='explainer'&&hasStory(p);
function reflectView(){
 document.body.dataset.view=storyView;
 all('.viewChoice').forEach(group=>{group.hidden=!online});
 all('.viewChoice button').forEach(b=>{
  b.setAttribute('aria-pressed',String(b.dataset.view===storyView))
 });
}
function selectView(next,persist=true){
 if(!online||!['poster','explainer'].includes(next)||next===storyView)return;
 storyView=next;reflectView();
 if(persist)try{localStorage.setItem(viewKey,next)}catch{
  if(viewer.isOpen())viewer.notify('View changed for this session only');else toast('View changed for this session only');
 }
 viewer.changeView();
 feedAnimation();
}
reflectView();
all('.viewChoice button').forEach(b=>b.onclick=()=>selectView(b.dataset.view));
window.addEventListener('storage',e=>{
 if(e.key===viewKey||e.key===null)selectView(e.newValue||defaultView(),false);
});
let autoNext=!motionPreference.matches;
try{autoNext=autoNext&&localStorage.getItem('snd-auto-next')!=='off'}catch{}
let scrollTime=-Infinity,interactionTime=-Infinity;
let pendingScroll=0;
const trackScroll=()=>{
 scrollTime=performance.now();
 if(!pendingScroll&&!$('#reader').open)pendingScroll=requestAnimationFrame(()=>{pendingScroll=0;syncPlayers()})
};
window.addEventListener('scroll',trackScroll,{passive:true});
feeds.addEventListener('scroll',trackScroll,{passive:true});
const heldPointers=new Set();
document.addEventListener('pointerdown',e=>heldPointers.add(e.pointerId),true);
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{
 heldPointers.delete(e.pointerId);interactionTime=performance.now()
},true);
window.addEventListener('blur',()=>heldPointers.clear());
function refreshSwitches(){
 for(const s of [...feedPlayers,readerPlayer]){
  const toggle=s?.el.shadowRoot?.querySelector('#autoNext');
  if(toggle){
   toggle.setAttribute('aria-checked',String(autoNext));
   toggle.title=autoNext?'Auto-next on. Turn off to repeat this story.':'Auto-next off. Turn on to play the next story.';
  }
 }
}
function addAutoSwitch(s){
 const root=s.el.shadowRoot,group=root.querySelector('#controls,#control');
 const style=document.createElement('style');
 style.textContent=`
 #autoNext{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #ffffff42;background:#061a2dde;color:white;border-radius:30px;padding:7px 10px;font:700 clamp(10px,1.3cqw,13px) DM,Arial,sans-serif;white-space:nowrap}
 #autoNext i{display:block;position:relative;width:26px;height:15px;border-radius:12px;background:#617689;transition:background .18s}
 #autoNext i:before{content:'';position:absolute;top:2px;left:2px;background:#fff;width:11px;height:11px;border-radius:50%;transition:transform .18s}
 #autoNext[aria-checked=true] i{background:#ff762d}
 #autoNext[aria-checked=true] i:before{transform:translateX(11px)}
 #autoNext:hover{border-color:#ffd6a3}
 @container (orientation:landscape) and (max-width:930px){
   #autoNext span{display:none}#autoNext{padding:7px}
   #control,#controls{gap:4px}
   #info svg{display:none}
 }
 @container (orientation:landscape) and (max-width:630px){
   #autoNext{position:absolute;bottom:calc(100% + 5px);right:0;padding:5px 8px}
   #autoNext span{display:inline}#lap{display:none}
   #chapters button{font-size:clamp(8px,1.44cqw,11px)}
 }
 @container (orientation:portrait){
   #autoNext{font-size:12px;min-height:32px;padding:6px 9px}
   #controls,#control{gap:6px}
   #info svg{display:none}
 }
 @container (max-width:310px) and (orientation:portrait){
   #autoNext{font-size:10px;padding:5px}#controls,#control{gap:3px}
 }
 `;
 root.append(style);
 const toggle=document.createElement('button');
 toggle.type='button';toggle.id='autoNext';toggle.setAttribute('role','switch');
 toggle.setAttribute('aria-label','Auto-next');
 toggle.innerHTML='<span>Auto-next</span><i aria-hidden="true"></i>';
 toggle.onclick=()=>{
  autoNext=!autoNext;
  try{localStorage.setItem('snd-auto-next',autoNext?'on':'off')}catch{}
  refreshSwitches();
 };
 group.insertBefore(toggle,root.querySelector('#play'));
 refreshSwitches();
}
motionPreference.addEventListener('change',e=>{if(e.matches){autoNext=false;refreshSwitches()}});
window.addEventListener('storage',e=>{
 if(e.key==='snd-auto-next'){autoNext=e.newValue!=='off'&&!motionPreference.matches;refreshSwitches()}
});
// The active feed story is the most visible one. Never scroll a reader
// past the part of a tall poster they are still moving into view.
function feedFocus(){
 const top=$('header').getBoundingClientRect().bottom;
 const bottom=$('#dock').getBoundingClientRect().top||innerHeight;
 let best=null,score=0;
 for(const s of feedPlayers){
  if(!s.visible||!s.el.isConnected)continue;
  const r=s.el.getBoundingClientRect();
  const amount=Math.min(r.bottom,bottom)-Math.max(r.top,top);
  if(amount>score&&amount>=.5*Math.min(r.height,bottom-top)){best=s;score=amount}
 }
 return best;
}
function finishedStory(s){
 if(s.dead||!s.el.isConnected||storyView!=='explainer')return 'stop';
 if(!autoNext)return 'repeat';
 if(document.hidden||panel.open||!s.visible||heldPointers.size||performance.now()-interactionTime<450)return 'wait';
 if(s.full)return viewer.advance(s);
 if($('#reader').open||touchFeed||document.activeElement===search||performance.now()-scrollTime<700)return 'wait';
 const article=s.el.closest('article');
 if(!article||feedFocus()!==s)return 'wait';
 const next=article.nextElementSibling;
 if(!next){toast('End of this list');return 'stop'}
 if(mode==='swipe')feeds.scrollTo({top:[...feeds.children].indexOf(next)*feeds.clientHeight,behavior:'smooth'});
 else next.scrollIntoView({behavior:'smooth',block:'start'});
 return 'advance';
}

function syncPlayers(){
 if(!panel.isConnected)return;
 const reader=$('#reader').open;
 const focused=reader?readerPlayer:feedFocus();
 for(const s of [...feedPlayers,readerPlayer]){
  if(s?.player)s.player.visible(!document.hidden&&!panel.open&&s.visible&&s===focused&&s.el.isConnected);
 }
}
function unmountStory(s){
 if(!s)return;
 s.dead=true;s.observer?.disconnect();s.player?.dispose();s.el.remove();
 if(s.full)$('#reader').classList.remove('skiMode');
}
function mountStory(holder,post,full){
 const el=document.createElement('div');
 el.className='skiView';el.setAttribute('role','region');el.setAttribute('aria-label',post.title+' · Animated story');
 const s={el,full,visible:full,dead:false};
 async function load(){
  if(s.dead||s.loading||s.player)return;
  s.loading=true;
  try{
   const module=post.id==='auli'?await import('./auli-story.js?v=4'):await import('./stories/player.js?v=3');
   if(s.dead||!showExplainer(post)||!holder.isConnected||(!full&&!s.visible))return;
   holder.append(el);
   s.player=module.mount(el,{
    post,
    autoplay:!$('#reader').classList.contains('effects-off'),
    speed:storySpeed,
    finish:()=>finishedStory(s),
    details(html){
     if(s.dead||panel.open)return;
     panel.className='skiDetails';
     inner.innerHTML='<div class="dialogtop"><h2 id="dtitle">'+esc(post.title)+'</h2>'+act('close','close','Close')+'</div><div class="dialogbody detail">'+html+'</div>';
     panel.showModal();panel.scrollTop=0;
     inner.querySelector('[data-op=close]').focus({preventScroll:true});
    }
   });
   if(full){
    $('#reader').classList.add('skiMode');
   }
   addAutoSwitch(s);
   el.classList.add('loaded');
   if(full&&!$('#reader').classList.contains('effects-off')&&el.animate){
    el.animate([{opacity:.1,transform:'translateY(12px) scale(.975)'},{opacity:1,transform:'none'}],{duration:550,easing:'ease-out'});
   }
   syncPlayers();
  }catch(err){
   if(s.dead)return;
   unmountStory(s);
   if(full){viewer.notify('Explainer unavailable. Showing the poster.');viewer.resumeBackground()}
  }finally{s.loading=false}
 }
 if(full)load();
 else if(window.IntersectionObserver){
  s.observer=new IntersectionObserver(([entry])=>{
   if(s.dead)return;
   s.visible=entry.isIntersecting&&entry.intersectionRatio>=.35;
   if(s.visible&&!$('#reader').open)load();
   syncPlayers();
  },{threshold:[0,.35]});
  s.observer.observe(holder);
 }else{s.visible=false}
 s.load=load;
 return s;
}
function feedAnimation(){
 for(const player of feedPlayers)unmountStory(player);
 feedPlayers.clear();
 if(storyView!=='explainer')return;
 for(const holder of all('#feed .skiCard')){
  const post=get(holder.closest('article').dataset.id);
  feedPlayers.add(mountStory(holder,post,false));
 }
}
new MutationObserver(()=>{
 if(!panel.isConnected)return;
 if(!$('#reader').open)for(const s of feedPlayers)if(s.visible)s.load();
 syncPlayers()
}).observe($('#reader'),{attributes:true,attributeFilter:['open']});
new MutationObserver(syncPlayers).observe(panel,{attributes:true,attributeFilter:['open']});

function item(p,i){
 const badge=(dueLabel(p)||labelPriority(p))+'<span class="readFlag" data-seen="'+key(p)+'"></span>';
 if(mode==='grid')return `<button class="tile" aria-label="${esc(p.title)}" data-jump="${key(p)}">${imageTag(p,i)}${badge}<strong>${esc(p.title)}</strong></button>`;
 return `<article class="post" data-id="${key(p)}" aria-label="${esc(p.title)}" style="${tint(p)}">
 <div class="cardhead"><button class="identity" data-filter="${esc(p.topic)}"><span class="round">${icon(topic(p.topic)[0])}</span><span style="text-align:left"><b>${esc(p.topic)}</b><span class="tiny">${esc(p.issuer)} · ${date(p.date)}</span></span></button>
 <span class="cardFlags">${badge}</span><span class="position" aria-label="Post ${i+1} of ${visible.length}">${i+1} / ${visible.length}</span>${act('more','more','Post options')}</div>
 ${hasStory(p)?`<div class="poster skiCard" data-op="zoom">${imageTag(p,i)}</div>`:`<button class="poster" data-op="zoom" title="Open full-size infographic" aria-label="Enlarge ${esc(p.title)}">${imageTag(p,i)}</button>`}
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
 visible=(page==='Feed'&&!terms.length&&!filter?feedOrder:posts).filter(p=>(!groups[page]||groups[page].has(key(p)))&&(!filter||filter===p.topic)&&terms.every(t=>[p.title,p.issuer,p.topic,p.caption,p.more,p.issued,date(p.date),JSON.stringify(p.events),p.id==='women'?JSON.stringify(sports):''].join(' ').toLowerCase().includes(t)));
 $('#title').textContent=terms.length?'Search results':(filter|| (page==='Feed'?'For You':page));
 all('.navbtn').forEach(b=>{let yes=b.dataset.page===page&&!filter;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 all('[data-mode]').forEach(b=>{let yes=b.dataset.mode===mode;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 $('.toggle').style.display=cal?'none':'';$('#chips').hidden=page!=='Feed';$('#chips').style.cssText=page!=='Feed'?'display:none':'';
 all('.topic,.chip').forEach(b=>{let yes=filter===b.dataset.filter;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 const dates=cal?events.filter(e=>visible.includes(e.p)):[];
 const swiping=mode==='swipe'&&!cal&&visible.length>0;
 document.body.classList.toggle('swiping',swiping);
 const choose=$('#choose-topic');
 choose.hidden=!swiping||page!=='Feed';
 document.body.classList.toggle('topic-picker',!choose.hidden);
 choose.querySelector('span').textContent=filter||'For You';
 choose.setAttribute('aria-label','Topics: '+(filter||'All news'));
 feeds.tabIndex=swiping?0:-1;
 feeds.className=!cal&&mode==='grid'&&visible.length?'grid':'';
 if(cal?dates.length:visible.length){
  feeds.innerHTML=cal?'<div class="datelist">'+dates.map(e=>eventCard(e,true)).join('')+'</div>':visible.map(item).join('');
 }else{
  const msg=terms.length?'Try a department, topic or different keyword.':groups[page]?'Tap the '+(page==='Saved'?'bookmark':'heart')+' on a story to keep it here on this device.':'Try another topic.';
  feeds.innerHTML=`<div class="empty">${icon(pages[page])}<h2>${terms.length?'No results':'Nothing here yet'}</h2><p>${msg}</p><button class="go" data-page="Feed">Browse all news</button></div>`;
 }
 stories(visible[0]?.id);updateMarks();syncSeen();watchFeed();feedAnimation();
 const pos=visible.findIndex(p=>key(p)===anchor);
 if(swiping)feeds.scrollTop=Math.max(0,pos)*feeds.clientHeight;
 else{
  feeds.scrollTop=0;
  if(pos>=0)feeds.children[pos]?.scrollIntoView({block:'start'});
 }
 if(swiping&&search.value==='')window.scrollTo(0,0);
}
function change(next,f=''){
 if(next==='Feed'&&!f)feedOrder=ordered(posts);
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
function toggle(p,k){applyChoice(p,k,false)}
function sportDetail(){
 const s=sports,ul=items=>'<ul>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
 return '<p><b>'+esc(s.eventDate)+' · '+esc(s.eventTime)+'</b><br>'+esc(s.venue)+'</p><h4>How to enter</h4>'+ul(s.registration)+
 '<p>Choose two individual events and two team events on Annexure I.</p><h4>Individual events</h4>'+ul(s.individual.map(i=>i.name+(i.note?' — '+i.note:'')))+
 '<h4>Team events</h4>'+ul(s.team.map(i=>i.name))+'<h4>Who is excluded</h4>'+ul(s.exclusions)+
 '<h4>Leave and attendance</h4>'+ul(s.leave)+'<h4>Participant benefits</h4>'+ul(s.benefits)+'<p>'+esc(s.caveat)+'</p>';
}
function openPanel(p,type){
 if(type==='zoom'){viewer.start(p);return}
 dismissReaction();
 activePost=p;
 let title='',html='';
 const revised=p.id==='women';
  const publicLink=shareLink(p);
  const update=!p.update?'':ext(channel+'/'+p.update,'wa',revised?'Original WhatsApp post (old event date)':'Open this post on WhatsApp');
  const copyLabel='Copy poster link';
  const source=(p.source?ext(p.source,'doc',p.id==='portal'?'Read the PIB release':'Open official PDF'):'')+(p.second?ext(p.second,'out','Read the PIB release'):'');
  const pdf=!p.update&&!p.embedded?ext('cards/'+p.id+'.pdf','doc','Open tour poster PDF'):'';
  const download=pdf+'<a class="dialogline" href="'+image(p)+'" download="Sarkari-News-Dekha-'+p.id+'.png">'+icon('down')+'Download infographic</a>';
  if(type==='read'){
   title='Story details';
   html=`<div class="detail"><div class="tiny">${esc(p.issuer)} · ${esc(p.issued||date(p.date))}</div><h3>${esc(p.title)}</h3><p>${esc(p.caption)}</p>
    ${p.id==='women'?sportDetail():p.more?'<p>'+esc(p.more)+'</p>':''}
    ${p.events.length?'<h4>Key dates</h4>'+p.events.map(e=>'<p><b>'+date(e[0])+'</b> · '+esc(e[2])+'</p>').join(''):''}
    ${!p.update?'<p>'+esc(tourRules)+'</p>':''}
    ${nextDue(p)?calendarFile(nextDue(p)):''}
    <p class="note">Check the original notice and any amendments before acting.</p>
    <hr>${source}${update}${download}</div>`;
  }else if(type==='share'){
   title='Share this post';
   html='<p>'+esc(p.title)+'</p><a class="posterURL" href="'+publicLink+'">'+publicLink+'</a>'+option('copy','link',copyLabel)+(navigator.share?option('native','share','Share via…'):'')+ext('https://wa.me/?text='+encodeURIComponent(p.title+'\n'+publicLink),'wa','Share on WhatsApp')+download;
  }else{
   title='Post options';html='<p class="gestureNotes">On touchscreens, swipe right to like or left for less of a topic. Hold to save. Swipe up or down to change posters.</p>'+option('interest','heart',groups.Liked.has(key(p))?'Remove like':'Interested · Like')+option('less','minus',less.has(key(p))?'Undo not interested':'Not interested')+update+option('copy','link',copyLabel)+download+source+option('read','doc','Read story details');
  }
  html='<div class="dialogbody">'+html+'</div>';
 panel.className='';
 inner.innerHTML='<div class="dialogtop"><h2 id="dtitle">'+esc(title)+'</h2>'+act('close','close','Close')+'</div>'+html;
 if(!panel.open)panel.showModal();panel.scrollTop=0;
 inner.querySelector('[data-op=close]').focus({preventScroll:true});
}
async function copyLink(p){
 const shareURL=shareLink(p);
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
let touchFeed=null,feedHold=0,preventTapUntil=0,feedHeld=false;
function dropTouch(){clearTimeout(feedHold);touchFeed=null}
feeds.addEventListener('pointerdown',e=>{
 dropTouch();
 if(e.pointerType!=='touch'||!e.isPrimary||e.target.closest('.skiCard')&&controlEvent(e))return;
 const poster=e.target.closest('.poster');
 if(!poster)return;
 const p=get(poster.closest('article').dataset.id);
 feedHeld=false;touchFeed={p,poster,id:e.pointerId,x:e.clientX,y:e.clientY};
 feedHold=setTimeout(()=>{
  feedHeld=true;preventTapUntil=performance.now()+600;cancelTap();dropTouch();
  applyChoice(p,'Saved');reactionEffect(poster,'Saved');
 },550);
});
feeds.addEventListener('pointermove',e=>{
 if(!touchFeed||e.pointerId!==touchFeed.id)return;
 if(Math.hypot(e.clientX-touchFeed.x,e.clientY-touchFeed.y)>10)clearTimeout(feedHold);
});
feeds.addEventListener('pointercancel',dropTouch);
feeds.addEventListener('pointerup',e=>{
 if(feedHeld){feedHeld=false;preventTapUntil=performance.now()+500}
 const t=touchFeed;dropTouch();if(!t||e.pointerId!==t.id)return;
 const choice=swipeChoice(e.clientX-t.x,e.clientY-t.y,t.poster.clientWidth);
 if(!choice)return;
 cancelTap();preventTapUntil=performance.now()+500;
 applyChoice(t.p,choice);reactionEffect(t.poster,choice);
});
feeds.addEventListener('click',e=>{
 if(e.detail&&e.target.closest('.poster')&&performance.now()<preventTapUntil){e.preventDefault();e.stopPropagation()}
},true);
feeds.addEventListener('contextmenu',e=>{if(e.target.closest('.poster')&&(touchFeed||performance.now()<preventTapUntil))e.preventDefault()});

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
 if(e.target.closest('.skiView')&&controlEvent(e))return;
 if(document.body.classList.contains('swiping')&&e.target.closest('.caption')){openPanel(get(e.target.closest('article').dataset.id),'read');return}
 const b=e.target.closest('button,[data-op]');
 if(!b)return;
 const d=b.dataset;
 if(d.page==='Browse'){openLibrary();return}
 if(d.page){change(d.page);return}
 if(d.jump){if(hasStory(get(d.jump)))viewer.start(get(d.jump));else jump(d.jump);return}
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
 case 'interest':case 'less':panel.close();applyChoice(p,d.op==='less'?'Less':'Liked',false);break;
 case 'copy':copyLink(p);break;
 case 'native':navigator.share({title:p.title,url:shareLink(p)}).catch(e=>{if(e.name!=='AbortError')copyLink(p)});break;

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
// News Dekha • illuminated newsprint. Geometry is fitted to the reader,
// and never drawn over the poster. No third-party assets or network calls.
// The outgoing sheet, assembly and image handoff have independent durations.
const exitMs=416,assemblyMs=2176,settleMs=96;
const posterTurnMs=exitMs+assemblyMs+settleMs;
function createLightStage(reader,frame,reduced){
 const ribbon=reader.querySelector('.filaments'),layer=reader.querySelector('.dust');
 const ctx=ribbon.getContext('2d'),toggle=reader.querySelector('#motionToggle');
 const pi=Math.PI,turn=pi*2,sin=Math.sin,cos=Math.cos,clamp=n=>Math.min(1,Math.max(n,0));
 const smooth=n=>clamp(n)**2*(3-2*clamp(n));
 const lerp=(a,b,t)=>a+(b-a)*t;
 const mix=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
 const blue=[.20,.73,1],gold=[1,.41,.10],frost=[.76,.96,1],fire=[1,.72,.31];
 const tone={Health:[.08,.83,.91],Pensions:[.62,.46,1],Sports:[1,.44,.15],Transfers:[.15,.68,1],Promotions:[1,.64,.22],Training:[.17,.63,1],'Digital services':[.22,.51,1]};
 const css=(color,alpha=1)=>'rgba('+color.map(x=>Math.round(x*255)).join(',')+','+clamp(alpha)+')';
 let seed=381657;
 const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const particles=Array.from({length:720},(_,i)=>({a:random()*turn,r:random(),z:random(),speed:.3+random(),size:.7+random()**3*2.2,side:i%2?1:-1}));
 // Each triplet is one x,y,ink sample from the existing transparent ND PNG.
 const mask=atob('BgQABwQACAQACQQACgQACwQADAQADQQADgQADwQAEAQAEQQAEgQAEwQAFAQAFQQAFgQAFwQAGAQAGQQAGgQAKwQALAQALQQALgQALwQAMAQAMQQAMgQAMwQANAQANQQANgQANwQAOAQAOQQAOgQAOwQBPAQBPQQBPgQBPwQBQAQBQQQBQgQBQwQBRAQBRQQBRgQBRwQBSAQBSQQBSgQBSwQBTAQBTQQBBQUABgUABwUACAUACQUACgUACwUADAUADQUADgUADwUAEAUAEQUAEgUAEwUAFAUAFQUAFgUAFwUAGAUAGQUAGgUAKwUALAUALQUALgUALwUAMAUAMQUAMgUAMwUANAUANQUANgUANwUAOAUAOQUAOgUAOwUBPAUBPQUBPgUBPwUBQAUBQQUBQgUBQwUBRAUBRQUBRgUBRwUBSAUBSQUBSgUBSwUBTAUBTQUBTgUBTwUBUAUBUQUBBQYABgYABwYACAYACQYACgYACwYADAYADQYADgYADwYAEAYAEQYAEgYAEwYAFAYAFQYAFgYAFwYAGAYAGQYAGgYAGwYAKwYALAYALQYALgYALwYAMAYAMQYAMgYAMwYANAYANQYANgYANwYAOAYAOQYAOgYAOwYBPAYBPQYBPgYBPwYBQAYBQQYBQgYBQwYBRAYBRQYBRgYBRwYBSAYBSQYBSgYBSwYBTAYBTQYBTgYBTwYBUAYBUQYBUgYBUwYBVAYBBQcABgcABwcACAcACQcACgcACwcADAcADQcADgcADwcAEAcAEQcAEgcAEwcAFAcAFQcAFgcAFwcAGAcAGQcAGgcAGwcAHAcAKwcALAcALQcALgcALwcAMAcAMQcAMgcAMwcANAcANQcANgcANwcAOAcAOQcAOgcAOwcBPAcBPQcBPgcBPwcBQAcBQQcBQgcBQwcBRAcBRQcBRgcBRwcBSAcBSQcBSgcBSwcBTAcBTQcBTgcBTwcBUAcBUQcBUgcBUwcBVAcBVQcBVgcBBQgABggABwgACAgACQgACggACwgADAgADQgADggADwgAEAgAEQgAEggAEwgAFAgAFQgAFggAFwgAGAgAGQgAGggAGwgAHAgAKwgALAgALQgALggALwgAMAgAMQgAMggAMwgANAgANQgANggANwgAOAgAOQgAOggAOwgBPAgBPQgBPggBPwgBQAgBQQgBQggBQwgBRAgBRQgBRggBRwgBSAgBSQgBSggBSwgBTAgBTQgBTggBTwgBUAgBUQgBUggBUwgBVAgBVQgBVggBVwgBWAgBBQkABgkABwkACAkACQkACgkACwkADAkADQkADgkADwkAEAkAEQkAEgkAEwkAFAkAFQkAFgkAFwkAGAkAGQkAGgkAGwkAHAkAHQkAKwkALAkALQkALgkALwkAMAkAMQkAMgkAMwkANAkANQkANgkANwkAOAkAOQkAOgkAOwkBPAkBPQkBPgkBPwkBQAkBQQkBQgkBQwkBRAkBRQkBRgkBRwkBSAkBSQkBSgkBSwkBTAkBTQkBTgkBTwkBUAkBUQkBUgkBUwkBVAkBVQkBVgkBVwkBWAkBWQkBBQoABgoABwoACAoACQoACgoACwoADAoADQoADgoADwoAEAoAEQoAEgoAEwoAFAoAFQoAFgoAFwoAGAoAGQoAGgoAGwoAHAoAHQoAHgoAKwoALAoALQoALgoALwoAMAoAMQoAMgoAMwoANAoANQoANgoANwoAOAoAOQoAOgoAOwoBPAoBPQoBPgoBPwoBQAoBQQoBQgoBQwoBRAoBRQoBRgoBRwoBSAoBSQoBSgoBSwoBTAoBTQoBTgoBTwoBUAoBUQoBUgoBUwoBVAoBVQoBVgoBVwoBWAoBWQoBWgoBWwoBBQsABgsABwsACAsACQsACgsACwsADAsADQsADgsADwsAEAsAEQsAEgsAEwsAFAsAFQsAFgsAFwsAGAsAGQsAGgsAGwsAHAsAHQsAHgsAHwsAKwsALAsALQsALgsALwsAMAsAMQsAMgsAMwsANAsANQsANgsANwsAOAsAOQsAOgsAOwsBPAsBPQsBPgsBPwsBQAsBQQsBQgsBQwsBRAsBRQsBRgsBRwsBSAsBSQsBSgsBSwsBTAsBTQsBTgsBTwsBUAsBUQsBUgsBUwsBVAsBVQsBVgsBVwsBWAsBWQsBWgsBWwsBXAsBBQwABgwABwwACAwACQwACgwACwwADAwADQwADgwADwwAEAwAEQwAEgwAEwwAFAwAFQwAFgwAFwwAGAwAGQwAGgwAGwwAHAwAHQwAHgwAHwwAKwwALAwALQwALgwALwwAMAwAMQwAMgwAMwwANAwANQwANgwANwwAOAwAOQwAOgwAOwwBPAwBPQwBPgwBPwwBQAwBQQwBQgwBQwwBRAwBRQwBRgwBRwwBSAwBSQwBSgwBSwwBTAwBTQwBTgwBTwwBUAwBUQwBUgwBUwwBVAwBVQwBVgwBVwwBWAwBWQwBWgwBWwwBXAwBXQwBBQ0ABg0ABw0ACA0ACQ0ACg0ACw0ADA0ADQ0ADg0ADw0AEA0AEQ0AEg0AEw0AFA0AFQ0AFg0AFw0AGA0AGQ0AGg0AGw0AHA0AHQ0AHg0AHw0AIA0AKw0ALA0ALQ0ALg0ALw0AMA0AMQ0AMg0AMw0ANA0ANQ0ANg0ANw0AOA0AOQ0AOg0AOw0BPA0BPQ0BPg0BPw0BQA0BQQ0BQg0BQw0BRA0BRQ0BRg0BRw0BSA0BSQ0BSg0BSw0BTA0BTQ0BTg0BTw0BUA0BUQ0BUg0BUw0BVA0BVQ0BVg0BVw0BWA0BWQ0BWg0BWw0BXA0BXQ0BXg0BBQ4ABg4ABw4ACA4ACQ4ACg4ACw4ADA4ADQ4ADg4ADw4AEA4AEQ4AEg4AEw4AFA4AFQ4AFg4AFw4AGA4AGQ4AGg4AGw4AHA4AHQ4AHg4AHw4AIA4AIQ4AKw4ALA4ALQ4ALg4ALw4AMA4AMQ4AMg4AMw4ANA4ANQ4ANg4ANw4AOA4AOQ4AOg4AOw4BPA4BPQ4BPg4BPw4BQA4BQQ4BQg4BQw4BRA4BRQ4BRg4BRw4BSA4BSQ4BSg4BSw4BTA4BTQ4BTg4BTw4BUA4BUQ4BUg4BUw4BVA4BVQ4BVg4BVw4BWA4BWQ4BWg4BWw4BXA4BXQ4BXg4BXw4BBQ8ABg8ABw8ACA8ACQ8ACg8ACw8ADA8ADQ8ADg8ADw8AEA8AEQ8AEg8AEw8AFA8AFQ8AFg8AFw8AGA8AGQ8AGg8AGw8AHA8AHQ8AHg8AHw8AIA8AIQ8AIg8AKw8ALA8ALQ8ALg8ALw8AMA8AMQ8AMg8AMw8ANA8ANQ8ANg8ANw8AOA8AOQ8AOg8AOw8BPA8BPQ8BPg8BPw8BQA8BQQ8BQg8BQw8BRA8BRQ8BRg8BRw8BSA8BSQ8BSg8BSw8BTA8BTQ8BTg8BTw8BUA8BUQ8BUg8BUw8BVA8BVQ8BVg8BVw8BWA8BWQ8BWg8BWw8BXA8BXQ8BXg8BXw8BBRAABhAABxAACBAACRAAChAACxAADBAADRAADhAADxAAEBAAERAAEhAAExAAFBAAFRAAFhAAFxAAGBAAGRAAGhAAGxAAHBAAHRAAHhAAHxAAIBAAIRAAIhAAKxAALBAALRAALhAALxAAMBAAMRAAMhAAMxAANBAANRAANhAANxAAOBAAORAAOhAAOxABPBABPRABPhABPxABQBABQRABQhABQxABRBABRRABRhABRxABSBABSRABShABSxABTBABTRABThABTxABUBABURABUhABUxABVBABVRABVhABVxABWBABWRABWhABWxABXBABXRABXhABXxABYBABBREABhEABxEACBEACREAChEACxEADBEADREADhEADxEAEBEAEREAEhEAExEAFBEAFREAFhEAFxEAGBEAGREAGhEAGxEAHBEAHREAHhEAHxEAIBEAIREAIhEAIxEAKxEALBEALREALhEALxEAMBEAMREAMhEAMxEANBEANREANhEANxEAOBEAOREAOhEAOxEBPBEBPREBPhEBPxEBQBEBQREBQhEBQxEBRBEBRREBRhEBRxEBSBEBSREBShEBSxEBTBEBTREBThEBTxEBUBEBUREBUhEBUxEBVBEBVREBVhEBVxEBWBEBWREBWhEBWxEBXBEBXREBXhEBXxEBYBEBYREBBRIABhIABxIACBIACRIAChIACxIADBIADRIADhIADxIAEBIAERIAEhIAExIAFBIAFRIAFhIAFxIAGBIAGRIAGhIAGxIAHBIAHRIAHhIAHxIAIBIAIRIAIhIAIxIAJBIAKxIALBIALRIALhIALxIAMBIAMRIAMhIAMxIANBIANRIANhIANxIAOBIAORIAOhIAOxIBPBIBPRIBPhIBPxIBQBIBQRIBQhIBQxIBRBIBRRIBRhIBRxIBSBIBSRIBShIBSxIBTBIBTRIBThIBTxIBUBIBURIBUhIBUxIBVBIBVRIBVhIBVxIBWBIBWRIBWhIBWxIBXBIBXRIBXhIBXxIBYBIBYRIBBRMABhMABxMACBMACRMAChMACxMADBMADRMADhMADxMAEBMAERMAEhMAExMAFBMAFRMAFhMAFxMAGBMAGRMAGhMAGxMAHBMAHRMAHhMAHxMAIBMAIRMAIhMAIxMAJBMAKxMALBMALRMALhMALxMAMBMAMRMAMhMAMxMANBMANRMANhMANxMAOBMAORMAOhMAOxMBPBMBPRMBPhMBPxMBQBMBQRMBQhMBQxMBRBMBRRMBRhMBRxMBSBMBSRMBShMBSxMBTBMBTRMBThMBTxMBUBMBURMBUhMBUxMBVBMBVRMBVhMBVxMBWBMBWRMBWhMBWxMBXBMBXRMBXhMBXxMBYBMBYRMBYhMBBRQABhQABxQACBQACRQAChQACxQADBQADRQADhQADxQAEBQAERQAEhQAExQAFBQAFRQAFhQAFxQAGBQAGRQAGhQAGxQAHBQAHRQAHhQAHxQAIBQAIRQAIhQAIxQAJBQAJRQAKxQALBQALRQALhQALxQAMBQAMRQAMhQAMxQANBQANRQANhQANxQAOBQAORQAOhQAOxQBPBQBPRQBPhQBPxQBQBQBQRQBQhQBQxQBRBQBRRQBRhQBRxQBSBQBSRQBShQBSxQBTBQBTRQBThQBTxQBUBQBURQBUhQBUxQBVBQBVRQBVhQBVxQBWBQBWRQBWhQBWxQBXBQBXRQBXhQBXxQBYBQBYRQBYhQBYxQBBRUABhUABxUACBUACRUAChUACxUADBUADRUADhUADxUAEBUAERUAEhUAExUAFBUAFRUAFhUAFxUAGBUAGRUAGhUAGxUAHBUAHRUAHhUAHxUAIBUAIRUAIhUAIxUAJBUAJRUAJhUAKxUALBUALRUALhUALxUAMBUAMRUAMhUAMxUANBUANRUANhUANxUAOBUAORUAOhUAOxUBPBUBPRUBPhUBPxUBQBUBQRUBQhUBQxUBRBUBRRUBRhUBRxUBSBUBSRUBShUBSxUBTBUBTRUBThUBTxUBUBUBURUBUhUBUxUBVBUBVRUBVhUBVxUBWBUBWRUBWhUBWxUBXBUBXRUBXhUBXxUBYBUBYRUBYhUBYxUBBRYABhYABxYACBYACRYAChYACxYADBYADRYADhYADxYAEBYAERYAEhYAExYAFBYAFRYAFhYAFxYAGBYAGRYAGhYAGxYAHBYAHRYAHhYAHxYAIBYAIRYAIhYAIxYAJBYAJRYAJhYAJxYAKxYALBYALRYALhYALxYAMBYAMRYAMhYAMxYANBYANRYANhYANxYAOBYAORYAOhYAOxYBPBYBPRYBPhYBPxYBQBYBQRYBQhYBQxYBRBYBRRYBRhYBRxYBSBYBSRYBShYBSxYBTBYBTRYBThYBTxYBUBYBURYBUhYBUxYBVBYBVRYBVhYBVxYBWBYBWRYBWhYBWxYBXBYBXRYBXhYBXxYBYBYBYRYBYhYBYxYBBRcABhcABxcACBcACRcAChcACxcADBcADRcADhcADxcAEBcAERcAEhcAExcAFBcAFRcAFhcAFxcAGBcAGRcAGhcAGxcAHBcAHRcAHhcAHxcAIBcAIRcAIhcAIxcAJBcAJRcAJhcAJxcAKxcALBcALRcALhcALxcAMBcAMRcAMhcAMxcANBcANRcANhcANxcAOBcAORcAOhcAOxcBPBcBPRcBPhcBPxcBQBcBQRcBQhcBQxcBRBcBRRcBRhcBRxcBSBcBSRcBShcBSxcBTBcBTRcBThcBTxcBUBcBURcBUhcBUxcBVBcBVRcBVhcBVxcBWBcBWRcBWhcBWxcBXBcBXRcBXhcBXxcBYBcBYRcBYhcBYxcBZBcBBRgABhgABxgACBgACRgAChgACxgADBgADRgADhgADxgAEBgAERgAEhgAExgAFBgAFRgAFhgAFxgAGBgAGRgAGhgAGxgAHBgAHRgAHhgAHxgAIBgAIRgAIhgAIxgAJBgAJRgAJhgAJxgAKBgAKxgALBgALRgALhgALxgAMBgAMRgAMhgAMxgANBgANRgANhgANxgAOBgAORgAOhgAOxgBPBgBPRgBPhgBPxgBQBgBQRgBQhgBQxgBRBgBRRgBRhgBRxgBSBgBSRgBShgBSxgBTBgBTRgBThgBTxgBUBgBURgBUhgBUxgBVBgBVRgBVhgBVxgBWBgBWRgBWhgBWxgBXBgBXRgBXhgBXxgBYBgBYRgBYhgBYxgBZBgBBRkABhkABxkACBkACRkAChkACxkADBkADRkADhkADxkAEBkAERkAEhkAExkAFBkAFRkAFhkAFxkAGBkAGRkAGhkAGxkAHBkAHRkAHhkAHxkAIBkAIRkAIhkAIxkAJBkAJRkAJhkAJxkAKBkAKRkAKxkALBkALRkALhkALxkAMBkAMRkAMhkAMxkANBkANRkANhkANxkAOBkAORkAOhkAOxkBPBkBPRkBPhkBPxkBQBkBQRkBQhkBQxkBRBkBRRkCRhkCRxkCSBkCSRkDShkDSxkDTBkCTRkCThkCTxkCUBkCURkBUhkBUxkBVBkBVRkBVhkBVxkBWBkBWRkBWhkBWxkBXBkBXRkBXhkBXxkBYBkBYRkBYhkBYxkBZBkBBRoABhoABxoACBoACRoAChoACxoADBoADRoADhoADxoAEBoAERoAEhoAExoAFBoAFRoAFhoAFxoAGBoAGRoAGhoAGxoAHBoAHRoAHhoAHxoAIBoAIRoAIhoAIxoAJBoAJRoAJhoAJxoAKBoAKRoAKhoAKxoALBoALRoALhoALxoAMBoAMRoAMhoAMxoANBoANRoANhoANxoAOBoAORoAOhoAOxoBPBoBPRoBPhoBPxoBQBoBQRoBQhoCQxoCRBoCRRoCRhoCRxoDSBoDSRoDShoDSxoDTBoDTRoDThoCTxoCUBoCURoCUhoCUxoBVBoBVRoBVhoBVxoBWBoBWRoBWhoBWxoBXBoBXRoBXhoBXxoBYBoBYRoBYhoBYxoBZBoBZRoBBRsABhsABxsACBsACRsAChsACxsADBsADRsADhsADxsAEBsAERsAEhsAExsAFBsAFRsAFhsAFxsAGBsAGRsAGhsAGxsAHBsAHRsAHhsAHxsAIBsAIRsAIhsAIxsAJBsAJRsAJhsAJxsAKBsAKRsAKhsAKxsALBsALRsALhsALxsAMBsAMRsAMhsAMxsANBsANRsANhsANxsAOBsAORsAOhsAOxsBPBsBPRsBPhsBPxsBQBsCQRsCQhsCQxsCRBsCRRsCRhsDRxsDSBsDSRsDShsDSxsDTBsDTRsDThsDTxsDUBsCURsCUhsCUxsCVBsCVRsBVhsBVxsBWBsBWRsBWhsBWxsBXBsBXRsBXhsBXxsBYBsBYRsBYhsBYxsBZBsBZRsBBRwABhwABxwACBwACRwAChwACxwADBwADRwADhwADxwAEBwAERwAEhwAExwAFBwAFRwAFhwAFxwAGBwAGRwAGhwAGxwAHBwAHRwAHhwAHxwAIBwAIRwAIhwAIxwAJBwAJRwAJhwAJxwAKBwAKRwAKhwAKxwALBwALRwALhwALxwAMBwAMRwAMhwAMxwANBwANRwANhwANxwAOBwAORwAOhwAOxwBPBwBPRwBPhwBPxwCQBwCQRwCQhwCQxwCRBwCRRwDRhwDRxwDSBwDSRwDShwDSxwDTBwDTRwDThwDTxwDUBwCURwCUhwCUxwCVBwCVRwCVhwCVxwBWBwBWRwBWhwBWxwBXBwBXRwBXhwBXxwBYBwBYRwBYhwBYxwBZBwBZRwBBR0ABh0ABx0ACB0ACR0ACh0ACx0ADB0ADR0ADh0ADx0AEB0AER0AEh0AEx0AFB0AFR0AFh0AFx0AGB0AGR0AGh0AGx0AHB0AHR0AHh0AHx0AIB0AIR0AIh0AIx0AJB0AJR0AJh0AJx0AKB0AKR0AKh0AKx0ALB0ALR0ALh0ALx0AMB0AMR0AMh0AMx0ANB0ANR0ANh0ANx0AOB0AOR0AOh0AOx0BPB0BPR0CPh0CPx0CQB0CQR0CQh0CQx0CRB0CRR0DRh0DRx0DSB0DTR0DTh0DTx0DUB0DUR0CUh0CUx0CVB0CVR0CVh0CVx0CWB0BWR0BWh0BWx0BXB0BXR0BXh0BXx0BYB0BYR0BYh0BYx0BZB0BZR0BBR4ABh4ABx4ACB4ACR4ACh4ACx4ADB4ADR4ADh4ADx4AEB4AER4AEh4AEx4AFB4AFR4AFh4AFx4AGB4AGR4AGh4AGx4AHB4AHR4AHh4AHx4AIB4AIR4AIh4AIx4AJB4AJR4AJh4AJx4AKB4AKR4AKh4AKx4ALB4ALR4ALh4ALx4AMB4AMR4AMh4AMx4ANB4ANR4ANh4ANx4AOB4AOR4AOh4AOx4BPB4CPR4CPh4CPx4CQB4CQR4CQh4CQx4CRB4CRR4DRh4DRx4DTh4DTx4DUB4DUR4CUh4CUx4CVB4CVR4CVh4CVx4CWB4CWR4BWh4BWx4BXB4BXR4BXh4BXx4BYB4BYR4BYh4BYx4BZB4BZR4BBR8ABh8ABx8ACB8ACR8ACh8ACx8ADB8ADR8ADh8ADx8AEB8AER8AEh8AEx8AFB8AFR8AFh8AFx8AGB8AGR8AGh8AGx8AHB8AHR8AHh8AHx8AIB8AIR8AIh8AIx8AJB8AJR8AJh8AJx8AKB8AKR8AKh8AKx8ALB8ALR8ALh8ALx8AMB8AMR8AMh8AMx8ANB8ANR8ANh8ANx8AOB8AOR8AOh8AOx8BPB8CPR8CPh8CPx8CQB8CQR8CQh8CQx8CRB8CRR8DRh8DRx8DTh8DTx8DUB8DUR8CUh8CUx8CVB8CVR8CVh8CVx8CWB8CWR8CWh8BWx8BXB8BXR8BXh8BXx8BYB8BYR8BYh8BYx8BZB8BZR8BBSAABiAAByAACCAACSAACiAACyAADCAADSAADiAADyAAECAAESAAEiAAEyAAFCAAFSAAFiAAFyAAGCAAGSAAGyAAHCAAHSAAHiAAHyAAICAAISAAIiAAIyAAJCAAJSAAJiAAJyAAKCAAKSAAKiAAKyAALCAALSAALiAALyAAMCAAMSAAMiAAMyAANCAANSAANiAANyAAOCAAOSAAOiAAOyABPCABPSACPiACPyACQCACQSACQiACQyACRCACRSADRiADRyADTiADTyADUCADUSACUiACUyACVCACVSACViACVyACWCACWSABWiABWyABXCABXSABXiABXyABYCABYSABYiABYyABZCABZSABZiABBSEABiEAByEACCEACSEACiEACyEADCEADSEADiEADyEAECEAESEAEiEAEyEAFCEAFSEAFiEAFyEAGCEAGSEAGyEAHCEAHSEAHiEAHyEAICEAISEAIiEAIyEAJCEAJSEAJiEAJyEAKCEAKSEAKiEAKyEALCEALSEALiEALyEAMCEAMSEAMiEAMyEANCEANSEANiEANyEAOCEAOSEAOiEAOyEBPCEBPSEBPiECPyECQCECQSECQiECQyECRCECRSEDRiEDRyEDSCEDTSEDTiEDTyEDUCEDUSECUiECUyECVCECVSECViECVyECWCEBWSEBWiEBWyEBXCEBXSEBXiEBXyEBYCEBYSEBYiEBYyEBZCEBZSEBZiEBBSIABiIAByIACCIACSIACiIACyIADCIADSIADiIADyIAECIAESIAEiIAEyIAFCIAFSIAFiIAFyIAGCIAGSIAHCIAHSIAHiIAHyIAICIAISIAIiIAIyIAJCIAJSIAJiIAJyIAKCIAKSIAKiIAKyIALCIALSIALiIALyIAMCIAMSIAMiIAMyIANCIANSIANiIANyIAOCIAOSIAOiIAOyIBPCIBPSIBPiIBPyICQCICQSICQiICQyICRCICRSIDRiIDRyIDSCIDSSIDSiIDSyIDTCIDTSIDTiIDTyIDUCICUSICUiICUyICVCICVSICViIBVyIBWCIBWSIBWiIBWyIBXCIBXSIBXiIBXyIBYCIBYSIBYiIBYyIBZCIBZSIBZiIBBSMABiMAByMACCMACSMACiMACyMADCMADSMADiMADyMAECMAESMAEiMAEyMAFCMAFSMAFiMAFyMAGCMAGSMAHCMAHSMAHiMAHyMAICMAISMAIiMAIyMAJCMAJSMAJiMAJyMAKCMAKSMAKiMAKyMALCMALSMALiMALyMAMCMAMSMAMiMAMyMANCMANSMANiMANyMAOCMAOSMAOiMAOyMBPCMBPSMBPiMBPyMBQCMBQSMCQiMCQyMCRCMCRSMCRiMDRyMDSCMDSSMDSiMDSyMDTCMDTSMDTiMDTyMDUCMCUSMCUiMCUyMCVCMCVSMBViMBVyMBWCMBWSMBWiMBWyMBXCMBXSMBXiMBXyMBYCMBYSMBYiMBYyMBZCMBZSMBZiMBBSQABiQAByQACCQACSQACiQACyQADCQADSQADiQADyQAECQAESQAEiQAEyQAFCQAFSQAFiQAFyQAGCQAGSQAHSQAHiQAHyQAICQAISQAIiQAIyQAJCQAJSQAJiQAJyQAKCQAKSQAKiQAKyQALCQALSQALiQALyQAMCQAMSQAMiQAMyQANCQANSQANiQANyQAOCQAOSQAOiQAOyQBPCQBPSQBPiQBPyQBQCQBQSQBQiQBQyQCRCQCRSQCRiQCRyQDSCQDSSQDSiQDSyQDTCQDTSQDTiQCTyQCUCQCUSQCUiQCUyQBVCQBVSQBViQBVyQBWCQBWSQBWiQBWyQBXCQBXSQBXiQBXyQBYCQBYSQBYiQBYyQBZCQBZSQBBSUABiUAByUACCUACSUACiUACyUADCUADSUADiUADyUAECUAESUAEiUAEyUAFCUAFSUAFiUAFyUAGCUAGSUAHiUAHyUAICUAISUAIiUAIyUAJCUAJSUAJiUAJyUAKCUAKSUAKiUAKyUALCUALSUALiUALyUAMCUAMSUAMiUAMyUANCUANSUANiUANyUAOCUAOSUAOiUAOyUBPCUBPSUBPiUBPyUBQCUBQSUBQiUBQyUBRCUBRSUBRiUCRyUCSCUCSSUDSiUDSyUDTCUCTSUCTiUCTyUBUCUBUSUBUiUBUyUBVCUBVSUBViUBVyUBWCUBWSUBWiUBWyUBXCUBXSUBXiUBXyUBYCUBYSUBYiUBYyUBZCUBZSUBBSYABiYAByYACCYACSYACiYACyYADCYADSYADiYADyYAECYAESYAEiYAEyYAFCYAFSYAFiYAFyYAGCYAGSYAHiYAHyYAICYAISYAIiYAIyYAJCYAJSYAJiYAJyYAKCYAKSYAKiYAKyYALCYALSYALiYALyYAMCYAMSYAMiYAMyYANCYANSYANiYANyYAOCYAOSYAOiYAOyYBPCYBPSYBPiYBPyYBQCYBQSYBQiYBQyYBRCYBRSYBRiYBRyYBSCYBSSYBSiYBSyYBTCYBTSYBTiYBTyYBUCYBUSYBUiYBUyYBVCYBVSYBViYBVyYBWCYBWSYBWiYBWyYBXCYBXSYBXiYBXyYBYCYBYSYBYiYBYyYBZCYBZSYBBScABicABycACCcACScACicACycADCcADScADicADycAECcAEScAEicAEycAFCcAFScAFicAFycAGCcAGScAHycAICcAIScAIicAIycAJCcAJScAJicAJycAKCcAKScAKicAKycALCcALScALicALycAMCcAMScAMicAMycANCcANScANicANycAOCcAOScAOicAOycBPCcBPScBPicBPycBQCcBQScBQicBQycBRCcBRScBRicBRycBSCcBSScBSicBSycBTCcBTScBTicBTycBUCcBUScBUicBUycBVCcBVScBVicBVycBWCcBWScBWicBWycBXCcBXScBXicBXycBYCcBYScBYicBYycBZCcBZScBBSgABigABygACCgACSgACigACygADCgADSgADigADygAECgAESgAEigAEygAFCgAFSgAFigAFygAGCgAGSgAICgAISgAIigAIygAJCgAJSgAJigAJygAKCgAKSgAKigAKygALCgALSgALigALygAMCgAMSgAMigAMygANCgANSgANigANygAOCgAOSgAOigAOygBPCgBPSgBPigBPygBQCgBQSgBQigBQygBRCgBRSgBRigBRygBSCgBSSgBSigBSygBTCgBTSgBTigBTygBUCgBUSgBUigBUygBVCgBVSgBVigBVygBWCgBWSgBWigBWygBXCgBXSgBXigBXygBYCgBYSgBYigBYygBZCgBZSgBBSkABikABykACCkACSkACikACykADCkADSkADikADykAECkAESkAEikAEykAFCkAFSkAFikAFykAGCkAGSkAICkAISkAIikAIykAJCkAJSkAJikAJykAKCkAKSkAKikAKykALCkALSkALikALykAMCkAMSkAMikAMykANCkANSkANikANykAOCkAOSkAOikAOykBPCkBPSkBPikBPykBQCkBQSkBQikBQykBRCkBRSkBRikBRykBSCkBSSkBSikBSykBTCkBTSkBTikBTykBUCkBUSkBUikBUykBVCkBVSkBVikBVykBWCkBWSkBWikBWykBXCkBXSkBXikBXykBYCkBYSkBYikBYykBZCkBBSoABioAByoACCoACSoACioACyoADCoADSoADioADyoAECoAESoAEioAEyoAFCoAFSoAFioAFyoAGCoAGSoAISoAIioAIyoAJCoAJSoAJioAJyoAKCoAKSoAKioAKyoALCoALSoALioALyoAMCoAMSoAMioAMyoANCoANSoANioANyoAOCoAOSoAOioAOyoBPCoBPSoBPioBPyoBQCoBQSoBQioBQyoBRCoBRSoBRioBRyoBSCoBSSoBSioBSyoBTCoBTSoBTioBTyoBUCoBUSoBUioBUyoBVCoBVSoBVioBVyoBWCoBWSoBWioBWyoBXCoBXSoBXioBXyoBYCoBYSoBYioBYyoBZCoBBSsABisABysACCsACSsACisACysADCsADSsADisADysAECsAESsAEisAEysAFCsAFSsAFisAFysAGCsAGSsAIisAIysAJCsAJSsAJisAJysAKCsAKSsAKisAKysALCsALSsALisALysAMCsAMSsAMisAMysANCsANSsANisANysAOCsAOSsAOisAOysBPCsBPSsBPisBPysBQCsBQSsBQisBQysBRCsBRSsBRisBRysBSCsBSSsBSisBSysBTCsBTSsBTisBTysBUCsBUSsBUisBUysBVCsBVSsBVisBVysBWCsBWSsBWisBWysBXCsBXSsBXisBXysBYCsBYSsBYisBYysBZCsBBSwABiwABywACCwACSwACiwACywADCwADSwADiwADywAECwAESwAEiwAEywAFCwAFSwAFiwAFywAGCwAGSwAIiwAIywAJCwAJSwAJiwAJywAKCwAKSwAKiwAKywALCwALSwALiwALywAMCwAMSwAMiwAMywANCwANSwANiwANywAOCwAOSwAOiwAOywBPCwBPSwBPiwBPywBQCwBQSwBQiwBQywBRCwBRSwBRiwBRywBSCwBSSwBSiwBSywBTCwBTSwBTiwBTywBUCwBUSwBUiwBUywBVCwBVSwBViwBVywBWCwBWSwBWiwBWywBXCwBXSwBXiwBXywBYCwBYSwBYiwBYywBBS0ABi0ABy0ACC0ACS0ACi0ACy0ADC0ADS0ADi0ADy0AEC0AES0AEi0AEy0AFC0AFS0AFi0AFy0AGC0AGS0AIy0AJC0AJS0AJi0AJy0AKC0AKS0AKi0AKy0ALC0ALS0ALi0ALy0AMC0AMS0AMi0AMy0ANC0ANS0ANi0ANy0AOC0AOS0AOi0AOy0BPC0BPy0BQC0BQS0BQi0BQy0BRC0BRS0BRi0BRy0BSC0BSS0BSi0BSy0BTC0BTS0BTi0BTy0BUC0BUS0BUi0BUy0BVC0BVS0BVi0BVy0BWC0BWS0BWi0BWy0BXC0BXS0BXi0BXy0BYC0BYS0BYi0BYy0BBS4ABi4ABy4ACC4ACS4ACi4ACy4ADC4ADS4ADi4ADy4AEC4AES4AEi4AEy4AFC4AFS4AFi4AFy4AGC4AGS4AJC4AJS4AJi4AJy4AKC4AKS4AKi4AKy4ALC4ALS4ALi4ALy4AMC4AMS4AMi4AMy4ANC4ANS4ANi4ANy4AOC4AOS4AOi4AOy4BPC4BQC4BQS4BQi4BQy4BRC4BRS4BRi4BRy4BSC4BSS4BSi4BSy4BTC4BTS4BTi4BTy4BUC4BUS4BUi4BUy4BVC4BVS4BVi4BVy4BWC4BWS4BWi4BWy4BXC4BXS4BXi4BXy4BYC4BYS4BYi4BBS8ABi8ABy8ACC8ACS8ACi8ACy8ADC8ADS8ADi8ADy8AEC8AES8AEi8AEy8AFC8AFS8AFi8AFy8AGC8AGS8AJC8AJS8AJi8AJy8AKC8AKS8AKi8AKy8ALC8ALS8ALi8ALy8AMC8AMS8AMi8AMy8ANC8ANS8ANi8ANy8AOC8AOS8AOi8AOy8BPC8BQC8BQS8BQi8BQy8BRC8BRS8BRi8BRy8BSC8BSS8BSi8BSy8BTC8BTS8BTi8BTy8BUC8BUS8BUi8BUy8BVC8BVS8BVi8BVy8BWC8BWS8BWi8BWy8BXC8BXS8BXi8BXy8BYC8BYS8BYi8BBTAABjAABzAACDAACTAACjAACzAADDAADTAADjAADzAAEDAAETAAEjAAEzAAFDAAFTAAFjAAFzAAGDAAGTAAJTAAJjAAJzAAKDAAKTAAKjAAKzAALDAALTAALjAALzAAMDAAMTAAMjAAMzAANDAANTAANjAANzAAODAAOTAAOjAAOzABPDABQDABQTABQjABQzABRDABRTABRjABRzABSDABSTABSjABSzABTDABTTABTjABTzABUDABUTABUjABUzABVDABVTABVjABVzABWDABWTABWjABWzABXDABXTABXjABXzABYDABYTABBTEABjEABzEACDEACTEACjEACzEADDEADTEADjEADzEAEDEAETEAEjEAEzEAFDEAFTEAFjEAFzEAGDEAGTEAJjEAJzEAKDEAKTEAKjEAKzEALDEALTEALjEALzEAMDEAMTEAMjEAMzEANDEANTEANjEANzEAODEAOTEAOjEAOzEBPDEBQDEBQTEBQjEBQzEBRDEBRTEBRjEBRzEBSDEBSTEBSjEBSzEBTDEBTTEBTjEBTzEBUDEBUTEBUjEBUzEBVDEBVTEBVjEBVzEBWDEBWTEBWjEBWzEBXDEBXTEBXjEBXzEBYDEBYTEBBTIABjIABzIACDIACTIACjIACzIADDIADTIADjIADzIAEDIAETIAEjIAEzIAFDIAFTIAFjIAFzIAGDIAGTIAJjIAJzIAKDIAKTIAKjIAKzIALDIALTIALjIALzIAMDIAMTIAMjIAMzIANDIANTIANjIANzIAODIAOTIAOjIAOzIBPDIBQDIBQTIBQjIBQzIBRDIBRTIBRjIBRzIBSDIBSTIBSjIBSzIBTDIBTTIBTjIBTzIBUDIBUTIBUjIBUzIBVDIBVTIBVjIBVzIBWDIBWTIBWjIBWzIBXDIBXTIBXjIBXzIBYDIBBTMABjMABzMACDMACTMACjMACzMADDMADTMADjMADzMAEDMAETMAEjMAEzMAFDMAFTMAFjMAFzMAGDMAGTMAJzMAKDMAKTMAKjMAKzMALDMALTMALjMALzMAMDMAMTMAMjMAMzMANDMANTMANjMANzMAODMAOTMAOjMAOzMBPDMBQDMBQTMBQjMBQzMBRDMBRTMBRjMBRzMBSDMBSTMBSjMBSzMBTDMBTTMBTjMBTzMBUDMBUTMBUjMBUzMBVDMBVTMBVjMBVzMBWDMBWTMBWjMBWzMBXDMBXTMBXjMBXzMBBTQABjQABzQACDQACTQACjQACzQADDQADTQADjQADzQAEDQAETQAEjQAEzQAFDQAFTQAFjQAFzQAGDQAGTQAKDQAKTQAKjQAKzQALDQALTQALjQALzQAMDQAMTQAMjQAMzQANDQANTQANjQANzQAODQAOTQAOjQAOzQBPDQBQDQBQTQBQjQBQzQBRDQBRTQBRjQBRzQBSDQBSTQBSjQBSzQBTDQBTTQBTjQBTzQBUDQBUTQBUjQBUzQBVDQBVTQBVjQBVzQBWDQBWTQBWjQBWzQBXDQBXTQBXjQBBTUABjUABzUACDUACTUACjUACzUADDUADTUADjUADzUAEDUAETUAEjUAEzUAFDUAFTUAFjUAFzUAGDUAGTUAKDUAKTUAKjUAKzUALDUALTUALjUALzUAMDUAMTUAMjUAMzUANDUANTUANjUANzUAODUAOTUAOjUAOzUBPDUBQDUBQTUBQjUBQzUBRDUBRTUBRjUBRzUBSDUBSTUBSjUBSzUBTDUBTTUBTjUBTzUBUDUBUTUBUjUBUzUBVDUBVTUBVjUBVzUBWDUBWTUBWjUBWzUBXDUBXTUBBTYABjYABzYACDYACTYACjYACzYADDYADTYADjYADzYAEDYAETYAEjYAEzYAFDYAFTYAFjYAFzYAGDYAGTYAKTYAKjYAKzYALDYALTYALjYALzYAMDYAMTYAMjYAMzYANDYANTYANjYANzYAODYAOTYAOjYAOzYBPDYBQDYBQTYBQjYBQzYBRDYBRTYBRjYBRzYBSDYBSTYBSjYBSzYBTDYBTTYBTjYBTzYBUDYBUTYBUjYBUzYBVDYBVTYBVjYBVzYBWDYBWTYBWjYBWzYBXDYBBTcABjcABzcACDcACTcACjcACzcADDcADTcADjcADzcAEDcAETcAEjcAEzcAFDcAFTcAFjcAFzcAGDcAGTcAKjcAKzcALDcALTcALjcALzcAMDcAMTcAMjcAMzcANDcANTcANjcANzcAODcAOTcAOjcAOzcBPDcBQDcBQTcBQjcBQzcBRDcBRTcBRjcBRzcBSDcBSTcBSjcBSzcBTDcBTTcBTjcBTzcBUDcBUTcBUjcBUzcBVDcBVTcBVjcBVzcBWDcBWTcBWjcBWzcBBTgABjgABzgACDgACTgACjgACzgADDgADTgADjgADzgAEDgAETgAEjgAEzgAFDgAFTgAFjgAFzgAGDgAGTgAKjgAKzgALDgALTgALjgALzgAMDgAMTgAMjgAMzgANDgANTgANjgANzgAODgAOTgAOjgAOzgBPDgBQDgBQTgBQjgBQzgBRDgBRTgBRjgBRzgBSDgBSTgBSjgBSzgBTDgBTTgBTjgBTzgBUDgBUTgBUjgBUzgBVDgBVTgBVjgBVzgBWDgBWTgBBTkABjkABzkACDkACTkACjkACzkADDkADTkADjkADzkAEDkAETkAEjkAEzkAFDkAFTkAFjkAFzkAGDkAGTkAKzkALDkALTkALjkALzkAMDkAMTkAMjkAMzkANDkANTkANjkANzkAODkAOTkAOjkAOzkBPDkBQDkBQTkBQjkBQzkBRDkBRTkBRjkBRzkBSDkBSTkBSjkBSzkBTDkBTTkBTjkBTzkBUDkBUTkBUjkBUzkBVDkBVTkBVjkBVzkBWDkBBToABjoABzoACDoACToACjoACzoADDoADToADjoADzoAEDoAEToAEjoAEzoAFDoAFToAFjoAFzoAGDoAGToALDoALToALjoALzoAMDoAMToAMjoAMzoANDoANToANjoANzoAODoAOToAOjoAOzoBPDoBQDoBQToBQjoBQzoBRDoBRToBRjoBRzoBSDoBSToBSjoBSzoBTDoBTToBTjoBTzoBUDoBUToBUjoBUzoBVDoBVToBVjoBBTsABjsABzsACDsACTsACjsACzsADDsADTsADjsADzsAEDsAETsAEjsAEzsAFDsAFTsAFjsAFzsAGDsAGTsALDsALTsALjsALzsAMDsAMTsAMjsAMzsANDsANTsANjsANzsAODsAOTsAOjsAOzsBPDsBQDsBQTsBQjsBQzsBRDsBRTsBRjsBRzsBSDsBSTsBSjsBSzsBTDsBTTsBTjsBTzsBUDsBUTsBUjsBUzsBBjwABzwACDwACTwACjwACzwADDwADTwADjwADzwAEDwAETwAEjwAEzwAFDwAFTwAFjwAFzwAGDwALTwALjwALzwAMDwAMTwAMjwAMzwANDwANTwANjwANzwAODwAOTwAOjwAOzwBQDwBQTwBQjwBQzwBRDwBRTwBRjwBRzwBSDwBSTwBSjwBSzwBTDwBTTwBTjwB');
 const mark=Array.from({length:mask.length/3},(_,i)=>({
  x:(3*mask.charCodeAt(3*i)-160)/320,y:(3*mask.charCodeAt(3*i+1)-96)/320,
  color:[frost,[1,.385,.035],[1,.95,.87],[.12,.58,1]][mask.charCodeAt(3*i+2)],
  a:random()*turn,drift:random(),z:random(),delay:random()*.16
 }));
 let width=1,height=1,cx=0,cy=0,unit=1,ratio=1,portrait=false;
 let tickId=0,clock=0,previousTime=0,burstAt=-5000,sign=1,style=0;
 let xGoal=0,yGoal=0,mx=0,my=0,posterWidth=0,posterHeight=0;
 let oldTone=blue,newTone=blue,ambient=blue;
 let disabled=reduced.matches;
 try{disabled=disabled||localStorage.getItem('snd-effects')==='off'}catch{}
 const points=new Float32Array(7*12500);
 let head=0,paint,low=false;
 function point(x,y,r,color,b){
  if(b<.005||x< -40||y< -40||x>width+40||y>height+40||head>=points.length)return;
  points[head++]=x;points[head++]=y;points[head++]=r;
  points[head++]=color[0];points[head++]=color[1];points[head++]=color[2];points[head++]=b;
 }
 function webgl(gl){
  const prog=gl.createProgram();
  function add(type,source){
   const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(prog,s);gl.deleteShader(s);
  }
  add(gl.VERTEX_SHADER,`#version 300 es
   layout(location=0) in vec3 pos;
   layout(location=1) in vec4 colour;
   uniform vec3 viewport;
   out vec4 light;
   void main(){
    vec2 p=pos.xy/viewport.xy*2.0-1.0;
    gl_Position=vec4(p.x,-p.y,0.,1.);
    gl_PointSize=max(2.,pos.z*viewport.z*9.);
    light=colour;
   }`);
  add(gl.FRAGMENT_SHADER,`#version 300 es
   precision mediump float;
   in vec4 light;
   out vec4 pixel;
   void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float rr=dot(p,p);
    float core=exp(-rr*49.);
    float halo=.235*exp(-rr*6.);
    float b=light.a*(1.-smoothstep(.49,1.,rr));
    pixel=vec4((light.rgb*(core+halo)+.1*core*core)*b,(core+halo)*b);
   }`);
  gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('WebGL program failed');
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,points.byteLength,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);
  gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,12);
  const vp=gl.getUniformLocation(prog,'viewport');
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,0);
  return ()=>{
   gl.viewport(0,0,layer.width,layer.height);gl.clear(gl.COLOR_BUFFER_BIT);
   gl.uniform3f(vp,width,height,ratio);
   gl.bufferSubData(gl.ARRAY_BUFFER,0,points,0,head);gl.drawArrays(gl.POINTS,0,head/7);
  };
 }
 function fallback(){
  low=true;layer.hidden=true;
  const cache=new Map();
  return ()=>{
   for(let i=0;i<head;i+=7){
    const ink=[3,4,5].map(j=>Math.round(points[i+j]*7)*36).join(',');
    if(!cache.has(ink)){
     const s=document.createElement('canvas');s.width=s.height=32;
     const d=s.getContext('2d'),g=d.createRadialGradient(16,16,0,16,16,16);
     for(const [u,a] of [[0,1],[.16,.73],[.3,.17],[.6,.038],[1,0]])g.addColorStop(u,'rgba('+ink+','+a+')');
     d.fillStyle=g;d.fillRect(0,0,32,32);cache.set(ink,s);
    }
    const r=points[i+2]*4.45;ctx.globalAlpha=clamp(points[i+6]);ctx.drawImage(cache.get(ink),points[i]-r,points[i+1]-r,2*r,2*r);
   }
   ctx.globalAlpha=1;
  };
 }
 function prepare(){
  try{
   const gl=layer.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
   if(gl){paint=webgl(gl);layer.addEventListener('webglcontextlost',()=>{paint=fallback();wake()},{once:true});return}
  }catch{}
  paint=fallback();
 }
 function size(){
  if(!reader.open)return;
  const box=reader.getBoundingClientRect(),rect=frame.getBoundingClientRect();
  width=box.width;height=box.height;cx=rect.left+rect.width/2-box.left;cy=rect.top+rect.height/2-box.top;
  posterWidth=rect.width;posterHeight=rect.height;
  portrait=!!getComputedStyle(reader).getPropertyValue('--roof').trim();
  unit=Math.min(width,height);
  ratio=Math.min(devicePixelRatio||1,1.65,Math.sqrt(2150000/Math.max(1,width*height)));
  for(const c of [ribbon,layer]){
   const w=Math.round(width*ratio),h=Math.round(height*ratio);
   if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  }
  ctx.setTransform(ratio,0,0,ratio,0,0);
  wake();
 }
 function halo(x,y,r,ink,a){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,css(ink,a));g.addColorStop(.26,css(ink,a*.46));g.addColorStop(1,css(ink,0));
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
 }
 // Fold a ribbon through a slowly varying 3-D field. Between the hairlines
 // a second set of lights travels along the local tangent of the weave.
 function filaments(t,power,side,ink){
  const count=low?13:portrait?21:29;
  const samples=portrait?50:86;
  const w=portrait?height:width,h=portrait?width:height;
  const a=portrait?cy:cx,b=portrait?cx:cy;
  const offset=side*(portrait?posterHeight*.5:posterWidth*.5);
  const margin=(w-2*Math.abs(offset))*.5;
  const pos=(u,v)=>{
   const phase=t*.50+side*.78;
   const curl=sin(3.6*u+phase)*.26+sin(5.1*u-phase*.64)*.065;
   const helix=3.3*u+v*1.6+t*.36+side*1.9;
   const r=.13+u*.22;
   const z=sin(helix)*r;
   const cross=b+h*(side*(curl+v*.09+cos(helix)*r*.58)+my*.04+power*cos(u*6+v)*.11);
   const run=a+offset+side*(margin*(u+.11*z)+mx*unit*.029);
   return portrait?[cross,run]:[run,cross];
  };
  const mid=pos(.36,.03);
  halo(mid[0],mid[1],unit*.42,ink,.075+power*.13);
  for(let j=0;j<count;j++){
   const v=2*j/(count-1)-1;
   const alpha=(.04+.14*(1-v*v))*(portrait?.82:1)*(1+power*1.8);
   ctx.beginPath();
   for(let n=0;n<=samples;n++){
    const u=n/samples*1.85-.53,[x,y]=pos(u,v);
    if(n===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   ctx.lineWidth=j%9===2?1.4:.69;ctx.strokeStyle=css(ink,alpha);ctx.stroke();
   for(let n=0;n<(low?2:5);n++){
    const u=((n*.218+t*(.048+.009*cos(j))+j*.383)%1)*1.23-.16;
    const [x,y]=pos(u,v);
    point(x,y,(n===2?2.1:1.05)*(1+power*.53),ink,(.28+.22*sin(j+t*1.3+n))*(1+power));
   }
  }
 }
 function stars(t,power){
  const n=low?96:portrait?150:300;
  for(let j=0;j<n;j++){
   const p=particles[j],f=(p.r+t*p.speed*.009)%1;
   const x=f*width+(mx*unit*.038)*p.z,y=height*(.085+p.z*.83)+sin(t*.21+p.a)*12+my*15*p.z;
   if(!power&&Math.abs(x-cx)<posterWidth*.49&&Math.abs(y-cy)<posterHeight*.49)continue;
   point(x,y,p.size, j%5?ambient:gold, (.17+.16*cos(t*p.speed+p.a))*(1+power*2));
  }
 }
 function iris(t,life,opener){
  const boost=sin(life*pi)**2,fade=smooth((1-life)*3)*smooth(life*5);
  const size=unit*(opener?.37:.14+.67*life);
  if(fade<.004)return;
  const tilt=opener?.17:sin(life*pi)*.85;
  const a=sign*(life*.9+t*.09);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(portrait?pi*.5-tilt:tilt);
  for(let i=0;i<9;i++){
   const r=size*(.72+i*.066+sin(t+i)*.012);
   const angle=a*(i%2?-1:1)+i*1.73;
   ctx.beginPath();ctx.ellipse(0,0,r*(1.32+.18*cos(life*pi)),r*.82,0,angle,angle+pi*(.48+.24*cos(i)));
   ctx.lineWidth=i%3===0?1.6:.68;ctx.strokeStyle=css(i%3===0?gold:ambient,fade*.64);ctx.stroke();
  }
  ctx.restore();
  const total=low?155:portrait?325:590;
  for(let i=0;i<total;i++){
   const p=particles[i],angle=p.a+a*(1.1+p.z*.7);
   const r=size*(.64+.42*p.r+boost*.21*sin(angle*4+t*2));
   const x=1.45*r*cos(angle),y=.84*r*sin(angle);
   const rot=portrait?pi*.5-tilt:tilt;
   point(cx+x*cos(rot)-y*sin(rot),cy+y*cos(rot)+x*sin(rot),p.size*(1+boost*.5),i%4===0?gold:ambient,p.z*fade);
  }
 }
 function tunnel(t,power,progress){
  const total=low?175:portrait?330:640;
  const reach=Math.hypot(width,height)*.5;
  const roll=style===1?1.4:style===2?-.82:.32;
  const sx=portrait?0:(progress-.5)*sign*unit*.4,sy=portrait?-(progress-.5)*sign*unit*.28:0;
  ctx.lineCap='round';
  for(let i=0;i<total;i++){
   const p=particles[i],depth=(p.z+progress*(.67+.075*p.speed))%1,dist=depth**2;
   const a=p.a+sign*roll*(dist+progress)*(.47+.6*p.r);
   const radial=(.045+dist)*reach,stretch=power*dist*reach*(.08+p.r*.19);
   const x=cx+sx+cos(a)*radial,y=cy+sy+sin(a)*radial;
   const b=power*(.2+.8*p.r)*smooth((1-depth)*7);
   const color=i%7===0?frost:i%3?ambient:gold;
   if(b<.02)continue;
   const head=a+roll*.12*sign;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-cos(head)*stretch,y-sin(head)*stretch);
   ctx.strokeStyle=css(color,b*.64);ctx.lineWidth=.45+1.8*p.r*depth;ctx.stroke();
   point(x,y,1.5+depth*2.4,color,b);
  }
  halo(cx+sx,cy+sy,unit*.61,ambient,.32*power);
 }
 // Draw the incoming story's illustration in the space between full sheets.
 // The unit square is centred on the visible reading area, even in portrait.
 function interlude(progress){
  const t=progress, k=sign, energy=smooth((t-.015)/.29)*(1-smooth((t-.50)/.46));
  if(energy<.002)return;
  const U=Math.min(unit*.9,posterHeight*1.02)/600;
  const now=(t-.4)*k, mint=[.13,1,.74],violet=[.68,.4,1],rose=[1,.24,.45];
  const dot=(x,y,r,ink,strength=1)=>point(cx+x*U,cy+y*U,Math.max(.76,r*U),ink,energy*strength);
  const path=(ink,opacity,size,draw,fill=false)=>{
   ctx.beginPath();draw(ctx);ctx.strokeStyle=css(ink,opacity);ctx.lineWidth=size;
   if(fill){ctx.fillStyle=css(ink,opacity);ctx.fill()}else ctx.stroke();
  };
  const ring=(x,y,r,ink,alpha=1,lw=1,start=0,arc=turn)=>{
   path(ink,alpha,lw,c=>c.arc(x,y,r,start,start+arc));
  };
  const beam=(ink,arr,lw=1,alpha=1)=>{
   path(ink,alpha,lw,c=>{for(const [i,p] of arr.entries())i?c.lineTo(...p):c.moveTo(...p)});
  };
  ctx.save();ctx.translate(cx,cy);ctx.scale(U,U);ctx.lineJoin='round';ctx.lineCap='round';ctx.globalAlpha=energy;
  const flare=(x,y,r,ink,strength=.55)=>halo(x,y,r,ink,strength);
  switch(style){
   case 0:{ // Health: a travelling signal inside a pulse of concentric waves.
    const pulse=(.5+.5*cos(23*now))**3;
    flare(0,0,350,mint,.24+pulse*.15);
    for(let j=0;j<6;j++)ring(0,0,86+((t*410+j*54)%324),mint,.36-j*.035,1.5);
    for(let i=0;i<450;i++){
     const a=i*turn/450,r=5.45+.55*pulse;
     const x=16*sin(a)**3*r,y=-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*r-12;
     dot(x,y,1.5+i%3*.4,i%6===0?frost:rose,.75);
    }
    const q=now*690;
    const ecg=[[-1550,0],[-111,0],[-85,-14],[-69,0],[-32,0],[-22,24],[-4,-101],[15,62],[33,-12],[51,0],[82,0],[104,-18],[124,0],[1550,0]].map(([x,y])=>[x+q,y]);
    beam(mint,ecg,16,.09);beam(mint,ecg,6,.45);beam(frost,ecg,1.7,.95);
    dot(q-4,-101,9,frost);break;
   }
   case 1:{ // Pension portal: stacked orbital rings, tilted in depth.
    flare(0,0,390,violet,.44);
    for(let j=0;j<12;j++){
     const r=44+j*22,flip=sin(now*3+j*.28),spin=now*2+j*.45;
     ctx.save();ctx.rotate(spin);ctx.scale(1,.36+.6*Math.abs(flip));
     ring(0,0,r,j%3?blue:violet,.55,1.4);ring(0,0,r,j%4?frost:gold,.9,3.2,now*6+j,1.12);
     ctx.restore();
     for(let a=0;a<46;a++){
      const u=turn*a/46+j+now*6,x=r*cos(u),y=r*sin(u)*(.36+.6*Math.abs(flip));
      dot(cos(spin)*x-sin(spin)*y,sin(spin)*x+cos(spin)*y,a%9?1.6:4.8,j%3?blue:fire,.8);
     }
    }
    flare(0,0,106,frost,.85);break;
   }
   case 2:{ // Digital services: two banks of optical circuit traces.
    flare(0,0,315,blue,.24);
    for(const side of [-1,1])for(let j=-12;j<=12;j++){
     const sy=j*7,y=j*19,edge=135+Math.abs(j)*6;
     const route=[[side*88,sy],[side*edge,sy],[side*(edge+Math.abs(y-sy)),y],[side*1250,y]];
     beam(blue,route,1,.64);
     for(let m=0;m<4;m++){
      const d=((t*1.3+(j+12)*.061+m*.25)%1)**2*740, x=88+d;
      const yy=sy+Math.sign(j)*Math.min(Math.abs(y-sy),Math.max(0,x-edge));
      dot(x*side,yy,3.3,m===1?gold:frost,.82);
     }
    }
    for(let j=0;j<7;j++){
     const r=38+j*8;
     path(j===6?frost:blue,.68,1.8,c=>c.rect(-r,-r,2*r,2*r));
    }
    const angle=t*turn;
    for(let i=0;i<9;i++)for(let j=0;j<9;j++)dot((i-4)*7,(j-4)*7,2.3,mint,.5+.5*cos(angle*2+i+j));
    break;
   }
   case 3:{ // Chess: travelling checkerboard with an illuminated knight.
    const tile=55;
    flare(0,0,320,gold,.32);
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
     const lift=16*cos((i+j)*.76-12*now);
     const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1],[i,j]].map(([a,b])=>{
      const h=(b-4)*tile,scale=1/(1-h/820);
      return [(a-4)*tile*scale+k*now*115,38+scale*.62*h+lift];
     });
     const ink=(i+j)%2?fire:blue;
     path(ink,(i+j)%2?.22:.08,1,c=>corners.forEach(([x,y])=>c.lineTo(x,y)),true);
     beam(ink,corners,.8,.54);dot(...corners[0],2,ink);
    }
    ctx.save();ctx.translate(now*75,-32-26*sin(t*pi));ctx.scale(k*1.14,1.14);
    const knight=new Path2D('M-64 70 Q-56 35 -25 14 Q6 -6 8 -28 L-33 -6 Q-56 4 -65 -17 L-70 -28 L-27 -77 L-29 -104 L-7 -87 L16 -100 L14 -80 Q76 -52 61 70 Z M-70 75 H66 L77 91 H-78 Z');
    ctx.globalCompositeOperation='source-over';ctx.fillStyle='#102039';ctx.fill(knight);
    ctx.shadowColor='#ffb044';ctx.shadowBlur=12;ctx.strokeStyle='#ffdf99';ctx.lineWidth=3;ctx.stroke(knight);
    ring(-18,-56,4,fire,1,4);beam(gold,[[13,-69],[38,-43],[42,-17],[33,12],[11,44]],3,.87);
    ctx.restore();break;
   }
   case 4:{ // Athletics: curved running lanes carrying a wave of sparks.
    const bend=(x,j)=>j*19+54*sin(.006*x+j*.055+now*4)-.00034*x*x;
    for(let j=-6;j<=6;j++){
     const ink=[rose,gold,fire,frost,blue,mint][(j+6)%6];
     path(ink,.54,1.8,c=>{for(let x=-1100;x<=1100;x+=9)c.lineTo(x,bend(x,j))});
     const runner=now*1270+95*sin(j*2.44);
     for(let n=0;n<42;n++){
      const x=runner-n*4*k;
      dot(x,bend(x,j)+8,4.3-n*.081,ink,(1-n/42)**1.7);
     }
     dot(runner,bend(runner,j)+8,5.4,frost);flare(runner,bend(runner,j)+8,38,ink,.45);
    }
    break;
   }
   case 5:{ // Training destinations: travelling paper aircraft and dotted routes.
    const route=u=>[k*(u-.5)*1060,96*sin(u*turn+1.04)-u*65+45];
    for(let q=0;q<4;q++){
     const y0=(q-1.5)*108;
     for(let i=0;i<100;i++){
      const [x,y]=route(i/100);dot(x,y+y0,1.5,q%2?fire:blue,.78);
     }
     const [x,y]=route(.2+q*.205);
     ring(x,y+y0,9,mint,.92,2);ring(x,y+y0,15+20*smooth(t),mint,.44,1.3);dot(x,y+y0,6,frost);
    }
    const u=clamp(now*1.45+.5),[x,y]=route(u),[x2,y2]=route(u+.002);
    flare(x,y,165,blue,.7);ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y2-y,x2-x));
    const wing=(ink,a)=>path(ink,.98,1,c=>a.forEach(([x,y])=>c.lineTo(x,y)),true);
    wing(frost,[[88,0],[-68,-55],[-37,-5]]);wing(blue,[[88,0],[-37,-5],[-54,24]]);
    wing(fire,[[88,0],[-23,10],[-60,62]]);ctx.restore();
    break;
   }
   case 6:{ // Transfers: counter-rotating paths trade places at the centre.
    for(let j=0;j<2;j++){
     const ink=j?gold:blue,spin=(j?-1:1)*now;
     for(let i=0;i<310;i++){
      const a=turn*i/310+spin*5+j*pi;
      const x=sin(a)*285,y=sin(2*a)*108+34*cos(a+j*pi);
      const pulse=(i%103)/103;
      dot(x,y,1.5+4.2*pulse**7,ink,.3+.7*pulse);
      if(i%103===102){flare(x,y,63,ink,.68);dot(x,y,6,frost)}
     }
    }
    ring(0,0,44,frost,.45,1.4);ring(0,0,59,mint,.7,2.5,t*9,pi*1.37);break;
   }
   case 7:{ // Promotions: luminous chevrons rising in formation.
    for(let j=0;j<15;j++){
     const v=((j/15+t*.94)%1),y=345-760*v,span=130+168*v;
     const ink=j%3===0?blue:fire,alpha=sin(v*pi)**2;
     const line=[[-span,y+span*.55],[0,y],[span,y+span*.55]];
     beam(ink,line,12,.065*alpha);beam(ink,line,1+j%3,alpha);
     dot(0,y,5,ink,alpha);
     for(let i=0;i<30;i++){
      const dx=((i/30+t*1.6)%1-.5)*2*span;
      dot(dx,y+Math.abs(dx)*.55,2.2,frost,alpha);
     }
    }
    flare(0,-30,275,gold,.38);break;
   }
   case 8:{ // Director list: a gold and sapphire finale.
    for(let i=0;i<particles.length;i++){
     const p=particles[i],j=i%5,q=clamp((t-.09-.055*j)/.65);
     if(!q)continue;
     const ink=[fire,blue,gold,frost,mint][j],speed=(1-Math.exp(-3.3*q))*(78+p.r*106);
     const a=p.a+sign*q*.21,px=(j-2)*114,py=cos(j*2)*82-32;
     for(let m=0;m<4;m++){
      const r=speed*(1-.047*m);
      dot(px+cos(a)*r,py+sin(a)*r+126*q*q,(3.3-.56*m)*p.speed,ink,(1-q*q)*(1-m*.205));
     }
    }
    flare(0,0,360,gold,.28);break;
   }
  }
  ctx.restore();
 }
 function emblem(age){
  const s=Math.min(width*.75,height*.53,540);
  const fade=smooth(age*5.5)*(1-smooth((age-1.12)/.4));
  const sweep=(age-.54)*1.8-.54;
  halo(cx,cy,s*.72,blue,.22*fade);
  for(let i=0;i<mark.length;i+=low?2:1){
   const p=mark[i],flight=1-smooth((age-p.delay)/.45),out=smooth((age-1.07-p.delay*.58)/.48);
   const angle=p.a+flight*2.64-out*1.18;
   const dist=flight*(.38+p.z*.6)+out*(.67+p.drift*.73);
   const dz=1+p.z*flight+.28*out;
   const pulse=Math.exp(-Math.abs(p.x-sweep)*15);
   const x=cx+s*(p.x+cos(angle)*dist)*dz;
   const y=cy+s*((p.y+sin(angle)*dist)*dz-.072);
   const lum=(.53+.28*p.drift+.42*pulse)*fade;
   point(x,y,Math.max(1.02,s*.0041)*(low?1.4:1)*(1+pulse*.64+flight*.85+out*p.z),p.color,lum);
  }
 }
 // The light particles and the poster reveal share a single playback clock.
 const introDuration=4140;
 let reveal=null,wordmark=null,awaitingVisibility=false;
 function showName(){
  const name=document.createElement('div');
  name.className='intro-name';
  name.setAttribute('aria-hidden','true');
  name.style.cssText='position:absolute;left:50%;top:50%;z-index:2;pointer-events:none;white-space:nowrap;text-align:center;font:600 min(8.7vw,6.15vh,63px)/1.1 Fraunces,Georgia,serif;color:#fff5e2;text-shadow:0 2px 7px #051329,0 0 24px #0a294a;opacity:0';
  const second=document.createElement('span');second.textContent='Dekha';
  second.style.color='#ffa657';name.append('News ',second);
  reader.querySelector('#stage').append(name);
  const held='translate(-50%,185%)';
  const pose=(offset,opacity,transform=held,letterSpacing='-.035em')=>({offset,opacity,transform,letterSpacing});
  const text=name.animate([
   pose(0,0,held,'.12em'),pose(.20,0,'translate(-50%,225%)','.12em'),
   pose(.37,1),pose(.61,1),pose(.71,0,'translate(-50%,170%)','.045em'),pose(1,0)
  ],{duration:introDuration,fill:'both'});
  wordmark={cancel(){text.cancel();name.remove()}};
 }

 function cancelIntro(){
  awaitingVisibility=false;
  if(reveal){reveal.cancel();reveal=null}
  if(wordmark){wordmark.cancel();wordmark=null}
 }
 function draw(now){
  tickId=0;
  if(!reader.open||document.hidden||disabled||reader.classList.contains('skiMode')||reader.classList.contains('enlarged')||document.querySelector('#panel').open)return;
  if(!paint)prepare();
  const age=reveal?(reveal.currentTime??0)*1.84/introDuration:Infinity;
  // Let the background motif crest as the outgoing sheet disappears.
  const phase=clamp((now-burstAt)/1600);
  const intro=age>=0&&age<1.54;
  const frameMS=phase<1||intro?15.5:low?63:portrait?48:39;
  if(now-previousTime<frameMS){wake();return}
  const delta=Math.min(.075,Math.max(0,(now-previousTime)*.001));clock+=delta;previousTime=now;
  mx+=.075*(xGoal-mx);my+=.075*(yGoal-my);
  head=0;ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';
  const pulse=phase<1?sin(pi*phase)**2:0;
  ambient=mix(oldTone,newTone,smooth(phase*1.5));
  stars(clock,pulse);
  const intensity=mix(blue,ambient,.64);
  filaments(clock,pulse,-1,mix(gold,fire,.21));
  filaments(clock,pulse,1,intensity);
  if(intro){
   iris(clock,age/1.54,true);emblem(age);
  }
  if(phase<1){
   if(style===1)tunnel(clock,pulse*.55,phase);
   interlude(Math.min(1,phase*1.31));
  }
  paint();wake();
 }
 function wake(){
  if(!tickId&&reader.open&&!disabled&&!document.hidden)tickId=requestAnimationFrame(now=>{
   try{draw(now)}catch{disabled=true;sync();toggle.hidden=true}
  });
 }
 function sync(){
  if(disabled){
   cancelIntro();cancelAnimationFrame(tickId);tickId=0;burstAt=-5000;
  }
  ribbon.hidden=disabled;layer.hidden=disabled||low;
  reader.classList.toggle('effects-off',disabled);
  reader.querySelector('.reader-brand').disabled=reduced.matches;
  const action=disabled?'Enable motion':'Pause motion';
  toggle.setAttribute('aria-label',action);toggle.title=action;
  toggle.setAttribute('aria-pressed',String(!disabled));
  wake();
 }
 function intro(){
  if(disabled||reduced.matches||!frame.animate||!reader.open)return;
  cancelIntro();
  if(document.hidden){awaitingVisibility=true;return}
  burstAt=-5000;
  const poses=[
   {opacity:0,transform:'perspective(1400px) translateZ(-450px) rotateY(-18deg) scale(.46)',offset:0},
   {opacity:0,transform:'perspective(1400px) translateZ(-450px) rotateY(-18deg) scale(.46)',offset:.634},
   {opacity:1,transform:'perspective(1400px) translateZ(-27px) rotateY(3deg) scale(.94)',offset:.82},
   {opacity:1,transform:'perspective(1400px) translateZ(0) rotateY(0) scale(1)',offset:1}
  ];
  reveal=frame.animate(poses,{duration:introDuration,easing:'linear'});
  showName();
  const a=reveal;
  a.finished.then(()=>{if(reveal===a){reveal=null;wordmark.cancel();wordmark=null}},()=>{});
  wake();
 }
 function open(topic,initial){
  cancelIntro();oldTone=newTone=ambient=tone[topic]||blue;burstAt=-5000;
  size();sync();
  if(initial)intro();
 }
 function travel(dir,next,flavour){
  cancelIntro();if(disabled)return;
  sign=dir;style=flavour;oldTone=ambient;newTone=tone[next]||blue;
  burstAt=performance.now();wake();
 }
 function close(){
  cancelIntro();cancelAnimationFrame(tickId);tickId=0;previousTime=0;burstAt=-5000;
 }
 function replay(){
  if(reduced.matches)return;
  if(disabled){disabled=false;sync()}
  if(!reduced.matches)intro();
 }
 reader.addEventListener('pointermove',e=>{
  xGoal=clamp(e.clientX/width)*2-1;yGoal=clamp(e.clientY/height)*2-1;
 },{passive:true});
 reader.addEventListener('pointerleave',()=>{xGoal=0;yGoal=0});
 reader.addEventListener('pointerdown',cancelIntro,{passive:true});
 reader.addEventListener('keydown',cancelIntro);
 toggle.onclick=()=>{
  disabled=!disabled;
  try{localStorage.setItem('snd-effects',disabled?'off':'on')}catch{}
  sync();
 };
 reduced.addEventListener('change',e=>{if(e.matches){disabled=true;sync()}});
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   if(reveal){cancelIntro();awaitingVisibility=true}
   return;
  }
  if(awaitingVisibility)intro();
  wake();
 });
 window.addEventListener('pageshow',e=>{
  if(e.persisted&&reader.open&&!reader.classList.contains('enlarged')&&!document.querySelector('#panel').open)intro();
 });
 document.querySelector('#panel').addEventListener('close',wake);
 return {open,close,travel,wake,size,skip:cancelIntro,replay,enabled:()=>!disabled};
}
const viewer=(()=>{
 const dlg=$('#reader'),stage=$('#stage'),print=$('#print'),spark=$('#spark');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const cover=$('meta[name="theme-color"]');
 const fx=createLightStage(dlg,print,reduce);
 $('.reader-brand').onclick=()=>{if(!travelling&&zoom===1){
  const restart=dlg.classList.contains('skiMode');if(restart)closeStory();
  fx.replay();if(restart)openStory();resumeViewing()
 }};
 let storyToken=0;
 function closeStory(){
  storyToken++;unmountStory(readerPlayer);readerPlayer=null;
  dlg.classList.remove('skiMode','skiPending');
 }
 function openStory(){
  closeStory();
  if(!dlg.open||!showExplainer(current()))return;
  const token=storyToken;
  dlg.classList.add('skiPending');
  const ready=()=>{
   if(token!==storyToken||!dlg.open||!showExplainer(current()))return;
   dlg.classList.remove('skiPending');
   readerPlayer=mountStory(stage,current(),true);
  };
  const intro=print.getAnimations?.().find(a=>a.playState==='running'||a.pending);
  if(intro)intro.finished.then(ready,ready);else ready();
 }
 function changeView(){
  if(!dlg.open||travelling)return;
  clearTap();cancelHold();resetCue();dismissReaction();
  pointers.clear();swipe=null;ignoreTap=true;
  fx.skip();closeStory();setZoom(1);fit();
  if(showExplainer(current()))openStory();
  else{
   fx.wake();
   if(fx.enabled()&&!reduce.matches)print.animate?.([{opacity:.3,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
   if(storyView==='explainer')message('This story is available as a poster only.');
  }
  resumeViewing();
 }
 $('#motionToggle').addEventListener('click',()=>{
  readerPlayer?.player?.motion(fx.enabled());for(const s of feedPlayers)s.player?.motion(fx.enabled())
 });
 reduce.addEventListener('change',e=>{if(e.matches){readerPlayer?.player?.motion(false);for(const s of feedPlayers)s.player?.motion(false)}});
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
  updateReaderDate(story);
  $('#readFlag').dataset.seen=key(story);syncSeen();

  dlg.style.setProperty('--glow',colors[story.topic]||'52,119,150');
  $('#previous').disabled=index===0;$('#next').disabled=index===list.length-1;
  $('.swipehint').textContent='← Not interested   ·   ↕ Posters   ·   Like →';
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
  transform();fx.size();
 }
 function transform(){
  const node=print.lastElementChild;if(!node||travelling)return;
  const maxX=Math.max(0,(w*zoom-stage.clientWidth)/2);
  const maxY=Math.max(0,(h*zoom-stage.clientHeight)/2);
  dx=clamp(dx,-maxX,maxX);dy=clamp(dy,-maxY,maxY);
  node.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+zoom+')';
  dlg.classList.toggle('enlarged',zoom>1);
  if(zoom===1)fx.wake();
  $('#rFit').textContent=Math.round(zoom*100)+'%';
  $('#rOut').disabled=zoom<=1;$('#rIn').disabled=zoom>=5;
 }
 function setZoom(z,x,y){
  if(travelling||dlg.classList.contains('skiMode')&&z>1)return;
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
 // Destination fixes the motif even when the reader is filtered or reversed.
 const motifs=new Map(['emergency','portal','ehrms','chess','women','training','transfers','deputy','director'].map((id,i)=>[id,i]));
 motifs.set('uttarkashi-harsil',1).set('auli',2).set('sikkim-gangtok',4);
 // Main-axis travel, cross-axis arc, tilt, roll, depth and opening scale.
 const flights=[
  [.46,0,6,0,260,.28],       // pulse
  [.55,0,18,48,780,.32],    // orbit
  [.87,0,74,0,190,.58],     // chip
  [.72,-.11,34,-16,470,.46],// knight
  [1,.06,9,6,150,.52],      // sprint
  [.95,-.13,24,24,290,.39], // flight
  [.84,.12,-47,-21,370,.44],// exchange
  [.50,.15,28,0,310,.54],   // ascent
  [.32,0,-8,12,850,.18]     // burst
 ];
 // Draw temporary fragments from the decoded destination image. Coordinates
 // are in a 400 x 500 poster, with a margin for pieces approaching the edges.
 function composePoster(photo,pattern,dir){
  const paper=document.createElement('canvas'),surface=document.createElement('canvas');
  const c=surface.getContext('2d'),source=paper.getContext('2d');
  if(!c||!source||!window.Path2D)return;
  const W=400,H=500,pad=90,pi=Math.PI,{sin,cos}=Math;
  const px=Math.min(880,Math.max(320,Math.round(w*Math.min(1.6,devicePixelRatio||1)/4)*4))/W;
  paper.width=W*px;paper.height=H*px;
  source.drawImage(photo,0,0,paper.width,paper.height);
  surface.width=Math.ceil((W+pad*2)*px);surface.height=Math.ceil((H+pad*2)*px);
  surface.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(var(--w) * 1.45);height:calc(var(--h) * 1.36);pointer-events:none';
  surface.dataset.formation=['rings','jigsaw','pixels','checkerboard','wave','fold','zipper','columns','prism'][pattern];
  spark.replaceChildren(surface);
  const unit=v=>clamp(v,0,1);
  const ease=v=>{const x=unit(v);return x*x*(3-2*x)};
  const slice=(x,y,b,h,X,Y,B,A)=>c.drawImage(paper,x*px,y*px,b*px,h*px,X,Y,B,A);
  const picture=()=>c.drawImage(paper,0,0,W,H);
  let seed=936+pattern;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const pieces=[];
  // Each adjacent pair traverses the same curved tab in opposite directions.
  if(pattern===1){
   const edge=(path,x,y,dx,dy,tab)=>{
    const point=(u,v)=>[x+u*dx+v*dy*tab,y+u*dy-v*dx*tab];
    if(tab){
     path.lineTo(...point(.36,0));
     path.bezierCurveTo(...point(.48,0),...point(.27,.2),...point(.5,.2));
     path.bezierCurveTo(...point(.73,.2),...point(.52,0),...point(.64,0));
    }
    path.lineTo(x+dx,y+dy);
   };
   for(let j=0;j<5;j++)for(let i=0;i<4;i++){
    const x=i*100,y=j*100,tab=(i+j)%2?1:-1,path=new Path2D();
    path.moveTo(x,y);
    edge(path,x,y,100,0,j?tab:0);
    edge(path,x+100,y,0,100,i<3?-tab:0);
    edge(path,x+100,y+100,-100,0,j<4?tab:0);
    edge(path,x,y+100,0,-100,i?-tab:0);
    path.closePath();
    pieces.push({path,x:x+50,y:y+50,dx:(i-1.5)*64+random()*68-34,dy:(j-2)*46+random()*66-33,
     spin:(random()-.5)*1.85,delay:.23*random()+.17*(dir>0?j:4-j)/4});
   }
  }
  if(pattern===2){
   for(let y=0;y<H;y+=10)for(let x=0;x<W;x+=10){
    const a=random()*pi*2,r=45+random()*164;
    pieces.push({x,y,dx:r*cos(a),dy:r*sin(a),delay:.24*random()+.32*(dir>0?y:H-y)/H});
   }
  }
  if(pattern===8){
   // A triangulated sheet with shared vertices, so the facets fit exactly.
   const grid=Array.from({length:6},(_,j)=>Array.from({length:5},(_,i)=>[
    i*100+(i&&i<4?random()*54-27:0),j*100+(j&&j<5?random()*54-27:0)]));
   const shard=(a,b,d)=>{
    const path=new Path2D();path.moveTo(...a);path.lineTo(...b);path.lineTo(...d);path.closePath();
    const x=(Math.min(a[0],b[0],d[0])+Math.max(a[0],b[0],d[0]))/2;
    const y=(Math.min(a[1],b[1],d[1])+Math.max(a[1],b[1],d[1]))/2;
    pieces.push({path,x,y,dx:(x-200)*.84,dy:(y-250)*.84,spin:(random()-.5)*3.4,delay:Math.hypot(x-200,y-250)/830+random()*.12});
   };
   for(let j=0;j<5;j++)for(let i=0;i<4;i++){
    const a=grid[j][i],b=grid[j][i+1],d=grid[j+1][i],e=grid[j+1][i+1];
    if((i+j)%2){shard(a,b,d);shard(d,b,e)}else{shard(a,b,e);shard(a,d,e)}
   }
  }
  // Cut each irregular piece only once. A single texture atlas keeps
  // per-frame work to one bounded image draw per moving piece.
  let atlas;
  if(pattern===1||pattern===8){
   const cell=Math.ceil(160*px),cols=pattern===1?4:6;
   atlas=document.createElement('canvas');
   atlas.width=cols*cell;atlas.height=Math.ceil(pieces.length/cols)*cell;
   const a=atlas.getContext('2d');
   pieces.forEach((p,i)=>{
    p.u=i%cols*cell;p.v=Math.floor(i/cols)*cell;p.size=cell;
    a.save();a.translate(p.u+cell/2,p.v+cell/2);a.scale(px,px);a.translate(-p.x,-p.y);
    a.clip(p.path);a.drawImage(paper,0,0,W,H);
    a.lineWidth=2.7;a.strokeStyle=pattern===1?'#ffdd95':'#87e8ff';a.stroke(p.path);
    a.restore();
   });
  }
  function assemble(t){
   for(const p of pieces){
    const q=ease((t-p.delay)/(pattern===1?.59:.49)),r=1-q;
    if(!q)continue;
    c.save();c.globalAlpha=unit(q*4);
    const scale=1-r*(pattern===1?.47:.87);
    c.translate(p.x+r*p.dx,p.y+r*p.dy);c.rotate(p.spin*dir*r);c.scale(scale,scale);
    const size=p.size/px;
    c.drawImage(atlas,p.u,p.v,p.size,p.size,-size/2,-size/2,size,size);c.restore();
   }
  }
  function pixels(t){
   for(const p of pieces){
    const q=ease((t-p.delay)/.44),r=1-q;
    if(!q)continue;
    const size=2+8.15*q;
    const x=p.x+5-size/2+r*p.dx+dir*sin(q*pi)*32,y=p.y+5-size/2+r*p.dy;
    c.globalAlpha=unit(4*q);
    slice(p.x,p.y,10,10,x,y,size,size);
   }
  }
  function wave(t){
   // Each slender column samples its real part of the poster and follows
   // the crest with a phase lag. The height and displacement both settle.
   for(let x=0;x<W;x+=2){
    const u=dir>0?x/W:1-x/W,q=unit((t-.31*u)/.69);
    if(!q)continue;
    const r=1-ease(q),phase=pi*(3.1*u-2.5*t);
    const a=H*(1-.65*r+.13*r*cos(phase)),y=(H-a)/2+r*120*sin(phase);
    c.globalAlpha=unit(q*4);
    slice(x,0,2,H,x,y,2.35,a);
   }
  }
  function rings(t){
   for(let i=0;i<10;i++){
    const q=ease((t-i*.047)/.57);
    if(!q)continue;
    c.save();c.translate(200,250);c.rotate(dir*(i%2?1:-1)*(1-q)*1.44);
    c.beginPath();c.arc(0,0,33*(i+q),0,2*pi);
    if(i)c.arc(0,0,33*i,0,2*pi,true);
    c.clip('evenodd');c.globalAlpha=unit(q*3);c.translate(-200,-250);picture();c.restore();
   }
  }
  function checker(t){
   for(let j=0;j<10;j++)for(let i=0;i<8;i++){
    const odd=(i+j)%2,q=unit((t-odd*.28-(dir>0?j+i:16-j-i)*.023)/.35);
    if(!q)continue;
    const z=sin(q*pi/2),b=odd?50:50*z,a=odd?50*z:50;
    const x=i*50+(50-b)/2,y=j*50+(50-a)/2;
    c.globalAlpha=.5+.5*z;slice(i*50,j*50,50,50,x,y,b,a);
    c.globalAlpha=(1-z)*.72;c.fillStyle=odd?'#ffbc57':'#2063b1';c.fillRect(x,y,b,a);
   }
  }
  function fold(t){
   const q=ease(t),r=1-q,s=.08+.92*q;
   for(let i=0;i<8;i++){
    const sign=i%2?1:-1;
    c.save();c.translate(200+(i-4)*50*s,(1+sign)*26*r);
    c.transform(s,-sign*1.04*r,0,1-.21*r,0,0);
    slice(i*50,0,50,H,0,0,50.25,H);
    c.globalAlpha=(sign===1?.66:.31)*r;c.fillStyle=sign===1?'#081729':'#fff6cc';c.fillRect(0,0,50,H);
    c.restore();
   }
  }
  function zipper(t){
   for(let i=0;i<20;i++){
    const sign=dir*(i%2?1:-1),q=ease((t-i*.024)/.54);
    if(!q)continue;
    const x=sign*(1-q)*380;
    c.globalAlpha=unit(q*3);slice(0,i*25,W,25,x,i*25,W,25);
    c.fillStyle=i%2?'#ff9248':'#9ee6ff';c.fillRect(x+(sign<0?W:0),i*25,3*(1-q),25);
   }
  }
  function columns(t){
   for(let i=0;i<16;i++){
    const lag=Math.abs(i-7.5)*.057,q=unit((t-lag)/.56);
    if(!q)continue;
    const a=H*ease(q),x=25*i;
    slice(x,0,25,a,x,dir>0?H-a:0,25,a);
    c.fillStyle='#ffd379';c.fillRect(x,dir>0?H-a:a,25,3*(1-q));
   }
  }
  const draw=[rings,assemble,pixels,checker,wave,fold,zipper,columns,assemble][pattern];
  return t=>{
   c.setTransform(px,0,0,px,pad*px,pad*px);
   c.clearRect(-pad,-pad,W+pad*2,H+pad*2);
   c.save();
   const s=1-.24*(1-ease(t));
   c.translate(200,250);c.scale(s,s);c.translate(-200,-250);
   if(t<1)draw(t);
   if(t>.93){c.globalAlpha=ease((t-.93)/.07);picture()}
   c.restore();
  };
 }

 async function turn(old,photo,dir){
  if(!photo.animate||reduce.matches||!fx.enabled()){print.replaceChildren(photo);return}
  const story=list[index+dir];
  const pattern=motifs.get(story.id)??((posts.length-1-posts.indexOf(story))%flights.length);
  const [shift,arc,bend,roll,depth,scale]=flights[pattern];
  const step=vertical?Math.min(.21*h,130):Math.min(stage.clientWidth*.21,(stage.clientWidth-w)/2+w*.16);
  function pose(factor){
   const f=Math.abs(factor),n=factor*dir;
   const along=n*step*shift,cross=arc*Math.sin(f*Math.PI*.72);
   const x=vertical?w*cross:along,y=vertical?-along:h*cross;
   return 'perspective(1800px) translate3d('+x+'px,'+y+'px,'+(-depth*f)+'px) rotateX('+(vertical?n*bend:0)+'deg) rotateY('+(vertical?0:n*bend)+'deg) rotateZ('+n*roll+'deg) scale('+(1-(1-scale)*f)+')';
  }
  let draw;
  try{draw=composePoster(photo,pattern,dir)}catch{spark.replaceChildren()}
  photo.style.opacity='0';print.append(photo);old.setAttribute('aria-hidden','true');
  fx.travel(dir,story.topic,pattern);
  const leaving=old.animate([
   {transform:pose(0),opacity:1},{transform:pose(.48),opacity:.86,offset:.52},{transform:pose(1),opacity:0}
  ],{duration:exitMs,easing:'cubic-bezier(.42,.02,.8,.7)',fill:'both'});
  // Use the same clock for the fragments and the real photograph.
  // Fade in the decoded image only after all its pieces are in position.
  const arriving=photo.animate([
   {opacity:0},{opacity:0,offset:(draw ? exitMs+assemblyMs : exitMs)/posterTurnMs},{opacity:1}
  ],{duration:posterTurnMs,fill:'both'});
  let frame=0;
  function paintPoster(){
   if(!fx.enabled()||reduce.matches){leaving.finish();arriving.finish();return}
   const elapsed=arriving.currentTime||0;
   if(draw&&elapsed>=exitMs){
    try{draw(clamp((elapsed-exitMs)/assemblyMs,0,1))}
    catch{leaving.finish();arriving.finish();return}
   }
   if(elapsed<posterTurnMs)frame=requestAnimationFrame(paintPoster);
  }
  transition.push(leaving,arriving,{cancel:()=>cancelAnimationFrame(frame)});
  frame=requestAnimationFrame(paintPoster);
  await arriving.finished.catch(()=>{});
  cancelAnimationFrame(frame);
  photo.style.opacity='';old.remove();
 }
 async function move(dir,automatic=null){
  if(!dlg.open||panel.open||travelling)return;
  cancelHold();resetCue();if(swipe)ignoreTap=true;clearTap();
  const next=index+dir;
  if(next<0||next>=list.length){
   message(next<0?'First poster':'Last poster · Browse to see more',1350);return;
  }
  const token=++generation,viewAtStart=storyView;
  stopWatching();fx.skip();setZoom(1);travelling=true;$('#dueReader').disabled=$('#browseReader').disabled=true;message('');
  const loading=setTimeout(()=>{if(token===generation)message('Loading poster…',0)},270);
  try{
   const photo=await loadPhoto(list[next]);
   if(generation!==token||!dlg.open)return;
   clearTimeout(loading);message('');
   if(automatic&&(storyView!=='explainer'||automatic!==readerPlayer||document.hidden||panel.open||!autoNext||!fx.enabled()||pointers.size))return;
   const previous=print.lastElementChild;
   const fromStory=dlg.classList.contains('skiMode');
   closeStory();
   if(!previous||showExplainer(list[next])||fromStory){
    print.replaceChildren(photo);
    if(fromStory&&photo.animate&&fx.enabled()&&!reduce.matches){
     photo.animate([{opacity:.15,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:480,easing:'ease-out'});
    }
   }
   else await turn(previous,photo,dir);
   if(generation!==token||!dlg.open)return;
   index=next;activePost=current();pausedId='';fit();refresh();address(current());if(viewAtStart===storyView)openStory();
   if(fx.enabled()&&!reduce.matches&&photo.animate){
    $('#storyCount b').animate([{opacity:0,transform:'translateY('+dir*10+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
    const arrow=dir>0?$('#next'):$('#previous');
    arrow.animate([{boxShadow:'0 0 0 0 #ffb877a0'},{boxShadow:'0 0 0 15px #ffb87700'}],{duration:390,easing:'ease-out'});
   }
   if(!dlg.contains(document.activeElement)&&!panel.open)dlg.focus({preventScroll:true});
  }catch{if(token===generation)message('Could not load this poster. Try again.')}
  finally{
   clearTimeout(loading);
   if(token===generation){
    clearMotion();travelling=false;$('#dueReader').disabled=$('#browseReader').disabled=false;
    if(viewAtStart!==storyView)changeView();
    transform();resumeViewing();
   }
  }
 }
 function start(p,initial=false,collection=null){
  closeStory();
  dismissReaction();cancelHold();resetCue();
  cancelTap();clearTap();clearMotion();message('');
  const alreadyOpen=dlg.open;
  watcher?.disconnect();stopWatching();pausedId='';
  list=collection?collection.slice():visible.includes(p)?visible.slice():posts.slice();
  meterItems=list;
  index=Math.max(0,list.indexOf(p));activePost=current();travelling=false;
  zoom=1;dx=dy=0;wheelUntil=wheelSum=wheelAt=0;pointers.clear();
  $('#dueReader').disabled=$('#browseReader').disabled=false;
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
  fx.open(current().topic,initial);
  openStory();
  if(!alreadyOpen)hasHistory=!initial&&online;
  address(p,!alreadyOpen&&hasHistory);
  watchPoster(p,img);
 }
 function exit(fromBack=false){
  if(!dlg.open)return;
  dismissReaction();cancelHold();resetCue();
  const story=current();generation++;travelling=false;clearTap();clearMotion();message('');
  closeStory();stopWatching();fx.close();pointers.clear();preload=[];dlg.close();print.replaceChildren();cover.content='#ffffff';
  if(hasHistory&&!fromBack)history.back();
  else if(!fromBack)address(null);
  document.title='Sarkari News Dekha';
  hasHistory=false;
  if(!visible.includes(story)||page==='Calendar')change('Feed');
  watchFeed();
  if(page==='Saved'||page==='Liked')render(key(story));
  const card=feeds.querySelector('article[data-id="'+key(story)+'"]');
  if(card){
   if(mode==='swipe')feeds.scrollTop=[...feeds.children].indexOf(card)*feeds.clientHeight;
   else card.scrollIntoView({block:'start'});
   card.querySelector('[data-op="zoom"].action')?.focus({preventScroll:true});
  }
 }
 function mark(k){applyChoice(current(),k,false)}
 function like(){
  applyChoice(current(),'Liked');
  const burst=document.createElement('span');burst.className='popLike';burst.innerHTML=icon('heart');stage.append(burst);
  if(!reduce.matches&&fx.enabled()&&burst.animate){
   const ring=document.createElement('span');ring.className='stamp';stage.append(ring);
   for(let j=0;j<22;j++){
    const el=document.createElement('b');ring.append(el);
    const ang=j*Math.PI/11,len=(j%2?82:116);
    el.style.background=j%2?'#ff5376':'#ffc578';
    el.animate([{opacity:0,transform:'scale(.5)'},{opacity:.96,offset:.29},{opacity:0,transform:'translate('+Math.cos(ang)*len+'px,'+Math.sin(ang)*len+'px) scale(.4)'}],{duration:510,fill:'both',easing:'ease-out'});
   }
   setTimeout(()=>ring.remove(),580);
  }
  if(!reduce.matches&&fx.enabled()&&burst.animate)burst.animate([{opacity:0,transform:'scale(.34)'},{opacity:1,transform:'scale(1.15)',offset:.33},{opacity:1,transform:'scale(1)',offset:.68},{opacity:0,transform:'translateY(-20px)'}],{duration:570});
  setTimeout(()=>burst.remove(),570);
 }
 function tap(x,y){
  if(zoom>1){setZoom(1);return}
  if(lastTap&&Math.hypot(lastTap.x-x,lastTap.y-y)<46){clearTap();like();return}
  clearTap();lastTap={x,y};
  timer=setTimeout(()=>{clearTap();if(dlg.open&&!panel.open&&!dlg.classList.contains('skiMode'))setZoom(2.25,x,y)},275);
 }
 function pinchData(){
  const [a,b]=pointers.values();return {gap:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 }
 let hold=0;
 const cue=$('#swipeCue');
 function cancelHold(){clearTimeout(hold)}
 function resetCue(){cue.hidden=true;cue.textContent=''}
 stage.addEventListener('contextmenu',e=>{if(swipe?.touch)e.preventDefault()});
 stage.addEventListener('pointerdown',e=>{
  if(travelling||e.button!==0||controlEvent(e))return;
  cancelHold();resetCue();stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1){
   ignoreTap=false;
   swipe={touch:e.pointerType==='touch',x:e.clientX,y:e.clientY,dx,dy,zoom,poster:print.contains(e.target)||dlg.classList.contains('skiMode'),time:performance.now()};
   if(swipe.touch&&swipe.poster&&zoom===1){
    hold=setTimeout(()=>{
     if(!dlg.open||panel.open||travelling||pointers.size!==1||!swipe||document.hidden)return;
     clearTap();ignoreTap=true;applyChoice(current(),'Saved');reactionEffect(print,'Saved');
    },550);
   }
  }else{
   clearTap();ignoreTap=true;initialPinch={...pinchData(),zoom};
  }
 });
 stage.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId)||!swipe)return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){
   if(dlg.classList.contains('skiMode'))return;
   const pos=pinchData();
   setZoom(initialPinch.zoom*pos.gap/initialPinch.gap,pos.x,pos.y);return;
  }
  if(ignoreTap)return;
  const x=e.clientX-swipe.x,y=e.clientY-swipe.y;
  if(Math.hypot(x,y)>8){clearTap();cancelHold()}
  if(swipe.touch&&swipe.zoom===1){
   const kind=swipeChoice(x,y,w);
   if(!kind)resetCue();
   else{cue.hidden=false;cue.dataset.kind=kind;cue.textContent=kind==='Liked'?'♥ Like':'− Not interested'}
  }
  if(zoom>1){dx=swipe.dx+x;dy=swipe.dy+y;transform()}
 });
 function endPointer(e){
  if(!pointers.delete(e.pointerId))return;
  cancelHold();resetCue();
  if(e.type!=='pointerup')ignoreTap=true;
  if(pointers.size||!swipe)return;
  const s=swipe;swipe=null;if(ignoreTap||travelling)return;
  const x=e.clientX-s.x,y=e.clientY-s.y,distance=Math.hypot(x,y);
  const verticalGesture=Math.abs(y)>Math.abs(x);
  if(distance<9&&s.poster&&performance.now()-s.time<600){tap(e.clientX,e.clientY);return}
  if(s.zoom>1||distance<Math.min(55,Math.max(28,(verticalGesture?h:w)*.068)))return;
  if(s.touch){
   if(Math.abs(x)>Math.abs(y)){
    const choice=swipeChoice(x,y,w);
    if(choice==='Liked')like();
    if(choice==='Less')applyChoice(current(),'Less');
    if(choice)reactionEffect(print,choice);
    return;
   }
   if(Math.abs(y)<Math.abs(x)*1.15)return;
  }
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
 return {start,isOpen:()=>dlg.open,exit,notify:message,changeView,resumeBackground:fx.wake,
 advance(s){
  if(!showExplainer(current())||s!==readerPlayer||!dlg.open||!dlg.classList.contains('skiMode'))return 'stop';
  if(travelling||swipe||pointers.size||zoom>1||performance.now()<wheelUntil)return 'wait';
  if(index+1>=list.length){
   message('End of this list · Browse to see more',2600);
   return 'stop';
  }
  move(1,s);return 'advance';
 },
 refreshMarks(){
  if(!dlg.open)return;
  const liked=groups.Liked.has(key(current())),saved=groups.Saved.has(key(current()));
  button('#rLike',liked?'Remove from Liked':'Like',liked);
  button('#rSave',saved?'Remove from Saved':'Save',saved);
 }};
})();
$('#follow').href=channel;
render();
function requestedPoster(){
 const legacy=location.hash.match(/^#post-([a-z0-9-]+)$/);
 const path=location.pathname.match(/^\/p\/([a-z0-9-]+)\/?$/);
 return get(legacy?.[1]||path?.[1]);
}
function followAddress(){
 const p=requestedPoster();
 if(panel.open)panel.close();
 if(p){change('Feed');viewer.start(p,true,posts)}
 else if(viewer.isOpen())viewer.exit(true);
}
window.addEventListener('popstate',followAddress);
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#post-'))followAddress()});
const direct=requestedPoster();
const startingList=direct?posts:feedOrder;
const firstPost=direct||startingList[0];
if(firstPost){
 history.scrollRestoration='manual';
 viewer.start(firstPost,true,startingList);
}
