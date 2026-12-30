// Post 126 • CGHS emergency care. MoHFW OM dated 22 December 2026.
// Every frame is a function of story time only, so pause, seek and speed never drift.
// The officer, hands and drawing helpers are copies of the ones in transfers-film.js.
await Promise.all(['800 20px AuliPeak','500 20px DM','700 20px DM'].map(f=>document.fonts.load(f))).catch(()=>{});
const ink='#03182a',navy='#0a2945',m='#7bf3d8',rim='#d0fff1',shade='#24af9b',snow='#fff9e9';
const {cos,sin,PI,abs,min,max,hypot}=Math,rad=PI/180;
const sat=x=>min(1,max(0,x)),mix=(a,b,k)=>a+(b-a)*k;
const S=(a,b,v)=>{const u=sat((v-a)/(b-a));return u*u*(3-2*u)};
function cubic(a,b,c,d,t){const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d}
const fixedShapes=new Map();
function vector(d){
 if(!fixedShapes.has(d)){
  const p=new Path2D(d);
  if(!d.includes('.')&&fixedShapes.size<160)fixedShapes.set(d,p);
  return p
 }
 return fixedShapes.get(d)
}
function artist(g,safe){
 const save=()=>g.save(),restore=()=>g.restore();
 function begin(x,y,k=1,deg=0){save();g.translate(x,y);g.scale(k,k);g.rotate(rad*deg)}
 function end(){restore()}
 function finish(p,c,l,w){if(c){g.fillStyle=c;g.fill(p)}if(l){g.lineWidth=w;g.strokeStyle=l;g.stroke(p)}}
 function path(d,c,l,w=1){finish(vector(d),c,l,w)}
 function box(x,y,w,h,r,c,l,b=1){const p=new Path2D();p.roundRect(x,y,w,h,r);finish(p,c,l,b)}
 function oval(x,y,rx,ry,c,l,w=1){const p=new Path2D();p.ellipse(x,y,rx,ry,0,0,PI*2);finish(p,c,l,w)}
 function line(d,l,w=1){path(d,null,l,w)}
 function grad(x,y,x2,y2,...stops){const f=g.createLinearGradient(x,y,x2,y2);stops.forEach((s,i)=>f.addColorStop(i/(stops.length-1),s));return f}
 function light(x,y,rx,ry,c,c2){begin(x,y);g.scale(rx,ry);const f=g.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,c);f.addColorStop(1,c2);g.fillStyle=f;g.fillRect(-1,-1,2,2);end()}
 function text(x,y,t,h,w,col,font='AuliPeak',weight=800){g.font=weight+' '+h+'px '+font+',Arial,sans-serif';g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';const xform=g.getTransform();
  const px=Math.min(Math.hypot(xform.a,xform.b),Math.hypot(xform.c,xform.d))*h/(g.canvas.width/(safe?.w||g.canvas.clientWidth||g.canvas.width));
  if(px<11)return;
  if(safe){
   const y0=xform.b*x+xform.d*y+xform.f;
   const half=(h*Math.abs(xform.d)+Math.abs(xform.b)*w)/2;
   const s=g.canvas.height/safe.h;
   if(y0-half<(safe.top-6)*s||y0+half>(safe.bottom+6)*s)return
  }
  g.fillText(t,x,y,w)}
 return {begin,end,path,box,oval,line,grad,light,text}
}
// A continuous silhouette with offsets along each limb. Quadratic fillets round the elbow and knee.
function limb(a,b,c,r1,r2,r3){
 const normal=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1])||1;return [(p[1]-q[1])/l,(q[0]-p[0])/l]};
 const u=normal(a,b),v=normal(b,c),k=max(.8,1+u[0]*v[0]+u[1]*v[1]),n=[(u[0]+v[0])/k,(u[1]+v[1])/k];
 const add=(p,q,j)=>[p[0]+q[0]*j,p[1]+q[1]*j],interp=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)];
 const side=d=>[add(a,u,d*r1),add(b,n,d*r2),add(c,v,d*r3)];
 const [h,i,j]=side(1),[l,f,e]=side(-1);
 return 'M'+h+' L'+interp(i,h,.23)+' Q'+i+' '+interp(i,j,.23)+' L'+j+' Q'+add(c,[-v[1],v[0]],r3*.5)+' '+e+' L'+interp(f,e,.23)+' Q'+f+' '+interp(f,l,.23)+' L'+l+'Z'
}
function hand(g,x,y,angle,kind,spot){
 const {shirt:m,edge:rim,shadow:shade}=spot||{shirt:'#7bf3d8',edge:'#d0fff1',shadow:'#24af9b'};
 const {begin,end,path,line}=artist(g);
 begin(x,y,1,angle);
 const d=kind==='visor'?'M-10 -16 Q3 -18 15 -22 Q40 -27 67 -21 Q80 -19 77 -10 Q76 -5 64 -6 L46 -6 Q56 -2 56 4 Q55 11 44 8 L32 7 Q16 20 -7 15Z':
 kind==='point'?'M-9 -16 Q0 -17 15 -27 Q25 -31 37 -29 L84 -28 Q98 -27 95 -18 Q94 -11 82 -11 L51 -9 Q60 -1 53 6 Q56 15 48 19 Q46 28 32 26 Q16 26 5 19 L-9 16Z':
 kind==='palm'?'M-6 -15 Q5 -16 12 -29 L22 -44 Q26 -49 32 -45 Q36 -42 30 -25 L58 -34 Q72 -35 65 -22 L75 -23 Q86 -20 76 -11 L51 -4 L74 -6 Q86 -5 78 5 L53 9 L67 12 Q74 15 68 21 Q62 24 32 23 Q17 23 3 14 L-7 14Z':
 'M-10 -16 Q4 -17 15 -25 C28 -34 44 -26 42 -14 Q50 -6 46 1 Q48 9 43 14 Q39 25 21 24 Q9 24 0 16 L-9 15Z';
 path(d,m,ink,3);
 path('M-13 -12L8 -13L10 11L-13 12Z',m);
 if(kind==='visor'){path('M-8 9 Q15 14 31 1 L56 3 Q52 9 41 6 Q25 21 -7 14Z',shade);line('M31 -8 Q49 -10 67 -7 M32 0 L52 5',navy,2);line('M2 -17 Q39 -32 66 -18',rim,4)}
 else if(kind==='point'){line('M48 -10 Q26 -12 29 -3 Q29 4 51 5 M30 4 Q27 15 48 16 M29 16 Q28 23 37 25',navy,2);line('M15 -24 Q27 -29 80 -25',rim,4)}
 else if(kind==='palm'){line('M16 -25 Q25 -14 31 -15 M34 -15 L60 -21 M38 4 L53 9',navy,1.7)}
 else {line('M40 -13 Q20 -17 19 -3 M44 0 L29 -2 M41 12 L31 10',navy,2);line('M5 -15 Q24 -30 34 -24',rim,3)}
 end();
}
function officer(g,x,y,height,rig){
 const {begin,end,path,line,oval,box,grad}=artist(g);
 begin(x,y,height/716);
 const {lean,lift,sway,crouch,step,walk,look,far,near,front,spot}=rig;
 const {shirt:m,edge:rim,shadow:shade}=spot||{shirt:'#7bf3d8',edge:'#d0fff1',shadow:'#24af9b'};
 function leg(a,b,f,left,rot){
  const d=limb(a,b,f,39,39,33);
  path(d,grad(a[0]-60,0,a[0]+42,0,spot?.trousers||'#207b78',spot?.trousers||'#156464','#0e4d55'),ink,4);
  g.save();g.clip(new Path2D(d));
  const [i,j]=f;
  path('M'+(a[0]-61)+' -18 L'+(b[0]-18)+','+(b[1]-34)+' L'+(i-29)+' '+j+' L'+(i-89)+' '+j+'Z','#83ffdf80');
  path('M'+(b[0]+7)+' '+(b[1]-43)+' l28 10 L'+(i+57)+' '+j+' L'+(i+18)+' '+(j-21)+'Z','#052b3c95');
  line('M'+(b[0]+3)+' '+(b[1]+5)+'L'+(i+5)+' '+(j-24),'#092e3b',2);g.restore();
  begin(i,j,1,rot);if(left)g.scale(-1,1);
  path('M-34 1 Q-28 -12 28 -11 Q41 3 62 8 Q83 11 84 36 L80 44 Q16 52 -34 43Z',navy,ink,4);
  path('M-34 34 Q23 42 84 32 L82 45 Q16 52 -34 44Z',m,ink,3);
  path('M12 -6 Q34 -7 55 9 L41 7Z','#8bb7c7');
  end()
 }
 const pelvis=[-18*sway,0];
 const stride=sin(step)*walk,bend=cos(step)*walk;
 for(const dir of [1,-1]){
  const swing=stride*dir,flex=max(0,bend*dir);
  const toe=dir*71+swing*112;
  leg([dir*29+pelvis[0],6+22*crouch],[dir*57+45*crouch+59*swing+63*flex,153-46*flex],[toe,333-73*flex],dir<0,-13*flex)
 }
 begin(pelvis[0],crouch*22,1,lean);
 rig.coat?.(artist(g));
 path('M-67 5 L67 4 L64 45 L29 36 L-16 59 L-64 40Z',grad(-71,0,64,0,'#1e7b74','#155a5c','#124b53'));
 path('M-28 16 L-57 61 L-60 44Z',shade);
 path('M26 18 L62 44 L59 35Z','#0a3942');
 line('M13 18L8 38L-12 56',ink,2);

 function arm(a,upper,lower,wrist,gesture){
  const reach=front&&a[0]>0?58:104;
  const b=[a[0]+105*cos(upper*rad),a[1]+105*sin(upper*rad)],d=[b[0]+reach*cos(lower*rad),b[1]+reach*sin(lower*rad)];
  const shape=limb(a,b,d,29,25,17);
  path(shape,m,ink,4);
  g.save();g.clip(new Path2D(shape));g.translate(0,11);g.lineWidth=17;g.strokeStyle=shade;g.stroke(new Path2D(shape));g.translate(0,-23);g.strokeStyle=rim;g.lineWidth=14;g.stroke(new Path2D(shape));g.restore();
  begin(...a,1,upper);
  path('M-17 -22 Q-3 -36 22 -34 L62 -32 Q69 -7 64 36 L4 34 Q-24 24 -17 -22Z',m,ink,4);
  path('M-9 19 L60 14 L64 34 L7 32Z',shade);
  line('M51 -30 Q56 1 53 33',navy,2);line('M4 -29 L54 -27',rim,4);end();
  hand(g,...d,wrist+(a[0]>0&&rig.aim?rig.aim*11.35:0),gesture,spot);
  return d
 }
 const fore=front?null:arm([48,-126],...far);
 path('M-69 3 L-65 -74 Q-95 -154 -44 -166 Q0 -185 41 -166 Q67 -154 64 -108 L76 -16 Q80 -3 70 3 Q-5 17 -69 3Z',grad(-74,-91,80,-23,spot?.shadow||'#59d5b7',m,spot?.edge||'#8bffe0'),ink,4);
 path('M-65 -110 L-29 -73 L-44 -75 L-63 -42 L-21 -53 L-57 -24 L-66 -6Z',shade);
 path('M-47 -144 Q-39 -163 21 -161 L-10 -139Z',rim);
 box(-68,1,138,17,4,navy,ink,3);box(-1,1,31,17,2,'#368f8c',ink,3);
 path('M-30 -200 L17 -197 L21 -159 L12 -137 L-27 -162Z',shade,ink,3);
 const hx=-6-lift*14+look*34,hy=-249-lift*10+abs(look)*9;
 begin(hx,hy,1,-6*lift+look*15);
 oval(0,0,78,78,grad(-22,-70,23,71,spot?.cap||'#a4ffe7',m,spot?.jaw||'#67e4c2'),ink,4);
 path('M-75 -8 C-57 52 29 74 73 13 C66 57 18 93 -31 69 Q-75 48 -75 -8Z',spot?.shadow||'#26a994');
 path('M-74 -12 Q-60 -79 2 -76 Q-52 -60 -74 -12Z',rim);
 end();
 begin(hx,hy,1,-6*lift+look*15);rig.face?.(artist(g));end();
 const badge=12+13*sway+7*sin(step)*walk+8*look;
 line('M-29 -151 Q-5 -117 '+badge+' -52 L40 -149',ink,12);
 path('M-50 -155 Q-28 -181 -14 -168 L16 -137 L28 -169 L52 -145 L33 -149 L19 -119 L-16 -147 L-27 -130Z',m,ink,3);
 begin(badge,-51,1,-8*sway);
 box(-20,-6,42,44,5,ink);box(-15,-2,31,32,2,snow);box(-6,-14,12,10,2,navy);end();
 rig.over?.(artist(g));
 arm([-58,-126],...near);
 if(rig.chest){
  // A foreshortened upper arm, a bent elbow and the back of a hand resting on the sternum.
  // Draw the forearm over the sleeve so the outside of the elbow stays rounded.
  const u=rig.chest, elbow=[mix(140,116,u),mix(-65,-29,u)];
  const wrist=[mix(202,49,u),mix(-123,-78,u)+2*sway];
  const [ex,ey]=elbow,[wx,wy]=wrist;
  const armShape='M38 -122 Q49 -156 79 -127 L'+(ex+17)+' '+(ey-17)+' Q'+(ex+31)+' '+(ey+17)+' '+ex+' '+(ey+22)+' Q'+(ex-14)+' '+(ey+23)+' '+(ex-25)+' '+ey+' L39 -90Z';
  path(armShape,shade,ink,4);
  path('M46 -136 Q62 -153 83 -123 L113 -86 L66 -55 L48 -93',m,ink,4);
  line('M64 -65L105 -94',navy,2);line('M65 -137L84 -114',rim,4);
  if(u<.75){
   line('M'+ex+' '+ey+'L'+wx+' '+wy,ink,44);
   line('M'+ex+' '+ey+'L'+wx+' '+wy,m,37)
  }else{
   path('M'+(wx+3)+' '+(wy-17)+' Q'+(ex+17)+' '+(ey-36)+' '+(ex+21)+' '+(ey-4)+' C'+(ex+26)+' '+(ey+27)+' '+(ex+3)+' '+(ey+29)+' '+(ex-15)+' '+(ey+17)+' L'+(wx-9)+' '+(wy+15)+' Z',m,ink,4);
   line('M'+(wx+7)+' '+(wy+12)+' Q'+ex+' '+(ey+26)+' '+(ex+13)+' '+(ey+8),shade,7)
  }
  begin(wx,wy,.83+.17*u,69*(1-u)+2*look);
  // Four separate, round-ended fingers, with the thumb above them.
  path('M10 -13 C-2 -16 -6 -25 -11 -38 C-16 -49 -27 -47 -26 -36 L-23 -24 L-59 -44 Q-69 -48 -71 -40 Q-73 -35 -67 -31 L-44 -18 L-76 -30 Q-86 -32 -87 -24 Q-88 -19 -80 -16 L-48 -5 L-75 -11 Q-84 -12 -85 -5 Q-86 1 -79 3 L-45 10 L-66 9 Q-74 9 -74 16 Q-74 22 -65 23 L-33 27 Q-19 29 0 17 L12 15',m,ink,4);
  path('M-66 19 Q-24 24 0 11 L8 13 Q-19 29 -39 24Z',shade);
  line('M-22 -21Q-12 -12 -13 -6',shade,3);
  line('M-65 -39L-33 -21 M-80 -24L-51 -14',rim,3);
  end()
 }
 else if(front)arm([48,-126],...far);
 else if(far[3]==='visor')hand(g,...fore,far[2],far[3],spot);
 end();end()
}

