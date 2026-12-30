// Post 124 • e-HRMS 2.0 and CGHS cards. MoHFW OM dated 21 December 2026 and PIB release dated 25 December 2026.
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

const coral='#ff6f59',sky='#75deff',amber='#ffcd86';
const HOLD=36,END=39,H=515;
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

/* ---------- people ---------- */
const tones={
 lead:undefined,
 head:{shirt:'#c9b8ef',edge:'#efe7ff',shadow:'#8973bd',trousers:'#43366e',cap:'#ece4ff',jaw:'#b4a0e0'},
 kin:{shirt:'#ffb27d',edge:'#ffe0c4',shadow:'#d9783f',trousers:'#7a3f5c',cap:'#ffe2c8',jaw:'#f0a878'},
 kid:{shirt:'#ffd98a',edge:'#fff0c9',shadow:'#dba23f',trousers:'#2f6d9c',cap:'#ffeed0',jaw:'#eebf73'}
};
// Family members wear plain clothes: no collar, lanyard or office badge.
const FAMILY={
 kin:{coat:a=>a.path('M-72 -8 L72 -8 L88 92 Q0 118 -88 92Z','#f08f57',ink,4),
  over:a=>{a.path('M-66 4 L-61 -76 Q-80 -150 -44 -164 Q0 -182 41 -164 Q62 -150 60 -104 L73 4Z','#ffb27d');a.path('M-52 -160 Q-20 -128 44 -158 L58 -140 Q10 -92 -30 -96 L-22 40 L-50 44 L-50 -90 Q-66 -130 -52 -160Z','#c4487a',ink,3.4);a.line('M-41 -84V34','#ff9fc0',4)},
  face:a=>{a.oval(-62,26,25,25,'#4a2b3f',ink,4);a.path('M-79 4 Q-82 -82 2 -83 Q80 -80 80 -4 Q58 -38 14 -42 Q-34 -40 -50 10 Q-66 30 -79 4Z','#4a2b3f',ink,4);a.line('M-46 -44Q-20 -68 16 -64','#7d5170',5)}},
 kid:{over:a=>{a.path('M-66 4 L-61 -76 Q-80 -150 -44 -164 Q0 -182 41 -164 Q62 -150 60 -104 L73 4Z','#ffd98a');a.path('M-24 -168 Q0 -150 26 -168 L20 -158 Q0 -142 -18 -158Z','#fff0c9',ink,2.6);a.path('M-60 -66 L64 -66 L67 -36 L-62 -36Z','#ff8a5b',ink,3)},
  face:a=>{a.path('M-79 -2 Q-80 -80 0 -83 Q52 -98 78 -40 Q82 -20 78 2 Q62 -34 24 -38 Q-26 -30 -58 -40 Q-66 -20 -79 -2Z','#38343f',ink,4)}}
};
function person(g,x,foot,h,p,tone='lead',flip=1){
 const rig={lean:0,lift:0,sway:0,crouch:.12,step:0,walk:0,look:0,front:false,chest:0,far:[73,95,76,'grip'],near:[116,84,79,'grip'],...p,spot:tones[tone]};
 if(FAMILY[tone])Object.assign(rig,FAMILY[tone]);
 if(tone==='head'){
  rig.over=a=>{a.path('M-6 -152 L14 -152 L20 -130 L26 -48 L8 -28 L-8 -48 L-2 -130Z','#5b3fa5',ink,3)};
  rig.face=a=>{a.line('M-20 2 L16 2',ink,5);a.oval(-34,4,19,17,'#ffffff55',ink,5);a.oval(33,4,19,17,'#ffffff55',ink,5)}
 }
 g.save();g.translate(x,foot-h*.527);g.scale(flip,1);officer(g,0,0,h,rig);g.restore()
}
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
/* ---------- props ---------- */
// A bundle of office files tied with red tape.
function bundle(g,x,y,w,h,rot,i,label=''){
 const {begin,end,box,line,text}=artist(g,g.safe);begin(x,y,1,rot);
 box(-w/2+2,-h/2+3,w,h,4,'#03101f88');
 if(label){box(-w/2,-h/2,w,h,4,'#a63d3a',ink,2.8);box(-w/2,-h/2,w*.1,h,3,'#6f2529');text(w*.05,1,label,h*.7,w*.84,'#ffeccd')}
 else{box(-w/2,-h/2,w,h,4,i%3===1?'#d9b87c':'#ecd09b',ink,2.6);line('M'+(-w/2+5)+' '+(h*.12)+'H'+(w/2-5),'#b98f52',1.8);box(-w*.13,-h/2,w*.09,h,0,coral);box(w*.2,-h/2+3,w*.2,h*.34,2,'#fffaf0')}
 end()
}
// The service book on glass. p opens it.
function ebook(g,x,y,k,p,t,glow=1){
 if(k<=.02)return;const {begin,end,box,path,line,oval,light}=artist(g);
 begin(x,y,k);if(glow)light(0,0,95,80,'#75deff'+Math.round(glow*90).toString(16).padStart(2,'0'),'#75deff00');
 const o=max(.06,p);
 for(const s of [-1,1]){g.save();g.scale(s*o,1);
  path('M0 -34 Q30 -48 62 -38 L62 34 Q30 24 0 40Z','#0d4f86',ink,3);path('M3 -31 Q30 -43 56 -35 L56 28 Q30 20 3 34Z','#dff6ff');
  for(let i=0;i<4;i++)line('M12 '+(-22+i*13)+'Q30 '+(-30+i*13)+' '+(i===3?36:49)+' '+(-27+i*13),i===0?'#1f9bd6':'#8cc4dd',3);
  g.restore()}
 line('M0 -34V40',ink,3);
 end()
}
function screenFrame(g,x,y,w,h,G){
 const {box,path,oval}=artist(g);
 path('M'+(x-18)+' '+(y+h/2)+'h36l8 '+(G-y-h/2-7)+'h-52Z','#5f8fb0',ink,3);box(x-52,G-10,104,12,5,'#8fb9d2',ink,3);
 box(x-w/2-9+3,y-h/2-9+5,w+18,h+18,16,ink);box(x-w/2-9,y-h/2-9,w+18,h+18,15,'#d5ebf7',ink,3)
}
function healthCard(g,x,y,w,p,{rot=0,flipx=1,c=sky,tone='#7bf3d8',label=true,shine=-1}={}){
 if(p<=.02)return;const {box,text,oval,path}=artist(g,g.safe),h=w*.61;
 g.save();g.translate(x,y);g.rotate(rot*rad);g.scale(p*flipx,p);
 box(-w/2+4,-h/2+7,w,h,w*.075,'#03101f88');box(-w/2,-h/2,w,h,w*.075,'#fbfeff',ink,3);
 g.save();g.beginPath();g.roundRect(-w/2+1.5,-h/2+1.5,w-3,h-3,w*.07);g.clip();box(-w/2,-h/2,w,h*(label?.3:.22),0,'#1674b8');box(-w/2,-h/2+h*(label?.3:.22),w,h*.035,0,c);
 if(shine>-1){g.translate(shine*w,0);g.rotate(.35);g.fillStyle='#ffffff90';g.fillRect(-w*.07,-h,w*.14,h*2)}g.restore();
 if(label)text(0,-h*.335,'CGHS CARD',max(h*.2,12/g.unit),w*.84,'#ffffff');
 const py=h*.16;box(-w*.42,py-h*.19,w*.24,h*.42,5,'#d9ecf4',ink,2);oval(-w*.3,py-h*.05,w*.055,w*.055,tone,ink,1.6);
 path('M'+(-w*.4)+' '+(py+h*.21)+'Q'+(-w*.3)+' '+(py-h*.05)+' '+(-w*.2)+' '+(py+h*.21)+'Z',tone,ink,1.6);
 for(let i=0;i<3;i++)box(-w*.12,py+h*(-.15+i*.13),w*(i===2?.3:.5-.06*i),h*.055,3,'#bcd5e2');
 g.restore()
}
function verifyStamp(g,x,y,k,rot=0){
 const {begin,end,box,oval,path,text}=artist(g,g.safe);begin(x,y,k,rot);
 box(-13,-150,26,74,9,'#17806f',ink,3.2);oval(0,-158,27,25,'#7bf3d8',ink,3.2);oval(-7,-166,9,7,'#ffffff80');
 path('M-30 -78 Q0 -92 30 -78 L54 -28 L-54 -28Z','#3fcfae',ink,3.2);box(-64,-30,128,27,6,'#17806f',ink,3.2);text(0,-15.5,'VERIFIED',21,112,'#fff');box(-58,-4,116,11,3,'#e9fff8',ink,3);end()
}
function lens(g,x,y,k){
 const {begin,end,oval,line}=artist(g);begin(x,y,k,0);line('M16 18L36 42',ink,14);line('M16 18L36 42','#8973bd',8);oval(0,0,24,24,'#75deff38',ink,9);oval(0,0,24,24,null,'#efe7ff',4.5);line('M-13 -5Q-9 -14 1 -15','#ffffffc0',4);end()
}
function device(g,x,y,w,kind,p){ // drop target for the card
 if(p<=.02)return;const {begin,end,box,path}=artist(g);begin(x,y,p);
 if(kind==='phone'){const a=w*.56,b=w*1.02;box(-a/2+3,-b/2+5,a,b,10,ink);box(-a/2,-b/2,a,b,10,'#d5ebf7',ink,3);box(-a/2+5,-b/2+6,a-10,b-16,5,'#0c3f73');box(-9,b/2-7,18,3,1.5,'#5f8fb0')}
 else{const b=w*.68;box(-w/2+3,-b/2+5,w,b,8,ink);box(-w/2,-b/2,w,b,8,'#d5ebf7',ink,3);box(-w/2+6,-b/2+6,w-12,b-12,4,kind==='cghs'?'#0f5d58':'#0c3f73');path('M'+(-w*.58)+' '+(b/2)+'H'+w*.58+'L'+w*.5+' '+(b/2+10)+'H'+(-w*.5)+'Z','#8fb9d2',ink,3)}
 end()
}
function door(g,x,G,w,h,p,open,c,cd){
 if(p<=.02)return;const {begin,end,box,path,oval,light,line}=artist(g);begin(x,G,p);
 box(-w/2-8+3,-h-8+4,w+16,h+8,12,ink);box(-w/2-8,-h-8,w+16,h+8,12,cd,ink,3);box(-w/2,-h,w,h,6,'#fff6d8',ink,2.6);light(0,-h*.45,w*.6,h*.6,'#ffffffcc','#ffffff00');
 path('M'+(-w*.28)+' 0L'+(-w*.1)+' '+(-h*.5)+'H'+w*.1+'L'+w*.28+' 0Z',c+'88');
 const q=w*(.5-.36*open);
 for(const s of [-1,1]){path('M'+s*w/2+' '+(-h)+'L'+s*(w/2-q)+' '+(-h+13*open)+'V'+(-13*open*0+4*open)+'L'+s*w/2+' 0Z',c,ink,3);oval(s*(w/2-q*.8),-h*.45,3,3,ink)}
 end()
}

