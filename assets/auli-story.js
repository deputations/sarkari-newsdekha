// Auli skiing story. Each instance owns its own animation clock and controls.
const style=":host{color-scheme:dark;--orange:#ff782f;--gold:#ffb15d;--ice:#9beaff;--muted:#c6daea;--navy:#06172c;font:16px DM,Arial,sans-serif;color:white;background:var(--navy)}\n*{box-sizing:border-box}body,h1,h2,p{margin:0}button,a{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;text-decoration:none}button{border:0;background:none;padding:0}button:focus-visible,a:focus-visible{outline:3px solid var(--gold);outline-offset:2px}svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#app{position:relative;height:100cqh;min-height:510px;overflow:hidden;isolation:isolate;--side:clamp(28px,5cqw,110px)}\n#world,#snow,#flat{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n#world{background:linear-gradient(#2278bb,#eefaff 45%,#aed9f9)}#app:after{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,#04152b 0%,#051833fa 21%,#071e3bdb 38%,#0b234462 52%,transparent 72%),linear-gradient(#03183466,transparent 19%,transparent 72%,#041630cf 92%,#05172c 100%)}\nheader,footer,#story,#tag,#lap{position:absolute;z-index:2}header{left:var(--side);right:var(--side);top:max(0px,3.5%);display:flex;align-items:center;justify-content:space-between}\nheader img{display:block;width:clamp(235px,23cqw,365px);clip-path:inset(16.82% 3.12% 9.5% 4.4%);margin:-.6% 0 0 -1.2%}\n#options{display:flex;gap:8px}#options button,.transport{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 14px;background:#04162dd4;border:1px solid #ffffff52;border-radius:25px;font-size:13px;font-weight:700}\n#options button:hover,.transport:hover{background:#1b486b}\n#story{left:var(--side);width:min(43cqw,710px);top:48%;transform:translateY(-50%);font-size:clamp(14px,min(1.46cqw,2.55cqh),25px)}\n.kicker,.small{display:flex;align-items:center;gap:.65em;font-size:.67em;letter-spacing:.16em;font-weight:700;text-transform:uppercase;color:var(--ice)}\n.kicker:before{content:'';width:1.9em;height:.72em;background:repeating-linear-gradient(90deg,var(--orange) 0 19%,transparent 19% 33%);transform:skew(-24deg)}\nh1,h2,.num,.big,.dayNum{font:italic 800 4.55em/.94 AuliPeak,Impact,sans-serif;letter-spacing:-.015em;text-transform:uppercase;text-wrap:balance}\nh1{font-size:min(13em,24cqw,30cqh);line-height:.9;margin:.025em 0 .05em -.022em;text-shadow:0 8px 45px #123658}\nh2{margin:.135em 0 .19em;font-size:3.8em}h2 b,h1 b{color:var(--orange);font-weight:800}\n.sub{font:800 2.15em/1 AuliPeak;text-transform:uppercase;letter-spacing:.012em}\np{font-size:1.01em;line-height:1.42;color:#e2f3ff;max-width:34em}p strong{color:white}\n.strip{display:flex;align-items:center;gap:1.1em;margin:1.3em 0 1em}\n.strip b{font-size:1.08em}.strip b+b{border-left:1px solid #ffffff47;padding-left:1em}\n.flag{display:inline-block;background:var(--orange);transform:skew(-9deg);color:#101b2b;font-weight:700;padding:.4em .7em}.flag span{display:block;transform:skew(9deg)}\n.eligible{color:var(--muted);font-size:.86em}\n#lap{right:var(--side);bottom:19%;padding:.52em .83em;font-size:clamp(11px,1cqw,16px);border-radius:5px;background:#061b33cc;box-shadow:0 6px 25px #03172b24;border-left:3px solid var(--orange);display:flex;align-items:center;gap:9px}#lap i{width:7px;height:7px;background:var(--ice);border-radius:50%}\nfooter{bottom:3%;left:var(--side);right:var(--side);display:flex;gap:2.4cqw;align-items:center}\n#chapters{display:flex;gap:.7cqw;flex:auto}#chapters button{position:relative;flex:1;min-width:0;font-size:clamp(12px,1.08cqw,18px);font-weight:700;color:#bfcedd;text-align:left;padding:16px 0 6px}\n#chapters button span{color:#9bb7ce;font-size:.8em;margin-right:.65em}\n#chapters button i{position:absolute;top:2px;left:0;right:0;height:4px;background:#c6e6ff38;overflow:hidden;border-radius:4px}\n#chapters button i:before{content:'';position:absolute;inset:0;background:#a2d8ec;transform-origin:left;transform:scaleX(var(--progress,0))}\n#chapters button[aria-current=true]{color:#fff}#chapters button[aria-current=true] span{color:var(--gold)}\n#chapters button[aria-current=true] i:before{background:var(--orange)}\n#control{display:flex;gap:10px}.transport{padding:0;width:44px;height:44px}.transport:first-child{background:white;color:var(--navy)}\n.route{display:flex;margin:1.7em 0 .95em;align-items:center;gap:0}\n.stop{display:flex;flex:1;align-items:center;position:relative}\n.stop:last-child{flex:none}.stop:not(:last-child):after{content:'';flex:auto;height:2px;background:#47657f}.stop.passed:after{background:var(--ice)}\n.stop i{width:2.45em;height:2.45em;display:grid;place-items:center;font-style:normal;border-radius:50%;border:1px solid #56748d;color:var(--muted);font-size:.82em;font-weight:700}\n.passed i{color:var(--ice);border-color:var(--ice)}\n.here i{color:var(--navy);background:var(--orange);border-color:var(--orange);box-shadow:0 0 0 5px #ff802930}\n.dayNum{font-size:3.8em;color:var(--gold);margin:.19em 0 .25em}\n.fees{margin:1em 0 .8em}.fee{display:grid;grid-template-columns:4.4em 1fr 5em;align-items:center;column-gap:.75em;padding:.48em 0;border-top:1px solid #ffffff36}\n.fee .num{font-size:1.8em;text-align:right;color:var(--gold)}.fee small{font-size:.76em;line-height:1.5;color:var(--muted)}\n.bar{height:.38em;background:var(--orange);border-radius:5px;overflow:hidden;margin-top:.3em}.bar i{display:block;background:#50d5ef;height:100%;transform-origin:left}\n.big{font-size:4.5em;margin:.14em 0 .17em;color:var(--gold)}\n.line{display:flex;gap:.8em;align-items:center;border-top:1px solid #ffffff36;padding:.8em 0}\n.line b{font:800 1.75em AuliPeak;color:var(--ice);min-width:3.2em}.line span{font-size:.91em;line-height:1.3}\n.cta{display:flex;gap:.6em;margin:1.1em 0 .8em;align-items:center}.cta button,.cta a{border-radius:6px;border:1px solid #ffffff50;padding:.7em 1.1em;font-size:.88em;font-weight:700}.cta button{background:var(--orange);color:#081931;border-color:var(--orange)}\n#flash{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(115deg,transparent 28%,#ecfbffab 46%,#ff792e 46% 47%,transparent 47%);transform:translateX(-110%)}\n@container(max-aspect-ratio:1/1){\n #app{--side:5.5cqw;min-height:640px}\n #world,#snow,#flat{height:52%}\n #app:after{background:linear-gradient(to bottom,#08233e66,transparent 12%,transparent 31%,#06172c88 42%,var(--navy) 51%)}\n header{top:max(0px,2%)}header img{width:53cqw;margin-left:-2.35cqw}\n #options button{padding:8px;font-size:12px}#options svg{width:16px;height:16px}\n #story{width:89cqw;top:66%;font-size:clamp(13px,min(4cqw,1.95cqh),24px)}\n h1{font-size:6em;line-height:.9}h2{font-size:3.2em}.sub{font-size:1.85em}\n #lap{bottom:auto;top:36%;font-size:11px}\n .strip{margin:1.1em 0 .8em;gap:.7em}.strip b{font-size:1em}.strip b+b{padding-left:.6em}\n footer{flex-direction:column;align-items:stretch;gap:1.5cqh;bottom:max(0px,1.5%)}#chapters{gap:5px}\n #chapters button{font-size:clamp(10px,2.95cqw,15px);text-align:center;padding-top:12px}\n #chapters button span{display:none}#control{justify-content:center}.transport{width:35px;height:35px}.transport svg{width:16px}\n .big{font-size:3.7em}.fee{padding:.4em 0}.line{padding:.58em 0}.dayNum{font-size:3em}\n}\n@container(max-height:620px) and (orientation:landscape){\n #app{min-height:390px}#story{font-size:min(1.65cqw,2.65cqh);width:47cqw;top:49%}header img{width:175px}#options button{padding:5px 10px}.transport{width:32px;height:32px}#chapters button{font-size:11px}#lap{bottom:17%}\n}\n\n@container(max-aspect-ratio:1/1){\n #lap{display:none}\n #story{top:65%}\n .fee{grid-template-columns:4.2em 1fr 4.8em;column-gap:.5em}\n .fee small{font-size:.82em}\n .kicker{font-size:.75em}\n}\n@container(max-width:359px) and (orientation:portrait),(max-height:695px) and (orientation:portrait){\n #story{top:64%;font-size:min(3.85cqw,1.91cqh)}\n h2{font-size:3em}\n .cta{margin:.62em 0}\n .line{padding:.46em 0}\n}\n@container(min-aspect-ratio:1/1) and (max-aspect-ratio:1.35/1) and (orientation:landscape){\n #story{font-size:1.55cqw}h2{font-size:3.6em}\n}\ndialog button{position:sticky;top:0}\n:host{display:block;container-type:size;isolation:isolate;text-align:left;cursor:default;user-select:none}\n#app{height:100%;min-height:0;--side:4.6cqw}\nheader{top:2.5%}\n#options button{white-space:nowrap;color:#fff;background:#071d34ed;font-size:clamp(11px,1.5cqw,14px)}\n#info{background:#163451;border:1px solid #b8e6ff66;color:#fff;display:flex;align-items:center;gap:5px;border-radius:22px;padding:6px 10px;font-size:12px;font-weight:700;white-space:nowrap}\n#info svg{width:16px;height:16px}\n#story{text-shadow:0 1px 4px #051b3733}\n#control{align-items:center}\n#chapters button{white-space:nowrap}\n#chapters button span{display:none}\nfooter{bottom:2.5%;gap:1.2cqw}\n#lap{bottom:15%}\n@container (orientation:landscape){\n #story{font-size:min(1.63cqw,2.55cqh);width:46cqw;top:48%}\n h2{font-size:3.45em}\n .transport{width:clamp(29px,4cqw,44px);height:clamp(29px,4cqw,44px)}\n #control{gap:5px}\n #chapters button{font-size:clamp(10px,1.44cqw,16px)}\n}\n@container (max-width:720px) and (orientation:landscape){\n #lap{display:none}\n #info{font-size:11px;padding:6px}\n #info svg{display:none}\n #chapters button{font-size:clamp(8px,1.6cqw,11px)}\n #story{font-size:min(1.95cqw,3.05cqh)}\n .fees{margin:.45em 0}.fee{padding:.2em 0}\n h2{font-size:3em}\n h1{font-size:8em}\n #options button{padding:6px 10px}\n}\n@container (orientation:portrait){\n #options button{padding:7px 9px;font-size:clamp(10px,3cqw,13px)}\n header img{width:48cqw}\n #story{width:91cqw;top:63%;font-size:min(3.85cqw,2.15cqh)}\n h2{font-size:2.75em}\n .line{padding:.4em 0}\n footer{bottom:1.4%;gap:.7cqh}\n .fee{padding:.22em 0}\n .fees{margin:.55em 0}\n .cta{margin:.65em 0}\n .cta button,.cta a{padding:.55em .85em}\n .strip{margin:.7em 0}\n .transport{width:34px;height:34px}\n}\n@container (max-height:550px) and (orientation:portrait){\n #app:after{background:linear-gradient(#06274644,transparent 21%,#06172c80 32%,#06172c 43%)}\n #world,#snow,#flat{height:44%}\n #story{top:59%;font-size:min(3.45cqw,2.5cqh)}\n .kicker{font-size:.83em}\n .big{font-size:2.95em}h1{font-size:4.8em}\n .transport{width:30px;height:30px}\n #info{font-size:11px}\n header img{width:min(47cqw,200px)}\n #chapters button{padding-top:8px;padding-bottom:3px}\n #story p{line-height:1.24}\n .line{padding:.3em 0}\n}\n@container (max-height:380px){\n #options button{padding:4px 7px}\n header img{width:34cqw}\n #info{font-size:10px;padding:5px}\n #info svg{display:none}\n .transport{width:26px;height:26px}\n h2{font-size:2.6em}\n footer{gap:2px}\n}\n\n@container (orientation:landscape){\n #app:after{background:linear-gradient(90deg,#04152b 0%,#051833fa 24%,#071e3be8 42%,#0b234490 50%,transparent 66%),linear-gradient(#03183466,transparent 19%,transparent 72%,#041630cf 92%,#05172c 100%)}\n}\n@container (orientation:landscape) and (max-width:950px){\n #story{font-size:min(1.88cqw,2.6cqh)}\n .fee{grid-template-columns:4.1em 1fr 4.65em;column-gap:.38em}\n}\n";
const markup="<div id=\"app\">\n<canvas id=\"world\" aria-hidden=\"true\"></canvas><canvas id=\"flat\" aria-hidden=\"true\" hidden></canvas><canvas id=\"snow\" aria-hidden=\"true\"></canvas><div id=\"flash\"></div>\n<header><img src=\"assets/auli-header.png\" alt=\"Sarkari News Dekha\"></header>\n<section id=\"story\" aria-label=\"Tour highlights\"></section><div id=\"lap\"><i></i><span></span></div>\n<footer><div id=\"chapters\" aria-label=\"Story chapters\"></div><div id=\"control\"><button id=\"info\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 16v-5m0-3h.01\"/></svg>All details</button><button class=\"transport\" id=\"play\" title=\"Pause\" aria-label=\"Pause\"></button><button class=\"transport\" id=\"restart\" title=\"Replay from start\" aria-label=\"Replay from start\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 11a9 9 0 1 1 2 7M3 4v7h7\"/></svg></button></div></footer>\n</div>\n";
const checklist="\n<p><b>9–14 February · 6 days, 5 nights</b><br>National Snow Skiing Cum Trekking Program, Auli, Uttarakhand. For Central Government civil employees only. Up to 30 participants, first come, first served.</p>\n<p><b>Book with YHAI National</b><br>Confirm the 9 February batch before paying. Register at <a href=\"https://www.yhaindia.org/all-programs\" target=\"_blank\" rel=\"noopener\">yhaindia.org</a> or submit the form and demand draft at the YHAI National Office, Chanakyapuri, New Delhi. Programme officer Mr Gulzar · <a href=\"tel:+919419207024\">9419207024</a>. Office · <a href=\"tel:+918929291317\">8929291317</a>.</p>\n<p>Report to Hotel Rocks and Pine, Auli, on 9 February. Bring your admit card, medical certificate and office ID. Nearest transport hubs listed are Haridwar, Rishikesh and Dehradun Airport.</p>\n<p><b>Daily programme</b></p><ol id=\"days\"></ol>\n<p><b>Pay ₹15,500 upfront per person</b><br>Eligible fee reimbursement and remaining fee</p><div id=\"table\"></div>\n<p>Travel under LTC entitlement rules is capped at ₹4,000 for the round trip. Necessary equipment hired from a government agency is reimbursable at actual cost up to ₹2,000 with valid proof. These are eligible expenses, not automatic payments. All reimbursements together are capped at ₹20,000 per person per camp.</p>\n<p><b>Claim within 15 days of completion</b><br>Submit original fee receipts, travel tickets, office ID, the organiser’s completion certificate, Special Casual Leave order and bank details (bank, branch, account number and IFSC) to CCSCSB. Special Casual Leave is available to eligible participants under DoPT rules.</p>\n<small>DoPT / CCSCSB circular 125/1/2023-24-CCSCSB, 16 October 2026, Programme 7, pp. 6–9. Participation is voluntary. Check the current notice and availability before booking. The ski run is an original illustration, not a route map.</small>";
export function mount(host,actions){
 const root=host.attachShadow({mode:'open'});
 root.innerHTML='<style>'+style+'</style>'+markup;
 const $=s=>root.querySelector(s),{sin,cos,PI,abs,min,max,pow}=Math;
let seed=7823;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const clamp=x=>max(0,min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const mountain=document.createElement('canvas');mountain.width=2400;mountain.height=1200;
function drawRange(){
 const c=mountain.getContext('2d',{willReadFrequently:true}),p=(pts,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()};
 const grad=c.createLinearGradient(0,0,0,525);grad.addColorStop(0,'#1477b5');grad.addColorStop(.49,'#8fd9f7');grad.addColorStop(.86,'#fff4e7');grad.addColorStop(1,'#d7eeff');c.fillStyle=grad;c.fillRect(0,0,2400,1200);
 const glow=c.createRadialGradient(1900,170,8,1900,170,380);glow.addColorStop(0,'#fffff6');glow.addColorStop(.3,'#fff7d6ab');glow.addColorStop(1,'#fff8df00');c.fillStyle=glow;c.fillRect(1500,-230,800,800);
 c.fillStyle='#fffdeb';c.beginPath();c.arc(1900,170,37,0,PI*2);c.fill();
 for(let i=0;i<55;i++){const x=rand()*2400,y=50+rand()*280;for(let j=0;j<12;j++){c.fillStyle='#ffffff10';c.beginPath();c.ellipse(x+rand()*130,y+rand()*13,rand()*150+20,rand()*6,0,0,PI*2);c.fill()}}
 function rough(a,b,k){
  if(b[0]-a[0]<3)return [a];
  const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+(rand()-.5)*k];
  return rough(a,m,k*.57).concat(rough(m,b,k*.57))
 }
 function peak(x,y,w,h,layer){
  const l=rough([x-w,y+h],[x,y],h*.23),r=rough([x,y],[x+w,y+h],h*.23),outline=l.concat(r,[[x+w,y+h]]);
  p(outline.flat(),['#b7cce1','#769ac1','#446a95'][layer]);
  c.save();c.clip();
  for(let j=0;j<outline.length-4;j+=2){
   const [a,b]=outline[j],[u,v]=outline[j+4],k=(a-x)/w;
   const len=h*(.13+rand()*.84),f=(k>.01?.46:-.57)+(rand()-.54)*.52;
   const shade=k<0?['#98b4d0','#749bc4','#456896'][layer]:['#fffcf2','#fff1d9','#ffe0bc'][layer];
   const snow=k<0?['#deebf8','#d2e8ff','#afc8e6'][layer]:'#fffaf2';
   p([a,b-2,u,v-3,u+len*f*.3,v+len*.25,u+len*f,v+len,a+len*f*.24,b+len*.48],rand()<.43?shade:snow);
   p([a,b,u,v,u+len*f*.6,v+len*.53,a+len*f*.11,b+len*.21],rand()<.55?snow:shade);
  }
  for(let i=0;i<100;i++){
   const f=rand()*2-1,a=x+w*f,b=y+(abs(f)*.67+rand()*.63)*h,z=rand()*h*.3;
   p([a,b,a+z*f,b+z,a+z*f*.8-4,b+z*.72],rand()<.5?'#f5faff99':'#48658c66');
  }c.restore()
 }
 for(let i=0;i<14;i++)peak(i*196,180+rand()*105,340,410,0);
 for(const a of [[160,121,500,430],[610,235,340,350],[870,137,395,420],[1220,244,315,370],[1540,89,445,500],[1770,207,373,386],[2140,149,460,430],[2360,104,366,500]])peak(...a,1);
 for(const a of [[0,54,850,525],[760,245,460,360],[1330,268,330,320],[2060,240,480,378],[2370,94,460,493]])peak(...a,2);
 for(let j=0;j<4;j++){
  const col=['#698fba','#4779a1','#2f648b','#1f5177'][j];
  for(let x=0;x<2400;x+=3){
   const top=425+44*j+35*sin(x*.008+j*2)-abs(x-1400)*.09+rand()*10;
   c.fillStyle=col;c.fillRect(x,top,4,700);p([x-4,top+2,x,top-rand()*(6+j*8),x+5,top+4],col);
  }
 }
 const haze=c.createLinearGradient(0,250,0,580);haze.addColorStop(0,'#e3f5ff00');haze.addColorStop(1,'#cdeaffb8');c.fillStyle=haze;c.fillRect(0,250,2400,950)
}
drawRange();
const canvas=$('#world'),flat=$('#flat'),snow=$('#snow'),fx=snow.getContext('2d',{willReadFrequently:true});
let width,height,mobile;
const sections=['Overview','Six days','Your fee','Benefits','Booking'],timings=[0,8,32,45,57,72];
const days=[
 ['Arrive in Auli','Report to Hotel Rocks and Pine for registration and orientation.','CHECK-IN'],
 ['Find your balance','Get to know your skis. Practise walking and balancing on snow.','BALANCE'],
 ['Learn to stop','Practise your stance, falling safely, getting up and the snowplough.','SNOWPLOUGH'],
 ['Make the turn','Learn turns and braking on gentle slopes. Join the evening snow trek.','TURNS'],
 ['Control your speed','Take on the advanced slope session and collect your certificate.','SPEED'],
 ['Head home','Check out after breakfast. Keep your receipts and completion certificate.','CHECK-OUT']
];
const money=n=>'₹'+n.toLocaleString('en-IN');
const fees=[75,80,90].map((rate,i)=>({rate,group:'ABC'[i],credit:155*rate,share:15500-155*rate}));
const dayList=days.map((d,i)=>'<li><b>'+(9+i)+' Feb</b> · '+d[1]+'</li>').join('');
const feeList=fees.map(f=>'<p>Group '+f.group+' · '+money(f.credit)+' reimbursed ('+f.rate+'%) · <b>'+money(f.share)+' remaining</b></p>').join('');
const signs=[[1,'AULI','UTTARAKHAND'],[5,'30','PLACES'],...days.map((v,i)=>[9+4*i,9+i+' FEB',v[2]]),[33,'₹15,500','UPFRONT'],...fees.map((v,i)=>[36+i*3,v.rate+'%','GROUP '+v.group]),[46,'₹4,000','TRAVEL'],[50,'₹2,000','GEAR HIRE'],[54,'₹20,000','TOTAL CAP'],[58,'09 FEB','REPORT'],[62,'YHAI','NATIONAL'],[66,'15 DAYS','CLAIM WINDOW'],[70,'AULI','2027']];
const path=t=>1.86*sin(t*PI/3)+.65*sin(t*PI/6);
const drift=t=>1.86*PI/3*cos(t*PI/3)+.65*PI/6*cos(t*PI/6);
const wrap=(n,len)=>n-Math.floor(n/len)*len;
const fan=Array.from({length:185},()=>[rand(),rand(),rand(),rand()]);
const pines=[];
for(let z=0;z<5;z++){
 const pine=document.createElement('canvas');pine.width=240;pine.height=500;
 const c=pine.getContext('2d',{willReadFrequently:true});c.fillStyle='#423644';c.fillRect(113,170,14,314);
 for(let j=0;j<18;j++){
  const y=394-j*21,w=11+(17-j)*5.1,b=rand()*12;
  for(let dir of [-1,1]){
   const length=w*(.86+rand()*.25);
   for(let l=0;l<3;l++){
    c.fillStyle=[dir<0?'#0b3046':'#16506a',dir<0?'#789eba':'#a9cce2',dir<0?'#d6eef9':'#fffdf9'][l];
    c.beginPath();c.moveTo(120,y-47);c.lineTo(120+dir*length,y+42-l*10);
    for(let k=10;k>=0;k--)c.lineTo(120+dir*length*k/10,y+(k/10)*24+12-l*10+rand()*11);
    c.fill()
   }
  }
 }
 pines.push(pine)
}
function skiRun(t){
 const c=flat.getContext('2d'),W=width,H=height,a=sin(t*PI/3),V=drift(t),hero=1-smooth(t/3.5),lift=sin(t*.45);
 const mid=W*(mobile?.51:.69),horizon=H*(.414+.013*lift-.022*hero),z0=7.5+hero*2+lift*.85;
 const eye=path(t)*.73-.6*cos(t*.82),focal=H*1.01,alt=z0*(mobile?.31:.355);
 function project(X,Y,Z){
  const k=focal/max(.001,z0-Z);
  return [mid+(X-eye)*k,horizon+(alt-Y)*k,k]
 }
 const [x,y,r]=project(path(t),0,0);
 c.setTransform(flat.width/W,0,0,flat.height/H,0,0);c.clearRect(0,0,W,H);
 function line(x,y,u,v,w,color){c.lineWidth=w;c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function poly(pts,col){c.fillStyle=col;c.beginPath();pts.forEach(([xx,yy])=>c.lineTo(xx,yy));c.closePath();c.fill()}
 function oval(x,y,w,h,col,angle=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,angle,0,PI*2);c.fill()}
 function gradient(y,b,stops){const g=c.createLinearGradient(0,y,0,b);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
 const mw=max(W*(mobile?1.46:1.18),H*1.98);
 c.fillStyle='#8ec2e0';c.fillRect(0,0,W,H);
 c.drawImage(mountain,mid-mw*.63-eye*.012*H,-H*.024,mw,H*1.17);
 c.fillStyle=gradient(horizon,H,['#e8f7ff','#f7fcff','#c8def3']);c.fillRect(0,horizon,W,H);
 for(let i=-92;i<92;i++){
  const xx=i*.16;
  line(...project(xx,0,-92).slice(0,2),...project(xx,0,z0-2.4).slice(0,2),.85,i%3?'#afcce633':'#81b3d430')
 }
 for(const side of [-1,1]){
  const pts=[];
  for(let j=0;j<75;j++){
   const zz=-80+j*1.15;pts.push(project((6+.42*sin(.18*zz-1.62*t))*side,0,zz))
  }
  poly([...pts,[side<0?-2*W:3*W,H*2],[side<0?-2*W:3*W,horizon]],'#accce8');
  c.beginPath();for(let j=0;j<67;j++){const zz=-44+j*.72;const [X,Y]=project(side*2.8+sin(t*.9-zz*.09),0,zz);c.lineTo(X,Y)}c.strokeStyle='#709ec432';c.lineWidth=1.4;c.stroke()
 }
 const paintList=[];
 function add(z,render){if(z<z0-1.4)paintList.push([z,render])}
 for(let j=0;j<210;j++){
  const z=wrap(t*9+j*19.37,153)-141,sign=j%2?1:-1;
  const u=sign*(6.1+12*(.5+.5*sin(j*14.91))**2),[px,py,k]=project(u,0,z),h=min(1.5*H,k*(3.6+1.6*cos(j*1.3)+abs(u)*.18));
  if(z>z0-1.4||px< -h*.27||px>W+h*.27)continue;
  add(z,()=>{
   c.globalAlpha=.95-min(.5,-min(0,z)*.005);
   oval(px-h*.22,py,h*.31,h*.028,'#28619945',-.15);
   c.drawImage(pines[j%5],px-h*.24,py-h*.966,h*.48,h);c.globalAlpha=1
  })
 }
 for(let j=0;j<22;j++){
  const z=wrap(t*9+j*6,132)-117,s=j%2?1:-1,[px,py,k]=project(s*4.7,0,z);
  if(z>z0-1.5||px<0||px>W)continue;
  add(z,()=>{
   line(px,py,px,py-k*1.68,max(1,k*.033),'#213952');
   const r=sin(t*6+j*2)*k*.08;
   poly([[px,py-k*1.67],[px+k*s*.52,py-k*1.63+r],[px+k*s*.52,py-k*.78+r],[px,py-k*.82]],s>0?'#ef5119':'#097caa');
   for(let f of [1.25,1.39,1.53])line(px,py-f*k,px+s*.51*k,py-f*k+r+.07*k,.05*k,'#ffffffac')
  })
 }
 for(let j=0;j<4;j++){
  const z=wrap(t*9+j*36,144)-132;
  const [X,Y,k]=project((j%2?1:-1)*8.5,0,z);
  if(z>z0-2||X< -k*4||X>W+k*4)continue;
  add(z,()=>{
   c.save();c.translate(X,Y);c.scale(k,k);
   c.fillStyle='#704435';c.fillRect(-3,-2.5,6,2.5);
   for(let i=0;i<10;i++)line(-3,-i*.25,3,-i*.25,.03,'#412720');
   poly([[-3.7,-2.42],[-2.35,-4.08],[2.35,-4.08],[3.7,-2.42]],'#fafbfe');
   poly([[-3,-2.48],[0,-4.14],[3,-2.48]],'#7c3c22');line(0,-4.14,-3.5,-2.3,.15,'#c3d9ec');line(0,-4.14,3.5,-2.3,.15,'#edf5ff');
   c.fillStyle='#261d21';c.fillRect(-.45,-1.76,.9,1.76);
   for(let i of [-2.5,-1.65,.97,1.82]){c.fillStyle='#ffbb5a';c.fillRect(i,-1.78,.6,.87);line(i,-1.41,i+.6,-1.41,.05,'#542c22')}
   c.restore()
  })
 }
 // Suspended gondolas travel on two parallel cables.
 for(const side of [1,-1]){
  const u=side===1?4.7:-5.7;
  const v=project(u,6.5,-105),end=project(u,6.5,z0-1.1);
  line(v[0],v[1],end[0],end[1],1.4,'#224562');
  for(let j=0;j<6;j++){
   const z=wrap(t*(9+side*2.7)+j*19,114)-105,[px,py,k]=project(u,6.5,z);
   if(z>z0-2||px< -2*k||px>W+k*2)continue;
   add(z,()=>{
    c.save();c.translate(px,py);c.scale(k,k);c.rotate(.04*sin(1.8*t+j));
    line(0,0,0,1.28,.09,'#1b3249');c.fillStyle='#ad2917';c.beginPath();c.roundRect(-.93,1.15,1.86,1.39,.23);c.fill();
    c.fillStyle='#ff6321';c.fillRect(-.81,2,.99,.45);
    c.fillStyle='#163653';c.fillRect(-.94,1.34,1.88,.68);
    c.fillStyle='#4881a4';c.fillRect(-.86,1.41,.88,.53);line(-.4,1.32,-.4,2,.047,'#162a44');line(-.89,1.15,.89,1.15,.11,'#e2f5ff');
    c.restore()
   })
  }
 }
 for(const [time,count,what] of signs){
  const z=(t-time)*9-9;
  if(z>z0-2||z< -28)continue;
  const [xx,yy,k]=project(path(time+1)+(time%3?3.12:-3.12),1.64,z);
  if(xx< -2*k||xx>W+2*k)continue;
  add(z,()=>{
   c.save();c.translate(xx,yy);c.scale(k,k);
   for(let a of [-1,1])line(a,0,a,1.61,.075,'#183f58');
   c.fillStyle='#092343';c.beginPath();c.roundRect(-1.39,-.78,2.78,1.52,.075);c.fill();
   c.fillStyle='#ff7424';c.fillRect(-1.39,-.78,2.78,.095);c.textAlign='center';
   c.scale(.01,.01);c.fillStyle='white';c.font='italic 800 79px AuliPeak';c.fillText(count,0,4,239);
   c.fillStyle='#a2deff';c.font='700 24px DM';c.fillText(what,0,48,245);c.restore()
  })
 }
 paintList.sort((a,b)=>a[0]-b[0]);for(const [,fn] of paintList)fn();
 for(const sign of [-1,1]){
  const one=[],two=[];
  for(let i=0;i<72;i++){
   const z=i*.082,xx=path(t-z/9)+sign*.197;
   one.push(project(xx-.035,0,z));two.unshift(project(xx+.035,0,z))
  }
  poly(one.concat(two),'#6194bf86')
 }
 oval(x-.24*r,y+.02*r,.82*r,.14*r,'#264f8850',-.1);
 c.save();c.translate(x,y);c.scale(r,r);c.lineCap='round';
 const dx=V*.054,lean=-a*.31;
 for(const s of [-1,1]){
  const u=s*.21;
  line(u+dx,-.28,u-dx,.4,.116,'#0a2742');line(u+dx,-.28,u-dx,.37,.083,'#fd5219');
  for(let k=0;k<3;k++)line(u-dx*.77-.04,.21+.044*k,u-dx*.77+.04,.21+.044*k,.018,'#fff');
  line(u,0,u,-.2,.146,'#10213b');line(u,-.05,u,-.125,.16,'#e25022');
  line(u,-.18,u+lean*.36,-.53,.195,'#183650');
  line(u+lean*.36,-.53,u*.66+lean*.6,-.81,.23,'#102038');
  line(u+.043,-.22,u+.037+lean*.36,-.47,.04,'#45688d')
 }
 c.translate(lean*.55,-.76+.048*cos(t*PI/1.5));c.rotate(lean*.97);
 const jacket=gradient(-.62,.04,['#ff923e','#ff5913','#ba2d0b']);
 for(const s of [-1,1]){
  const b=s*.51-.13*lean,by=-.16+lean*s*.34,hand=b+s*.058;
  line(hand,by,s*.9-lean*.4,.83,.021,'#0b2341');
  line(hand,by,s*.76-lean*.29,.58,.012,'#81a6ba');
  oval(s*.85-lean*.37,.742,.06,.021,'#182938');
  line(s*.21,-.47,b,by,.187,jacket);line(b,by,hand,by-.13,.15,'#ed4811');
  line(s*.319,-.36,s*.346,-.332,.181,'#ffda9e');oval(hand,by-.1,.079,.104,'#122541')
 }
 oval(0,-.22,.34,.411,jacket);oval(0,-.48,.318,.195,'#df4307');
 oval(0,-.73,.208,.223,gradient(-.96,-.51,['#5486aa','#123454','#071931']));
 line(-.182,-.74,.182,-.74,.05,'#0b1d38');line(-.047,-.74,.047,-.74,.036,'#fbe6bc');
 oval(.06,-.875,.089,.034,'#8fc9e3aa',.33);
 oval(0,-.29,.23,.293,'#162d43');
 c.fillStyle='#24485d';c.beginPath();c.roundRect(-.165,-.44,.33,.37,.095);c.fill();
 for(const s of [-1,1])line(s*.044-.022,-.31,s*.044+.023,-.215,.03,'#f9faf9');
 c.restore();
 return [x,y,r]
}

function resize(){
 width=canvas.clientWidth;height=canvas.clientHeight;mobile=host.clientWidth<=host.clientHeight;
 const scale=min(1.5,devicePixelRatio,Math.sqrt(1100000/(width*height)));
 for(const el of [snow,flat]){el.width=width*scale;el.height=height*scale;el.getContext('2d',{willReadFrequently:true}).setTransform(scale,0,0,scale,0,0)}
}
function paint(t){
 flat.hidden=false;
 const spot=skiRun(t);


 const [x,y,r]=spot;
 fx.setTransform(snow.width/width,0,0,snow.height/height,0,0);fx.clearRect(0,0,width,height);fx.fillStyle='white';
 for(let i=0;i<fan.length;i++){
  const [k,h,q,phase]=fan[i];
  const f=wrap(phase+t*(1.35+h),1),side=i%2?1:-1;
  const xx=x+r*(side*(.18+f*(.2+q))+.5*sin(t*PI/3)*f),yy=y+r*(.65*f-3.25*h*f*(1-f));
  fx.globalAlpha=(1-f)*.85;fx.beginPath();fx.arc(xx,yy,max(.45,r*(.008+k*.028)),0,PI*2);fx.fill();
  if(i%2===0){
   fx.globalAlpha=k*.64;fx.beginPath();fx.arc(wrap(h-t*.046+sin(q*32+t)*.027,1)*width,wrap(phase+t*(.08+.15*q),1)*height,1.85*k+.4,0,2*PI);fx.fill()
  }
 }
 fx.globalAlpha=1;
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const playIcon='<svg viewBox="0 0 24 24"><path d="M7 4l12 8-12 8z" fill="currentColor"/></svg>';
const pauseIcon='<svg viewBox="0 0 24 24"><path d="M8 5v14m8-14v14" stroke-width="4"/></svg>';
let age=0,playing=false,last=0,stamp='',phase=0,needsPaint=true,runBefore=false;
const segments=$('#chapters');
segments.innerHTML=sections.map((s,i)=>'<button aria-label="Jump to '+s+'"><i></i><span>0'+(i+1)+'</span>'+s+'</button>').join('');
const controls=[...segments.children];
const summary=actions.posterChapter();
function go(n){if(summary.active){summary.leave();wantsPlay=true;run()}age=timings[n]+(n===2&&!playing?5:0);stamp='';last=0;needsPaint=true;update()}
controls.forEach((el,i)=>el.onclick=()=>go(i));
const title=(c,name)=>'<div class="kicker">'+c+'</div><h2>'+name+'</h2>';
function chapter(n,day){
 if(n===0)return '<div class="kicker">Uttarakhand &nbsp; / &nbsp; YHAI National</div><h1>Auli<b>.</b></h1><div class="sub">Skiing &amp; Trekking</div><div class="strip"><b class="flag"><span>9–14 Feb 2027</span></b><b>6 days · 5 nights</b></div><p>30 places for Central Government civil employees only.</p><p class="eligible">First come, first served</p>';
 if(n===1)return '<div class="kicker">Day '+(day+1)+' of 6 &nbsp; / &nbsp; Auli</div><div class="dayNum">'+(day+9)+' February</div><div class="sub">'+days[day][0]+'</div><p style="margin-top:.55em">'+days[day][1]+'</p><div class="route">'+days.map((d,i)=>'<div class="stop '+(i<day?'passed':i===day?'here':'')+'"><i>'+(i+9)+'</i></div>').join('')+'</div>';
 if(n===2)return title('Pay ₹15,500 upfront per person','Your share <b>after</b><br>reimbursement')+'<div class="fees">'+fees.map(f=>'<div class="fee"><b>Group '+f.group+'</b><div><small>'+money(f.credit)+' back · '+f.rate+'%</small><div class="bar"><i style="width:'+f.rate+'%"></i></div></div><span class="num">'+money(f.share)+'</span></div>').join('')+'</div><p class="eligible">Estimated fee only, subject to eligibility and approval.</p>';
 if(n===3)return '<div class="kicker">Other eligible expenses</div><div class="big">Up to ₹6,000</div><div class="line"><b>₹4,000</b><span>Round-trip travel, subject to LTC entitlement</span></div><div class="line"><b>₹2,000</b><span>Essential gear hired from a government agency, with proof</span></div><p><strong>₹20,000 total cap</strong> per person per camp, including the fee refund.</p><p class="eligible" style="margin-top:.6em">Special Casual Leave for eligible participants.</p>';
 if(n===4&&day===0)return title('Report on 9 February 2027','Hotel Rocks<br>and Pine<b>.</b>')+'<p>Auli, Uttarakhand</p><p style="margin-top:.7em">Bring your admit card, medical certificate and office ID.</p><div class="cta"><button data-details>Booking details</button><a href="tel:+919419207024">9419207024</a></div><p class="eligible">Confirm availability with Mr Gulzar at YHAI National before paying.</p>';
 return title('After completing the programme','Claim within<br><b>15 days.</b>')+'<p>Submit your receipts, tickets, completion certificate, office ID, leave order and bank details to CCSCSB.</p><div class="cta"><button data-details>Full checklist</button><a href="https://www.yhaindia.org/all-programs" target="_blank" rel="noopener">YHAI website ↗</a></div><p class="eligible">DoPT · CCSCSB &nbsp; / &nbsp; 16 Oct 2026 · Programme 7</p>';
}
function update(){
 actions.timeline?.(age,timings.at(-1));
 const n=timings.filter(d=>d<=age).length-1,delta=age-timings[n],day=n===1?min(5,Math.floor(delta/4)):n===4&&delta>=7?1:0;
 const id=n+'-'+day;
 if(id!==stamp){
  const changed=stamp&&phase!==n;
  phase=n;stamp=id;$('#story').innerHTML=chapter(n,day);
  $('#lap span').textContent=['AULI  /  09 FEB','DAY 0'+(day+1)+'  /  06','FEE  /  PER PERSON','BENEFITS  /  LIMITS',day?'CLAIM  /  15 DAYS':'REPORT  /  09 FEB'][n];
  if(!reduced&&playing){
   if(changed)$('#flash').animate([{transform:'translateX(-110%)'},{transform:'translateX(115%)'}],{duration:690/actions.speed,easing:'ease-in-out'});
   [...$('#story').children].forEach((el,i)=>{
    if(n===1&&el.className==='route')return;
    el.animate([{opacity:0,transform:'translate3d(-24px,12px,0)'},{opacity:1,transform:'none'}],{duration:570/actions.speed,delay:i*78/actions.speed,fill:'backwards',easing:'cubic-bezier(.16,.73,.28,1)'})
   })
  }
 }
 controls.forEach((el,i)=>{
  el.setAttribute('aria-current',String(n===i));
  el.style.setProperty('--progress',clamp((age-timings[i])/(timings[i+1]-timings[i])))
 });
 if(n===2)root.querySelectorAll('.fee').forEach((el,i)=>{
  const v=reduced?1:smooth((delta-.4-i*1.1)/1.6);
  el.querySelector('i').style.transform='scaleX('+v+')';
  el.querySelector('.num').style.opacity=.78+.22*v;
 });
}
function setPlay(on){
 playing=on;last=0;needsPaint=true;
 const btn=$('#play');btn.innerHTML=on?pauseIcon:playIcon;btn.title=on?'Pause':'Play';btn.setAttribute('aria-label',btn.title);
 root.getAnimations?.().forEach(a=>{if(a.playState!=='finished')on?a.play():a.pause()})
}
function details(){
 actions.details(checklist.replace('<ol id="days"></ol>','<ol>'+dayList+'</ol>').replace('<div id="table"></div>',feeList))
}
$('#info').onclick=details;
$('#story').onclick=e=>{if(e.target.closest('[data-details]'))details()};

let wantsPlay=actions.autoplay,visible=false,rid=0,dead=false,previous=0;
function run(){
 if(dead)return;
 const on=wantsPlay&&visible&&!document.hidden;
 summary.status(wantsPlay);
 if(playing!==on)setPlay(on);
 cancelAnimationFrame(rid);
 if(on)rid=requestAnimationFrame(frame);
}
$('#play').onclick=()=>{if(summary.replay){go(0);return}wantsPlay=!wantsPlay;if(!wantsPlay)summary.hold();run()};
$('#restart').onclick=()=>{wantsPlay=true;run();go(0)};
function frame(now){
 if(dead||!playing)return;
 if(needsPaint||now-previous>26){
  const elapsed=last?min(.35,(now-last)/1000):0;
  last=now;previous=now;needsPaint=false;
  if(!summary.active)age+=elapsed*actions.speed;
  if(summary.active||age>=timings.at(-1)){
   if(!summary.step(elapsed)){wantsPlay=false;run();return}
  }else{update();paint(age)}
 }
 rid=requestAnimationFrame(frame);
}
function refit(){
 if(dead||!host.clientWidth||!host.clientHeight)return;
 resize();if(!summary.active){update();paint(age)}needsPaint=false;
}
const observer=new ResizeObserver(refit);
observer.observe(host);
document.addEventListener('visibilitychange',run);
setPlay(false);refit();
document.fonts.ready.then(refit);
return {
 chapters:sections.map((title,i)=>({title,at:timings[i]})),
  get playing(){return wantsPlay},
 seek(t){
  if(t>=timings.at(-1)){summary.jump(false);return}
  if(summary.active)summary.leave();
  age=Math.max(0,t);last=0;needsPaint=true;update();paint(age);
 },
 visible(value){if(visible!==value){visible=value;run()}},
 motion(value){wantsPlay=value;run()},
 dispose(){
  dead=true;cancelAnimationFrame(rid);observer.disconnect();
  document.removeEventListener('visibilitychange',run);
 }
};

}