const gate=(t,a,b,c,d)=>S(a,b,t)*(1-S(c,d,t));
function keys(t,knots){
 let i=1;while(i<knots.length-1&&knots[i][0]<t)i++;
 const a=knots[i-1],b=knots[i],q=S(a[0],b[0],t);
 return a.slice(1).map((x,j)=>mix(x,b[j+1],q))
}

const deep='#052c36',coral='#ff6f59',coralD='#b93b35',blue='#2f86ff',amber='#ffcd86',amberD='#d9914a',steel='#7fa9b3';
const HOLD=30,END=33;
const H=515;
// Monotone cubic: keeps speed through knots, never overshoots.
function track(t,k){
 const n=k.length;if(t<=k[0][0])return k[0][1];if(t>=k[n-1][0])return k[n-1][1];
 let i=0;while(t>k[i+1][0])i++;
 const d=j=>(k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]);
 const tan=j=>{if(j===0)return d(0);if(j===n-1)return d(n-2);const a=d(j-1),b=d(j);return a*b<=0?0:3*min(abs(a),abs(b),abs(a+b)/6*1)*Math.sign(a)*1};
 const h=k[i+1][0]-k[i][0],u=(t-k[i][0])/h,a=k[i][1],b=k[i+1][1],p=tan(i)*h,q=tan(i+1)*h;
 return a*(1+2*u)*(1-u)**2+p*u*(1-u)**2+b*u*u*(3-2*u)+q*u*u*(u-1)
}
const drop=(t,a,d=.3)=>{const u=sat((t-a)/d);return u*u};                       // gravity
const settle=(t,a,f=17,k=6)=>t<a?0:sin((t-a)*f)*Math.exp(-(t-a)*k);              // after impact
const pop=(t,a,d=.38)=>{const u=sat((t-a)/d);return u<=0?0:1+2.2*(u-1)**3+1.2*(u-1)**2}; // overshoot
const hexmix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(mix(v,y[i],k)).toString(16).padStart(2,'0')).join('')};

