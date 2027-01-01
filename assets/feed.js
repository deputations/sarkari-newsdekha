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
let browsePage=null;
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
 if(browsePage||$('#reader').open||panel.open||document.hidden||!window.IntersectionObserver)return;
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
 $('#storyDate').innerHTML=(dueLabel(p)||labelPriority(p))+esc(noticeStamp(p));
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDate()});
setInterval(checkDate,60000);

const feedback=document.createElement('div');
feedback.id='reactionNotice';feedback.hidden=true;
feedback.innerHTML='<span role="status"></span><button type="button">Undo</button>';
let feedbackTimer;
function dismissReaction(){clearTimeout(feedbackTimer);feedback.hidden=true}
function showReaction(text,undo){
 if($('#reader').open&&viewer.isOpen()){
  if(text.includes('session only'))viewer.notify(text);
  return;
 }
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
// Resolve the whole stroke once, using the finger's direction on the screen.
// A small gap between directions keeps a drifting swipe from changing preferences.
function swipeAction(x,y,width){
 const ax=Math.abs(x),ay=Math.abs(y);
 if(Math.max(ax,ay)<Math.max(30,Math.min(55,width*.09)))return '';
 if(ax>=ay*2)return x<0?'previous':'next';
 if(ay>=ax*2)return y<0?'next':'previous';
 if(y<0&&Math.min(ax,ay)>=32&&Math.max(ax,ay)<=Math.min(ax,ay)*1.78){
  return x<0?'Less':'Liked';
 }
 return '';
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

// Reuse each story's own photograph. Where the photo lives inside a poster,
// frame only that region of the matching revision, never its printed copy.
const coverPhoto={
 'uttarkashi-harsil':'harsil','sikkim-gangtok':'gangtok',chess:'chess',
 training:'desk',transfers:'secretariat',deputy:'sign',director:'ministry',ehrms:'doctor'
};
const topicPhoto={Tours:'valley',Sports:'track',Health:'clinic',Pensions:'couple',
 'Digital services':'typing',Training:'desk',Transfers:'delhi',Promotions:'file'};
// Left and top as percentages of the source, plus the photo width in percent.
const coverCrop={
 '788f9b2f3ecf':[5.8,30.2,28], // Emergency
 'cef170b3a429':[4.65,26.6,29.2], // Sports Meet
 'df2aa43fc010':[3.1,25.1,37],   // Pension portal
 '28d8fd629f07':[55.2,14.5,40]   // Auli
};
function noticeDate(p){
 // The CGHS card OM is dated 21 Dec. The second date marks the e-Service Book launch.
 return p.id==='ehrms'&&p.issued==='21 & 25 Dec 2026'?'21 Dec 2026':p.issued?.split(' · ')[0].trim();
}
function noticeTime(p){
 // Parse the displayed day explicitly. Missing or invalid issue dates sort last.
 const label=noticeDate(p)||'';
 const parts=label.match(/^(\d{1,2})\s+([a-z]{3,})\s+(\d{4})$/i);
 const iso=label.match(/^(\d{4})-(\d{2})-(\d{2})$/);
 if(!parts&&!iso)return -Infinity;
 const year=Number(iso?iso[1]:parts[3]),day=Number(iso?iso[3]:parts[1]);
 const month=iso?Number(iso[2])-1:'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(parts[2].slice(0,3).toLowerCase());
 const value=new Date(Date.UTC(year,month,day));
 return month>=0&&month<12&&value.getUTCDate()===day?value.getTime():-Infinity;
}
const noticeTimes=new Map(posts.map(p=>[p,noticeTime(p)]));
const latestNoticeFirst=(a,b)=>noticeTimes.get(b)-noticeTimes.get(a);
function noticeStamp(p,compact=false){
 const issued=noticeDate(p);
 return issued?(compact?'':'Issued ')+issued:'Posted '+date(p.date);
}
function storyCover(p,library){
 const crop=coverCrop[p.revision];
 const src=crop?'assets/small/'+p.revision+'.webp':'assets/stories/'+(coverPhoto[p.id]||topicPhoto[p.topic]||'desk')+'.webp';
 const viewed=library&&seenAt(p);
 const stamp=noticeStamp(p);
 const reason=library?.reason;
 const frame=crop?` style="width:${10000/crop[2]}%;transform:translate(-${crop[0]}%,-${crop[1]}%)"`:'';
 return `<button type="button" class="storyCover ${library?'libItem':'side-story'}" ${library?'data-pick':'data-jump'}="${key(p)}">
  <span class="coverArt${crop?' cropped':''}"><img alt="" loading="lazy" decoding="async"${frame} src="${src}"></span>
  ${library?`<span class="coverFlags">${labelPriority(p)}<span class="readFlag ${viewed?'seen':''}">${viewed?'✓ Seen':'Unseen'}</span></span>`:''}
  <span class="coverText"><span class="coverTopic">${esc(p.topic)}</span><strong>${esc(p.title)}</strong>
  <small>${esc(stamp)}${reason?'<span class="reason">'+esc(reason)+'</span>':''}</small></span>
 </button>`;
}
function openLibrary(view='foryou',target=inner){
 checkDate();
 dismissReaction();
 stopWatching();watcher?.disconnect();
 let section='All',limit=30;
 const modal=target===inner;
 if(modal)panel.className='library';
 target.innerHTML=`<div class="dialogtop">${modal?'<h2 id="dtitle">Browse posters</h2>'+act('close','close','Close'):'<h1 id="browseTitle">Browse posters</h1>'}</div>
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
 <div class="libLine"><span role="status" id="libSummary"></span><select id="libSort" aria-label="Sort posters">
  <option value="foryou">For You</option>
  <optgroup label="Notice date"><option value="issued">Latest first</option></optgroup>
  <optgroup label="Publication date"><option value="recent">Newest first</option><option value="old">Oldest first</option></optgroup>
  <option value="priority">Priority first</option><option value="interest">My interests</option><option value="viewed">Last viewed</option>
 </select></div>
 </div><div class="libList"></div>
 <div class="libFoot"><span></span><button type="button" id="clearViews">Clear history</button></div>`;
 const query=$('#libQuery'),type=$('#libTopic'),sort=$('#libSort'),box=$('.libList'),clear=$('#clearViews');
 const month=$('#libMonth'),focus=$('#libFocus');
 const controls=$('.libControls'),tabs=$('.libSections');
 const setTab=(id)=>{
  view=id;
  if(id==='foryou'){section='All';if(sort.value!=='issued')sort.value='foryou'}
  results();
  tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 };
 const showCollection=(rows,p=rows[0])=>{
  if(!p)return;
  if(modal)panel.close();
  pausedId='';viewer.start(p,false,rows);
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
  box.classList.toggle('coverGrid',view==='foryou');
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
  else if(sort.value==='issued')rows.sort(latestNoticeFirst);
  else if(sort.value==='old')rows.sort((a,b)=>a.date.localeCompare(b.date));
  else rows.sort((a,b)=>b.date.localeCompare(a.date));
  const filterTabs=$('.libTabs');
  filterTabs.innerHTML=Object.keys(sets).map(k=>`<button aria-pressed="${section===k}" data-scope="${k}">${k} <small>${sets[k].length}</small></button>`).join('');
  filterTabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   section=b.dataset.scope;
   if(sort.value!=='issued')sort.value=section==='Seen'?'viewed':'foryou';
   results();
   filterTabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  });
  $('#libSummary').textContent=rows.length+' poster'+(rows.length===1?'':'s')+(sort.value==='issued'?' · By notice date':'');
  box.innerHTML=rows.slice(0,limit).map(p=>storyCover(p,{reason:sort.value==='foryou'?why(p,scores):''})).join('')||
   '<p class="libEmpty">'+(words.length||type.value||focus.value||month.value?'No matches. Try another topic or search.':section==='Seen'?'Posters you view will appear here.':section==='Saved'?'Bookmark a poster to find it here.':'You’re all caught up. Choose Seen to revisit a poster.')+'</p>';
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
 results();
 if(modal){panel.showModal();panel.scrollTop=0}
 tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 return ()=>results(false);
}
$('#browseReader').onclick=()=>openLibrary();
$('#dueReader').onclick=()=>openLibrary('deadlines');

function toast(msg){let el=$('#notice');el.textContent=msg;el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),2000)}
const navigation=Object.entries(pages).map(([n,i])=>`<button class="navbtn" data-page="${n}">${icon(i)}${n}</button>`).join('');
$('#nav').innerHTML=$('#dock').innerHTML=navigation;
// Feed navigation has its own address. Only the reader uses a modal library.
const browseURL='/?view=browse';
const atBrowseURL=()=>location.pathname==='/'&&new URLSearchParams(location.search).get('view')==='browse';
function browseTitle(){
 document.title='Browse posters | Sarkari News Dekha';
 if(online)$('link[rel="canonical"]').href=location.origin+browseURL;
}
function browseNav(){
 all('.navbtn').forEach(b=>{
  const active=b.dataset.page===(browsePage?'Browse':page)&&(browsePage!==null||!filter);
  b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);
 });
}
function showBrowse(push=true){
 if(browsePage){$('#libQuery')?.focus();return}
 const main=document.createElement('main'),content=document.createElement('div');
 main.id='browsePage';main.className='library';main.setAttribute('aria-labelledby','browseTitle');
 content.className='libBody';main.append(content);
 const nav=document.createElement('nav');
 nav.id='browseNav';nav.setAttribute('aria-label','Main navigation');nav.innerHTML=navigation;
 browsePage={main,nav,y:scrollY,feedY:feeds.scrollTop,focus:document.activeElement};
 if(online&&push)history.pushState({fromFeed:true},'',browseURL);
 browseTitle();
 inner.replaceChildren();
 $('.brand').after(nav);$('header').after(main);
 document.body.classList.add('browsing');
 $('.skip').href='#libQuery';
 browseNav();syncPlayers();window.scrollTo(0,0);
 browsePage.refresh=openLibrary('foryou',content);
}
function hideBrowse(){
 if(!browsePage)return;
 const {main,nav,y,feedY,focus}=browsePage;
 main.remove();nav.remove();browsePage=null;
 document.body.classList.remove('browsing');
 $('.skip').href='#feed';
 address(null);
 if(!feeds.childElementCount)render();
 browseNav();feeds.scrollTop=feedY;window.scrollTo(0,y);
 focus?.focus({preventScroll:true});watchFeed();syncPlayers();
}
function returnFromBrowse(){
 if(online&&history.state?.fromFeed)history.back();
 else hideBrowse();
}
// Keep the controls and filtered list while a story is open. Detaching them
// lets the reader use its own search, filters and detail panels independently.
function suspendBrowse(){
 const b=browsePage;
 b.scroll=b.main.querySelector('.libList').scrollTop;b.pageY=scrollY;
 b.main.remove();
}
function resumeBrowse(story){
 const b=browsePage;
 inner.replaceChildren();$('header').after(b.main);browseTitle();
 b.refresh();
 const list=b.main.querySelector('.libList');
 list.scrollTop=b.scroll;window.scrollTo(0,b.pageY);
 (list.querySelector('[data-pick="'+key(story)+'"]')||b.main.querySelector('[data-section][aria-pressed=true]'))?.focus({preventScroll:true});
}
$('#topics').innerHTML=topics.map(n=>`<button class="topic" data-filter="${esc(n)}">${icon(topic(n)[0])}${esc(n)}</button>`).join('');
$('#chips').innerHTML=['',...topics].map(n=>`<button class="chip" data-filter="${esc(n)}">${esc(n||'All news')}</button>`).join('');
function eventCard({day,name,type,p},full=false){
 const d=day.split('-');return `<button data-jump="${key(p)}" class="when"><span class="date">${d[2]}<small>${date(day).split(' ')[1].toUpperCase()}</small></span><span><strong>${esc(name)}</strong><span class="tiny">${esc(type)}${full?' · '+d[0]:''}${isCutoff({type})?' · '+countdown({day}):''}</span></span>${full?icon('arrow'):''}</button>`;
}
updateAlert();
const sortControl=document.createElement('label');
sortControl.className='feedSort';
sortControl.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h11M3 10h8M3 15h5M18 5v14m-4-4 4 4 4-4"/></svg>
 <span aria-hidden="true">Sort</span>
 <select id="feedSort" aria-label="Sort feed">
  <option value="foryou">For You</option>
  <option value="issued">Notice date · Latest first</option>
 </select>`;
$('#choose-topic').after(sortControl);
const feedSort=$('#feedSort');
const byNotice=()=>feedSort.value==='issued';
const sortedFeed=()=>byNotice()?posts.slice().sort(latestNoticeFirst):ordered(posts);
let feedOrder=sortedFeed();
feedSort.onchange=()=>{
 feedOrder=sortedFeed();
 render();
 window.scrollTo(0,0);
};
function stories(exclude){
 if(phone.matches){$('#stories').replaceChildren();return}
 const list=feedOrder.filter(p=>p.id!==exclude).slice(0,3);
 $('#stories').innerHTML=list.map(p=>storyCover(p)).join('');
}
function imageTag(p,i){return `<img draggable="false" src="${displayImage(p)}" width="1600" height="2000" alt="${esc(p.imageAlt||p.title)}" loading="${i<2?'eager':'lazy'}" fetchpriority="${i===0?'high':'auto'}" decoding="async">`}
// Opt in only when a corresponding animated edition has been authored.
const animatedIds=new Set(['emergency','portal','ehrms','training','transfers','auli','uttarkashi-harsil','sikkim-gangtok']);
// Custom canvas films. Each one is fetched only when its own post is opened.
const films={
 transfers:()=>import('./stories/transfers-film.js?v=3').then(m=>m.drawTransfers),
 emergency:()=>import('./stories/emergency-film.js?v=1').then(m=>m.drawEmergency),
 ehrms:()=>import('./stories/ehrms-film.js?v=1').then(m=>m.drawEhrms)
};
const isFilm=p=>!!p&&Object.hasOwn(films,p.id);
const hasStory=p=>online&&animatedIds.has(p?.id);
const controlEvent=e=>e.composedPath().some(el=>el?.matches?.('button,a,input,select'));
const feedPlayers=new Set();
let readerPlayer=null;
// A shared playback setting for both types of animated story.
const rates=[1,1.25,1.5,2,3],speedKey='snd-playback-speed';
let storySpeed=1.25;
try{
 const saved=Number(localStorage.getItem(speedKey));
 if(rates.includes(saved))storySpeed=saved;
}catch{}
function setSpeed(rate,persist=true){
 if(!rates.includes(rate))return;
 const ratio=rate/storySpeed;
 storySpeed=rate;
 if(persist)try{localStorage.setItem(speedKey,String(rate))}catch{}
 for(const s of [...feedPlayers,readerPlayer]){
  const root=s?.el.shadowRoot;
  if(!root)continue;
  const speed=root.querySelector('#storySpeed');
  if(speed)speed.value=String(rate);
  // Retime any in-progress entrance without seeking or unpausing the story.
  for(const anim of root.getAnimations?.()||[]){
   if(anim.playState==='running'||anim.playState==='paused')anim.updatePlaybackRate(anim.playbackRate*ratio);
  }
 }
}
window.addEventListener('storage',e=>{
 if(e.key===speedKey||e.key===null)setSpeed(e.newValue===null?1.25:Number(e.newValue),false);
});
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const showExplainer=p=>hasStory(p)&&(!motionPreference.matches||isFilm(p));
// A reader's default is independent of skip, speed and Auto-next.
const readingKey='snd-summaries-only';
let summariesOnly=false;
try{summariesOnly=localStorage.getItem(readingKey)==='on'}catch{}
const readingButtons=[];
function reflectReading(){
 for(const btn of readingButtons){
  btn.setAttribute('aria-checked',String(summariesOnly));
  btn.title=summariesOnly?'Turn off to play explainers by default':'Open every story on its poster and wait for manual navigation';
 }
}
function setReading(on,persist=true){
 if(on===summariesOnly)return;
 summariesOnly=on;reflectReading();
 if(persist)try{localStorage.setItem(readingKey,on?'on':'off')}catch{
  const msg='Preference applies to this visit only';
  if(viewer.isOpen())viewer.notify(msg);else toast(msg);
 }
 if(on&&$('#introSkip'))$('#introSkip').click();
 for(const s of [...feedPlayers,readerPlayer]){
  if(!s?.player||s.dead){s?.updatePending?.();continue}
  s.el.classList.toggle('reading',on);
  if(on)s.chapter.jump(false);
  else if(s.chapter.active){
   s.el.shadowRoot.querySelector('#restart').click();
   if($('#reader').classList.contains('effects-off'))s.player.motion(false);
  }
 }
 syncPlayers();
}
if(online&&!motionPreference.matches){
 for(const [id,before] of [['feedReading','.toolbar .toggle'],['readerReading','#exitReader']]){
  const btn=document.createElement('button');
  btn.type='button';btn.id=id;btn.className='readingSwitch';
  btn.setAttribute('role','switch');btn.setAttribute('aria-label','Summaries only');
  btn.innerHTML='<span>Summaries only</span><i aria-hidden="true"></i>';
  btn.onclick=()=>setReading(!summariesOnly);
  $(before).before(btn);readingButtons.push(btn);
 }
 reflectReading();
 window.addEventListener('storage',e=>{
  if(e.key===readingKey||e.key===null)setReading(e.newValue==='on',false);
 });
}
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
 const auto=$('#recapAuto');
 if(auto)auto.setAttribute('aria-checked',String(autoNext));
 for(const s of [...feedPlayers,readerPlayer]){
  if(s?.chapter)s.chapter.refresh();
  const toggle=s?.el.shadowRoot?.querySelector('#autoNext');
  if(toggle){
   toggle.setAttribute('aria-checked',String(autoNext));
   toggle.title=autoNext?'Auto-next on. Turn off to hold the final poster.':'Auto-next off. Turn on to advance after the poster.';
  }
 }
}
function addAutoSwitch(s){
 const root=s.el.shadowRoot,group=root.querySelector('#controls,#control');
 const style=document.createElement('style');
 style.textContent=`
 #playOnce{display:none}
 :host(.reading) #autoNext,:host(.reading.recapping) :is(#restart,#play),:host(.reading.recapping) #hint span{display:none!important}
 :host(.reading.recapping) #playOnce{display:inline-flex;align-items:center;justify-content:center;gap:6px;grid-column:1/-1;font:700 12px DM,Arial,sans-serif;background:#fff;color:#10243a;white-space:nowrap;min-height:31px;padding:6px 10px;border-radius:24px}
 :host(.reading.recapping) #playOnce:before{content:'';border-left:8px solid currentColor;border-block:5px solid transparent}
 :host(.reading.recapping[data-layout=side]) #playOnce{font-size:11px;padding-inline:8px}
 @container(max-width:360px){
  :host(.reading.recapping) #playOnce{font-size:11px;padding-inline:8px}
 }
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
 const once=document.createElement('button');
 once.type='button';once.id='playOnce';once.textContent='Play explainer';
 once.title='Play this explainer once and keep summaries only on';
 once.onclick=()=>{
  root.querySelector('#restart').click();
  root.querySelector('#play').focus({preventScroll:true});
 };
 group.append(once);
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
motionPreference.addEventListener('change',e=>{
 if(e.matches){autoNext=false;refreshSwitches()}
 for(const s of feedPlayers){
  s.updatePending?.();
  if(s.inView&&!$('#reader').open)s.load();
 }
});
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
 if(s.dead||!s.el.isConnected)return 'stop';
 if(!autoNext)return 'wait';
 if(document.hidden||panel.open||!s.visible||heldPointers.size||performance.now()-interactionTime<450)return 'wait';
 if(s.full)return viewer.advance(s);
 if($('#reader').open||touchFeed||document.activeElement===search||performance.now()-scrollTime<700)return 'wait';
 const article=s.el.closest('article');
 if(!article||feedFocus()!==s)return 'wait';
 const next=article.nextElementSibling;
 if(!next){toast('End of this list');return 'stop'}
 if(mode==='swipe')feeds.scrollTo({top:[...feeds.children].indexOf(next)*feeds.clientHeight,behavior:'instant'});
 else next.scrollIntoView({behavior:'instant',block:'start'});
 return 'advance';
}