// Scenery that never moves is painted once per canvas size, then copied.
const stills=new Map();
function still(canvas,g,name,paint){
 const m2=g.getTransform(),key=[name,canvas.width,canvas.height,m2.a,m2.f].join();let c=stills.get(name);
 if(c?.key!==key){
  c=document.createElement('canvas');c.key=key;c.width=canvas.width;c.height=canvas.height;stills.set(name,c);
  const q=c.getContext('2d',{alpha:false});q.setTransform(m2);q.lineCap='round';q.lineJoin='round';paint(artist(q))
 }
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.restore()
}

/* ---------- the film ---------- */
export function drawEhrms(canvas,seconds,area){
 const t=min(END,max(0,seconds)),{w,h,top,bottom}=area,k=(bottom-top)/H;if(!(w>0&&k>0))return;
 const g=canvas.getContext('2d',{alpha:false}),W=w/k,span=min(W,560),off=(W-span)/2,X=f=>off+span*f;
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.lineCap='round';g.lineJoin='round';
 g.safe=area;g.lab=max(12.4,11.4/k);g.unit=k;
 const A=artist(g,area),{begin,end,box,oval,path,line,grad,light,text}=A,L=g.lab,big=min(1.18,span/375);
 box(0,0,w,h,0,'#061a33');begin(0,top,k);
 const up=-top/k-4,down=(h-top)/k+4,GY=440;
 const say=(a,b)=>pop(t,a,.32)*(1-S(b,b+.26,t));
 const head=(s,a,b,size=27,c=snow)=>{const p=say(a,b);if(p>0)text(X(.5),24,s,size*p*min(1.12,big),span-22,c)};

 // ---- camera: one long walk through the system
 const P=[0,900,1800,2700,3600];
 const cam=v=>track(v,[[0,0],[11.5,0],[12.15,330],[12.95,890],[13.2,900],[15.55,900],[16.2,1140],[17.35,1720],[17.8,1800],[22.55,1800],[23.2,2160],[23.95,2690],[24.2,2700],[30.0,2700],[30.6,3080],[31.3,3590],[31.5,3600],[40,3600]]);
 const pos=cam(t),vel=(cam(t+.02)-cam(t-.02))/.04;
 const at=(i,f)=>X(f)+P[i]-pos;

 // ---- the big screen in the record room, later the whole stage
 const sw=span*.5,sh=min(222,GY-46-(98+L*4.1)-16),sx=X(.715),sy=GY-46-sh/2,grow=S(5.55,6.3,t);
 const lit=S(2.55,3.0,t);

 // ================= inside e-HRMS =================
 function inside(){
  box(0,up,W,down-up,0,grad(0,up,0,down,'#071f45','#0a3568','#0d4b86','#0a3158','#061c36'));
  light(W*.5,GY-150,W*.7,300,'#3fb4ff30','#3fb4ff00');
  for(let i=0;i<26;i++){const d=.25+.5*((i*37%11)/11),x=((i*173.3-pos*d)%(W+140)+W+140)%(W+140)-70,y=up+((i*91.7)%(GY-40-up)),s=8+16*d;g.globalAlpha=.10+.16*d;begin(x,y,1,0);
   if(i%3)box(-s,-s*.7,s*2,s*1.4,4,null,'#8fdcff',1.6);else{box(-s*.6,-s*.8,s*1.2,s*1.6,3,null,'#8fdcff',1.6);line('M'+(-s*.3)+' '+(-s*.3)+'h'+s*.6+'M'+(-s*.3)+' '+s*.1+'h'+s*.6,'#8fdcff',1.6)}end()}
  g.globalAlpha=1;
  for(let i=-1;i<W/150+2;i++){const n=i+Math.floor(pos*.8/150),x=i*150-((pos*.8)%150)+20,hh=130+46*abs(sin(n*2.3))+(n%3===0?40:0),ww=62+(n%2?14:0);
   box(x,GY-hh,ww,hh+3,7,'#0b3a6d','#0a2748',2.6);box(x+4,GY-hh+4,ww-8,5,2.5,'#2b7fb8');
   for(let r=0;r<Math.floor((hh-24)/24);r++){const y=GY-hh+18+r*24;box(x+8,y,ww-16,16,3,'#0a2d57','#17558c',1.6);for(let j=0;j<3;j++)oval(x+15+j*8,y+8,2.2,2.2,sin(t*4+n*3+r*2.1+j*1.7)>.1?(j===1?'#7bf3d8':'#75deff'):'#1b5583');line('M'+(x+ww-26)+' '+(y+8)+'h11','#2b7fb8',2.4)}}
  // floor, with a gap before the CGHS side until the PAN bridge lands
  const gl=at(1,.37),gr=gl+gapW;
  const slab=(a,b)=>{if(b<=a)return;a=max(-8,a);b=min(W+8,b);if(b<=a)return;box(a,GY,b-a,down-GY,0,grad(0,GY,0,GY+90,'#1b6ea8','#0b3560','#072341'));box(a,GY,b-a,9,0,'#75deff');box(a,GY+9,b-a,3,0,'#0a2f55')};
  slab(-8,gl);slab(gr,W+8);
  if(gr>-20&&gl<W+20){box(gl,GY,gapW,down-GY,0,grad(0,GY,0,down,'#04122a','#020a18'));line('M'+gl+' '+GY+'V'+down+'M'+gr+' '+GY+'V'+down,ink,4)}
  // pulses of data run along the floor
  for(let i=0;i<W/62+2;i++){const x=((i*62+t*96-pos)%(W+124)+W+124)%(W+124)-62;if(x>gl-26&&x<gr+4)continue;g.globalAlpha=.85;box(x,GY+2.4,24,4,2,'#ffffff');g.globalAlpha=1}
 }
 const gapW=min(150*big,span*.36);

 // ================= A: the record room =================
 function room(){
  still(canvas,g,'room',({box,grad})=>{
  box(0,up,W,down-up,0,grad(0,up,0,down,'#0d1c33','#1a3150','#22405f','#13263d','#0a1626'));
  for(let r=0;r<6;r++){const y=GY-52-r*74;box(-6,y,W+12,8,0,'#3b5674',ink,2);
   for(let i=0;i<W/26+1;i++){const hh=36+((i*7+r*5)%4)*6,x=i*26-6+(r%2)*9;if((i*5+r*3)%11===0)continue;box(x,y-hh,21,hh,2,['#7d6c4e','#8a7350','#6b5f4c','#5f6f7e'][(i+r*2)%4],'#0b1a2c',2);box(x+7,y-hh,5,hh,0,'#8b4a45');box(x+3,y-hh+6,15,7,1,'#b9ab8e')}}
  box(0,up,W,down-up,0,'#081a3078');
  });
  light(X(.3),GY-120,220,260,'#ffdca038','#ffdca000');if(lit)light(sx,sy,260,230,'#5fc8ff'+Math.round(lit*95).toString(16).padStart(2,'0'),'#5fc8ff00');
  box(0,GY,W,down-GY,0,grad(0,GY,0,GY+110,'#35506b','#1a2f47','#0c1a2b'));box(0,GY,W,4,0,'#6c8dab');
  screenFrame(g,sx,sy,sw,sh,GY);
  box(sx-sw/2,sy-sh/2,sw,sh,8,grad(0,sy-sh/2,0,sy+sh/2,hexmix('#1a2a3c','#0c3f78',lit),hexmix('#101d2b','#1470b8',lit)),ink,2.6);
  if(lit<1){g.globalAlpha=(1-lit)*.6;line('M'+(sx-14)+' '+sy+'h28','#5d7690',4);g.globalAlpha=1}
  else{g.save();g.beginPath();g.roundRect(sx-sw/2,sy-sh/2,sw,sh,8);g.clip();for(let i=0;i<5;i++)line('M'+(sx-sw/2)+' '+(sy-sh/2+i*52+((t*30)%52))+'h'+sw,'#8fdcff1c',2);g.restore()}
  const ws=pop(t,2.75,.34);if(ws>0)text(sx,sy-sh/2+25,'e-HRMS 2.0',34*ws,sw-18,'#ffffff');
  const bs=pop(t,3.5,.42);if(bs>0){ebook(g,sx,sy+8,bs*min(1,sw/155),S(3.62,4.05,t),t,.8);text(sx,sy+sh/2-30,'e-SERVICE BOOK',23*pop(t,3.8,.3),sw-14,sky);text(sx,sy+sh/2-11,'Launched 25 Dec',L*S(3.95,4.1,t),sw-10,'#dff6ff','DM',700)}
 }

 if(grow<1)room();
 if(grow>0){
  g.save();if(grow<1){const a=mix(sx-sw/2,-6,grow),b=mix(sx+sw/2,W+6,grow),c=mix(sy-sh/2,up,grow),d=mix(sy+sh/2,down,grow);g.beginPath();g.roundRect(a,c,b-a,d-c,mix(8,0,grow));g.clip()}
  inside();
  if(grow<1){g.globalAlpha=(1-grow)*.75;box(0,up,W,down-up,0,'#bfeaff');g.globalAlpha=1}
  g.restore();
 }

 // ================= who is on stage =================
 const th=218*big;
 const jump=t>5.45&&t<6.35?sin(sat((t-5.5)/.8)*PI)*46:0;
 const fam=S(23.1,24.0,t),eScale=mix(1,.83*min(1,1.02/big),fam),doorS=S(30.2,31.2,t),fin=S(34.35,34.95,t);
 const oh=th*mix(mix(1,.95,S(6.2,7,t)),1,0)*eScale;
 const ox=keys(t,[[0,X(.225)],[5.35,X(.225)],[5.95,X(.40)],[6.5,X(.15)],[17.4,X(.15)],[18,X(.125)],[22.6,X(.125)],[24,X(.5)],[40,X(.5)]])[0];
 const walk=sat(abs(vel)/420)+gate(t,5.3,5.5,5.8,6.1),step=pos*.0212+(t>5.3&&t<6.4?(t-5.3)*13:0);
 const wob=(1-S(2.1,2.5,t))*sin(t*5.4),brake=gate(t,12.75,12.95,13.2,13.9);
 let far=keys(t,[[0,62,8,-8],[2.35,62,8,-8],[2.7,-34,-66,-78],[3.4,-34,-66,-78],[3.75,20,-40,-44],[5.2,20,-40,-44],[5.5,40,-10,-10],[6.3,72,60,50],[6.75,-60,-97,-104],[10.5,-60,-97,-104],[10.8,14,-4,0],[11.05,22,-6,0],[11.4,62,10,0],[12.7,58,4,-6],[12.95,-30,-60,-60],[13.3,-10,20,20],[13.7,-26,-50,-55],[14.4,-26,-50,-55],[14.75,62,10,0],[17.9,62,10,0],[18.2,30,-14,-8],[18.7,72,92,80],[20.2,72,92,80],[20.5,-36,-70,-80],[21.6,-36,-70,-80],[22.0,70,90,80],[23.9,70,90,80],[24.4,-58,-86,-94],[29.8,-58,-86,-94],[30.3,70,90,80],[31.5,70,90,80],[31.9,20,-20,-20],[34.0,20,-20,-20],[34.5,-44,-78,-86],[40,-44,-78,-86]]);
 let near=keys(t,[[0,92,14,-4],[2.35,92,14,-4],[2.7,142,220,235],[3.4,142,220,235],[3.8,118,84,79],[12.7,120,60,50],[12.95,206,232,236],[13.3,160,130,120],[13.8,118,84,79],[24,118,84,79],[24.5,118,84,79],[31.5,118,84,79],[31.9,160,200,200],[34,160,200,200],[34.5,118,84,79],[40,118,84,79]]);
 const wave2=S(34.6,34.9,t)*8*sin(t*5);far=far.map((v,i)=>v+(i===1||i===2?wave2:0)+(i<2&&t<2.4?wob*3:0));
 far.push(t>10.65&&t<11.3?'point':t>2.5&&t<5.3||t>6.5&&t<10.6||t>12.8&&t<14.6||t>18&&t<18.6||t>20.3&&t<21.9||t>24.1&&t<30||t>31.7?'palm':'grip');
 near.push(t>2.5&&t<3.6||t>12.8&&t<13.6||t>31.7&&t<34.3?'palm':'grip');
 const [lean,look,lift]=keys(t,[[0,-9,.35,.3],[2.3,-9,.35,.3],[2.75,-7,.8,1],[3.5,2,.8,.6],[5.2,2,.8,.5],[5.5,15,.8,.1],[6.3,8,.7,.2],[6.9,-3,.5,1],[8.4,1,.8,.5],[10.6,6,.8,.2],[11.4,3,.6,.1],[12,14,.8,.1],[12.9,-13,.6,-.4],[13.4,3,.8,-.6],[13.8,-2,.7,1],[14.4,2,.8,-.3],[15.3,4,.8,.1],[16.4,13,.8,.1],[17.7,2,.8,.2],[19.8,2,.8,.5],[20.3,-4,.6,.8],[22.4,0,.7,.3],[23.2,11,.8,.1],[24.2,-1,.1,1],[26,0,-.4,.8],[27.6,0,.3,1.1],[29.6,0,.2,.8],[30.5,11,.8,.1],[31.5,0,-.7,.3],[32.4,0,-.7,.3],[32.8,0,.7,.3],[34,0,.7,.3],[34.6,-1,.1,.5],[36,0,.4,.3],[38,0,-.2,.5],[40,0,.1,.4]]);
 const lead={lean:lean+wob*2.6+sin(t*3.1),look,lift,sway:.25*sin(t*2.1)+wob*.5,crouch:.12+.4*walk*abs(sin(step))+brake*1.2+.05*sin(t*4)+(t<2.4?.35:0),step:t<2.4?t*7:step,walk:t<2.4?.28:walk,far,near};
 const footY=GY+2-jump;
 const hand2=(dx,dy)=>[ox+dx*oh/716,footY-oh*.527+dy*oh/716];
 // exact place of the officer's right-hand palm
 const palm=(()=>{const [a,b,c]=far,x=48+105*cos(a*rad)+104*cos(b*rad)+34*cos(c*rad),y=-126+105*sin(a*rad)+104*sin(b*rad)+34*sin(c*rad),q=lead.lean*rad;return hand2(x*cos(q)-y*sin(q)-18*lead.sway,x*sin(q)+y*cos(q)+22*lead.crouch)})();

 // ================= A: files leave the desk era =================
 if(t<3.6){
  const n=11,bw=94*big,bh=13.6*big,bx=ox+70*big,by=footY-oh*.5;
  for(let i=0;i<=n;i++){
   const book=i===n,y0=by-i*bh*1.02-(book?6*big:0),d=(n-i)*.045,fly=S(2.28+d,2.92+d,t);if(fly>=1)continue;
   const sway2=(wob*1.15+.5*sin(t*9+i*.4)*(t<2.3))*i*i*.13*big;
   const x=mix(bx+sway2,sx,fly),y=mix(y0,sy,fly)-sin(fly*PI)*(54+i*4),s=mix(1,.12,fly*fly);
   g.save();g.translate(x,y);g.scale(s,s);bundle(g,0,0,book?bw*1.14:bw,book?bh*1.75:bh,wob*i*.5+(i%2?1.6:-1.6)+fly*(i%2?300:-260),i,book?'SERVICE BOOK':'');g.restore()
  }
  if(t>2.4){const r=gate(t,2.4,2.6,3.2,3.5);for(let i=0;i<14;i++){const a=i*.449+t*1.4,d=mix(130,14,((t*1.6+i*.13)%1));g.globalAlpha=r*.8;line('M'+(sx+cos(a)*d)+' '+(sy+sin(a)*d*.8)+'L'+(sx+cos(a)*(d+16))+' '+(sy+sin(a)*(d+16)*.8),'#bfeaff',2.4)}g.globalAlpha=1}
 }

 let carry=()=>{};
 // ================= B: the form fills itself =================
 const fw=min(span*.64,330),fcx=at(0,.655),ft=66+L*1.3,fb=GY-20,fh=fb-ft;
 const sub=S(11.02,11.45,t),fIn=pop(t,6.55,.42);
 if(t>6.4&&t<12.4&&fIn>0&&sub<1){
  begin(mix(fcx,palm[0],sub),mix(ft+fh/2,palm[1]-16,sub),fIn*mix(1,46*big/fh,sub));
  box(-fw/2+5,-fh/2+8,fw,fh,14,'#03101f99');box(-fw/2,-fh/2,fw,fh,13,'#f4fbff',ink,3.4);
  const hh=min(46,fh*.16);box(-fw/2+1.7,-fh/2+1.7,fw-3.4,hh,11,'#1674b8');text(0,-fh/2+hh*.54,'CGHS SERVING CARD',26,fw-24,'#fff');
  const bt=min(38,fh*.13),y1=-fh/2+hh+7,rh=(fh-hh-bt-28)/2;
  const row=(i,name,a)=>{
   const y=y1+i*(rh+6),q=S(a,a+1.05,t),done=pop(t,a+1.1,.3);
   box(-fw/2+11,y,fw-22,rh,9,hexmix('#e3eff6','#d6f8ee',S(a+.9,a+1.2,t)),hexmix('#9dbfd2','#24af9b',S(a+.9,a+1.2,t)),2.4);
   leftText(g,{text},-fw/2+22,y+L*1.05,name,L*1.06,fw-64,navy);
   if(done>0){begin(fw/2-27,y+L*1.05,done);oval(0,0,10,10,shade);line('M-4.6 0l3.5 4l6 -8','#fff',2.8);end()}
   const by=y+L*2.05,bh2=rh-L*2.05-9;
   if(i===0)for(let j=0;j<3;j++){const v=S(a+j*.22,a+.55+j*.22,t),yy=by+j*bh2/3;box(-fw/2+22,yy,fw-46,bh2/3-5,4,'#ffffff','#bdd3e0',1.6);if(v>0)box(-fw/2+27,yy+bh2/9-2.5,(fw-60)*[.82,.6,.72][j]*v,5,2.5,'#1f9bd6')}
   else ['#ffb27d','#ffd98a','#c9b8ef'].forEach((c,j)=>{const v=pop(t,a+.1+j*.28,.34),r=min(bh2*.5,fw*.115),cx=(j-1)*fw*.29,cy=by+bh2/2;box(cx-r*1.05,cy-r,r*2.1,r*2,6,'#ffffff','#bdd3e0',1.6);if(v>0){begin(cx,cy,v*r/24);const s=[1,.78,.95][j];path('M-19 21Q-18 '+(21-24*s)+' 0 '+(21-24*s)+'Q18 '+(21-24*s)+' 19 21Z',c,ink,2.6);oval(0,21-34*s,11.5*s+1,11.5*s+1,c,ink,2.6);end()}})
  };
  row(0,'Service details',7.35);row(1,'Dependant details',8.75);
  const press=gate(t,10.92,11,11.06,11.2);begin(0,fh/2-bt/2-8,1-.07*press);box(-fw*.31,-bt/2+3,fw*.62,bt,bt/2,ink);box(-fw*.31,-bt/2,fw*.62,bt,bt/2,hexmix('#8aa9bb','#ff762d',S(10.2,10.5,t)),ink,2.6);text(0,1,'APPLY',bt*.62,fw*.5,'#fff');end();
  end();
 }
 carry=()=>{if(t<11.42||t>18.1)return;begin(palm[0]+3,palm[1]-13*big,big,8+5*sin(step));box(-15+2,-21+3,30,42,3,'#03101f88');box(-15,-21,30,42,3,'#f4fbff',ink,2.4);box(-14,-20,28,8,2,'#1674b8');for(let i=0;i<3;i++)box(-10,-7+i*8,i===2?12:19,3,1.5,'#7fb2cc');end()};
 // the e-Service Book feeds the form
 if(t>6.6&&t<11.6){
  const p=pop(t,6.7,.4)*(1-S(10.45,10.75,t)),[bx,by]=[palm[0]-6*big,palm[1]-30*big+3*sin(t*2.6)];
  const flow=(a,b,row)=>{for(let i=0;i<9;i++){const u=(t-a-i*.13)/.62;if(u<=0||u>=1||a+i*.13>b)continue;const q=u*u*(3-2*u),x1=fcx-fw*.38+((i*47)%60),y1=ft+fh*(row?.68:.32),x=mix(bx,x1,q),y=mix(by,y1,q)-46*sin(q*PI);g.globalAlpha=.95;light(x,y,17,17,'#75deffcc','#75deff00');box(x-7,y-4.5,14,9,2.5,'#ffffff','#1f9bd6',1.8);g.globalAlpha=1}};
  g.later=()=>{flow(7.05,8.2,0);flow(8.45,9.75,1)};
  ebook(g,bx,by,.62*p*min(1.1,big),1,t,.9)
 }

 // ================= C: PAN closes the gap =================
 const gx=at(1,.37)+gapW/2;
 if(t>12&&gx>-gapW&&gx<W+gapW){
  const pw2=min(182*big,span*.5),drop0=drop(t,13.32,.26),fall=S(14.12,14.42,t),land=settle(t,14.42,20,7);
  const wid=mix(pw2,gapW+22,fall),hgt=mix(pw2*.6,24,fall),y=mix(mix(-150,214,drop0)+5*settle(t,13.58),GY+9+land*7,fall*fall);
  if(t>13.3){
   if(fall<.5)line('M'+(gx-pw2*.3)+' '+(y-hgt/2)+'V-400M'+(gx+pw2*.3)+' '+(y-hgt/2)+'V-400','#5fa9d2',2);
   begin(gx,y,1,-3*(1-fall)*cos(t*5)*(1-S(13.7,14.1,t)));
   box(-wid/2+3,-hgt/2+6,wid,hgt,10,'#03101f99');box(-wid/2,-hgt/2,wid,hgt,mix(11,6,fall),'#eaf7ff',ink,3.2);
   if(fall<.45){const o=1-fall*2.2;g.globalAlpha=max(0,o);box(-wid/2+1.7,-hgt/2+1.7,wid-3.4,hgt*.27,9,'#f5a93b');text(0,-hgt*.35,'PAN',hgt*.24,wid*.6,ink);box(-wid*.41,-hgt*.09,wid*.22,hgt*.45,5,'#d5e6f0',ink,2.2);oval(-wid*.3,hgt*.06,wid*.05,wid*.05,'#7bf3d8',ink,1.6);path('M'+(-wid*.39)+' '+hgt*.35+'Q'+(-wid*.3)+' '+hgt*.08+' '+(-wid*.21)+' '+hgt*.35+'Z','#7bf3d8',ink,1.6);
    for(let i=0;i<10;i++)oval(-wid*.11+i*wid*.054,hgt*.03,wid*.0165,wid*.0165,'#17456e');box(-wid*.11,hgt*.16,wid*.36,5,2.5,'#a9c4d5');box(-wid*.11,hgt*.27,wid*.25,5,2.5,'#a9c4d5');g.globalAlpha=1}
   else{box(-wid/2+2,-hgt/2+2,wid-4,6,3,'#f5a93b');text(0,3.5,'PAN',max(15,11.4/g.unit),wid*.5,'#17456e')}
   end();
   if(t>14.45){const v=S(14.45,14.8,t);for(let i=0;i<8;i++){const u=((t*.9+i/8)%1),dir=i%2?1:-1,x=gx+dir*(u-.5)*(gapW+150*v),yy=GY-15-(i%2?0:12)-22*sin(u*PI);g.globalAlpha=v*sin(u*PI);light(x,yy,14,14,(i%2?'#75deff':'#7bf3d8')+'cc','#75deff00');box(x-6,yy-4,12,8,2.4,'#fff',i%2?'#1f9bd6':shade,1.8)}g.globalAlpha=1}
   const dust=gate(t,14.4,14.44,14.52,14.9);if(dust>0){g.globalAlpha=dust*.8;for(const s of [-1,1])for(let i=0;i<3;i++)oval(gx+s*(gapW/2+8+i*15+30*S(14.42,14.9,t)),GY-5-i*6,13-i*3,8-i*2,'#d6efff');g.globalAlpha=1}
  }
  const bh3=L*2.1;
  text(min(gx-gapW/2-52,max(at(1,.17),40)),GY+40,'e-HRMS 2.0',25,gx-gapW/2>150?130:110,'#ffffff');text(gx+gapW/2+max(48,(W-gx-gapW/2)*0+52),GY+40,'CGHS',25,100,'#ffffff');
 }

 // ================= D: the office verifies =================
 const dk=at(2,.80);
 if(dk<W+160&&dk>-200){
  const chk=gate(t,18.7,19.0,19.95,20.2);
  const hf=keys(t,[[17,72,92,80],[18.5,72,92,80],[22.5,70,90,80]]).concat('grip');
  const hn=keys(t,[[17,118,84,79],[18.4,118,84,79],[18.75,168,196,200],[20.0,168,196,200],[20.25,214,250,262],[20.5,166,190,190],[21.1,166,190,190],[21.5,118,84,79],[23,118,84,79]]).map((v,i)=>v+(i<2?chk*5*sin(t*6):0)).concat('palm');
  person(g,dk,GY+4,196*big,{lean:-3+sin(t*2),look:keys(t,[[17,-.7],[18.6,-.8],[20.1,-.8],[20.9,-.5],[22,-.7]])[0],lift:keys(t,[[17,.6],[18.7,.3],[20.1,.5],[20.6,-.2],[21.3,1.1],[22.4,.6]])[0],crouch:.12,far:hf,near:hn,sway:.15*sin(t*2)},'head');
  begin(dk+4*big,GY+2,big);box(-66,-66,136,12,4,'#7b69c9',ink,3);box(-56,-54,116,54,3,'#4b3f8c',ink,3);box(-44,-44,44,30,3,'#5d50a6',ink,2.4);end();
 }
 // application sheet: from the officer to the desk side, checked, stamped, then turned into the cards
 const fy=88+L*2.0+(GY-190*big-20-88>0?46:40),dw=min(142*big,span*.36),dh=dw*1.26,dcx=X(.465);
 if(t>17.75&&t<21.75){
  const q=pop(t,18.05,.45),[hx,hy]=palm,flip=S(21.3,21.62,t);
  const cy=min(fy+dh*.38,232);
  const rot=2.4*settle(t,20.52,16,6);
  g.save();g.translate(mix(hx,dcx,min(1,q)),mix(hy,cy,min(1,q))+3*settle(t,20.52));g.rotate(rot*rad);const q0=mix(30*big/dw,1,q);g.scale(max(.03,q0*(1-flip)),q0);
  box(-dw/2+4,-dh/2+7,dw,dh,9,'#03101f99');box(-dw/2,-dh/2,dw,dh,9,'#f4fbff',ink,3.2);box(-dw/2+1.6,-dh/2+1.6,dw-3.2,dh*.15,8,'#1674b8');text(0,-dh*.42,'APPLICATION',dh*.1,dw*.84,'#fff');
  for(let i=0;i<4;i++){const y=-dh*.25+i*dh*.145,v=pop(t,18.95+i*.26,.24);box(-dw*.27,y-3,dw*[.62,.5,.58,.4][i],6,3,'#a9c4d5');if(v>0){begin(-dw*.385,y,v*dw/142);oval(0,0,8,8,shade);line('M-3.8 0l2.9 3.4l5 -6.6','#fff',2.4);end()}else oval(-dw*.385,y,6*dw/142,6*dw/142,null,'#a9c4d5',2)}
  if(t>20.5){begin(0,dh*.33,1,-7);box(-dw*.4,-dh*.085,dw*.8,dh*.17,5,'#d6f8ee',shade,3.2);text(0,1,'VERIFIED',dh*.125,dw*.7,'#12806f');end()}
  g.restore();
  const lz=S(18.6,18.95,t)*(1-S(19.98,20.2,t));if(lz>0)lens(g,dcx-dw*.36+dw*.34*(.5+.5*sin(t*5.2)),mix(cy+dh*.5,cy-dh*.25+dh*.44*sat((t-18.95)/1.0),lz),lz*min(1.1,big));
  const sd=drop(t,20.3,.2),su=S(20.72,21.05,t);if(t>20.28&&su<1){g.globalAlpha=min(1,sd*3)*(1-su);verifyStamp(g,dcx+mix(26,0,sd)+su*20,cy+dh*.38-mix(86,0,sd)-su*70,.84*dw/142*(1+.5*(1-sd)+.12*su),-7);g.globalAlpha=1}
 }

 // ================= E: cards for the family =================
 const pe=at(3,.5)-X(.5),dl=S(27.55,28.1,t);
 const kin=fam*(1-S(30.1,30.5,t))+S(34.4,34.9,t);
 const kx=t<32?pe:mix(W*.8,0,S(34.4,35.05,t));
 function family(){
  if(kin<=0)return;
  const hop=t<32?0:abs(sin(t*9))*7*(1-S(34.9,35.2,t)),cheer=gate(t,24.6,24.9,26.4,26.8);
  person(g,X(.815)+kx,GY+2-hop,oh*.95,{lean:-2+sin(t*2.2),look:keys(t,[[23,-.6],[24.6,-.2],[27.5,-.3],[34,-.6],[36,-.3]])[0],lift:keys(t,[[23,.4],[24.5,1.2],[29,1],[34,.4],[36,.6]])[0],step:step+1,walk:walk*.9,far:[70+cheer*-8,92,80,'grip'],near:[118+cheer*44+3*sin(t*3),84+cheer*140,79+cheer*150,cheer>.5?'palm':'grip']},'kin');
  person(g,X(.185)+(t<32?kx:-kx),GY+2-hop*1.4-cheer*abs(sin(t*7))*12,oh*.66,{lean:2+sin(t*2.8),look:keys(t,[[23,.6],[24.6,.2],[27.5,.4],[34,.6],[36,.3]])[0],lift:keys(t,[[23,.6],[24.5,1.3],[29,1],[34,.6],[36,.9]])[0],step:step+2,walk:walk*.95,far:[70-cheer*110,92-cheer*170,80-cheer*175,cheer>.5?'palm':'grip'],near:[118+cheer*96,84+cheer*165,79+cheer*175,cheer>.5?'palm':'grip']},'kid')
 }
 function cards(){
  if(t<21.45||t>30.6)return;
  const src=[dcx,min(fy+dh*.38,232)],cw=min(span*.37,172),sW=cw*.62,yc=55+L*2.15+cw*.305;
  const list=[[X(.5),yc,cw,'#7bf3d8',true,21.6],[X(.185),yc+10,sW,'#ffd98a',false,22.0],[X(.815),yc+10,sW,'#ffb27d',false,22.2]];
  const tg=[[X(.17),0],[X(.5),1],[X(.83),2]];
  list.forEach(([x,y,ww,tone,lab,a],i)=>{
   const p=pop(t,a,.42);if(p<=0)return;const mv=S(22.55,23.7,t),fold=i===0?0:1;
   const x0=src[0]+(i===0?0:i===1?-dw*.42:dw*.42),y0=src[1]+(i===0?-4:22);
   const o=S(28.15+i*.2,28.6+i*.2,t);
   let cx=mix(x0,x,mv)+(t>30?pe:0),cy=mix(y0,y,mv)+3*sin(t*2+i*1.7)*(1-dl);
   const dst=tg[[1,0,2][i]];cx=mix(cx,dst[0]+(t>30?pe:0),dl);cy=mix(cy,mix(dY-72,dY-2,o),dl);
   const s=mix(1,(dst[1]===1?.36:.5)*devW/ww,dl);
   healthCard(g,cx,cy,ww,p*s,{rot:(i===0?0:i===1?-9:9)*(1-dl)*mix(1,.8,mv)+2*sin(t*1.6+i),flipx:min(1,S(a-.05,a+.3,t)+.05),tone,label:lab&&dl<.5,shine:t<27.4?mix(-1,1.2,S(24.5+i*.15,25.1+i*.15,t)):-1})
  });
 }
 const devW=min(span*.255,108),dY=72+devW*.5;
 function devices(){
  if(t<27.6||t>30.7)return;const o=1-S(30.3,30.65,t);
  [['e-HRMS 2.0','portal','lap'],['myCGHS 2.0','app','phone'],['CGHS','portal','cghs']].forEach((d,i)=>{
   const x=X([.17,.5,.83][i])+pe,p=pop(t,27.75+i*.14,.34)*o;device(g,x,dY,d[2]==='phone'?devW*.92:devW*.98,d[2],p);
   const ly=dY+devW*.5+L*1.0;text(x,ly,d[0],L*1.1*min(1,p),span*.32,'#ffffff','DM',700);text(x,ly+L*1.32,d[1],L*1.1*min(1,p),span*.32,'#ffffff','DM',700);
   const ok=pop(t,28.62+[.2,0,.4][i],.3)*o;if(ok>0){begin(x+devW*.4,dY-devW*.34,ok);oval(0,0,12,12,shade,ink,2.6);line('M-5 0l3.8 4.4l6.6 -8.8','#fff',3);end()}
  })
 }

 // ================= F: two doors =================
 function doors(){
  if(t<30.1||t>35.2)return;const out=S(34.2,34.75,t),w2=min(span*.29,160),h2=178,dx=at(4,0)-X(0);
  const board=(f,s,a,b,c,cd,t0,l1,l2)=>{
   const x=X(f)+dx+(f<.5?-1:1)*out*(span*.5+off),p=1;
   door(g,x,GY,w2,h2,p,S(t0,t0+.6,t),c,cd);
   const q=pop(t,t0-.25,.34),by=GY-h2-38;if(q>0){begin(x,by,q);const bw=w2+22;box(-bw/2+3,-20+5,bw,40,9,ink);box(-bw/2,-20,bw,40,9,cd,ink,3);text(0,2,s,27,bw-14,'#ffffff');end()}
   const r=pop(t,t0+.45,.3);if(r>0){text(x,by-20-L*2.15,l1,L*1.12*min(1,r),w2+36,c,'DM',700);text(x,by-20-L*.85,l2,L*1.12*min(1,r),w2+36,c,'DM',700)}
  };
  board(.205,'e-HRMS 2.0',0,0,sky,'#1674b8',31.55,'NEW · if your dept','has joined it');
  board(.795,'CGHS PORTAL',0,0,m,'#17806f',32.45,'Existing route','stays open')
 }

 doors();devices();
 family();
 person(g,ox,footY,oh,lead);
 carry();
 if(g.later){g.later();g.later=null}
 cards();
 // the lead's own card in the last picture
 if(t>34.7)healthCard(g,palm[0]+4*big,palm[1]-12*big,50*big,pop(t,34.85,.34),{rot:9+4*sin(t*5),label:false});

 // ================= words =================
 const py=44,pw=min(span-26,350*big),ph=56;
 if(t<5.75)placard(g,X(.5),py,pw*.95,ph,1,'NEW CGHS CARD?',{bad:true,tilt:2.6*settle(t,-.05,12,4)+2.4*settle(t,3.0),flip:S(2.72,3.0,t),alt:'A PAPERLESS ROUTE',up:S(5.45,5.72,t)});
 {const y=py+28+L*1.75;const n=S(3.4,3.95,t);
  chip(g,X(.5),y,min(span-20,L*25.5),'e-HRMS 2.0 covers '+Math.round(mix(1,21,n))+' lakh+ employees',pop(t,3.35,.32)*(1-S(5.45,5.7,t)),{hh:L*2,c:sky,fill:'#0a2f55'});
  chip(g,X(.5),y+L*2.3,min(span-20,L*21),Math.round(mix(1,98,S(3.7,4.25,t)))+' ministries and departments',pop(t,3.65,.32)*(1-S(5.45,5.7,t)),{hh:L*2,c:sky,fill:'#0a2f55'})}
 const sub2=(s,a,b,n,o={})=>chip(g,X(.5),24+17+L*1.15,min(span-20,L*n),s,say(a,b),{hh:L*2,c:sky,fill:'#0a2f55',...o});
 head('YOUR DETAILS ARE PRE-FILLED',6.75,11.1);sub2('From office-verified e-HRMS records',7.2,11.05,24);
 chip(g,X(.5),GY+42,min(span-16,L*24.5),'For serving Central Govt employees',say(7.75,11.15),{hh:L*2.1,c:m,fill:'#073844'});
 if(t>11.7&&t<17.6)placard(g,X(.5),py,pw*.95,ph,1,'TWO SYSTEMS?',{bad:true,up:max(1-drop(t,11.95,.2),S(17.2,17.45,t)),flip:S(14.46,14.74,t),alt:'PAN LINKS THEM',tilt:3*settle(t,12.15,15,5)+2*settle(t,14.74)});
 chip(g,X(.5),py+28+L*1.75,min(span-20,L*21.5),'Records checked in real time',pop(t,14.85,.32)*(1-S(17.15,17.4,t)),{hh:L*2,c:sky,fill:'#0a2f55'});
 head('HEAD OF OFFICE VERIFIES',17.5,22.75,29);sub2('or the e-HRMS nodal officer',17.9,22.7,20);
 head('CARDS ARE GENERATED',23.05,24.85,30);sub2('For you and your verified dependants',23.3,24.8,25.5);
 {const o=1-S(27.4,27.65,t),a=say(25.1,27.4);if(a>0){text(X(.5),24,'VALID FOR 5 YEARS',30*a*min(1.12,big),span-22,snow);
   const u=min(38,span*.1);for(let i=0;i<5;i++){const p=pop(t,25.25+i*.17,.28)*o;if(p<=0)continue;begin(X(.5)+(i-2)*(u+7),24+19+L*1.15,p);box(-u/2+2,-L*.95+3,u,L*1.9,6,ink);box(-u/2,-L*.95,u,L*1.9,6,'#ffd98a',ink,2.4);text(0,1,String(i+1),L*1.5,u-6,ink);end()}}
  chip(g,X(.5),GY+42,min(span-16,L*27.5),'Subject to rules and salary contributions',pop(t,25.5,.32)*o,{hh:L*2.1,c:'#ffd98a',fill:'#3a2c12'})}
 head('DOWNLOAD FROM ANY OF THESE',27.75,30.1,29);
 head('TWO WAYS TO APPLY',30.6,34.1,33);
 // close
 {const a=pop(t,34.75,.36);if(a>0){
   const q=min(1.1,big);text(X(.5),42,'NEW ROUTE ADDED.',47*a*q,span-20,snow);text(X(.5),42+45*q,'OLD ROUTE STAYS.',47*pop(t,34.95,.36)*q,span-20,sky);
   const y=42+45*q+27*q+L*1.1;chip(g,X(.5),y,min(span-16,L*26.5),'MoHFW OM 21.12.2026 · PIB 25.12.2026',pop(t,35.3,.3),{hh:L*2.1,c:sky,fill:'#0a2f55'});
   text(X(.5),y+L*2.05,'Detailed steps and user manuals will follow',L*1.04*S(35.6,35.8,t),span-20,'#cfeeff','DM',700)}}
 end();g.globalAlpha=1
}