function beatShape(u){ // u in 0..1 → −1..1 heartbeat profile
 const g=(c,w,a)=>a*Math.exp(-(((u-c)/w)**2));
 return g(.3,.035,.16)+g(.44,.012,-.22)+g(.48,.016,1)+g(.525,.014,-.42)+g(.68,.05,.24)
}
function heartbeat(g,x0,x1,y,amp,t,{c=m,w=3.4,period=150,speed=150,extra=null}={}){
 const p=new Path2D();let first=true;
 for(let x=x0;x<=x1+1;x+=2.5){
  const u=(((x-t*speed)/period)%1+1)%1,a=typeof amp==='function'?amp(x):amp;
  const Y=(typeof y==='function'?y(x):y)-a*beatShape(u)-(extra?extra(x):0);
  first?p.moveTo(x,Y):p.lineTo(x,Y);first=false
 }
 g.save();g.lineJoin='round';g.strokeStyle=c+'2e';g.lineWidth=w*4.6;g.stroke(p);g.strokeStyle=c+'66';g.lineWidth=w*2.2;g.stroke(p);
 g.strokeStyle=c;g.lineWidth=w;g.stroke(p);g.strokeStyle='#ffffffb0';g.lineWidth=w*.34;g.stroke(p);g.restore()
}

/* ---------- people ---------- */
const tones={
 lead:undefined,
 doctor:{shirt:'#f3fbf8',edge:'#ffffff',shadow:'#a9cfd0',trousers:'#2a6277',cap:'#ffffff',jaw:'#cfe6e4'},
 head:{shirt:'#c9b8ef',edge:'#efe7ff',shadow:'#8973bd',trousers:'#43366e',cap:'#ece4ff',jaw:'#b4a0e0'}
};
function person(g,x,foot,h,p,tone='lead',flip=1){
 const rig={lean:0,lift:0,sway:0,crouch:.12,step:0,walk:0,look:0,front:false,chest:0,far:[73,95,76,'grip'],near:[116,84,79,'grip'],...p,spot:tones[tone]};
 if(tone==='doctor'){
  rig.coat=a=>{a.path('M-70 -4 L70 -4 L86 128 Q50 142 14 128 L4 34 L-6 128 Q-50 144 -88 126Z','#e6f4f1',ink,4);a.path('M-70 0 L-46 0 L-60 130 L-88 126Z','#ffffff');a.path('M40 0 L70 0 L86 128 L62 134Z','#a9cfd0')};
  rig.over=a=>{a.line('M-36 -160 Q-44 -96 -12 -84 Q22 -78 34 -112 L36 -160','#17566a',9);a.oval(-12,-76,13,13,'#8fd6d2',ink,3)}
 }
 if(tone==='head'){
  rig.over=a=>{a.path('M-6 -152 L14 -152 L20 -130 L26 -48 L8 -28 L-8 -48 L-2 -130Z','#5b3fa5',ink,3)};
  rig.face=a=>{a.line('M-20 2 L16 2',ink,5);a.oval(-34,4,19,17,'#ffffff55',ink,5);a.oval(33,4,19,17,'#ffffff55',ink,5)}
 }
 g.save();g.translate(x,foot-h*.527);g.scale(flip,1);officer(g,0,0,h,rig);g.restore()
}
// Side-view trolley with an elderly parent. up: 0 lying, 1 sitting. Origin: centre, on the floor.
function trolley(g,x,y,k,{up=0,roll=0,tilt=0,glow=0,wave=0,breath=0}={}){
 const {begin,end,path,box,oval,line,light}=artist(g);
 begin(x,y,k,tilt);
 oval(0,2,122,9,'#021a2255');
 if(glow)light(-18,-120,170,120,'#ffe2ad'+Math.round(glow*110).toString(16).padStart(2,'0'),'#ffe2ad00');
 for(const s of [-1,1]){
  line('M'+s*70+' -80 L'+-s*58+' -20',ink,11);line('M'+s*70+' -80 L'+-s*58+' -20',steel,5.5)
 }
 line('M-84 -21 L84 -21',ink,10);line('M-84 -21 L84 -21','#b9d5d8',5);
 for(const wx of [-76,76]){oval(wx,-11,12,12,ink);oval(wx,-11,7.5,7.5,'#9fc2c8');begin(wx,-11,1,roll);line('M-7 0L7 0M0 -7L0 7',ink,2.4);end()}
 line('M112 -88 L124 -112 L124 -122',ink,8);line('M112 -88 L124 -112 L124 -122',steel,4);
 // back rest and torso turn about the hip
 const a=-up*58,hipx=-24,hipy=-104;
 begin(hipx,hipy+7,1,-a);
 box(-92,-8,98,15,7,'#e9f6f3',ink,3);
 box(-92,-24,42,19,9,'#ffffff',ink,3);
 line('M-46 -26 L6 -22',ink,47);line('M-46 -26 L6 -22',amber,40);line('M-50 -36 L2 -34','#ffe9c4',7);line('M-48 -11 L4 -7',amberD,8);
 // head, silver hair and bun
 const by=1.2*sin(breath);
 begin(-78,-34+by,1,a*.25);
 oval(-20,-11,12,12,'#dfe7ee',ink,3);
 oval(0,0,25,25,'#ffdca8',ink,3.2);
 path('M-24 6 Q-29 -27 3 -25 Q20 -24 24 -8 Q6 -16 -5 -9 Q-13 -2 -14 12 Q-22 14 -24 6Z','#dfe7ee',ink,2.6);
 path('M-10 19 Q10 24 22 9 Q18 24 2 25Z',amberD);
 end();end();
 box(-46,-104,158,15,7,'#e9f6f3',ink,3);
 box(-116,-90,232,13,6,'#4b8390',ink,3);box(-112,-88,224,4,2,'#a8d2d6');
 // blanket and legs
 path('M-38 -92 Q-42 -134 -14 -133 Q26 -140 52 -127 Q74 -140 98 -118 Q112 -106 112 -91Z',shade,ink,3.4);
 path('M-33 -112 Q-32 -130 -12 -129 Q26 -136 52 -123 Q72 -134 92 -116 Q70 -124 53 -114 Q24 -125 -10 -118Z','#7cf0d2');
 line('M4 -128 Q0 -110 8 -94 M58 -121 Q52 -108 60 -94','#12806f',2.6);
 // arm on the blanket, or lifted in a small wave
 const sx=hipx-44*cos(a*rad),sy=hipy-22+44*sin(a*rad)*1;
 const ex=mix(sx+26,sx+34,wave),ey=mix(sy+16,sy-2,wave),hx=mix(sx+58,sx+52+6*sin(breath*3)*wave,wave),hy=mix(-128,sy-40,wave);
 const arm='M'+sx+' '+sy+'Q'+ex+' '+ey+' '+hx+' '+hy;
 line(arm,ink,22);line(arm,'#ffc06b',16);oval(hx,hy,10,10,'#ffdca8',ink,3);
 end()
}