// Both players use the same final chapter and the same playback clock as the other chapters.
function posterChapter(s,post){
 const host=s.el,root=host.shadowRoot;
 const find=selector=>root.querySelector(selector);
 const header=find('header'),footer=find('footer');
 const chapters=find('#chapters'),earlier=[...chapters.children];
 const skip=document.createElement('button');
 skip.id='skipPoster';skip.type='button';
 skip.innerHTML='Skip to summary <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4 4 7 5-7 5zM14 4v10"/></svg>';
 const tools=document.createElement('div'),speed=document.createElement('select');
 tools.id='quickTools';speed.id='storySpeed';speed.title='Playback speed';
 speed.setAttribute('aria-label','Playback speed');
 for(const rate of rates)speed.add(new Option(rate+'×',String(rate)));
 speed.value=String(storySpeed);
 speed.onchange=()=>setSpeed(Number(speed.value));
 tools.append(speed,skip);header.append(tools);
 const tab=document.createElement('button');
 tab.type='button';tab.id='summaryTab';tab.setAttribute('aria-label','Skip to poster summary');
 tab.innerHTML='<i></i>Summary';chapters.append(tab);
 const picker=document.createElement('select');
 picker.id='chapterPicker';picker.setAttribute('aria-label','Go to chapter');
 earlier.forEach((b,i)=>picker.add(new Option(b.getAttribute('aria-label').replace(/^Jump to /,''),String(i))));
 picker.add(new Option('Summary','summary'));picker.value='summary';
 picker.onchange=()=>{
  const dest=earlier[Number(picker.value)];
  if(dest){dest.click();dest.focus({preventScroll:true})}
  picker.value='summary';
 };
 for(const select of [speed,picker]){
  select.onkeydown=e=>e.stopPropagation();
  select.onwheel=e=>e.stopPropagation();
 }
 const scene=document.createElement('section');
 scene.id='summary';scene.setAttribute('aria-label','Final chapter · Poster summary');
 scene.innerHTML='<img draggable="false">';
 const hint=document.createElement('div');
 hint.id='hint';hint.innerHTML='<b>Summary</b><span></span><button type="button"></button>';
 const photo=scene.querySelector('img'),counter=hint.querySelector('span'),zoom=hint.querySelector('button');
 photo.alt=post.imageAlt||post.title+' · Complete poster';
 photo.onerror=()=>{photo.onerror=null;photo.src=displayImage(post)};
 photo.src=s.full?image(post):displayImage(post);
 footer.prepend(picker,hint);
 zoom.textContent=s.full?'Zoom in':'Full screen';
 zoom.onclick=()=>s.full?viewer.zoomPoster():openPanel(post,'zoom');
 footer.before(scene);
 const style=document.createElement('style');
 style.textContent=`
 #quickTools{display:flex;align-items:center;gap:6px}
 #skipPoster,#quickTools select,#chapterPicker{background:#081b30ed;color:white;border:1px solid #ffffff65;font:700 clamp(12px,1.45cqw,15px) DM,Arial,sans-serif;border-radius:32px;white-space:nowrap;padding:0 12px;height:38px;cursor:pointer;touch-action:manipulation}
 #quickTools select,#chapterPicker{color-scheme:dark;padding-right:4px;font-variant-numeric:tabular-nums}
 #quickTools option,#chapterPicker option{background:#081b30;color:white}
 #skipPoster{display:flex;align-items:center;gap:5px}
 #skipPoster svg{width:14px;height:14px;fill:currentColor;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}
 #skipPoster:hover,#hint button:hover,#quickTools select:hover{background:#1c3950}
 #chapters button{flex:1 1 auto;min-width:0}
 #chapters[style*="--label-size"] button{font-size:var(--label-size)}
 #summary,#hint,#chapterPicker{display:none}
 @container(max-width:650px){
  header img{width:min(38cqw,calc(90cqw - 186px));margin-left:-1.8cqw}
  #quickTools{gap:4px}
  #quickTools select,#skipPoster{font-size:clamp(11px,3cqw,13px);height:34px;padding-inline:8px}
  #quickTools select{padding-right:2px}
  #skipPoster svg{display:none}
 }
 @container(max-width:350px){
  header img{width:32cqw}
  #quickTools select,#skipPoster{font-size:10.5px;padding-left:6px}
 }
 @container(orientation:landscape) and (max-width:850px){
  #chapters{gap:3px}
 }
 @container(orientation:landscape) and (max-width:630px){
  #chapters button{font-size:clamp(8px,1.32cqw,10px)}
  #chapters{flex:1}
 }
 @container(orientation:portrait){#chapters{gap:4px}}

 /* The last chapter uses the largest uncropped 4:5 image that fits. */
 :host(.recapping) :is(header,#story,#cue,#source,#lap,#flash,#illustration){visibility:hidden;pointer-events:none}
 :host(.recapping) :is(#visual,#world,#flat,#snow){opacity:.15}
 :host(.recapping) #summary{display:block;position:absolute;inset:0 0 38px;z-index:3}
 #summary img{display:block;width:100%;height:100%;object-fit:contain;cursor:zoom-in;user-select:none;-webkit-user-drag:none}
 :host(.recapping) footer{z-index:4;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:5px}
 :host(.recapping) #hint{display:flex;align-items:center;justify-content:center;gap:10px;font:600 12px DM,Arial,sans-serif;color:#eff6ff;white-space:nowrap;font-variant-numeric:tabular-nums}
 #hint b{color:var(--accent,#ffb15d)}
 #hint button{padding:5px 9px;border-radius:24px;border:1px solid #ffffff60;background:#061a2d99;font-size:12px;font-weight:700;color:white}
 :host(.recapping) #autoNext{position:static}
 :host(.recapping) #autoNext span{display:inline}
 :host(.recapping) :is(#control,#controls){display:flex;align-items:center;justify-content:center;gap:6px}
 :host(.recapping) .transport{height:32px;width:32px}
 :host(.recapping) #info{font-size:12px;padding:6px 9px}
 :host(.recapping) #info svg{display:none}

 /* Keep the full chapter list in the unused space below a tall screen's poster. */
 :host(.recapping[data-layout=tall]) #summary{bottom:116px}
 :host(.recapping[data-layout=tall]) footer{height:116px;flex-direction:column;padding:4px 3%}
 :host(.recapping[data-layout=tall]) #chapters{flex:none;width:100%}
 :host(.recapping[data-layout=tall]) #chapters button{padding:10px 0 2px;text-align:center;font-size:clamp(10px,3cqw,15px)}

 /* In landscape, dock the timeline beside the poster so the page uses all the height. */
 :host(.recapping[data-layout=side]) #summary{inset:0 auto 0 min(50cqw - 40cqh,100cqw - 80cqh - 124px);width:80cqh}
 :host(.recapping[data-layout=side]) footer{inset:0 0 0 auto;width:clamp(124px,50cqw - 40cqh,182px);padding:8px;flex-direction:column;gap:clamp(8px,2.4cqh,26px)}
 :host(.recapping[data-layout=side]) #hint{flex-direction:column;font-size:13px}
 :host(.recapping[data-layout=side]) #hint b{font-size:16px}
 :host(.recapping[data-layout=side]) #chapters{flex:none;flex-direction:column;gap:6px;width:100%;max-width:126px}
 :host(.recapping[data-layout=side]) #chapters button{flex:none;padding:9px 0 0;text-align:left;font-size:clamp(12px,1.72cqh,15px)}
 :host(.recapping[data-layout=side]) :is(#control,#controls){display:grid;grid-template-columns:repeat(2,40px);justify-items:center;gap:9px}
 :host(.recapping[data-layout=side]) :is(#info,#autoNext){grid-column:1/-1;width:104px;padding:7px 4px;font-size:12px}
 :host(.recapping[data-layout=side]) .transport{width:38px;height:38px}
 :host(.recapping[data-layout=side]) #autoNext span{display:inline}

 /* In tight layouts, keep every chapter one menu away. */
 :host(.recapping[data-layout=compact]) footer{height:38px;flex-direction:row;gap:6px}
 :host(.recapping[data-layout=compact]) #chapters{display:none}
 :host(.recapping[data-layout=compact]) #chapterPicker{display:block;order:-1;height:30px;max-width:103px;padding-left:8px;font-size:12px}
 :host(.recapping[data-layout=compact]) #hint b{display:none}
 :host(.recapping[data-layout=compact]) #hint{gap:6px}
 @container(max-width:525px){
  :host(.recapping[data-layout=compact]) #info,:host(.recapping[data-layout=compact]) #autoNext span{display:none}
  :host(.recapping[data-layout=compact]) #autoNext{min-height:30px;padding:4px 6px}
 }
 @container(max-width:390px){
  :host(.recapping[data-layout=compact]) #chapterPicker{font-size:11px;max-width:87px;padding-left:5px}
  :host(.recapping[data-layout=compact]) :is(#hint,footer,#control,#controls){gap:4px;font-size:11px}
  :host(.recapping[data-layout=compact]) #hint button{font-size:11px;padding:5px 6px}
  :host(.recapping[data-layout=compact]) .transport{width:29px;height:29px}
 }
 @container(max-width:346px){
  :host(.recapping[data-layout=compact]) #autoNext{display:none}
 }
 @container(max-height:550px){
  :host(.recapping[data-layout=side]) #chapters{display:none}
  :host(.recapping[data-layout=side]) #chapterPicker{display:block;order:-1;height:32px;font-size:12px;max-width:108px}
  :host(.recapping[data-layout=side]) #hint b{display:none}
  :host(.recapping[data-layout=side]) footer{gap:9px}
 }
 @container(max-height:300px){
  :host(.recapping[data-layout=side]) #info{display:none}
 }
 `;
 if(s.full)style.textContent+=` :host(.immersive) :is(header,footer){
  visibility:hidden!important;pointer-events:none!important;inset:0 0 auto!important;
  height:var(--cap)!important;width:100%!important;min-height:0!important;overflow:hidden!important
 }
 :host(.immersive) footer{inset:auto 0 0!important;height:var(--belt)!important}
 :host(.immersive) :is(header,footer) *{visibility:hidden!important}
 :host(.immersive) #source{display:none}
 :host(.immersive.recapping) #summary{
  display:block;inset:var(--sheet-top,var(--cap)) var(--sheet-side,0px) calc(var(--belt) + var(--sheet-extra,0px))!important;width:auto!important;height:auto!important;
  background:#051221
 }
 :host(.immersive.recapping) :is(#edition,#app){background:#051221;min-height:0}
 :host(.immersive.recapping) :is(#world,#flat,#snow,#visual){visibility:hidden}
 :host(.immersive) #app{min-height:0}
 @container (orientation:landscape){
  :host(.immersive) #cue{bottom:max(14%,var(--belt))}
 }
`;
 root.append(style);
 const fit=()=>{
  if(s.dead)return;
  const {width,height}=host.getBoundingClientRect();
  if(host.classList.contains('recapping')){
   const layout=width-height*.8>=124?'side':height-width*1.25>=116?'tall':'compact';
   if(host.dataset.layout!==layout)host.dataset.layout=layout;
   chapters.style.removeProperty('--label-size');
   if(layout!=='tall')return;
  }
  // Preserve descriptive chapter labels without letting neighbouring labels touch.
  chapters.style.removeProperty('--label-size');
  let size=parseFloat(getComputedStyle(tab).fontSize);
  while(size>8&&[...chapters.children].some(b=>b.scrollWidth>b.clientWidth+1)){
   size-=.5;chapters.style.setProperty('--label-size',size+'px');
  }
 };
 const observer=new ResizeObserver(fit);observer.observe(footer);observer.observe(host);observer.observe(chapters);
 const duration=15;
 let elapsed=0,active=false,playing=false,complete=false,held=false;
 const last=()=>s.full?$('#next').disabled:!host.closest('article')?.nextElementSibling;
 function update(){
  if(!active)return;
  const label=last()?'End of list':complete?'Complete':!autoNext?'Auto-next off':!playing?'Paused':'Next in '+Math.max(1,Math.ceil(duration-elapsed))+'s';
  if(counter.textContent!==label)counter.textContent=label;
  if(s.full){
   const status=$('#recapStatus');
   const adjustable=autoNext&&!summariesOnly&&!last()&&!complete;
   const description=adjustable?(playing?label+' · Pause':'Resume auto-next'):label;
   if(status.textContent!==description){status.textContent=description;status.disabled=!adjustable}
  }
  const value=String(Math.min(1,elapsed/duration));
  tab.style.setProperty('--played',value);tab.style.setProperty('--progress',value);
 }
 function enter(){
  active=true;elapsed=0;complete=false;
  host.classList.add('recapping');
  if(s.full)$('#reader').classList.add('recapMode');
  for(const b of earlier){
   b.setAttribute('aria-current','false');
   b.style.setProperty('--played','1');b.style.setProperty('--progress','1');
  }
  tab.setAttribute('aria-current','true');
  fit();update();
 }
 function leave(){
  if(!active)return;
  // On a wide feed, the bottom of a poster can be a full screen below
  // the start of its film. Follow an explicit replay or chapter selection.
  const follow=!s.dead&&!s.full&&matchMedia('(min-width:936px)').matches&&
   (root.activeElement||footer.matches(':hover'))&&host.getBoundingClientRect().top<$('header').getBoundingClientRect().bottom;
  active=false;complete=false;held=false;
  host.classList.remove('recapping');delete host.dataset.layout;
  if(follow)host.closest('article')?.scrollIntoView({block:'start',behavior:'instant'});
  if(s.full)$('#reader').classList.remove('recapMode');
  tab.setAttribute('aria-current','false');
  tab.style.setProperty('--played','0');tab.style.setProperty('--progress','0');
 }
 function jump(focus=true){
  if(!active)enter();
  held=true;s.player.motion(false);update();
  if(focus&&(root.activeElement===skip||(!root.activeElement&&s.full)))(picker.offsetWidth?picker:tab).focus({preventScroll:true});
 }
 skip.onclick=tab.onclick=jump;
 return {
  jump,leave,
  get active(){return active},
  get complete(){return complete},
  get replay(){return active&&(summariesOnly||last()||complete||!autoNext)},
  status(on){playing=on;if(active&&on)held=false;update()},
  refresh(){
   if(!active)return;
   if(summariesOnly||!autoNext||last())s.player.motion(false);
   else if(!held&&!complete&&!$('#reader').classList.contains('effects-off'))s.player.motion(true);
   update();
  },
  hold(){if(active&&!complete)held=true},
  step(seconds){
   if(!active){enter();seconds=0}
   if(summariesOnly||last()||!autoNext||complete)return false;
   const now=performance.now();
   if(document.hidden||!s.active||panel.open||heldPointers.size||now-interactionTime<450||
      (s.full?$('#reader').classList.contains('enlarged'):touchFeed||document.activeElement===search||now-scrollTime<700))return true;
   elapsed+=seconds;
   if(elapsed>=duration){
    const result=finishedStory(s);
    if(result!=='wait'){complete=true;update();return false}
   }
   update();return true;
  },
  dispose(){observer.disconnect();leave()}
 };
}
function syncPlayers(){
 if(!panel.isConnected)return;
 const reader=$('#reader').open;
 const focused=reader?readerPlayer:browsePage?null:feedFocus();
 for(const s of [...feedPlayers,readerPlayer]){
  if(!s?.player)continue;
  // Returning to an inline story after a one-off replay should show its poster again.
  if(summariesOnly&&!s.full&&s.active&&s!==focused&&!s.chapter.active)s.chapter.jump(false);
  s.active=!document.hidden&&!panel.open&&s.visible&&s===focused&&s.el.isConnected&&
   !(s.full&&$('#reader').classList.contains('teaching'));
  s.player.visible(s.active);
 }
}
function unmountStory(s){
 if(!s)return;
 s.dead=true;s.updatePending?.();s.chapter?.dispose();s.observer?.disconnect();s.player?.dispose();s.el.remove();
 if(s.full)$('#reader').classList.remove('skiMode');
}
function mountStory(holder,post,full,showRecap=false){
 const el=document.createElement('div');
 el.className=full?'skiView immersive':'skiView';el.setAttribute('role','region');el.setAttribute('aria-label',post.title+' · Animated story');
 const s={el,full,visible:full,dead:false};
 async function load(){
  if(s.dead||s.loading||s.player||(!full&&!showExplainer(post)))return;
  s.loading=true;
  try{
   const [module,drawFilm]=await Promise.all([
    post.id==='auli'?import('./auli-story.js?v=8'):import('./stories/player.js?v=13'),
    isFilm(post)?films[post.id]():null
   ]);
   if(s.dead||!holder.isConnected||(!full&&!s.inView))return;
   if(!showExplainer(post)){
    if(full)$('#reader').classList.replace('skiPending','recapMode');
    return;
   }
   holder.append(el);
   s.player=module.mount(el,{
    post,drawFilm,
    autoplay:!summariesOnly&&!$('#reader').classList.contains('effects-off'),
    get speed(){return full&&viewer.fastRate()||storySpeed},
    timeline:full?viewer.timeline:null,
    posterChapter:()=>s.chapter=posterChapter(s,post),
    details(html){
     if(s.dead||panel.open)return;
     panel.className='skiDetails';
     inner.innerHTML='<div class="dialogtop"><h2 id="dtitle">'+esc(post.title)+'</h2>'+act('close','close','Close')+'</div><div class="dialogbody detail">'+html+'</div>';
     panel.showModal();panel.scrollTop=0;
     inner.querySelector('[data-op=close]').focus({preventScroll:true});
    }
   });
   if(full){
    // The poster can decode before the player. Keep it hidden through the
    // asynchronous imports, switching directly to the mounted film.
    $('#reader').classList.replace('skiPending','skiMode');
    if(isFilm(post))viewer.loadNearby();
   }
   addAutoSwitch(s);
   el.classList.add('loaded');
   s.updatePending?.();
   el.classList.toggle('reading',summariesOnly);
   if(summariesOnly||showRecap)s.chapter.jump(!summariesOnly&&!full);
   if(full)viewer.readyTools(s);
   syncPlayers();
  }catch(err){
   if(s.dead)return;
   unmountStory(s);
   if(full){
    $('#reader').classList.remove('skiPending');
    $('#reader').classList.add('recapMode');
    viewer.notify('Explainer unavailable. Showing the poster.');viewer.resumeBackground();viewer.loadNearby();
   }
  }finally{s.loading=false}
 }
 if(full)load();
 else if(window.IntersectionObserver){
  // Reserve the player before the first scroll or paint, even on cached images.
  s.updatePending=()=>holder.classList.toggle('skiPending',
   !s.dead&&!s.player&&!summariesOnly&&showExplainer(post));
  s.updatePending();
  s.observer=new IntersectionObserver(([entry])=>{
   if(s.dead)return;
   // Begin loading at the edge. Keep the existing playback threshold.
   s.inView=entry.isIntersecting;
   s.visible=s.inView&&entry.intersectionRatio>=.35;
   if(s.inView&&!$('#reader').open)load();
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
 for(const holder of all('#feed .skiCard')){
  const post=get(holder.closest('article').dataset.id);
  if(showExplainer(post))feedPlayers.add(mountStory(holder,post,false));
 }
}
new MutationObserver(()=>{
 if(!panel.isConnected)return;
 if(!$('#reader').open)for(const s of feedPlayers)if(s.inView)s.load();
 syncPlayers()
}).observe($('#reader'),{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',syncPlayers);
new MutationObserver(syncPlayers).observe(panel,{attributes:true,attributeFilter:['open']});

function item(p,i){
 const badge=(dueLabel(p)||labelPriority(p))+'<span class="readFlag" data-seen="'+key(p)+'"></span>';
 if(mode==='grid')return `<button class="tile" aria-label="${esc(p.title)}" data-jump="${key(p)}">${imageTag(p,i)}${badge}<strong>${esc(p.title)}</strong></button>`;
 return `<article class="post" data-id="${key(p)}" aria-label="${esc(p.title)}" style="${tint(p)}">
 <div class="cardhead"><button class="identity" data-filter="${esc(p.topic)}"><span class="round">${icon(topic(p.topic)[0])}</span><span style="text-align:left"><b>${esc(p.topic)}</b><span class="tiny">${esc(p.issuer)} · ${page==='Feed'&&byNotice()?esc(noticeStamp(p,phone.matches)):date(p.date)}</span></span></button>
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
 const source=page==='Feed'&&(byNotice()||(!terms.length&&!filter))?feedOrder:posts;
 visible=source.filter(p=>(!groups[page]||groups[page].has(key(p)))&&(!filter||filter===p.topic)&&terms.every(t=>[p.title,p.issuer,p.topic,p.caption,p.more,p.issued,date(p.date),JSON.stringify(p.events),p.id==='women'?JSON.stringify(sports):''].join(' ').toLowerCase().includes(t)));
 const feedTitle=byNotice()?'Latest':'For You';
 sortControl.hidden=page!=='Feed';
 sortControl.classList.toggle('active',byNotice());
 sortControl.querySelector('span').textContent=byNotice()?'Notice date':'Sort';
 sortControl.title=byNotice()?'Notice date · Latest first':'Sort feed';
 $('#title').textContent=terms.length?'Search results':(filter|| (page==='Feed'?feedTitle:page));
 browseNav();
 all('[data-mode]').forEach(b=>{let yes=b.dataset.mode===mode;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 if($('#feedReading'))$('#feedReading').hidden=cal;
 $('.toggle').style.display=cal?'none':'';$('#chips').hidden=page!=='Feed';$('#chips').style.cssText=page!=='Feed'?'display:none':'';
 all('.topic,.chip').forEach(b=>{let yes=filter===b.dataset.filter;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)});
 const dates=cal?events.filter(e=>visible.includes(e.p)):[];
 const swiping=mode==='swipe'&&!cal&&visible.length>0;
 document.body.classList.toggle('swiping',swiping);
 const choose=$('#choose-topic');
 choose.hidden=!swiping||page!=='Feed';
 document.body.classList.toggle('topic-picker',!choose.hidden);
 choose.querySelector('span').textContent=filter||feedTitle;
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
 if(next==='Feed'&&!f)feedOrder=sortedFeed();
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
 if(type==='zoom'){
  const recap=feeds.querySelector('article[data-id="'+key(p)+'"] .recapping');
  viewer.start(p,false,null,!!recap);return;
 }
 dismissReaction();
 activePost=p;
 let title='',html='';
 const revised=p.id==='women';
  const publicLink=shareLink(p);
  const update=!p.update?'':ext(channel+'/'+p.update,'wa',revised?'Original WhatsApp post (old event date)':'Open this post on WhatsApp');
  const copyLabel='Copy poster link';
  const source=(p.id==='transfers'?ext('https://e-hrms.gov.in/home','out','e-HRMS 2.0'):'')+(p.source?ext(p.source,'doc',p.id==='portal'?'Read the PIB release':'Open official PDF'):'')+(p.second?ext(p.second,'out','Read the PIB release'):'');
  const pdf=!p.update&&!p.embedded?ext('cards/'+p.id+'.pdf','doc','Open tour poster PDF'):'';
  const download=pdf+'<a class="dialogline" href="'+image(p)+'" download="Sarkari-News-Dekha-'+p.id+'.png">'+icon('down')+'Download infographic</a>';
  if(type==='read'){
   title='Story details';
   html=`<div class="detail"><div class="tiny">${esc(p.issuer)} · ${esc(p.issued||date(p.date))}</div><h3>${esc(p.title)}</h3><p>${esc(p.caption)}</p>
    ${p.id==='women'?sportDetail():p.more?'<p>'+esc(p.more)+'</p>':''}
    ${p.id==='transfers'?'<h4>e-HRMS help</h4><p>011-43025373 · support.ehrms-dopt@gov.in</p>':''}
     ${p.events.length?'<h4>Key dates</h4>'+p.events.map(e=>'<p><b>'+date(e[0])+'</b> · '+esc(e[2])+'</p>').join(''):''}
    ${!p.update?'<p>'+esc(tourRules)+'</p>':''}
    ${nextDue(p)?calendarFile(nextDue(p)):''}
    <p class="note">Check the original notice and any amendments before acting.</p>
    <hr>${source}${update}${download}</div>`;
  }else if(type==='share'){
   title='Share this post';
   html='<p>'+esc(p.title)+'</p><a class="posterURL" href="'+publicLink+'">'+publicLink+'</a>'+option('copy','link',copyLabel)+(navigator.share?option('native','share','Share via…'):'')+ext('https://wa.me/?text='+encodeURIComponent(p.title+'\n'+publicLink),'wa','Share on WhatsApp')+download;
  }else{
   title='Post options';html='<p class="gestureNotes">Swipe left for the previous story or right for the next. Swipe diagonally up-left for Not interested or up-right to Like. Double-tap to Like, or hold to save. Vertical scrolling still works.</p>'+option('interest','heart',groups.Liked.has(key(p))?'Remove like':'Interested · Like')+option('less','minus',less.has(key(p))?'Undo not interested':'Not interested')+update+option('copy','link',copyLabel)+download+source+option('read','doc','Read story details');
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
 if(Math.hypot(e.clientX-touchFeed.x,e.clientY-touchFeed.y)>10){clearTimeout(feedHold);cancelTap()}
});
// Keep native vertical scrolling. Reserve intentional diagonal strokes on the
// poster before the browser takes over the gesture and cancels its pointer.
feeds.addEventListener('touchmove',e=>{
 if(!touchFeed||e.touches.length!==1||!e.cancelable)return;
 const x=Math.abs(e.touches[0].clientX-touchFeed.x),y=Math.abs(e.touches[0].clientY-touchFeed.y);
 if(x>y*.5)e.preventDefault();
},{passive:false});
feeds.addEventListener('pointercancel',dropTouch);
feeds.addEventListener('pointerup',e=>{
 if(feedHeld){feedHeld=false;preventTapUntil=performance.now()+500}
 const t=touchFeed;dropTouch();if(!t||e.pointerId!==t.id)return;
 const x=e.clientX-t.x,y=e.clientY-t.y;
 if(Math.hypot(x,y)<10)return;
 cancelTap();preventTapUntil=performance.now()+500;
 const action=swipeAction(x,y,t.poster.clientWidth);
 if(action==='Liked'||action==='Less'){
  applyChoice(t.p,action);reactionEffect(t.poster,action);
 }else if(action&&Math.abs(x)>Math.abs(y)){
  const article=t.poster.closest('article');
  const next=action==='next'?article.nextElementSibling:article.previousElementSibling;
  if(!next){toast(action==='next'?'Last poster':'First poster');return}
  const behavior=motionPreference.matches?'instant':'smooth';
  if(mode==='swipe')feeds.scrollTo({top:[...feeds.children].indexOf(next)*feeds.clientHeight,behavior});
  else next.scrollIntoView({block:'start',behavior});
 }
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
 if(d.page==='Browse'){showBrowse();return}
 if(d.page&&browsePage){
  if(d.page==='Feed'&&page==='Feed'){returnFromBrowse();return}
  hideBrowse();
 }
 if(d.page){change(d.page);return}
 if(d.jump){if(online&&get(d.jump))viewer.start(get(d.jump));else jump(d.jump);return}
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
 if(panel.open||viewer.isOpen()||e.target===feedSort)return;
 if(browsePage){
  if(e.key==='Escape')returnFromBrowse();
  if(e.key==='/'&&e.target!==$('#libQuery')&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();$('#libQuery').focus()}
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
// News Dekha opening ident and reader background.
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
 let tickId=0,clock=0,previousTime=0;
 let xGoal=0,yGoal=0,mx=0,my=0,posterWidth=0,posterHeight=0;
 let ambient=blue;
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
  const a=life*.9+t*.09;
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
  if(!reader.open||document.hidden||disabled||reader.matches('.skiMode,.recapMode,.enlarged')||document.querySelector('#panel').open)return;
  if(!paint)prepare();
  const age=reveal?(reveal.currentTime??0)*1.84/introDuration:Infinity;
  const intro=age>=0&&age<1.54;
  const frameMS=intro?15.5:low?63:portrait?48:39;
  if(now-previousTime<frameMS){wake();return}
  const delta=Math.min(.075,Math.max(0,(now-previousTime)*.001));clock+=delta;previousTime=now;
  mx+=.075*(xGoal-mx);my+=.075*(yGoal-my);
  head=0;ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';
  const pulse=0;
  stars(clock,pulse);
  const intensity=mix(blue,ambient,.64);
  filaments(clock,pulse,-1,mix(gold,fire,.21));
  filaments(clock,pulse,1,intensity);
  if(intro){
   iris(clock,age/1.54,true);emblem(age);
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
   cancelIntro();cancelAnimationFrame(tickId);tickId=0;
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
  cancelIntro();ambient=tone[topic]||blue;
  size();sync();
  if(initial)intro();
 }
 function close(){
  cancelIntro();cancelAnimationFrame(tickId);tickId=0;previousTime=0;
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
  if(!summariesOnly&&e.persisted&&reader.open&&!reader.classList.contains('enlarged')&&!document.querySelector('#panel').open)intro();
 });
 document.querySelector('#panel').addEventListener('close',wake);
 return {open,close,wake,size,skip:cancelIntro,replay,enabled:()=>!disabled};
}
const viewer=(()=>{
 const dlg=$('#reader'),stage=$('#stage'),print=$('#print');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const cover=$('meta[name="theme-color"]');
 // In focus mode keep the film itself free of background effects.
 const fx={open(){},close(){},size(){},wake(){},skip(){},replay(){},enabled:()=>!reduce.matches};

  // A reference belongs to the issuing body. The feed's numeric post ID is unrelated.
 const tourRef='CCSCSB · Circular 125/1/2023-24-CCSCSB';
 const references={
  transfers:'DoPT · OM No. 6/6/2026-CS-I(S)',
  emergency:'CGHS · F. No. Z.16025/298/2026/CGHS-III/EHS(8434567)/I/3925459/2026',
  ehrms:'MoHFW · F. No. 44/69/MCTC/CGHS2022(Part1)/EHS(8407722)/I/3924959/2026',
  portal:'PIB · Release ID 2355311',women:'CCSCSB · Corrigendum 211/1/2022-23/CCSCSB',
  chess:'CCSCSB · F. No. 6/2/2026-27/CCSCSB',training:'NPC · Annual Training Calendar',
  director:'DoPT · Order No. 3/2/2026-CS.I (D)',deputy:'DoPT · Order No. 4/6/2026-CS.I (D)',
  'uttarkashi-harsil':tourRef,auli:tourRef,'sikkim-gangtok':tourRef
 };
 const glyph={
  resume:'<path fill="currentColor" stroke="none" d="M6 3l15 9L6 21z"/>',
  pause:'<path stroke-width="4" stroke-linecap="butt" d="M8 4v16M16 4v16"/>',
  prev:'<path stroke-width="2.4" d="M5 5v14"/><path fill="currentColor" stroke="none" d="M19 4 7 12l12 8Z"/>',
  next:'<path stroke-width="2.4" d="M19 5v14"/><path fill="currentColor" stroke="none" d="M5 4l12 8L5 20Z"/>',
  back:'<path d="M3.3 9a9 9 0 1 1-.3 5M3 4v5h5"/>',
  ahead:'<path d="M20.7 9A9 9 0 1 0 21 14M21 4v5h-5"/>',
  poster:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8M8 12h8M8 17h5"/>',
  replay:'<path d="M3.3 9a9 9 0 1 1-.3 5M3 4v5h5"/><path fill="currentColor" stroke="none" d="M10 8l6 4-6 4Z"/>'
 };
 const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+glyph[name]+(['back','ahead'].includes(name)?'<text x="12" y="16.3" font-size="11.5" font-weight="700" stroke="none" fill="currentColor" text-anchor="middle">5</text>':'')+'</svg>';
 const control=(id,name,label)=>'<button type="button" id="'+id+'" aria-label="'+label+'" title="'+label+'">'+(name?svg(name):'')+'</button>';
 // A chapter has a name and a jump target. Keep the two film engines as
 // the source of timings so that chapters made of multiple shots stay intact.
 dlg.classList.add('cinema','quiet');
 dlg.insertAdjacentHTML('beforeend','<div id="noticeRef" aria-live="polite"><strong></strong><span></span></div>'+
  '<div id="filmBar">'+
  '<div id="transport" role="group" aria-label="Playback">'+control('jumpBack','back','Back 5 seconds (J)')+control('filmPlay','pause','Pause')+control('jumpAhead','ahead','Forward 5 seconds (L)')+control('filmRate','','Increase speed')+'</div>'+
  '<nav id="filmParts" aria-label="Story chapters"></nav>'+
  '<div id="filmSocial" role="group" aria-label="Story actions"></div></div>'+
  '<div id="gestureGuide" aria-hidden="true"></div>');
 const bar=$('#filmBar'),ref=$('#noticeRef'),parts=$('#filmParts'),transport=$('#transport'),guide=$('#gestureGuide');
 transport.prepend($('#previous'));$('#filmRate').before($('#next'));
 $('#previous').innerHTML=svg('prev');$('#next').innerHTML=svg('next');
 $('#filmSocial').append($('#rLike'),$('#rShare'),$('#rSave'));
 // The information rails reuse the reader actions and are only exposed on a summary.
 const recapLeft=document.createElement('aside'),recapRight=document.createElement('aside');
 recapLeft.id='recapLeft';recapRight.id='recapRight';
 recapLeft.setAttribute('aria-label','Browse and story position');
 recapRight.setAttribute('aria-label','Notice and reading options');
 const brand=$('.reader-brand'),info=$('.reader-info'),zoomTools=$('.readerZoom');
 const reading=$('#readerReading'),more=$('#rMore'),details=$('#rDetails');
 const refLine=document.createElement('div');
 refLine.id='recapReference';info.append(refLine);
 const auto=document.createElement('button');
 auto.id='recapAuto';auto.type='button';auto.className='readingSwitch';
 auto.setAttribute('role','switch');auto.setAttribute('aria-label','Auto-next');
 auto.innerHTML='<span>Auto-next</span><i aria-hidden="true"></i>';
 auto.onclick=()=>{
  if(!still){readerPlayer?.el.shadowRoot?.querySelector('#autoNext')?.click();return}
  autoNext=!autoNext;still.paused=!autoNext;
  try{localStorage.setItem('snd-auto-next',autoNext?'on':'off')}catch{}
  refreshSwitches();updateStill();
 };
 const status=document.createElement('button');
 status.id='recapStatus';status.type='button';
 status.onclick=()=>{
  if(still){still.paused=!still.paused;updateStill();return}
  const s=readerPlayer;
  if(!s?.chapter?.active||!autoNext||summariesOnly||s.chapter.complete)return;
  const play=!s.player.playing;
  if(!play)s.chapter.hold();
  s.player.motion(play);
 };
 const sourceLink=document.createElement('a');
 sourceLink.id='notificationPDF';sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';
 sourceLink.onclick=()=>{
  if(still){still.paused=true;updateStill()}
  else readerPlayer?.chapter?.jump(false);
 };
 const storyName=document.createElement('h2');storyName.id='summaryTitle';
 brand.title='Replay explainer';brand.setAttribute('aria-label','Replay explainer');
 brand.onclick=()=>{if(!travelling&&readerPlayer?.chapter?.active)playPause()};
 recapLeft.append(brand,$('#browseReader'),$('#dueReader'),info);
 recapRight.append(storyName,sourceLink,details,more,zoomTools);
 if(reading)recapRight.append(reading);
 recapRight.append(auto,status);
 dlg.append(recapLeft,recapRight);

 // Only link verified notice documents. A poster PDF is a different publication.
 const tourPage={'uttarkashi-harsil':5,auli:6,'sikkim-gangtok':7};
 function setSummarySource(story){
  storyName.textContent=story.title;
  refLine.textContent=references[story.id]||story.issuer;
  sourceLink.removeAttribute('href');sourceLink.hidden=true;
  if(story.id==='transfers')return; // The signed annexure contains private officer data.
  let url=story.source,label='View Notification PDF';
  if(tourPage[story.id])url='assets/notices/adventure-sports.pdf#page='+tourPage[story.id];
  else if(story.id==='training'){
   url='assets/notices/training-calendar.pdf';label='View Training Calendar PDF';
  }else if(story.id==='portal')label='View PIB release';
  else if(!url||!(/\.pdf(?:$|[?#])/i.test(url)||url.includes('/PublicFileDownload/')))return;
  if(!url)return;
  sourceLink.innerHTML=icon('doc')+'<span>'+esc(label)+'</span>'+icon('out');
  sourceLink.href=url;sourceLink.hidden=false;
 }

 let hideBar,fast=0,observePlayer=null,activeTime=0,runTime=0;
 let guideTimer,guideShown=false,lastPart=-1,partButtons=[],partData=[];
 const guideKey='snd-reader-guide-1';
 const touchUI=()=>matchMedia('(pointer: coarse)').matches||(!matchMedia('(hover:hover)').matches&&navigator.maxTouchPoints>0);
 const direction=(deg)=>'<svg class="gestureArrow" viewBox="0 0 80 64" aria-hidden="true"><g transform="rotate('+deg+' 40 32)"><circle cx="15" cy="32" r="8" fill="currentColor" stroke="none"/><path d="M30 32H68M52 16L68 32 52 48"/></g></svg>';
 const tip=(symbol,action,how)=>'<div class="guideTip"><div>'+symbol+'</div><b>'+action+'</b><span>'+how+'</span></div>';
 const keyCap=text=>'<kbd>'+text+'</kbd>';
 function showGuide(force=false){
  if(!dlg.open||!readerPlayer?.player||readerPlayer.chapter.active||document.hidden)return;
  const touch=touchUI(),key=guideKey+(touch?'-touch':'-desktop');
  if(!force){
   if(guideShown)return;
   try{if(localStorage.getItem(key))return}catch{}
   if(!dlg.classList.contains('quiet'))return;
  }
  const manual=readerPlayer.player.manual;
  clearTimeout(hideBar);clearTimeout(guideTimer);
  guide.classList.toggle('touch',touch);
  const speed=manual?'Next section':'Faster';
  const left=manual?'Previous section':'Back 5 seconds';
  guide.innerHTML=touch?
   '<div class="gesturePairs">'+tip(direction(-135),'Not interested','Swipe up-left')+tip(direction(-45),'Like','Swipe up-right')+
    tip(direction(180),'Previous story','Swipe left')+tip(direction(0),'Next story','Swipe right')+'</div>'+
   '<div class="tapZones">'+tip(svg('back'),left,'Tap left')+tip(svg(manual?'next':'pause'),manual?'Next':'Play / pause','Tap centre')+
    tip(manual?svg('next'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5l7 7-7 7M12 5l7 7-7 7"/></svg>',speed,manual?'Tap right':'Repeat right taps')+'</div>'+
   '<p>Double-tap the centre to like</p>':
   '<div class="guideLead">'+
   '<svg viewBox="0 0 90 74" aria-hidden="true"><path d="M30 9v45l12-11 12 22 10-6-13-21 18-2Z" fill="currentColor" stroke="none"/><path d="M21 15H9m14 10-8 8M14 1l8 6M40 9l7-7"/></svg>'+
   '<b>Move the mouse to show controls</b><span>Click a chapter to go straight to it</span></div>'+
   '<div class="deskKeys">'+tip(keyCap('←')+keyCap('→'),'Change story','Arrows or scroll')+
    tip(keyCap('Space'),manual?'Next chapter':'Play / pause','Or click the film')+
    tip(keyCap('J')+keyCap('L'),manual?'Change chapter':'Back / forward',manual?'One at a time':'5 seconds')+
    (manual?'':tip(keyCap('S'),'Speed','Press to increase'))+tip(keyCap('Esc'),'Exit','Return to the page')+'</div>';
  dlg.classList.add('quiet','teaching');
  guideShown=true;
  try{localStorage.setItem(key,'1')}catch{}
  syncPlayers();
  guideTimer=setTimeout(()=>endGuide(),touch?6200:5100);
 }
 function endGuide(){
  clearTimeout(guideTimer);
  if(!dlg.classList.contains('teaching'))return;
  dlg.classList.remove('teaching');
  syncPlayers();
 }
 function showBar(){
  if(!dlg.open)return;
  endGuide();
  clearTimeout(hideBar);if(dlg.classList.contains('quiet'))drawParts();dlg.classList.remove('quiet');
  hideBar=setTimeout(()=>{
   if(!dlg.open||panel.open||(bar.matches(':hover')&&matchMedia('(hover:hover)').matches)||
      bar.querySelector(':focus-visible')||heldPointers.size)return;
   dlg.classList.add('quiet');
  },3200);
 }
 function drawParts(){
  if(!partData.length)return;
  const poster=readerPlayer?.chapter?.active;
  let currentPart=poster?partData.length:0;
  if(!poster)while(currentPart+1<partData.length&&activeTime>=partData[currentPart+1].at)currentPart++;
  if(lastPart!==currentPart){
   partButtons.forEach((el,i)=>{
    el.setAttribute('aria-current',i===currentPart?'step':'false');
    el.classList.toggle('complete',i<currentPart);
    el.style.removeProperty('--done');
   });
   lastPart=currentPart;
  }
  if(!poster){
   const at=partData[currentPart].at,end=partData[currentPart+1]?.at||runTime;
   const pct=end>at?clamp((activeTime-at)/(end-at),0,1):0;
   partButtons[currentPart].style.setProperty('--done',Math.round(pct*100)+'%');
  }
 }
 function timeline(t,duration){
  const changed=Math.floor(activeTime*12)!==Math.floor(t*12);
  activeTime=t;runTime=duration;
  if(changed&&!dlg.classList.contains('quiet'))drawParts();
 }
 function drawTools(){
  const s=readerPlayer,poster=s?.chapter?.active;
  const film=s?.player,playing=film?.playing;
  const mode=poster?'replay':film?.manual?'next':playing?'pause':'resume';
  const action=$('#filmPlay');
  if(action.dataset.mode!==mode){
   action.dataset.mode=mode;action.innerHTML=svg(mode);
   button('#filmPlay',poster?'Replay explainer':film?.manual?'Next chapter':playing?'Pause':'Play');
  }
  const rate=fast||storySpeed;
  $('#filmRate').textContent=rate+'×';
  $('#filmRate').classList.toggle('boost',!!fast);
  button('#filmRate','Playback speed '+rate+'× · change speed (S)');
  dlg.classList.toggle('noTimeline',!film||!!poster||!!film.manual);
  dlg.classList.toggle('stillOnly',!film);
  action.disabled=!film;
  drawParts();
 }
 function resetTools(){
  clearTimeout(hideBar);clearTimeout(guideTimer);observePlayer?.disconnect();fast=0;
  activeTime=runTime=0;partData=[];partButtons=[];lastPart=-1;parts.replaceChildren();
  dlg.classList.remove('teaching');dlg.classList.add('quiet','noTimeline','stillOnly');
 }
 function readyTools(s){
  if(!s.full||s.dead)return;
  partData=s.player.chapters;
  const nativeTabs=s.el.shadowRoot.querySelectorAll('#chapters button');
  partButtons=[...partData,{title:'Summary'}].map(({title},i)=>{
   const btn=document.createElement('button'),poster=i===partData.length;
   btn.type='button';btn.title=title;btn.setAttribute('aria-label','Jump to '+title);
   if(poster)btn.id='filmPoster';
   btn.innerHTML=(poster?svg('poster'):'<span class="number">'+String(i+1).padStart(2,'0')+'</span>')+
    '<span class="partName">'+esc(title)+'</span><i></i>';
   btn.onclick=()=>{
    if(s.dead||travelling)return;
    if(poster)s.chapter.jump(false);
    else if(s.player.manual||s.chapter.active)nativeTabs[i].click();
    else seek(partData[i].at);
    drawTools();showBar();
   };
   parts.append(btn);return btn;
  });
  observePlayer=new MutationObserver(drawTools);
  observePlayer.observe(s.el,{attributes:true,attributeFilter:['class']});
  observePlayer.observe(s.el.shadowRoot.querySelector('#play'),{attributes:true,attributeFilter:['aria-label']});
  drawTools();
  showGuide();
 }
 function playPause(){
  const s=readerPlayer;if(!s?.player)return;
  if(s.chapter.active){
   if(zoom>1)setZoom(1);
   const root=s.el.shadowRoot;
   root.querySelector(summariesOnly?'#playOnce':'#restart').click();
  }else s.el.shadowRoot.querySelector('#play').click();
  drawTools();
 }
 function seek(t){
  const s=readerPlayer;if(!s?.player||s.player.manual||!runTime)return;
  s.player.seek(clamp(t,0,runTime));drawTools();
 }
 function skip(delta){
  if(readerPlayer?.chapter?.active)return;
  if(readerPlayer?.player?.manual){readerPlayer.player.step(delta);return}
  seek(activeTime+delta);message(delta<0?'−5 s':'+5 s',550);
 }
 function faster(){
  const s=readerPlayer;
  if(!s?.player||s.chapter.active)return;
  if(s.player.manual){s.player.step(1);return}
  const currentRate=fast||storySpeed;
  fast=rates.find(n=>n>currentRate)||(storySpeed===rates.at(-1)?rates[0]:0);
  if(!s.player.playing)playPause();
  drawTools();message((fast||storySpeed)+'×',700);
 }
 $('#filmPlay').onclick=playPause;
 $('#jumpBack').onclick=()=>skip(-5);$('#jumpAhead').onclick=()=>skip(5);
 $('#filmRate').onclick=()=>{
  const rate=fast||storySpeed;fast=0;
  setSpeed(rates[(rates.indexOf(rate)+1)%rates.length]);
  drawTools();
 };
 dlg.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'||e.pointerType==='pen')showBar();
 });
 dlg.addEventListener('pointerdown',showBar);
 dlg.addEventListener('pointerup',showBar);
 dlg.addEventListener('pointercancel',showBar);
 bar.addEventListener('pointerleave',()=>{if(!dlg.classList.contains('quiet'))showBar()});
 bar.addEventListener('focusout',()=>{if(!dlg.classList.contains('quiet'))showBar()});
 panel.addEventListener('close',()=>{if(dlg.open)showBar()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dlg.open)showGuide()});

 // Standalone posters never mount a film. Only continue a running auto-next
 // sequence on arrival, so a manually opened notice stays up for reading.
 let storyToken=0,still=null;
 function updateStill(){
  if(!still)return;
  const last=index===list.length-1;
  const enabled=autoNext&&!summariesOnly&&!last&&!reduce.matches;
  status.disabled=!enabled;
  const text=last?'End of list':!enabled?'Auto-next off':still.paused?'Resume auto-next':
    'Next in '+Math.ceil(still.remaining/1000)+'s · Pause';
  if(status.textContent!==text)status.textContent=text;
 }
 function openStill(continueReading){
  dlg.classList.add('recapMode');
  brand.disabled=true;brand.removeAttribute('title');brand.setAttribute('aria-label','Sarkari News Dekha');
  auto.setAttribute('aria-checked',String(autoNext));
  still={paused:!continueReading,remaining:15000,last:performance.now()};
  updateStill();
  still.timer=setInterval(()=>{
   const now=performance.now(),dt=Math.min(350,now-still.last);still.last=now;
   updateStill();
   if(still.paused||status.disabled||travelling||document.hidden||panel.open||zoom>1||
      heldPointers.size||now-interactionTime<450||!print.firstElementChild?.naturalWidth)return;
   still.remaining-=dt;
   if(still.remaining<=0){still.remaining=15000;move(1,still)}
  },250);
 }
 function closeStory(){
  if(still){
   clearInterval(still.timer);still=null;
   brand.disabled=false;brand.title='Replay explainer';brand.setAttribute('aria-label',brand.title);
  }
  resetTools();
  $('#introSkip')?.remove();storyToken++;unmountStory(readerPlayer);readerPlayer=null;
  dlg.classList.remove('skiMode','skiPending','recapMode');
 }
 function openStory(showRecap=false,continueReading=false){
  closeStory();
  if(!dlg.open)return;
  if(!showExplainer(current())){openStill(continueReading);return}
  const token=storyToken;
  dlg.classList.add('skiPending');
  const ready=()=>{
   if(token!==storyToken||!dlg.open)return;
   if(!showExplainer(current())){dlg.classList.remove('skiPending');openStill(continueReading);return}
   readerPlayer=mountStory(stage,current(),true,showRecap);
  };
  const intro=print.getAnimations?.().find(a=>a.playState==='running'||a.pending);
  if(intro){
   const skip=document.createElement('button');
   skip.id='introSkip';skip.type='button';skip.textContent='Skip to summary';
   skip.onpointerdown=e=>e.stopPropagation();
   skip.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')e.stopPropagation()};
   skip.onclick=()=>{showRecap=true;fx.skip()};
   stage.append(skip);
   const finishIntro=()=>{skip.remove();ready()};
   intro.finished.then(finishIntro,finishIntro);
  }else ready();
 }
 $('#motionToggle').addEventListener('click',()=>{
  for(const s of [...feedPlayers,readerPlayer]){
   if(!s?.chapter?.replay)s?.player?.motion(fx.enabled());
  }
 });
 reduce.addEventListener('change',e=>{if(e.matches){readerPlayer?.player?.motion(false);for(const s of feedPlayers)s.player?.motion(false)}});
 const arrows={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1};
 const colors={'Health':'36,125,137','Sports':'180,84,39','Promotions':'191,116,56','Pensions':'104,88,162','Transfers':'40,115,140','Digital services':'40,115,191','Training':'48,105,170'};
 let list=[],index=0,generation=0,travelling=false,vertical=false,w=0,h=0;
 let zoom=1,dx=0,dy=0,swipe=null,initialPinch,ignoreTap=false,timer,lastTap,wheelUntil=0,wheelSum=0,wheelAt=0;
 let preload=[],messageTimer,hasHistory=false;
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
  const story=current();
  setSummarySource(story);
  ref.querySelector('strong').textContent=noticeDate(story)||date(story.date);
  const reference=references[story.id]||story.issuer;
  dlg.classList.toggle('longRef',reference.length>48);
  ref.querySelector('span').replaceChildren(...reference.split(/(?<=\/)/).flatMap(part=>[part,document.createElement('wbr')]));
  const saved=groups.Saved.has(key(story)),liked=groups.Liked.has(key(story));
  $('#storyCount').innerHTML='<b>'+format(index+1)+'</b><span>/</span>'+format(list.length);
  $('#storyCount').setAttribute('aria-label','Poster '+(index+1)+' of '+list.length+'. '+story.title);
  $('#storyTopic').textContent=story.topic;
  updateReaderDate(story);
  $('#readFlag').dataset.seen=key(story);syncSeen();

  dlg.style.setProperty('--glow',colors[story.topic]||'52,119,150');
  $('#previous').disabled=index===0;$('#next').disabled=index===list.length-1;
  $('.swipehint').textContent='← Previous · Next → · ↖ Not interested · ↗ Like · Tap right for speed · Double-tap centre to like';
  button('#rSave',saved?'Remove from Saved':'Save',saved);
  button('#rLike',liked?'Remove from Liked':'Like',liked);
  // A film gets the connection first. mountStory calls loadNearby once it is ready.
  if(!isFilm(story))loadNearby();
 }
 function loadNearby(){
  if(!dlg.open)return;
  preload=[list[index+1],list[index-1]].filter(Boolean).map(p=>{
   const img=new Image();img.decoding='async';img.fetchPriority='low';img.src=displayImage(p);return img;
  });
 }
 function clearTap(){clearTimeout(timer);lastTap=null}
 function fit(){
  if(!dlg.open)return;
  vertical=!!getComputedStyle(dlg).getPropertyValue('--roof').trim();
  const room=stage.clientHeight,windowWidth=stage.clientWidth;
  w=Math.min(windowWidth,Math.max(1,room-$('#noticeRef').offsetHeight-$('#filmBar').offsetHeight)*.8);
  if(!vertical&&!dlg.classList.contains('cinema')){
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
  if(travelling||dlg.classList.contains('skiMode')&&!readerPlayer?.chapter?.active&&z>1)return;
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
 function makePhoto(story,src=isFilm(story)?image(story):displayImage(story)){
  const img=new Image();img.alt=story.imageAlt||story.title;img.draggable=false;img.decoding='async';img.fetchPriority='high';
  img.src=src;return img;
 }
 async function loadPhoto(story){
  // Same address as loadNearby, so a move uses the image that is already here.
  const img=makePhoto(story,displayImage(story));
  try{await img.decode()}catch{
   if(img.getAttribute('src')!==image(story)){img.src=image(story);await img.decode()}
   else if(!img.naturalWidth)throw Error('Image unavailable');
  }
  return img;
 }
 async function move(dir,automatic=null){
  if(!dlg.open||panel.open||travelling)return;
  cancelHold();resetCue();if(swipe)ignoreTap=true;clearTap();
  const next=index+dir;
  if(next<0||next>=list.length){
   message(next<0?'First poster':'Last poster',1100);return;
  }
  const token=++generation;
  stopWatching();fx.skip();setZoom(1);travelling=true;$('#dueReader').disabled=$('#browseReader').disabled=true;message('');
  const loading=setTimeout(()=>{if(token===generation)message('Loading poster…',0)},270);
  try{
   const photo=await loadPhoto(list[next]);
   if(generation!==token||!dlg.open)return;
   clearTimeout(loading);message('');
   if(automatic&&(summariesOnly||document.hidden||panel.open||!autoNext||!fx.enabled()||pointers.size||zoom>1))return;
   if(automatic&&(automatic===still?still.paused:automatic!==readerPlayer||!automatic.chapter?.complete))return;
   closeStory();print.replaceChildren(photo);
   index=next;activePost=current();pausedId='';fit();refresh();address(current());openStory(false,!!automatic);
   if(!automatic)showBar();
   if(!dlg.contains(document.activeElement)&&!panel.open)dlg.focus({preventScroll:true});
  }catch{if(token===generation)message('Could not load this poster. Try again.')}
  finally{
   clearTimeout(loading);
   if(token===generation){
    travelling=false;$('#dueReader').disabled=$('#browseReader').disabled=false;
    transform();resumeViewing();
   }
  }
 }
 function start(p,initial=false,collection=null,showRecap=false){
  closeStory();
  dismissReaction();cancelHold();resetCue();
  cancelTap();clearTap();message('');
  const alreadyOpen=dlg.open;
  if(!alreadyOpen&&browsePage)suspendBrowse();
  const exitLabel=browsePage?'Back to Browse':'Exit to feed';
  $('#exitReader').lastChild.textContent=exitLabel;
  $('#exitReader').setAttribute('aria-label',exitLabel);$('#exitReader').title=exitLabel;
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
  fx.open(current().topic,initial&&!summariesOnly);
  openStory(showRecap);
  if(!alreadyOpen)hasHistory=(!initial||!!browsePage)&&online;
  address(p,!initial&&!alreadyOpen&&hasHistory);
  watchPoster(p,img);
 }
 function exit(fromBack=false){
  if(!dlg.open)return;
  dismissReaction();cancelHold();resetCue();
  const story=current();generation++;travelling=false;clearTap();message('');
  closeStory();stopWatching();fx.close();pointers.clear();preload=[];dlg.close();print.replaceChildren();cover.content='#ffffff';
  if(hasHistory&&!fromBack)history.back();
  else if(!fromBack)address(null);
  document.title='Sarkari News Dekha';
  hasHistory=false;
  if(browsePage){resumeBrowse(story);return}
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
 function tap(x,y,touch){
  if(zoom>1){setZoom(1);return}
  // Right-side taps are individual speed commands, even in a fast sequence.
  if(touch&&readerPlayer?.player&&!readerPlayer.chapter.active&&
     (x-stage.getBoundingClientRect().left)/stage.clientWidth>.62){
   clearTap();faster();return
  }
  if(lastTap&&Math.hypot(lastTap.x-x,lastTap.y-y)<46){clearTap();like();return}
  clearTap();lastTap={x,y};
  timer=setTimeout(()=>{
   clearTap();
   if(!dlg.open||panel.open||travelling)return;
   if(!dlg.classList.contains('skiMode')||readerPlayer?.chapter?.active){setZoom(2.25,x,y);return}
   const fraction=(x-stage.getBoundingClientRect().left)/stage.clientWidth;
   if(touch&&fraction<.38)skip(-5);
   else if(touch&&fraction>.62)faster();
   else playPause();
  },285);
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
  cancelHold();resetCue();message('');stage.setPointerCapture(e.pointerId);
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
   if(dlg.classList.contains('skiMode')&&!readerPlayer?.chapter?.active)return;
   const pos=pinchData();
   setZoom(initialPinch.zoom*pos.gap/initialPinch.gap,pos.x,pos.y);return;
  }
  if(ignoreTap)return;
  const x=e.clientX-swipe.x,y=e.clientY-swipe.y;
  if(Math.hypot(x,y)>8){clearTap();cancelHold()}
  if(swipe.zoom===1){
   const kind=swipeAction(x,y,stage.clientWidth);
   if(kind!=='Liked'&&kind!=='Less')resetCue();
   else{cue.hidden=false;cue.dataset.kind=kind;cue.textContent=kind==='Liked'?'↗ Like':'↖ Not interested'}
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
  if(distance<9&&s.poster&&performance.now()-s.time<600){tap(e.clientX,e.clientY,s.touch||phone.matches);return}
  if(s.zoom>1)return;
  clearTap();
  const action=swipeAction(x,y,stage.clientWidth);
  if(action==='Liked')like();
  else if(action==='Less'){
   applyChoice(current(),'Less');
   message('Not interested',950);
  }
  else if(action)move(action==='next'?1:-1);
 }
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>stage.addEventListener(n,endPointer));
 dlg.addEventListener('wheel',e=>{
  if(!panel.open)showBar();
  if(e.ctrlKey||e.metaKey||panel.open)return;
  const rail=e.target.closest('#recapLeft,#recapRight');
  if(rail&&rail.scrollHeight>rail.clientHeight)return;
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
  if(e.key==='?'){e.preventDefault();showGuide(true);return}
  if(e.key==='Escape')return;
  showBar();
  if(e.key.toLowerCase()==='s'&&!e.repeat){e.preventDefault();if(!$('#filmRate').disabled&&!dlg.classList.contains('noTimeline'))$('#filmRate').click();return}
  if(e.key===' '||e.code==='Space'){
   if(e.target.closest('button')&&e.target!==$('#exitReader'))return;
   e.preventDefault();if(!e.repeat)playPause();return
  }
  if(e.key==='j'||e.key==='l'){e.preventDefault();skip(e.key==='j'?-5:5);return}
  if(e.key in arrows){
   e.preventDefault();if(!e.repeat)move(arrows[e.key]);
  }else if(['+','=','-','0'].includes(e.key)){
   e.preventDefault();setZoom(e.key==='0'?1:e.key==='-'?zoom/1.5:zoom*1.5);
  }
 });
 dlg.addEventListener('cancel',e=>{e.preventDefault();exit()});
 dlg.addEventListener('click',e=>{
  if(travelling&&e.target.closest('#recapLeft,#recapRight,#filmBar'))e.stopImmediatePropagation();
 },true);
 dlg.addEventListener('click',e=>e.stopPropagation());

 const closeButton=$('#exitReader');
 closeButton.onclick=()=>exit();
 // A quick touch following a swipe can end without a synthetic click.
 let closeTouch=null;
 closeButton.addEventListener('touchstart',e=>{
  closeTouch=e.touches.length===1?e.touches[0]:null;
 },{passive:true});
 closeButton.addEventListener('touchcancel',()=>{closeTouch=null});
 closeButton.addEventListener('touchend',e=>{
  const start=closeTouch,end=e.changedTouches[0];closeTouch=null;
  if(!start||e.touches.length||start.identifier!==end.identifier)return;
  if(Math.hypot(start.clientX-end.clientX,start.clientY-end.clientY)>12)return;
  if(e.cancelable)e.preventDefault();
  exit();
 },{passive:false});
 $('#next').onclick=()=>move(1);$('#previous').onclick=()=>move(-1);
 $('#rIn').onclick=()=>setZoom(zoom*1.5);$('#rOut').onclick=()=>setZoom(zoom/1.5);$('#rFit').onclick=()=>setZoom(1);
 $('#rSave').onclick=()=>mark('Saved');$('#rLike').onclick=()=>mark('Liked');
 $('#rShare').onclick=()=>openPanel(current(),'share');
 $('#rMore').onclick=()=>openPanel(current(),'more');
 $('#rDetails').onclick=()=>openPanel(current(),'read');
 new ResizeObserver(fit).observe(stage);
 window.addEventListener('resize',fit);
 panel.addEventListener('close',()=>{if(dlg.open)fit()});
 return {start,readyTools,timeline,fastRate:()=>fast,isOpen:()=>dlg.open,exit,notify:message,resumeBackground:fx.wake,loadNearby,zoomPoster:()=>setZoom(1.65),
 advance(s){
  if(!showExplainer(current())||s!==readerPlayer||!dlg.open||!dlg.classList.contains('recapMode'))return 'stop';
  if(travelling||swipe||pointers.size||zoom>1||performance.now()<wheelUntil)return 'wait';
  if(index+1>=list.length){
   message('End of list',1200);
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
function requestedPoster(){
 const legacy=location.hash.match(/^#post-([a-z0-9-]+)$/);
 const path=location.pathname.match(/^\/p\/([a-z0-9-]+)\/?$/);
 return get(legacy?.[1]||path?.[1]);
}
function followAddress(){
 const p=requestedPoster();
 if(panel.open)panel.close();
 if(p){if(!browsePage)change('Feed');viewer.start(p,true,posts);return}
 if(viewer.isOpen())viewer.exit(true);
 if(atBrowseURL()){if(!browsePage)showBrowse(false)}
 else if(browsePage)hideBrowse();
}
window.addEventListener('popstate',followAddress);
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#post-'))followAddress()});
const direct=requestedPoster();
// A direct film link opens in the reader. Its feed is built on exit,
// so no offscreen posters compete with the opening or the full-size recap.
if(!isFilm(direct)&&(!direct||hasStory(direct))&&!atBrowseURL())render();
const startingList=direct?posts:feedOrder;
const firstPost=direct||startingList[0];
history.scrollRestoration='manual';
if(atBrowseURL())showBrowse(false);
else if(firstPost){
 viewer.start(firstPost,true,startingList);
}