/* ---------- props ---------- */
function placard(g,x,y,w,h,p,main,{small='',bad=false,tilt=0,strike=0,up=0,flip=0,alt=''}={}){
 if(p<=0.02||up>=1)return;
 const {begin,end,box,line,text}=artist(g,{...g.safe,top:-1e5,bottom:1e5}),turned=flip>.5;
 if(turned){bad=false;main=alt||main}else small='';
 const c=bad?coral:m,bg=bad?'#451d28':'#073844';
 begin(x,y-up*190,p,tilt);
 line('M'+(-w*.38)+' -500V'+(-h/2+4)+'M'+(w*.38)+' -500V'+(-h/2+4),'#3f7480',2);
 g.save();g.scale(1,max(.03,abs(cos(PI*flip))));
 box(-w/2+3,-h/2+6,w,h,11,ink);box(-w/2,-h/2,w,h,10,bg,c,2.6);
 text(0,small?-h*.14:h*.03,main,h*(small?.5:.64),w-24,bad?'#ffe3dc':snow);
 if(small)text(0,h*.29,small,g.lab,w-20,c,'DM',700);
 if(strike>0){const q='M'+(-w*.43)+' '+h*.06+'L'+mix(-w*.43,w*.43,strike)+' '+(-h*.06*strike);line(q,ink,11);line(q,coral,6)}
 g.restore();end()
}
function leftText(g,A,x,y,s,size,maxw,c){g.font=`700 ${size}px DM`;const w=min(maxw,g.measureText(s).width);A.text(x+w/2,y,s,size,maxw,c,'DM',700)}
function chip(g,x,y,w,txt,p,{c=m,ico='',fill='#073844',col=snow,hh=30}={}){
 if(p<=.02)return;const {begin,end,box,text,oval,line}=artist(g,g.safe);
 begin(x,y,p);box(-w/2+2,-hh/2+4,w,hh,hh/2,ink);box(-w/2,-hh/2,w,hh,hh/2,fill,c,2.2);
 if(ico==='tick'){oval(-w/2+hh/2,0,hh*.32,hh*.32,c);line('M'+(-w/2+hh/2-5)+' 0l4 4.5l7 -9',ink,2.8)}
 if(ico==='plus'){oval(-w/2+hh/2,0,hh*.32,hh*.32,amber);line('M'+(-w/2+hh/2-5)+' 0h10M'+(-w/2+hh/2)+' -5v10',ink,2.8)}
 if(ico)leftText(g,{text},-w/2+hh*1.12,1,txt,g.lab*1.08,w-hh*1.4,col);else text(0,1,txt,g.lab*1.08,w-20,col,'DM',700);end()
}
function sheet(g,x,y,w,h,rot,{c='#fff4ee',head=coral,lines=5,title='',lab=0}={}){
 const {begin,end,box,line,text}=artist(g,g.safe);
 begin(x,y,1,rot);box(-w/2+2,-h/2+3,w,h,5,'#021a2270');box(-w/2,-h/2,w,h,5,c,ink,2.4);
 box(-w/2+7,-h/2+8,w*.55,6,3,head);
 for(let i=0;i<lines;i++){const yy=-h/2+22+i*(h-32)/lines;line('M'+(-w/2+8)+' '+yy+'H'+(w/2-(i%2?10:22)),'#c69a94',2.4)}
 if(title)text(0,2,title,lab||h*.3,w-12,ink);
 end()
}
function facade(g,x,G,open){ // x: door centre
 const {begin,end,box,path,line,text,light}=artist(g,g.safe);
 begin(x,G);
 box(-118,-330,700,330,0,'#0d4552',ink,4);box(-118,-330,700,14,0,'#1c6a77');
 for(let r=0;r<2;r++)for(let i=0;i<9;i++)if(!(r&&i<4))box(-98+i*56,-300+r*58,34,38,4,(i*7+r)%3?'#ffe3a3':'#2b7480',ink,2.4);
 box(-74,-236,148,40,8,ink);box(-77,-240,154,40,8,'#f6fffb',ink,3);text(0,-219,'EMERGENCY',28,140,'#0b5563');
 light(0,-90,150,150,'#d7fff44d','#d7fff400');
 box(-70,-186,140,186,4,ink);box(-64,-180,128,180,2,'#c9f7ea');box(-64,-26,128,26,0,'#8fdcca');
 const o=open*58;
 for(const s of [-1,1]){const px=s<0?-64-o*.0:0,ww=64-o;if(ww>3)box(s<0?-64:64-ww,-180,ww,180,2,'#5fb6b8',ink,3)}
 path('M-96 -186 L96 -186 L84 -170 L-84 -170Z','#1f7f88',ink,3);
 end()
}
function corridor(g,W,pos,GY,from,wallTop,tone=0){
 const {box,line,oval,grad,light}=artist(g);
 const x0=max(0,from);if(x0>=W)return;
 g.save();g.beginPath();g.rect(x0,wallTop,W-x0+2,GY-wallTop);g.clip();
 box(x0,wallTop,W-x0+2,GY-wallTop,0,grad(0,GY-420,0,GY,'#0a3c49','#14606b','#1b727a'));
 for(let i=-1;i<W/170+2;i++){
  const x=i*170-((pos*.82)%170);
  box(x+20,GY-262,64,94,6,'#0d4a56','#0a3943',3);box(x+25,GY-257,54,84,4,'#23808a');line('M'+(x+34)+' '+(GY-190)+'L'+(x+62)+' '+(GY-246),'#6fc6c6',5);
  line('M'+(x+128)+' '+(GY-420)+'V'+GY,'#0e4d58',4);
  const ly=min(GY-442,-30);box(x+4,ly,96,7,3,'#e9fff838');light(x+52,ly+18,130,90,'#d8fff224','#d8fff200')
 }
 box(x0,GY-118,W-x0+2,9,0,'#8ee7d3');box(x0,GY-108,W-x0+2,3,0,'#0e4d58');box(x0,GY-12,W-x0+2,12,0,'#0d4651');
 if(wallTop>-200)box(x0,wallTop,W-x0+2,10,0,'#8ee7d3',ink,2);
 if(from>-20){box(x0-2,wallTop,17,GY-wallTop,0,'#e4f7f1',ink,3);box(x0+9,wallTop,5,GY-wallTop,0,'#9fc9c9')}
 g.restore()
}
function skyline(g,W,pos,base){
 const {box}=artist(g);
 for(let i=-1;i<W/52+3;i++){const j=i+Math.floor(pos*.25/52),x=i*52-((pos*.25)%52),h=90+70*abs(sin(j*5.3));
  box(x,base-h,48,h+4,0,'#0c3e4d');for(let r=0;r<4;r++)for(let n=0;n<3;n++)if((j*3+r*5+n)%4)box(x+7+n*13,base-h+12+r*21,6,9,1,(j+r+n)%5?'#1e6573':'#c9b27a')}
}
function ministry(g,x,y,k,open=1){
 if(k<=.02)return;const {begin,end,box,path,text,line}=artist(g,g.safe);
 begin(x,y,k);
 box(-92,-12,184,14,3,'#4e8a98',ink,3);box(-80,-24,160,13,2,'#7db3bd',ink,3);
 box(-72,-96,144,73,2,'#2a6777',ink,3);
 for(const i of [-60,-36,36,60]){box(i-8,-94,16,70,3,'#d3e9ea',ink,2.6);box(i-3,-90,5,62,2,'#ffffff')}
 box(-20,-72,40,49,3,ink);box(-16,-68,32,45,2,open?'#c9f7ea':'#173f49');
 box(-84,-112,168,18,3,'#d3e9ea',ink,3);path('M-90 -112 L0 -158 L90 -112Z','#9cc9cf',ink,3.4);path('M-62 -117 L0 -148 L62 -117Z','#5f9aa5');
 end()
}
function letterSheet(g,x,y,w,h,p,t,rows,sign,rot=0){
 if(p<=.02)return;const {begin,end,box,line,text,oval}=artist(g,g.safe),L=g.lab;
 begin(x,y,p,rot);
 box(-w/2+4,-h/2+7,w,h,8,'#021a2280');box(-w/2,-h/2,w,h,8,'#fffaf0',ink,3);
 box(-w/2+1.5,-h/2+1.5,w-3,h*.16,7,'#5b3fa5');text(0,-h/2+h*.088,'HEAD OF OFFICE LETTER',h*.098,w-20,'#ffffff');
 const top=-h/2+h*.255,step=h*.118;
 rows.forEach((r,i)=>{
  const q=r[1];if(q<=0)return;const yy=top+i*step;
  begin(-w/2+20,yy,q);oval(0,0,8.5,8.5,shade);line('M-4 0l3 3.6l5.4 -7','#fff',2.5);end();
  if(q>.55){g.textAlign='left';g.save();g.beginPath();g.rect(-w/2+34,yy-14,(w-42)*S(.55,1,q),28);g.clip();
   g.restore();leftText(g,{text},-w/2+35,yy+1,r[0],L*1.06,w-44,ink)}
 });
 // signature: the heartbeat becomes the pen line
 const sy=h/2-h*.115;line('M'+(-w*.08)+' '+(sy+13)+'H'+w*.42,'#b9a98d',1.8);
 if(sign>0){g.save();g.beginPath();g.rect(-w*.12,sy-34,w*.56*sign,54);g.clip();heartbeat(g,-w*.08,w*.42,sy+2,26,.35,{period:w*.26,speed:0,w:2.6,c:shade});g.restore()}
 text(-w*.29,sy+4,'Signed',L,w*.3,'#7c6b52','DM',500);
 end()
}
function clock(g,x,y,r,t,p){
 if(p<=.02)return;const {begin,end,oval,line}=artist(g);begin(x,y,p);
 oval(2,4,r,r,ink);oval(0,0,r,r,'#fffaf0',m,3.4);for(let i=0;i<12;i+=3){const a=i*30*rad;line('M'+cos(a)*r*.72+' '+sin(a)*r*.72+'L'+cos(a)*r*.84+' '+sin(a)*r*.84,ink,2.4)}
 const a=t*2.1-1.57,b=t*.35-1;line('M0 0L'+cos(a)*r*.66+' '+sin(a)*r*.66,ink,2.8);line('M0 0L'+cos(b)*r*.44+' '+sin(b)*r*.44,shade,3.6);oval(0,0,3,3,ink);end()
}
function monitor(g,x,y,k,t){
 const {begin,end,box,line}=artist(g);begin(x,y,k);
 line('M0 0V-150',ink,9);line('M0 0V-150',steel,4.5);line('M-22 0H22',ink,9);box(-42,-214,84,66,8,ink);box(-37,-209,74,54,5,'#04222b',m,2);
 g.save();g.beginPath();g.rect(-36,-208,72,52);g.clip();heartbeat(g,-38,38,-178,22,t,{period:52,speed:46,w:2.4});g.restore();end()
}
function card(g,x,y,w,p,stripe,rot,flipx=1){
 if(p<=.02)return;const {begin,end,box,text,oval,path,light}=artist(g,g.safe),h=w*.6;
 g.save();g.translate(x,y);g.rotate(rot*rad);g.scale(p*flipx,p);
 box(-w/2+5,-h/2+9,w,h,16,'#021a2288');box(-w/2,-h/2,w,h,16,'#fbfffd',ink,3.4);
 text(0,-h*.335,'CGHS CARD',h*.17,w*.84,'#0b4654');
 // blue stripe wipes in behind the heartbeat
 if(stripe>0){g.save();g.beginPath();g.rect(-w/2+1.7,-h*.215,(w-3.4)*stripe,h*.25);g.clip();box(-w/2,-h*.2,w,h*.215,0,blue);box(-w/2,-h*.2,w,h*.04,0,'#7db5ff');g.restore()}
 if(stripe>.9)text(0,-h*.083,'BLUE STRIPE',max(h*.13,11.3/g.unit),w*.8,'#ffffff');
 box(-w*.42,h*.1,w*.2,h*.3,6,'#d7e7e6',ink,2);oval(-w*.32,h*.19,w*.036,w*.036,'#8fb3b6');path('M'+(-w*.385)+' '+h*.385+'Q'+(-w*.32)+' '+h*.2+' '+(-w*.255)+' '+h*.385+'Z','#8fb3b6');
 for(let i=0;i<3;i++)box(-w*.17,h*(.12+i*.1),w*(i===2?.3:.52-.06*i),h*.045,3,'#c4d8d8');
 g.restore()
}

/* ---------- the film ---------- */
export function drawEmergency(canvas,seconds,area){
 const t=min(END,max(0,seconds)),{w,h,top,bottom}=area,k=(bottom-top)/H;if(!(w>0&&k>0))return;
 const g=canvas.getContext('2d',{alpha:false}),W=w/k,span=min(W,560),off=(W-span)/2,X=f=>off+span*f;
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.lineCap='round';g.lineJoin='round';
 g.safe=area;g.lab=max(12.4,11.4/k);g.unit=k;
 const A=artist(g,area),{begin,end,box,oval,path,line,grad,light,text}=A,L=g.lab,big=min(1.18,span/375);
 box(0,0,w,h,0,grad(0,0,0,h,'#031f29',deep,'#0a4552','#052a34','#031b23'));
 begin(0,top,k);
 const up=-top/k-4,down=(h-top)/k+4;

 // ---- camera and world
 const pos=track(t,[[0,150],[.24,225],[.44,262],[.8,255],[1.9,262],[2.35,275],[3.2,450],[4.6,960],[5.2,1200],[5.5,1253],[6.0,1264],[6.5,1410],[7.1,1700],[7.45,1784],[7.95,1796],[8.55,1950],[9.5,2260],[10.4,2400],[30,2400]]);
 const inC=S(9.7,10.5,t),inD=S(15,15.95,t),inE=S(20.95,21.85,t),inF=S(29.0,29.6,t);
 const upper=inD*(1-inE);
 const GY=mix(mix(448,492,inC),234,upper),GK=mix(mix(1,.94*min(1,1.01/big),inC),.80,upper);
 const anchor=mix(X(.47),X(.655),inC),u=.79*big;
 const wallTop=mix(up,GY-172*big,inE);
 const door=anchor+(262+158*big-pos),inside=door+118*big;

 if(t<5)for(let i=0;i<34;i++){const x=((i*83.7-pos*.08)%(W+20)+W+20)%(W+20),y=up+((i*57.3)%(GY-150-up)),q=.35+.3*sin(t*2.2+i*1.9);g.globalAlpha=max(.08,q);oval(x,y,i%5?1.1:1.9,i%5?1.1:1.9,'#d8fff2')}g.globalAlpha=1;
 // ---- sky, facade, corridor, floor
 skyline(g,W,pos,GY+2);
 if(t<6)facade(g,door,GY,S(2.35,2.85,t)*(1-S(4.4,4.9,t)));
 corridor(g,W,pos,GY,t<9?inside+(W<460?130*0:0):-999,t>20.9?wallTop:up);
 if(t<6&&door+70<W){/* front edge of the door frame, drawn over nothing */}
 box(0,GY,W,down-GY,0,grad(0,GY,0,GY+190,'#0f5560','#083642','#042630'));
 for(let i=-12;i<=12;i++){const x=W/2+i*74-((pos*.6)%74);line('M'+mix(x,W/2,.35)+' '+GY+'L'+(x+(x-W/2)*.5)+' '+(GY+190),'#8fe6d51f',1)}

 // ---- continuous heartbeat on the floor
 const surge=x=>{const c=mix(-90,W+120,sat((t-1.72)/.62));return 92*beatShape((x-c)/150+.48)};
 const floorY=GY+(t<9.7?27:mix(27,14,inC));
 const run=S(0,.4,t);
 const calm=mix(1,.72,S(21,22.5,t));

 // ---- stack of forms (the obstacle)
 const sx=anchor+(262-pos)+134*big,fall=drop(t,.08,.24),hit=settle(t,.32),gone=S(1.98,2.55,t);
 const speedLines=(1-S(.25,.6,t))+gate(t,2.7,3.1,4.1,4.7)*.8;
 if(speedLines>.02){g.globalAlpha=speedLines*.7;for(let i=0;i<9;i++){const y=GY-30-i*27,x=((i*137-t*760)%(W+160)+W+160)%(W+160)-90;line('M'+x+' '+y+'h'+(38+i%3*22),'#bff7ea',2.2)}g.globalAlpha=1}

 // ================= A + B: the run =================
 const jog=t<.6?1-S(.3,.58,t):S(2.25,2.7,t)*(1-.45*gate(t,5.5,5.85,5.95,6.3)-.45*gate(t,7.5,7.85,7.95,8.3))*(1-S(9.3,10.2,t));
 const step=t*12.6,brake=gate(t,.24,.38,.5,.95);
 const th=218*big*GK; // officer height

 // officer position: behind the trolley, then free
 const ox=mix(anchor-118*u-30*big,X(.155),inC),oh=th*mix(1,.92,inC);
 const pat=gate(t,.86,1.02,1.6,1.84),wow=gate(t,1.86,2.0,2.2,2.42);
 let far=keys(t,[[0,46,22,10],[.72,46,22,10],[.96,64,118,120],[1.7,64,118,120],[1.95,14,-62,-80],[2.25,14,-62,-80],[2.6,46,22,10],[9.6,46,22,10],[10.05,20,-58,-60],[10.6,62,20,10],[14.6,66,30,18],[15.6,66,60,60],[16.2,74,96,80],[20.6,74,96,80],[22.0,70,80,70],[22.35,-22,-52,-60],[22.95,-30,-58,-66],[23.5,40,-20,-20],[23.9,70,90,80],[25,70,90,80],[25.4,-26,-62,-74],[26.7,-30,-66,-78],[27.05,70,90,80],[29.1,70,90,80],[29.5,-40,-78,-86],[33,-44,-80,-88]]);
 let near=keys(t,[[0,74,30,14],[.72,74,30,14],[.94,124,58,40],[1.7,124,58,40],[1.95,142,244,258],[2.25,142,244,258],[2.6,74,30,14],[9.6,74,30,14],[10.2,122,80,70],[15.6,128,60,34],[16.6,138,52,19],[20.8,138,52,19],[21.8,118,84,78],[30,116,84,79]]);
 far=far.map((v,i)=>v+(i<2?pat*9*sin(t*26):0));near=near.map((v,i)=>v+(i<2?pat*9*sin(t*26+2):0));
 far.push(t>1.86&&t<2.4||t>22.1&&t<23.5||t>25.2&&t<26.9||t>29.3?'palm':'grip');near.push(t>1.86&&t<2.4?'palm':'grip');
 const chest=gate(t,23.6,23.95,24.7,25.05)+S(29.35,29.75,t)*0;
 const [lean,look,lift]=keys(t,[[0,15,.5,.1],[.32,15,.5,.1],[.54,-10,.6,.4],[.9,-3,.1,-.2],[1.35,2,-.6,-.2],[1.62,-3,.5,-.1],[1.98,-10,.7,.9],[2.6,13,.8,.2],[5.6,8,.8,.5],[6.4,14,.8,.2],[7.6,8,.8,.5],[8.4,14,.8,.2],[9.6,10,.7,.2],[10.3,0,.4,.9],[12.4,-2,.3,1],[13.2,2,.9,.1],[14.8,1,.9,.0],[16.4,0,.8,.1],[18,2,.7,.3],[19.8,-2,.4,.0],[20.5,-3,.9,.5],[21.6,0,.9,.1],[22.3,-4,.1,1.1],[23,-6,-.2,1.3],[23.6,-2,.2,.6],[24.3,0,.8,.1],[26,-2,.2,.9],[27.5,1,.3,1],[27.85,2,.35,.5],[28.15,1,.3,1],[28.45,2,.35,.55],[29,0,.8,.1],[30,-2,.75,.3]]);
 const lead={lean:lean+1.2*sin(t*3.4),look,lift,sway:.25*sin(t*2.1)+.1,crouch:.12+brake*1.3+.45*jog*abs(sin(step))+.08*sin(t*4),step,walk:jog*1.0,far,near,front:chest>.02,chest};

 // the doctor
 const dIn=S(2.15,2.95,t),dx=mix(mix(W+70,anchor+46*u,dIn),X(.875),inC);
 const treat=gate(t,15.4,16,20.2,20.7);
 const dFar=keys(t,[[0,30,-20,-20],[2.9,104,118,140],[9.4,104,118,140],[10.4,70,95,80],[15.5,70,100,90],[16,120,150,150],[20.3,120,150,150],[20.8,120,190,200],[21.6,110,140,150],[22.0,140,215,220],[22.5,100,110,100],[23.2,72,92,80],[30,72,92,80]]).map((v,i)=>v+(i<2?treat*7*sin(t*5.2):0)).concat('grip');
 const dNear=keys(t,[[0,120,150,150],[2.2,190,210,205],[2.6,196,226,220],[2.95,118,104,96],[9.4,118,104,96],[10.4,116,88,80],[15.6,116,88,80],[16,134,168,170],[20.3,134,168,170],[20.9,120,90,80],[30,118,86,80]]).map((v,i)=>v+(i<2?treat*8*sin(t*5.2+1.6):0)).concat(t>2.1&&t<2.9?'palm':'grip');
 const doc={lean:keys(t,[[0,-8],[2.9,9],[9.5,8],[10.4,0],[15.6,0],[16.1,-7],[20.2,-7],[20.8,0],[30,0]])[0]+sin(t*2.7),look:keys(t,[[0,-.8],[2.9,-.5],[4,.6],[9.4,.6],[10.4,-.6],[15.6,-.6],[16,-.8],[20.3,-.8],[20.8,-.2],[22,-.9],[24,-.6],[30,-.55]])[0],lift:keys(t,[[0,.3],[15.8,.3],[16.1,-.6],[20.2,-.6],[20.9,.6],[23,.8],[24.4,.2],[27.6,.9],[28.0,.2],[28.3,.9],[28.65,.2],[30,.25]])[0],sway:.2*sin(t*1.8),crouch:.12+.4*abs(sin(step+1))*(t<2.95?1:jog),step:step+1.3,walk:t<2.95?gate(t,2.05,2.2,2.8,3.0):jog*.9,far:dFar,near:dNear};

 const sit=S(21.4,22.3,t),wob=jog*1.1*sin(t*25)-brake*4.2;
 const bed={up:sit,roll:pos*4.6,tilt:wob*.5,glow:S(13.35,13.8,t)*(1-S(14.7,15.2,t)),wave:S(24.2,24.8,t)*(1-S(25.4,25.9,t))+S(29.25,29.7,t),breath:t*2.2};

 // gates of the corridor are behind the trolley's front edge
 function boom(wx,turn,drp,arm){
  if(wx<-180||wx>W+240)return;const c=hexmix(coral,m,turn);
  if(!arm){begin(wx,GY,big);
   box(4,-126,84,126,8,ink);box(0,-130,84,128,8,turn>.5?'#147c74':'#7d2f35',ink,3);box(-6,-142,96,16,5,c,ink,3);
   oval(44,-72,28,28,ink);oval(42,-76,28,28,turn>.5?'#8ff3da':'#ffd27a',ink,3);text(42,-74,'₹',37,44,ink,'DM',700);
   if(turn>.5){line('M22 -56L62 -96',ink,9);line('M22 -56L62 -96',coral,5)}
   end();return}
  begin(wx+66*big,GY-150*big,big,mix(-82,0,drp)+turn*96+6*settle(t,5.0)*drp);
  box(-112,-10,128,20,9,c,ink,3);for(let i=0;i<4;i++)path('M'+(-98+i*30)+' -9l13 0l-9 18l-13 0Z',snow);oval(0,0,15,15,'#e9f6f3',ink,3);oval(0,0,5,5,c);end()
 }
 function stamp(wx,lift2,turn){
  if(wx<-160||wx>W+200)return;const c=hexmix(coral,m,turn),cd=hexmix(coralD,shade,turn);
  begin(wx,GY-lift2,big);
  if(lift2<200)oval(0,lift2/big,62*(1-lift2/330),8*(1-lift2/330),'#021a2266');
  box(-15,-196,30,86,10,cd,ink,3.4);oval(0,-204,31,29,c,ink,3.4);oval(-8,-213,11,8,'#ffffff66');
  path('M-34 -112 Q0 -128 34 -112 L60 -44 L-60 -44Z',c,ink,3.4);box(-68,-46,136,28,6,cd,ink,3.4);box(-62,-18,124,14,3,'#fff4ee',ink,3);
  text(0,-31,turn>.5?'NOT NEEDED':'APPROVAL',21,120,'#fff');
  end()
 }
 const g1=anchor+(1255-pos)+(118*u+6*big),g2=anchor+(1790-pos)+(118*u+45*big);
 const drop1=drop(t,4.86,.22),turn1=S(5.86,6.14,t),lift1=0;
 const h2=mix(mix(420,0,drop(t,7.1,.24))+7*abs(settle(t,7.34)),620,S(7.86,8.5,t)),turn2=S(7.72,7.95,t);

 const people=()=>{
  person(g,ox,GY+2,oh,lead);
 };
 if(upper>0.01||inD>0){ // clip upper storey while the office is below
 }
 boom(g1,turn1,drop1,0);if(turn1>.6)boom(g1,turn1,drop1,1);
 monitor(g,X(.41),GY,big*GK*.86*S(10.2,10.7,t),t);
 // doctor behind bed in the bay, in front handle during the run
 if(dIn>0)person(g,dx,GY-4,mix(th*1.0,oh*1.02,inC),doc,'doctor');
 people();
 trolley(g,anchor,GY+3,u*GK*mix(1,1.06,inC),bed);
 if(turn1<=.6)boom(g1,turn1,drop1,1);stamp(g2,h2,turn2);

 // forms stack in front of the door
 if(t<2.7){
  const n=11;for(let i=0;i<n;i++){
   const y0=GY-9-i*17*big*.98,x=sx+7*sin(i*2.4),d=i*.012,fly=S(1.98+d*2.4,2.5+d*2.4,t);
   if(fall<=0||fly>=1)continue;
   const sq=1-.16*abs(hit)*(i/n),yy=GY-(GY-y0)*sq-(1-fall)*560;
   g.globalAlpha=1;
   begin(x+fly*(170+i*22),yy-fly*(130+34*i)+fly*fly*60,1,(i%2?3:-3)+hit*3*(i/n)+fly*(i%2?250:-210));
   const pw=108*big,ph=mix(17*big,74*big,S(0,.3,fly));
   box(-pw/2+2,-ph/2+3,pw,ph,4,'#021a2266');box(-pw/2,-ph/2,pw,ph,4,i%3===1?'#ffd9cf':'#fff4ee',ink,2.6);box(-pw/2+7,-min(3,ph/2-5),pw*.44,6,3,coral);
   if(ph>30)for(let q=1;q<3;q++)line('M'+(-pw/2+8)+' '+(q*15-3)+'h'+pw*.7,'#dba79c',2.4);else line('M'+pw*.08+' 0h'+pw*.32,'#dba79c',2.4);
   end()
  }
  const dust=gate(t,.3,.36,.44,.85);if(dust>0){g.globalAlpha=dust*.8;for(const s of [-1,1])for(let i=0;i<3;i++)oval(sx+s*(62+i*17+40*S(.3,.8,t)),GY-6-i*7,15-i*3,9-i*2,'#d8f3ec');g.globalAlpha=1}
 }

 heartbeat(g,-6,W+6,floorY,13*calm,t,{speed:210,extra:t>1.7&&t<2.36?surge:null});

 // ---- words, A and B
 const py=44,pw=min(span-26,350*big),ph=56;
 const hang=a=>1-drop(t,a,.2),swing=a=>3.2*settle(t,a+.2,15,5);
 if(t<2.42){const o=S(2.05,2.42,t);placard(g,X(.5)+o*230,py-o*60,pw*.9,ph,1,'LETTER FIRST?',{bad:true,strike:S(1.88,2.08,t),tilt:3.4*settle(t,.32,15,5)+o*24})}
 {const o=S(4.5,4.72,t);placard(g,X(.5),py,pw*.9,ph,pop(t,2.42,.32),'TREAT FIRST',{tilt:3.4*settle(t,2.56),up:o})}
 chip(g,X(.5),py+54,min(span-20,L*27.4),'GENUINE EMERGENCY · CGHS-EMPANELLED HOSPITAL',pop(t,2.95,.3)*(1-S(9.35,9.65,t)),{hh:L*2});
 if(t>4.7&&t<7.2)placard(g,X(.5),py,pw*.95,ph,1,'ADVANCE PAYMENT?',{bad:true,up:max(hang(4.74),S(6.96,7.16,t)),flip:S(5.84,6.12,t),alt:'NO ADVANCE',tilt:swing(4.74)+2*settle(t,6.1)});
 if(t>7.14&&t<9.8)placard(g,X(.5),py+2,pw*.98,ph+6,1,'PRIOR APPROVAL?',{bad:true,up:max(hang(7.16),S(9.45,9.75,t)),flip:S(7.72,8.02,t),alt:'NO PRIOR APPROVAL',small:'for emergency tests & procedures',tilt:swing(7.16)+2*settle(t,8)});

 // ================= C: who =================
 const cw=min(span*.585,250,(442-190*min(big,1.01)-L*8.12)/.6),cOut=S(14.75,15.35,t),cIn=S(9.95,10.62,t);
 if(cIn>0&&cOut<1){
  const hx=ox+58*big,hy=GY-oh*.62;
  const x=mix(mix(hx,X(.5),cIn),hx,cOut),y=mix(mix(hy,44+cw*.3,cIn),hy,cOut),p=mix(.12,1,cIn)*(1-cOut*.9);
  const st=S(10.72,11.12,t);
  card(g,x,y,cw,p,st,-9*(1-cIn)+1.6*sin(t*1.7)*(1-cOut)+cOut*14,1);
  // the heartbeat arrives and lies down as the stripe
  const tr=gate(t,10.45,10.7,11.1,11.3);
  if(tr>0){g.globalAlpha=tr;const yy=y-cw*.6*.09;heartbeat(g,x-cw/2-60,mix(x-cw/2-60,x+cw/2+30,S(10.5,11.12,t)),yy,26*(1-S(10.95,11.2,t)),t,{c:'#5aa2ff',w:4,speed:0,period:90});g.globalAlpha=1}
 }
 {const o=1-S(14.7,15,t);
  const a=pop(t,10.3,.32)*o;if(a>0)text(X(.5),22,'WHO GETS THIS CREDIT PROCEDURE?',27*a,span-24,snow);
  const cy=44+cw*.6+L*1.9,gap=L*2.55,wch=min(span-34,L*24.5);
  chip(g,X(.5),cy,wch,'Serving Central Govt employee',pop(t,11.45,.32)*o,{ico:'tick',hh:L*2.25});
  chip(g,X(.5),cy+gap,wch,'In a Ministry other than Health',pop(t,12.35,.32)*o,{ico:'tick',hh:L*2.25});
  chip(g,X(.5),cy+gap*2,wch,'Dependants are covered too',pop(t,13.25,.32)*o,{ico:'plus',c:amber,hh:L*2.25});
 }

 // ================= D: letter =================
 if(inD>0&&inE<1){
  const y0=mix(down+10,252,inD)+inE*330,F=y0+244;
  box(0,y0,W,13,0,'#8ee7d3',ink,3);box(0,y0+13,W,down-y0,0,grad(0,y0,0,y0+260,'#2b2453','#3b3170','#2a2350'));
  for(let i=0;i<W/90+1;i++){box(i*90+14-((W*.3)%30),y0+40,52,64,5,'#1f1a42','#544894',2.4);line('M'+(i*90+24)+' '+(y0+92)+'l24 -40','#6f62b5',4)}
  box(0,F,W,down-F+400,0,grad(0,F,0,F+80,'#3a306b','#1d173c'));
  // desk and Head of Office
  const signP=S(18.95,19.55,t),hx=X(.17);
  const write=gate(t,16.3,16.6,18.6,18.8)+gate(t,18.85,18.98,19.5,19.65);
  const hf=keys(t,[[15,72,92,80],[15.9,72,92,80],[16.3,46,4,0],[18.7,46,4,0],[19,48,20,14],[19.55,40,6,2],[19.8,30,-30,-30],[20.3,14,-60,-60],[20.8,70,90,80]]).map((v,i)=>v+(i<2?write*5*sin(t*17):0)).concat('point');
  person(g,hx,F+6,184*big,{lean:3+1.2*sin(t*2),look:keys(t,[[15,-.2],[16.2,.8],[19.7,.8],[20.2,.6],[21,.3]])[0],lift:keys(t,[[15,.6],[15.9,1],[16.4,-.1],[19.6,-.1],[20.2,1.2]])[0],crouch:.12,far:hf,near:[128,60,30,'grip'],sway:.15*sin(t*2)},'head');
  begin(hx,F+4,big);box(-74,-66,132,12,4,'#7b69c9',ink,3);box(-64,-54,112,58,3,'#4b3f8c',ink,3);box(-52,-44,40,34,3,'#5d50a6',ink,2.4);end();
  // request drops from the hospital
  const rq=S(15.75,16.25,t);
  if(rq>0&&rq<1){const x=mix(dx-20,X(.6),rq),y=mix(GY-70,y0+100,rq)-40*sin(rq*PI);begin(x,y,1,rq*340);box(-19,-13,38,26,4,'#fffaf0',ink,2.8);path('M-19 -11L0 4L19 -11',null,ink,2.6);end()}
  // the letter
  const fly=S(19.95,20.75,t),lw=min(span*.60,L*17.2),lh=205;
  const items=[['Employee is eligible',16.55],['Bills will be reimbursed',17.0],['Where to send the bills',17.45],['Who will pay',17.9],['When payment is due',18.35]].map(([s,a])=>[s,pop(t,a,.26)]);
  const lx=mix(X(.655),dx-26*big,fly),ly=mix(y0+130,GY-94*big*GK,fly)-60*sin(fly*PI);
  letterSheet(g,lx,ly,lw,lh,pop(t,16.12,.34)*mix(1,.17,fly),t,items,signP,fly*-14+1.5*settle(t,16.4));
  // the heartbeat's spark leaves the fingertip and signs
  const sp=S(18.55,18.95,t);
  if(sp>0&&signP<1){const x0=hx+80*big,yy0=y0+130,x1=X(.655)-lw*.08,y1=y0+130+lh*.387,x=signP>0?x1+lw*.5*signP:mix(x0,x1,sp),y=signP>0?y1:mix(yy0,y1,sp*sp);light(x,y,26,26,'#7bf3d8dd','#7bf3d800');oval(x,y,5,5,'#ffffff',shade,2.4)}
  const o=1-S(20.6,20.95,t);
  chip(g,X(.5),20,min(span-24,L*17.5),'TREATMENT CONTINUES',pop(t,15.9,.3)*o,{hh:L*2.1});
  clock(g,X(.5)-L*9.3,y0-1,19,t,pop(t,16.9,.3)*o);
  chip(g,X(.5)+10,y0,L*16.5,'REASONABLE TIME ALLOWED',pop(t,17.0,.3)*o,{hh:L*2.1,c:'#d9cbff',fill:'#352a66'});
 }

 // ================= E: bill =================
 {
  const o=1-S(24.75,25.1,t),off2=(1-o)*(span*.7),mk=pop(t,21.75,.42)*.98,mx=X(.29),my=GY-oh-78;
  if(t>21.6&&t<25.2){
   ministry(g,mx-off2*1.3-(1-o)*off,my+34,mk*1.02);
   chip(g,mx-off2*1.3-(1-o)*off,my+53,L*13.4,'MINISTRY / DEPARTMENT',pop(t,22.0,.3),{hh:L*2,fill:'#f6fffb',col:ink});
   // route
   const sxx=dx-24*big,syy=GY-oh*.66,ex=mx,ey=my-10*big;
   const cxp=X(.70),cyp=my-120*big,q=S(22.15,23.35,t);
   const bz=v=>[(1-v)**2*sxx+2*v*(1-v)*cxp+v*v*ex,(1-v)**2*syy+2*v*(1-v)*cyp+v*v*ey];
   const p=new Path2D();for(let i=0;i<=40;i++){const v=i/40*q,[a,b]=bz(v),bump=9*beatShape((v*3.2-t*.7)%1<0?((v*3.2-t*.7)%1)+1:(v*3.2-t*.7)%1);i?p.lineTo(a,b-bump):p.moveTo(a,b)}
   if(q>0){g.globalAlpha=o;g.strokeStyle=m+'40';g.lineWidth=11;g.stroke(p);g.strokeStyle=m;g.lineWidth=3;g.stroke(p);g.globalAlpha=1}
   if(t>21.35&&q<1){const [a,b]=bz(q),s=mix(1,.42,S(.72,1,q))*pop(t,21.35,.35);begin(a,b-10,s,-8+10*sin(q*8));box(-25,-32,54,68,5,'#021a2270');box(-28,-35,54,68,5,'#fffaf0',ink,3);box(-21,-28,40,17,3,shade);text(-1,-19,'BILL',18,36,'#fff');for(let i=0;i<3;i++)line('M-19 '+(-2+i*10)+'h'+(i===2?20:34),'#a8bdb8',2.6);end()}
  }
  if(t>22.2&&t<25.1)placard(g,X(.5),32,pw*.9,50,1,'BILL GOES DIRECT',{up:max(hang(22.25),1-o),tilt:swing(22.25)});
  chip(g,X(.5),32+44,L*22,'After treatment · eligible credit cases',pop(t,21.9,.3)*o,{hh:L*2});
 }

 // ================= F: limits and close =================
 {
  const o=1-S(26.95,27.3,t);
  if(t>24.9&&o>0){
   const dw=min(span*.44,205),dh=216,yy=36;
   const panel=(cx,a,c,cd,title,l1,l2,kind)=>{
    const p=pop(t,a,.36);if(p<=.02)return;cx+=(1-o)*(cx<X(.5)?-1:1)*(dw+20+off);const op=S(a+.35,a+.85,t);
    begin(cx,yy+dh/2,p);const q=1.32,T=-dh/2+16;
    box(-dw/2+4,-dh/2+7,dw,dh,12,ink);box(-dw/2,-dh/2,dw,dh,11,'#0a4552',c,2.6);
    // doorway, both doors open and usable
    begin(0,T,q);box(-32,0,64,88,4,ink);box(-28,4,56,84,2,'#fff3cf');
    if(kind==='bill')sheet(g,4,48,30,42,-5+2*sin(t*2),{lines:2,head:shade});
    else{box(-13,28,34,42,4,'#fffaf0',ink,2.4);text(4,50,'₹',25,30,ink,'DM',700)}
    path('M-28 4L'+(-28-20*op)+' '+(4+7*op)+'V'+(88+9*op)+'L-28 88Z',c,ink,2.8);oval(-28-15*op,50,2.8,2.8,ink);end();
    text(0,dh/2-60,title,25,dw-14,snow);text(0,dh/2-35,l1,L,dw-12,c,'DM',700);text(0,dh/2-35+L*1.32,l2,L,dw-12,c,'DM',700);
    end()
   };
   panel(X(.5)-dw/2-6,24.98,m,shade,'CREDIT','Eligible','emergency cases','bill');
   panel(X(.5)+dw/2+6,25.3,'#c9d8dc','#7c97a0','OTHER CASES','Usual rules','still apply','pay')
  }
  // penalty notice, pinned
  const nIn=t-27.1;
  if(nIn>0&&t<29.4){
   const y=mix(-170,122,drop(t,27.1,.26))-3*settle(t,27.36),nw=min(span*.82,330);
   begin(X(.5)-S(28.95,29.25,t)*(span+off+60),y,big>1?1.1:1,-3+4*settle(t,27.36,13,4));
   box(-nw/2+4,-62,nw,132,8,'#021a2280');box(-nw/2,-68,nw,132,7,'#fff8e8',ink,3.2);box(-nw/2+1.6,-66.4,nw-3.2,32,6,coralD);
   text(0,-50,'NOTICE TO HOSPITALS',21,nw-24,'#fff');text(0,-10,'NON-COMPLIANCE MAY',29,nw-28,ink);text(0,22,'BRING PENALTIES',29,nw-28,coralD);text(0,49,'under the CGHS agreement',L,nw-28,'#5b5347','DM',700);
   oval(0,-72,9,9,coral,ink,3);oval(-3,-75,3,3,'#fff');end()
  }
  const a=pop(t,29.1,.34);
  if(a>0){
   text(X(.5),52,'TREAT FIRST.',62*a*min(1.1,big),span-24,snow);
   text(X(.5),106,'LETTER FOLLOWS.',50*pop(t,29.26,.34)*min(1.1,big),span-24,m);
   const q=S(29.4,29.95,t);if(q>0)heartbeat(g,X(.09),mix(X(.09),X(.91),q),148,13,.62,{speed:0,period:span*.27,w:3.6});
   chip(g,X(.5),180,min(span-20,L*24.5),'CGHS · MoHFW OM dated 22.12.2026',pop(t,29.6,.3),{hh:L*2.1});
   text(X(.5),180+L*2.15,'Genuine emergencies · CGHS-empanelled hospitals',L*S(29.6,29.8,t),span-24,'#bfe9df','DM',700)
  }
 }
 end();g.globalAlpha=1
}
