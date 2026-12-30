// Post 119 • CSS officer film. Coordinates are in the officer's upright model space.
// No evolving simulation: all arcs, posture and cloth offsets are functions of the requested time.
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
 const badge=12+13*sway+7*sin(step)*walk+8*look;
 line('M-29 -151 Q-5 -117 '+badge+' -52 L40 -149',ink,12);
 path('M-50 -155 Q-28 -181 -14 -168 L16 -137 L28 -169 L52 -145 L33 -149 L19 -119 L-16 -147 L-27 -130Z',m,ink,3);
 begin(badge,-51,1,-8*sway);
 box(-20,-6,42,44,5,ink);box(-15,-2,31,32,2,snow);box(-6,-14,12,10,2,navy);end();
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

// All interpolation is based on seconds in the film, including turns and secondary motion.
const gate=(t,a,b,c,d)=>S(a,b,t)*(1-S(c,d,t));
function keys(t,knots){
 let i=1;while(i<knots.length-1&&knots[i][0]<t)i++;
 const a=knots[i-1],b=knots[i],q=S(a[0],b[0],t);
 return a.slice(1).map((x,j)=>mix(x,b[j+1],q))
}
function acting(t){
 const step=(t-7.85)*12.4,run=gate(t,7.15,8.17,10.4,11.03),walk=run+gate(t,11.4,11.94,12.33,12.87)*.51+gate(t,19.44,20.15,20.68,21.24)*.63+gate(t,22.96,23.55,24.15,24.64)*.77;
 const shock=gate(t,3.82,4.02,4.12,4.61);
 const [lean,look,lift,sway]=keys(t,[
  [0,0,0,0,0],[.93,1,.12,0,.12],[1.48,-6,-.08,1,.27],[1.78,-1,0,.6,.5],
  [2.03,-6,-1,.1,.82],[2.16,-5,-1,.2,.63],[2.43,5,1,.12,-.8],[2.58,4,1,.23,-.68],
  [2.88,-3,0,.8,0],[3.16,-6,0,.94,.28],[3.7,-3,.23,.86,.17],[4.03,-12,.27,1,.9],
  [4.62,-6,.44,.71,.2],[5.28,-3,.5,.8,-.15],[6.3,-8,.32,1,.5],[6.76,-9,.4,1,.36],
  [7.43,6,.8,.12,-.4],[8.2,11,.83,.23,.16],[10.38,12,.67,.36,.18],[10.82,4,.46,-.15,.45],
  [11.28,8,.55,.25,.1],[11.79,3,.6,.47,-.2],[12.46,3,.65,.61,0],
  [14.4,5,.64,.49,.3],[14.96,0,.58,.88,0],[15.8,3,.67,.6,.2],[16.64,2,.9,.5,-.41],
  [17.52,4,.58,.17,-.27],[18.26,0,.75,.4,.3],[19,7,.46,.05,-.56],
  [19.62,1,.7,.5,.2],[20.43,-4,.65,.94,.4],[21.1,-7,-.78,.75,.74],
  [21.72,-3,-.8,.54,.42],[22.45,1,.8,.38,-.35],[23.07,0,.81,.24,-.28],
  [23.9,-3,.89,.68,.14],[24.77,-5,.68,.7,.14],[25.4,-5,.77,.82,.2]]);
 const tap=gate(t,12.77,13.09,13.16,13.47)+gate(t,13.95,14.23,14.3,14.6)+gate(t,18.56,18.94,19.05,19.33);
 const reach=gate(t,15.15,15.45,15.54,15.83)+gate(t,15.96,16.24,16.36,16.64)+gate(t,16.83,17.1,17.18,17.5);
 const right=keys(t,[
  [0,73,95,76],[.78,68,86,75],[1.12,2,-42,-78],[1.4,-44,-121,-163],[1.66,-44,-121,-163],
  [1.9,32,-33,-65],[2.15,62,59,65],[2.45,59,76,81],[2.69,28,-44,-77],
  [2.94,38,-152,-159],[3.13,43,-161,-157],[3.5,42,-156,-158],[3.82,56,-116,-122],
  [4.04,19,-65,-80],[4.64,51,-25,-43],[5.25,60,12,-11],[6.12,69,35,28],[6.49,47,-39,-44],
  [7.1,43,-19,-56],[7.82,34,-57,-40],[10.4,33,-57,-41],[10.89,48,-64,-47],
  [11.38,31,-64,-38],[11.94,46,-37,-27],[12.39,50,-29,-38],
  [12.8,34,-34,-12],[14.51,34,-34,-12],[15.08,-3,-48,-25],[15.8,6,-38,-25],
  [16.52,16,-36,-22],[17.46,29,-25,-12],[18.3,48,-41,-28],[19.05,34,-27,-10],
  [19.65,55,22,44],[20.45,-15,-65,-75],[20.98,2,-83,-66],[21.62,46,23,33],
  [22.29,63,104,107],[23.3,68,111,104],[24.14,61,90,99],[24.42,25,-14,-41],
  [24.8,-35,-55,-46],[25.4,-32,-57,-48]]);
 const left=keys(t,[[0,105,84,78],[1.55,138,52,19],[2.29,129,57,32],[3.34,138,52,19],
  [3.79,134,45,1],[4.03,142,245,259],[4.25,140,237,261],[4.7,121,85,77],
  [5.5,137,63,34],[6.4,143,82,64],[7.65,146,111,105],[10.34,151,111,112],
  [11.23,133,73,58],[12.7,137,52,19],[18.9,140,49,16],[20.4,121,84,91],
  [21.85,116,82,82],[22.78,138,52,19],[23.86,116,84,79],[24.84,139,52,14],[25.4,136,52,19]]);
 const pace=cos(step)*walk;
 const push=gate(t,18.30,18.84,19.09,19.49);
 right[0]+=12*push;
 right[1]+=17*push;
 right[2]+=13*push;
 right[0]+=pace*5-12*tap-9*reach; right[1]+=10*tap+10*reach;
 left[0]-=19*pace;left[1]+=14*pace;
 right.push(t<1.95?'visor':t<2.66?'grip':t<3.78?'point':t<4.68?'palm':t<12?'grip':t<19.5?'point':t>20&&t<21.5?'palm':t>24.17?'point':'grip');
 left.push(t>3.88&&t<4.48?'palm':'grip');
 return {chest:gate(t,2.65,2.94,3.35,3.70),lean:lean+1.6*sin(4*t)+3*tap+2*reach,look,lift,sway:sway+.20*sin(t*5.7),crouch:.15+.13*sin(t*4.4)+shock*1.5+.57*walk*abs(sin(step))+.47*tap,step,walk,far:right,near:left,front:t>2.65&&t<3.8,tap,reach}
}
// A 25-by-18 formation. Exactly one slot is reserved for the lead, at column 12, row 9.
const ranks=Object.freeze(Array.from({length:450},(_,i)=>Object.freeze({
 i,column:i%25-12,row:Math.floor(i/25)-9,
 phase:i*2.399963,size:.92+.15*(.5+.5*sin(i*71.12)),stance:i%5
})));
function citizen(g,x,y,h,r,t,illum){
 const v=r.phase,change=S(.03+.68*(.5+.5*cos(v)),1.55,t),turn=sin(v+1.5*change),tilt=4*turn;
 g.save();g.translate(x,y);g.scale(h/100,h/100);
 if(r.i%2===1)g.scale(-1,1);
 const core=illum?'#bddcdf':['#84aec6','#7198b5','#648aa7','#8cb1c3','#5e899f'][r.stance];
 const skin=illum?'#e3edee':'#9ebfd2';
 const dark='#0e334e';
 function shape(p,c){g.fillStyle=c;g.fill(new Path2D(p))}
 function stroke(d,c,w){g.lineWidth=w;g.strokeStyle=c;g.stroke(new Path2D(d))}
 g.fillStyle='#04172988';g.beginPath();g.ellipse(4,0,20,4,-.06,0,PI*2);g.fill();
 const w=9+(r.stance%3)*2;
 stroke('M-5 -49 L-8 -25 L-'+w+' -3 M6 -45 L'+w+' -4',dark,11);
 stroke('M-6 -44 L-9 -24 L-'+(w+1)+' -4 M4 -44 L'+(w-1)+' -4','#315576',6);
 stroke('M-'+w+' -3l5 1 M'+w+' -4l6 1',ink,6);
 g.translate(0,-46);g.rotate(tilt*rad);
 const shift=3*sin(v+change);
 stroke('M-8 -26 L-17 -12 L'+(r.stance===2?-10:-16+shift)+' 3 M8 -27 L17 -15 L'+(r.stance===1||r.stance===3?3:17+shift)+' '+(r.stance===1?-8:1),core,6);
 shape('M-10 -32 Q2 -38 11 -31 L18 -20 L12 -16 L12 3 L-12 3 L-12 -17 L-18 -21Z',core);
 shape('M-11 -16L-4 -2L4 2L-12 2Z','#12375750');
 stroke('M-6 -26L1 -10 L7 -26',dark,2);g.fillStyle='#e3eef5';g.fillRect(-1,-11,5,6);
 if(r.stance===0){g.fillStyle='#173750';g.fillRect(12,-1,16,12)}
 if(r.stance===3){g.fillStyle='#23435e';g.fillRect(5,-18,11,15);g.fillStyle='#b2cddc';g.fillRect(7,-17,8,12)}
 g.translate(2*turn,-40+1.4*cos(v+1.2*change));
 g.fillStyle=dark;g.beginPath();g.arc(0,0,14,0,PI*2);g.fill();
 g.fillStyle=skin;g.beginPath();g.arc(-1,-2,12.7,0,PI*2);g.fill();
 shape('M-13 -3 Q-9 -15 3 -14 Q-7 -11 -13 -3Z','#cee1ed');
 shape('M-13 -2 Q-3 11 11 2 Q-2 20 -13 -2Z','#527491');
 g.restore()
}
// The cone edges are tangent to the floor ellipse, not a trapezoid over its centre.
function beam(g,x,y,rx,ry,a,b,alpha){
 const X=(a-x)/rx,Y=(b-y)/ry,d=X*X+Y*Y;
 if(d<=1)return;
 const root=Math.sqrt(d-1);
 const right=[(X-Y*root)/d,(Y+X*root)/d],left=[(X+Y*root)/d,(Y-X*root)/d];
 const fill=g.createLinearGradient(a,b,x,y);
 fill.addColorStop(0,'#8de6f020');fill.addColorStop(.68,'#caffef49');fill.addColorStop(1,'#b4ffea87');
 g.save();g.globalAlpha=alpha;g.beginPath();g.moveTo(a,b);g.lineTo(x+rx*right[0],y+ry*right[1]);
 g.ellipse(x,y,rx,ry,0,Math.atan2(right[1],right[0]),Math.atan2(left[1],left[0]),false);
 g.closePath();g.fillStyle=fill;g.fill();g.restore()
}
function placard(g,x,y,w,h,p,drop,caption){
 if(p<=0)return;
 const {begin,end,box,line,text,oval,path,grad}=artist(g);
 begin(x,y,p,-3*(1-p)+drop*2);
 const z=w*.5,hh=h*.5;
 line('M'+(-z*.8)+' -900V0 M'+(z*.8)+' -900V0','#38637e',2);
 box(-z+3,-hh+6,w,h,10,ink);
 box(-z,-hh,w,h,9,'#0a2e47',m,2);
 box(-z+5,5-hh,w-10,h-10,6,null,'#315d70',.9);
 oval(-z+12,0,2.2,2.2,m);oval(z-12,0,2.2,2.2,m);
 text(0,h*.025,caption,caption.length>13?h*.53:h*.68,w-42,snow);
 end()
}

// Immutable vector stamps, never previous frames. All 450 positions are unique.
const stamps=Array.from({length:20},(_,i)=>{
 const a=document.createElement('canvas');a.width=88;a.height=152;
 const ctx=a.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';if(i>=10){ctx.translate(88,0);ctx.scale(-1,1)}
 citizen(ctx,44,143,136,ranks[i%5],0,i%10>=5);
 return a
});
function crowd(g,t,w,H,hx,hy,size,dive,push,viewTop,viewBottom){
 const {line,box,oval,light}=artist(g);
 const sweep=sat(t/1.04),reveal=S(.79,1.09,t),land=S(.62,1.08,t),clear=S(3.1,4.5,t);
 const sx=hx+w*cubic(-.61,.48,-.12,0,sweep),sy=hy-H*(1-sweep)*(.24-.28*sin(PI*sweep));
 const rx=size*(.6+.035*land-.136*push),ry=size*(.23-.066*dive);
 const theta=.105*(1-dive)-.065*push,skew=.12*(1-dive);
 const spread=size*(1+clear*5);
 for(const r of ranks){
  if(!r.row&&!r.column)continue;
  const center=abs(r.column)<2&&abs(r.row)<2;
  const col=r.column+.063*sin(r.phase)+(center?(r.column===0?.64:Math.sign(r.column)*.25):0);
  const row=r.row+.06*cos(r.phase)+(center?.37*Math.sign(r.row):0);
  const z=row+col*theta,k=1/max(.56,1-z*(.021+.028*dive));
  const x=hx+spread*(col*.77-row*skew)*k, y=hy+spread*z*(.84-.12*dive)*k;
  const ht=size*k*r.size;
  if(x+ht*.356<=0||x-ht*.356>=w||y-ht*1.072>=viewBottom||y+ht*.068<=viewTop)continue;
  const hit=((x-sx)/rx)**2+((y-sy)/ry)**2<1;
  const weight=ht*.032*sin(r.phase+t*2.7);
  const height=ht*(1+.018*cos(r.phase+t*2.2));
  const left=x+weight-ht*.324,upper=y-height*1.052;
  if(left+ht*.648<=0||left>=w||upper>=viewBottom||upper+height*1.118<=viewTop)continue;
  g.drawImage(stamps[r.stance+(hit?5:0)+(r.i%2?10:0)],left,upper,ht*.648,height*1.118)
 }
 // Darken the solid world after drawing all figures at full opacity.
 box(-w,-H,w*3,H*3,0,'rgba(3,20,43,'+(.1+.63*reveal+.15*push)*(1-clear)+')');
 const aperture=1-S(3.36,4.52,t);
 if(aperture>0){
  light(sx,sy,rx*1.44,ry*2.35,'#7bf3d858','#7bf3d800');
  oval(sx,sy,rx*aperture,ry*aperture,'#82f9dc48','#abfff0bb',1.6);
  beam(g,sx,sy,rx*aperture,ry*aperture,hx+w*(.47-.57*land),-H*.84,.96);

 }
}

function building(g,x,y,k,lite=false){
  const {begin,end,path,box}=artist(g);
  begin(x,y,k);
  path('M0 0L0 -30L14 -27L14 3Z',lite?m:'#92bed1',ink,.85);
  path('M14 3L14 -27L21 -31L21 -1Z',lite?shade:'#58839e',ink,.85);
  path('M0 -30L7 -34L21 -31L14 -27Z',lite?rim:'#bfe1ed',ink,.85);
  for(let j=0;j<3;j++)for(let a=0;a<2;a++)box(2+a*6,-25+6*j,3.4,3.8,.25,navy);
  box(5,-6,4.5,7,0,navy);end()
 }

const officeStamp=document.createElement('canvas');
officeStamp.width=72;officeStamp.height=120;
building(officeStamp.getContext('2d'),5,105,3);


// One world. The vertical units below cover the measured space between the controls.
// Public unit names only. No names, birth dates or document URLs.
const groups=[["HEALTH", "EDUCATION", "AGRICULTURE", "CULTURE", "FOOD & PD", "WCD", "SOCIAL JUSTICE", "WATER RES.", "YOUTH AFF.", "DRINKING WATER", "RURAL DEV.", "SKILL DEV.", "AYUSH", "SPORTS", "ANIMAL HUSB.", "CONSUMER AFF.", "HEALTH RES.", "PANCHAYATI RAJ"], ["REVENUE", "COMMERCE", "DPIIT", "EXPENDITURE", "ECON. AFF.", "FERTILIZERS", "CORP. AFF.", "LABOUR", "FIN. SERVICES", "TEXTILES", "HEAVY IND.", "STEEL", "SUPPLY"], ["ENVIRONMENT", "SHIPPING", "TELECOM", "CIVIL AVIATION", "ROAD TRANSPORT", "HOUSING", "PETROLEUM", "POWER", "POSTS", "COAL", "MINES", "SCI. & TECH.", "MNRE"], ["DEFENCE", "MHA", "I&B", "UPSC", "DoPT", "SSC", "LEGAL AFF.", "NITI AAYOG", "DoNER"]];
const allUnits=groups.flat();
const sample=['COMMERCE','POWER','EDUCATION'];
const skyline=allUnits.slice();
const selected=[18,37,52];
sample.forEach((n,j)=>{
 const old=skyline.indexOf(n),at=selected[j];
 [skyline[old],skyline[at]]=[skyline[at],skyline[old]];
});
const serialGroups=[[12,"A"],[13,"A"],[15,"A"],[24,"C"],[28,"C"],[40,"B"],[41,"A"],[46,"B"],[58,"A"],[112,"D"],[113,"D"],[121,"D"],[133,"B"],[137,"A"],[147,"B"],[172,"A"],[184,"C"],[195,"B"],[202,"B"],[204,"B"],[213,"A"],[239,"A"],[240,"A"],[241,"B"],[248,"C"],[273,"D"],[277,"B"],[279,"D"],[317,"D"],[321,"C"],[322,"C"],[324,"D"],[325,"A"],[331,"C"],[336,"C"],[342,"C"],[365,"B"],[374,"C"],[378,"A"],[380,"C"],[390,"C"],[394,"A"],[399,"A"],[401,"A"],[405,"D"],[406,"B"],[407,"B"],[417,"C"],[419,"B"],[431,"D"],[436,"A"],[445,"A"],[450,"A"]];
drawTransfers.groups=groups;

// Preserve the approved motion curves, giving the official wording a longer
// reading interval. The player and the camera use the same story clock.
const cues=[
 [0,0],[4.55,4.55],[6.25,4.75],[7.85,6.36],[9.20,6.91],[9.70,7.4],
 [10.23,7.96],[12.64,10.39],[13.08,10.93],[13.33,11.37],[14.63,11.7],
 [15.30,12.4],[16.37,13.10],[16.61,13.51],[16.78,13.83],[17.84,14.24],
 [18.09,14.6],[19.53,15.29],[20.85,16.10],[22.03,16.92],[22.60,17.9],
 [22.86,18.55],[23.87,18.94],[24.3,19.4],[25.4,20.36],[26.65,20.8],
 [27.2,21.63],[28.3,23.4],[30.3,25.4]
];
function cameraTime(sec){
 let i=1;while(i<cues.length-1&&sec>cues[i][0])i++;
 const a=cues[i-1],b=cues[i];
 return mix(a[1],b[1],sat((sec-a[0])/(b[0]-a[0])));
}
const H=515;
export function drawTransfers(canvas,seconds,area){
 const sec=min(30.3,max(0,seconds)),t=cameraTime(sec);
 const {w,h,top,bottom}=area,scale=(bottom-top)/H;
 if(!(w>0&&scale>0))return;
 const W=w/scale,wide=W>640,short=W>455,span=min(W,662);
 const g=canvas.getContext('2d',{alpha:false});
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.lineCap='round';g.lineJoin='round';
 const {begin,end,box,oval,path,line,grad,light,text}=artist(g,area);
 const steel='#648da7',dim='#224a67',orange='#ff733b';
 const dive=S(.24,1.84,t),push=S(1.32,3.29,t),arrive=S(3.14,3.96,t);
 const base=min(W*.16,74),sh=mix(base,short?248:237,dive)+push*(short?76:90);
 const ox=span*(.48+.215*(1-dive)+.018*push),oy=H*(.525+.265*dive+.088*push);
 const cx=span*(wide?.62:short?.608:.578),cw=min(span*.725,short?327:300);
 const px=span*(wide?.615:.61),pw=min(span*.701,wide?340:315);
 const lead=px-pw*.5-(wide?23:short?18:17);
 let [X,Y,Z]=keys(t,[
  [3.11,ox,oy,sh],[3.88,span*(short?.23:.265),466,218],[4.34,span*(short?.224:.263),465,217],
  [6.1,span*.22,469,219],[6.77,span*.20,470,226],
  [7.91,span*(short?.238:.257),454,198],[8.8,span*(short?.267:.28),436,211],
  [10.28,span*(short?.253:.265),445,208],[11.03,span*(short?.272:.287),442,223],
  [11.62,span*(short?.27:.278),443,213],[12.55,lead,474,210],
  [13.36,lead+3,475,212],[14.55,lead,475,211],[15.18,lead+3,465,191],
  [16.1,lead,460,193],[17.18,lead+3,474,193],[18.2,lead,478,204],[19.12,lead+5,480,211],
  [20.03,span*.269,482,191],[21.06,span*.405,485,196],[22.48,span*.415,484,198],
  [23.08,span*.414,484,198],[24.55,span*(short?.21:.128),383,short?205:178],[25.4,span*(short?.21:.128),384,short?201:177]
 ]);
 const rig=acting(t);
 const labelPx=max(12,11.5/scale);
 const inSky=gate(sec,17.98,18.31,22.42,22.88);
 // The phone widens towards the camera while the labelled offices pass.
 const phoneW=mix(pw,min(span*.83,wide?460:440),inSky);
 const phoneX=mix(px,span*(wide?.572:.565),inSky);
 X=mix(X,phoneX-phoneW/2-(short?29:16),inSky);
 Z=mix(Z,short?167:155,inSky);
 const white=snow;

 // Punch in toward each tap, but anchor the menu name in screen space.
 const pressZoom=gate(t,12.6,13.03,13.25,13.6)+gate(t,13.68,14.17,14.36,14.75)+gate(t,18.41,18.89,19.09,19.47);
 const zoom=1+pressZoom*(wide?.14:short?.11:.075);
 const offset=(W-span)/2,focusX=px-pw*.085,focusY=308;
 box(0,0,w,h,0,grad(0,0,0,h,'#041932',navy,'#134361','#113a58','#06182e'));
 begin(0,top,scale);
 const worldY=H*.69,pan=56*sin(.62*t)+80*arrive+115*S(7,11,t)-71*S(14.2,20.4,t);
 // Perspective floor and layered skyline share a single vanishing point.
 if(t>2.85){
  const rise=S(2.85,4.65,t);
  for(let i=-4;i<W/48+9;i++){
   const x=i*48-pan*.42,y=worldY-(151+69*sin(5*i))*rise;
   box(x,y,45,worldY-y+2,0,'#173e5b');
   for(let j=0;j<4;j++)for(let n=0;n<3;n++)box(x+6+n*12,y+11+j*22,6,10,1,'#29516c')
  }
 }
 box(0,worldY,W,530,0,grad(0,worldY,0,590,'#1c4864','#0c2e4b',ink));
 const vanish=W*.5+(t<3.4?64*cos(t):64*cos(3.4))+pan*.11;
 for(let i=-14;i<=14;i++){
  const x=i*86-pan*.39;
  line('M'+mix(x,vanish,.62)+' '+worldY+'L'+x+' 690','#99cede25',1)
 }
 for(let j=0;j<7;j++)box(0,worldY+j*j*9,W,1,0,'#8fbeda29');
 if(t<4.52)crowd(g,t,W,H,offset+X,Y,Z,dive,push,-top/scale,(h-top)/scale);

 begin(offset+focusX*(1-zoom),focusY*(1-zoom),zoom);
 // Orient the forearm and extended index against the actual grid coordinates.
 // Aim early, then follow the building briefly as it lifts.
 const bx=phoneX-phoneW/2+14,bw=phoneW-28,pitch=bw/3;
 const starts=[19.53,20.85,22.03],picked=selected;
 // Labels enter in pairs and singles. Ease the scroll to a stop at each example.
 const spacing=short?76:69;
 const travel=[[18.16,-.75],[19.33,6],[19.79,6],[20.64,12],[21.10,12],[21.84,17],[22.20,17],[22.52,20]];
 let segment=1;
 while(segment<travel.length-1&&sec>travel[segment][0])segment++;
 const [a0,d0]=travel[segment-1],[a1,d1]=travel[segment];
 const lane=mix(d0,d1,.78*sat((sec-a0)/(a1-a0))+.22*S(a0,a1,sec));
 const cell=i=>{
  const idx=i>=50?i+1:i,row=Math.floor(idx/3),col=idx%3;
  return [bx+pitch*(col+.5),282+(row-lane)*spacing+(col===2?spacing*.35:0)]
 };
 for(let j=0;j<3;j++){
  const dt=sec-starts[j],aim=gate(dt,-.36,-.16,.04,.31);
  if(!aim)continue;
  const [x0,y0]=cell(picked[j]),la=rig.lean*rad;
  const dx=(x0-X)*716/Z+18*rig.sway,dy=(y0-Y)*716/Z+380-22*rig.crouch;
  const x=dx*cos(la)+dy*sin(la)-48,y=dy*cos(la)-dx*sin(la)+126;
  const len=hypot(x,y),angle=Math.atan2(y,x);
  const foreDist=min(len+65,max(265,len-85));
  const bend=Math.acos(max(-1,min(1,(len*len+105*105-foreDist*foreDist)/(210*len))));
  const upper=angle+bend,lower=Math.atan2(y-105*sin(upper),x-105*cos(upper));
  rig.far[0]=mix(rig.far[0],upper/rad,aim);
  rig.far[1]=mix(rig.far[1],lower/rad,aim);
  rig.far[2]=mix(rig.far[2],lower/rad,aim);
  rig.aim=aim;
 }

 const [upper,lower,wrist]=rig.far;
 function joint(length){
  const a=rig.lean*rad,u=(rig.lean+upper)*rad,l=(rig.lean+lower)*rad,b=(rig.lean+wrist)*rad;
  return [X+(-18*rig.sway+48*cos(a)+126*sin(a)+105*cos(u)+104*cos(l)+length*cos(b))*Z/716,
          Y+(-380+22*rig.crouch+48*sin(a)-126*cos(a)+105*sin(u)+104*sin(l)+length*sin(b))*Z/716];
 }
 const grip=joint(19),finger=joint(94);
 function drawLead(){
  oval(X,Y,Z*.32,Z*.036,'#01172944');
  oval(X,Y,Z*.234,Z*.019,'#011729aa');
  if(t<1.08){
   const lit=S(.175,.285,t),green=S(.845,1.08,t);
   const tone=(cool,light,on)=>'rgb('+cool.map((v,i)=>Math.round(mix(mix(v,light[i],lit),on[i],green))).join(',')+')';
   rig.spot={
    shirt:tone([155,193,213],[255,255,238],[123,243,216]),
    edge:tone([208,231,244],[255,255,255],[209,255,241]),
    shadow:tone([84,133,157],[156,208,206],[36,175,155]),
    trousers:tone([53,91,120],[61,133,147],[21,100,100]),
    cap:tone([182,209,227],[255,255,250],[164,255,231]),
    jaw:tone([143,183,207],[249,251,224],[103,228,194])};
  }
  officer(g,X,Y-Z*380/716,Z,rig);
 }
 if(t<3.58){
  const pw=min(span*(short?.81:.9),435);
  const center=span*(short?.46:.5),py=64-190*S(3.15,3.58,t);
  const countOut=S(1.25,1.43,t),pop=S(1.29,1.54,t);
  if(t<1.43){
   begin(center,52-145*countOut);
   box(-113,-29,226,58,9,ink,m,2);
   text(0,2,'450 OFFICERS',36,209,snow);end()
  }
  if(pop>0){
   begin(center,py+44*(1-pop));
   box(-pw/2,-49,pw,99,11,ink,m,2);
   box(-pw/2+4,-45,pw-8,34,7,dim);
   text(0,-28,'RTP 2026 · CSS SECTION OFFICERS',max(15,labelPx),pw-18,m,'DM',700);
   text(0,20,'ON THE LIST?',43,pw-36,snow);end()
  }
  const ask=gate(t,1.19,1.48,3.09,3.39);
  if(ask>0){
   begin(X+Z*.328,Y-Z*.88,min(1.26,Z/256)*ask*(1+.09*sin(13*(t-1.28))*(1-S(1.4,1.72,t))),7-7*S(1.35,1.92,t));
   path('M-16 18L-28 37L-2 23Z',m);oval(0,0,29,29,m);text(0,-1,'?',42,45,ink,'DM',700);end()
  }
 }

 const roll=S(6.91,7.96,t),lift=S(11.70,12.54,t),fold=S(19.42,20.42,t);
 const listX=mix(cx,px,roll),listW=mix(cw,pw,roll);
 const rowY=295;
 if(t>=3.4&&t<12.49){
  const drop=sat((t-3.02)/.84),impact=max(0,t-3.86),settle=sin(impact*18)*Math.exp(-impact*6)*(1-S(.53,.66,impact));
  const land=mix(-445,58,drop*drop)-35*settle;
  const pitch=-8*(1-drop)+4*settle-2.3*(1-roll);
  const ww=listW/300;
  begin(listX,mix(land,26,roll)-S(11.75,12.46,t)*640,ww,pitch);
  const depth=mix(301,447/ww,roll),flipStart=4.75,flipEnd=6.36;
  const issued=t<flipStart,due=t>=flipEnd;
  box(-147,7,303,depth+5,13,ink);box(-150,0,300,depth,12,snow,ink,2);
  if(roll<1){
   const backing=1-roll;
   box(-150,0,300,74*backing,10,'#245069',ink,1.6);
   for(const i of [-114,-65,65,114])box(i-5,-11,10,29*backing,5,steel,ink,1.5);
   if(!roll&&land> -67){
    if(issued){
     text(0,35,'NOTICE ISSUED',30,260,snow);
     text(0,60,'DoPT OM No. 6/6/2026-CS-I(S)',max(15,labelPx/ww),286,m,'DM',700)
    }else if(due)text(0,46,'DEADLINE',34,252,snow);
    const step=9*sat((t-flipStart)/(flipEnd-flipStart)),index=Math.floor(step),phase=step-index;
    function dateLeaf(n){
     box(-149,74,298,226,9,due?orange:snow);
     text(13,145,n===9?'1 JAN':(23+n)+' DEC',74,224,ink);
     text(17,229,n===9?'2027':'2026',44,175,ink,'DM',700)
    }
    if(issued||due)dateLeaf(index);
    else{
     const opening=phase>.5;
     const ratio=.045+.955*abs(cos(phase*PI));
     box(-149,74,298,226,8,'#bfd3d4');
     begin(0,74);
     g.scale(1,ratio);g.translate(0,-74);
     dateLeaf(index+Number(opening));
     box(-149,283,298,16,4,'#a5c6ce');end()
    }
   }else if(roll>0){
    const peel=S(0,.56,roll);
    begin(0,74);g.scale(1,1-peel*.999);
    box(-149,0,298,225,8,orange);
    if(peel<.72){text(13,71,'1 JAN',74,224,ink);text(17,155,'2027',44,175,ink,'DM',700)}
    end()
   }
  }
  if(roll>0){
   const r=S(.01,.91,roll);
   g.save();g.beginPath();g.rect(-155,0,310,r*depth);g.clip();
   box(-148,0,296,depth,9,snow);
   box(-150,0,300,16,8,'#c0d6d9',steel);
   const font=max(14,labelPx/ww);
   text(0,43,'ANNEXURE · CHECK 1-450',31,281,navy);
   box(-147,65,294,39,1,dim);
   const cols=[-118,-58,32,115];
   ['Sl. No.','Name','Cadre Unit','Group'].forEach((v,j)=>text(cols[j],84,v,font,[57,57,100,57][j],snow,'DM',700));
   const glide=S(8.17,10.39,t),pitchY=31/ww,high=S(10.93,11.19,t);
   const scan=(rowY-26)/ww;
   g.save();g.beginPath();g.rect(-148,104,296,depth-125);g.clip();
   // One anonymous row per serial. Fast scroll is optically sampled; no officer data is stored.
   const slide=glide*28;
   for(let i=-15;i<=15;i++){
    const y=scan+(i-(slide%1))*pitchY;
    if(y<104+font*.57||y>depth-22-font*.57||(i===0&&glide===1&&high>0))continue;
    const n=1+Math.floor(449*glide)+i;
    if(n<1||n>450)continue;
    const group=serialGroups.find(([last])=>n<=last)[1];
    text(cols[0],y,String(n),font,48,navy,'DM',700);
    box(-83,y-4,41+7*sin(n*1.72),8,3,'#6d92a3');
    box(-5,y-4,65+7*cos(n),8,3,'#94b9c3');
    text(cols[3],y,group,font,40,navy,'DM',700);
    box(-143,y+pitchY*.46,286,1,0,'#cededd');
   }

   g.restore();box(-150,depth-17,300,17,8,'#bed9da',navy,1);
   g.restore()
  }
  end();
  if(t>=7.85&&t<10.91){
   const sc=gate(t,7.75,8.01,10.69,10.91),n=1+Math.floor(449*S(8.17,10.39,t));
   const width=min(123,px-pw/2-14);
   begin((px-pw/2)*.5,92,sc*width/108);
   box(-54,-28,108,56,7,ink,steel);
   [...String(n).padStart(3,' ')].forEach((v,i)=>{box(-49+i*34,-22,30,44,4,dim);text(-34+34*i,0,v,28,27,m,'DM',700)});
   end()
  }
 }
 function office(x,y,k,selected){
  if(selected)building(g,x,y,k,true);
  else if(k>0)g.drawImage(officeStamp,x-k*5/3,y-35*k,24*k,40*k)
 }
 // As the camera pulls out, the same desk and handset stay on the ground.
 const back=S(19.48,20.71,t),home=S(23.24,24.32,t),deskIn=S(11.76,12.66,t);
 const dx=mix(px,span*.205,back)-home*(span*.65),dy=mix(455,369,back)+(1-deskIn)*300;
 const dw=mix(pw+30,152,back);
 if(t>11.76&&home<1){
  box(dx-dw*.43,dy+7,dw*.86,174,3,'#123950',ink,2);
  box(dx-dw/2,dy,dw,15,4,steel,ink,2);
  box(dx-dw/2,dy+7,dw,8,2,dim);
 }
 const folding=S(19.42,20.08,t);
 const envX=span*.597,envY=252;
 const ph=mix(28,427,lift),py=mix(rowY,236,lift);
 let buildings=0;
 if(t>10.93&&lift<1){
  const hi=S(10.93,11.14,t),r=pw+13*hi*(1-lift);
  begin(px,py);
  box(-r/2,6-ph/2,r,ph,5+20*lift,'#031424');
  box(-r/2,-ph/2,r,ph,5+20*lift, m,ink,2);
  if(lift<.45){
   box(-r*.4,-5,r*.46,10,3,dim);
   const tag=gate(t,10.97,11.31,11.70,11.89);
   if(tag>0){
    begin(r*.276,0,tag,-4);
    path('M-60 0L-45 -19H55V19H-45Z',navy,m,1.8);
    text(4,0,'IF LISTED',max(17,labelPx),97,m,'DM',700);end()
   }
  }
  end()
 }
 if(t>11.56&&back<1){
  const mobileX=mix(phoneX,dx,back),mobileY=mix(py,dy-8,back);
  const ww=mix(phoneW,80,back),hh=mix(ph,14,back);
  begin(mobileX,mobileY,1,-4*sin(PI*back));
  g.save();const open=S(.045,.52,lift);g.beginPath();g.rect(-ww/2-3,-hh/2-4,ww+6,open*(hh+12));g.clip();
  box(-ww/2,5-hh/2,ww,hh,min(24,hh*.45),ink,steel,2);
  box(-ww/2,-hh/2,ww,hh,min(24,hh*.45),ink,steel,1.6);
  if(hh>22){
   box(-ww/2+8,9-hh/2,ww-16,hh-18,min(19,hh*.31),grad(0,-hh/2,0,hh/2,'#24516f','#102a43'));
   box(-30,14-hh/2,60,6,3,ink);box(-17,hh/2-18,34,3,2,steel);
  }
  g.restore();end()
 }else if(back===1&&home<1)box(dx-40,dy-11,80,13,4,ink,steel,2);
 let boards=[];
 // The heading and menu words are anchored while the case pushes forward on a tap.
 function fixedLabel(x,y,str,size,limit,col,font='DM'){
  begin(x,y,1/zoom);
  text(0,0,str,size,limit,col,font, font==='AuliPeak'?800:700);end()
 }
 if(sec>=14.88&&sec<24.91){
  const edge=phoneW/2-18;
  const headerY=py-ph/2+45;
  if(ph>106){
   const y=headerY;
   if(back<.46){
    // Align the writing independently of the simulated lens.
    const left=phoneX-((sec>=18.1&&sec<24.38)?edge*.37:0);
    fixedLabel(focusX+(left-focusX)/zoom,(y-308)/zoom+308,'e-HRMS 2.0',max(17,labelPx+2),edge*1.07,m);
    if(sec>=18.10&&sec<24.38){
     const tagW=max(94,labelPx*6.2);
     begin(focusX+(phoneX+edge*.59-focusX)/zoom,(y-308)/zoom+308,1/zoom);
     box(-tagW/2,-13,tagW,26,8,m);
     text(0,0,'EXAMPLE',labelPx,tagW-5,ink,'DM',700);end()
    }
   }
  }
 }
 const cy=337;
 if(sec>=15.02&&sec<=18.16){
  for(let j=0;j<2;j++){
   const v=j?gate(sec,16.60,16.72,18.01,18.15):gate(sec,15.02,15.25,16.54,16.60);
   if(v<=.001)continue;
   const sink=gate(t,13.01+1.16*j,13.13+1.16*j,13.18+1.16*j,13.29+1.16*j);
   begin(px,168,v);
   if(!j){
    box(-49,-43,98,93,10,null,m,4);box(-16,-52,32,17,4,m);
    oval(0,-9,13,13,m);path('M-23 29Q-23 4 0 6Q23 4 23 29Z',m)
   }else{
    office(-49,3,1.45,true);office(16,28,1.45,true);
    line('M-7 -28Q19 -58 40 -25l-10 -3 M40 -25l0 -13 M4 18Q-24 47 -39 16l10 2 M-39 16l0 11',m,3)
   }
   end();
   begin(px,cy-10,v);
   box(-bw/2,-62,bw,126,14,ink);
   box(-bw/2,-62+sink*10,bw,115,14,m);
   end();
   if(v>.87){
    const x=(px+31-focusX)/zoom+focusX;
    fixedLabel(x,308-5/zoom,j?'Rotational':'Employee',30,bw-83,ink);
    fixedLabel(x,308+31/zoom,j?'Transfer':'Services',30,bw-83,ink);
   }
  }
 }
 const order=S(22.38,22.80,sec),tray=S(18.20,18.52,sec);
 const slotxy=j=>[mix(bx+pitch*(j+.5),px,S(.49,1,order)),mix(392,177+56*j,S(.0,.72,order))];
 const addresses=[];
 function tower(name,x,y,on,width,compact=false){
  // The name board grows to fit its text. Never reduce the type to fit the board.
  const size=compact?max(labelPx,16):labelPx;
  const font='700 '+size+'px Arial,sans-serif';
  g.font=font;
  const measure=str=>g.measureText(str).width;
  const parts=name.split(' ');
  const lines=!compact&&parts.length>1&&measure(name)>width-7?parts:[name];
  const TW=max(...lines.map(measure)),bw=max(width,TW+5),bh=lines.length*(size+1)+5;
  const z=compact?1.07:short?1.02:.92;
  begin(x,y);
  if(!compact){
   // A stepped roof and two wings make the whole block a building.
   const wall=on?'#3eae9c':'#4e7993',glass=on?ink:'#b2d4e1';
   const floors=short?32:29;
   box(-bw*.41,-floors+7,bw*.82,floors-5,2,wall,ink,1);
   box(-bw*.206,-floors,bw*.412,floors,2,on?m:'#84aebf',ink,1);
   box(-bw*.18,-floors-3,bw*.36,4,1,snow);
   for(let a=-3;a<=3;a++){
    box(a*bw*.107-2.5,-18,5,5,0,Math.abs(a)>1?glass:navy);
    box(a*bw*.107-2.5,-10,5,5,0,Math.abs(a)>1?glass:navy);
   }
   box(-4,-floors+4,8,5,1,navy);
   box(-bw/2,-2,bw,bh,4,on?m:snow,ink,.9);
  }else{
   office(-bw/2-35,15,z,true);
   box(-bw/2,-bh/2,bw,bh,4,m)
  }
  g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;
  const yy=compact?0:bh/2-2;
  lines.forEach((str,i)=>g.fillText(str,0,yy+(i-(lines.length-1)/2)*(size+1)));
  const trans=g.getTransform(),a=trans.transformPoint({x:-bw/2,y:yy-bh/2}),b=trans.transformPoint({x:bw/2,y:yy+bh/2});
  boards.push({name,lines,x:a.x*w/canvas.width,y:a.y*h/canvas.height,r:b.x*w/canvas.width,b:b.y*h/canvas.height,size:size*scale*zoom});
  end()
 }
 if(sec>=18.15&&sec<24.81){
  if(sec<24.49){
   const title=sec<22.52?'PICK UP TO 3 CADRE UNITS':'UP TO 3';
   fixedLabel((phoneX-focusX)/zoom+focusX,308-205/zoom,title,short?31:27,bw-4,snow,'AuliPeak')
  }
  // Numbered preference slots travel from the foot of the skyline into a vertical stack.
  for(let j=0;j<3;j++){
   const [xx,yy]=slotxy(j),sw=mix(pitch-4,bw,S(.58,1,order));
   const k=tray*(1-S(24.30,24.65,sec));
   if(k>.002){
    begin(mix(xx,envX,folding),mix(yy,envY,folding),k);
    box(-sw/2,-30,sw,60-8*order,7,navy,m,1.5);end()
   }
  }
  if(sec<22.58){
   // Every office has one identity. Once it leaves the skyline it is drawn only as a choice.
   for(let i=0;i<skyline.length;i++){
    const j=picked.indexOf(i);
    if(j!==-1&&sec>=starts[j])continue;
    const [x,y]=cell(i);
    buildings++;
    if(y<158||y>315)continue;
    const distance=j<0?Infinity:starts[j]-sec;
    const on=distance<=.17;
    tower(skyline[i],x,y,on,pitch-4);
    if(on)addresses.push([x,y])
   }
   for(const [x,y] of addresses){
    // Keep the guide off name boards. Use the roof edge as the target.
    const dx=x-finger[0],dy=y-finger[1],len=hypot(dx,dy);
    const vx=dx/len,vy=dy/len;
    for(let k=4;k<len-18;k+=6){
     const X=finger[0]+k*vx,Y=finger[1]+k*vy;
     const a=g.getTransform().transformPoint({x:X,y:Y});
     if(!boards.some(b=>a.x*w/canvas.width>=b.x-2&&a.x*w/canvas.width<=b.r+2&&a.y*h/canvas.height>=b.y-2&&a.y*h/canvas.height<=b.b+2))oval(X,Y,1.7,1.7,m)
    }
    oval(x,y-16,15,17,null,m,2)
   }
  }
  for(let j=0;j<3;j++){
   const when=starts[j];if(sec<when)continue;
   const srcX=bx+pitch*(j+.5),srcY=282+(j===2?spacing*.35:0),[sx,sy]=slotxy(j);
   const v=sat((sec-when)/.48),u=S(.13,.93,v);
   const bounce=sin(PI*sat((v-.78)/.22));
   const x=mix(srcX,sx,u),y=mix(srcY,sy-5,u)-14*sin(PI*v)+4*bounce;
   const compact=order>.58;
   const ex=compact?px+32:x;
   if(sec<24.30){
    tower(sample[j],ex,y,true,compact?min(bw-109,154):pitch-4,compact);
    buildings++;
   }
  }
  for(let j=0;j<3;j++){
   const [xx,yy]=slotxy(j);
   if(tray<.98||sec>=24.30)continue;
   const x=order>.58?px-bw*.5+22:xx,y=order>.55?yy-5:yy+30;
   oval(x,y,12,12,m);text(x,y+1,String(j+1),max(16,labelPx),22,ink,'DM',700)
  }
  const show=gate(sec,22.63,22.85,24.2,24.48);
  if(show>.01){
   const press=gate(t,18.78,18.97,19.06,19.29);
   begin(px,365,show);
   box(-bw/2,-30,bw,73,11,ink);
   box(-bw/2+1,-30+press*8,bw-2,62,10,m);end();
   if(show>.95){
    const x=(px+31-focusX)/zoom+focusX;
    fixedLabel(x,308+54/zoom,'Submit on',short?24:21,bw-84,ink);
    fixedLabel(x,308+78/zoom,'e-HRMS 2.0',short?24:21,bw-84,ink)
   }
  }
 }

 // The offices sit on one baseline. The dashed office is only a possibility.
 const gr=277,showTown=S(20.26,20.73,t)*(1-home);
 const dest=span*.19,unknown=span*.83;
 if(showTown>0){
  placard(g,span/2,38,min(348,span*.91),52,S(25.78,26.1,sec)*(1-S(23,23.4,t)),0,'NOT A POSTING YET');
  box(-offset,gr,W,3,1,steel);
  begin(dest,gr,showTown);
  path('M-58 -88L0 -125L58 -88Z','#bdd4db',ink,1.5);
  box(-56,-88,112,80,2,dim,ink,1);
  for(const x of [-48,-33,33,48])box(x-4,-82,8,74,2,steel);
  box(-20,-36,40,31,1,ink);box(-61,-8,122,8,1,steel);
  box(-48,-79,96,35,4,navy);if(sec>26.6&&showTown>.68)text(0,-61,'DoPT',23,81,snow,'DM',700);end();
  const outline=S(21.44,21.99,t)*(1-home);
  if(outline>0){
   begin(unknown,gr,outline);g.setLineDash([5,6]);
   path('M-39 0V-93L20 -107L45 -90V0Z',null,'#a9cfda99',2);
   line('M20 -107V0 M-27 -80L9 -89 M-27 -64L9 -73','#a9cfda80',1.4);g.setLineDash([]);
   text(-7,-32,'?',45,41,'#b9dce4');end()
  }
  const walkTo=1-(1-sat((t-21.94)/1.04))**3;
  if(walkTo>0){
   for(let i=0;i<=24*walkTo;i++){
    const k=i/24;
    if(k<home)continue;
    const x=cubic(span*.415,span*.60,unknown+8,unknown,k),y=cubic(484,481,451,359,k);
    oval(x,y,2,2,m)
   }
   if(walkTo===1&&home<.98)oval(unknown,359,5,5,navy,m,2)
  }
 }
 const fly=S(26.31,27.19,sec),unfold=S(23.14,24.21,t);
 if(sec>=24.3&&t<24.21){
  const ex=cubic(envX,span*.65,dest+15,dest,fly);
  const ey=cubic(envY+58,147,gr+10,gr-28,fly);
  const growth=S(24.30,24.83,sec),closing=S(25.73,26.28,sec);
  const size=growth*(1-.86*fly)*(1-unfold);
  const ew=short?276:232;
  if(sec>=24.38&&sec<26.19){
   begin(envX,103,1);
   box(-58,-14,116,28,9,m,ink,2);
   text(0,1,'EXAMPLE',max(labelPx,17),107,ink,'DM',700);
   end()
  }
  if(size>.001){
   begin(ex,ey,size,-19*sin(PI*fly));
   path('M'+(-ew/2)+' 60V-25L0 '+mix(-194,-23,closing)+'L'+(ew/2)+' -25V60Z','#80abba',ink,2);
   end()
  }
  if(sec<26.23){
   for(let j=0;j<3;j++){
    const k=S(24.30,24.95,sec),drop=S(25.37+.09*(2-j),26.01+.09*(2-j),sec);
    const cy=mix(169+56*j,144+49*j,k)+drop*(212-49*j);
    if(cy<283)tower(sample[j],mix(px+32,envX+23,k),cy,true,min(bw-109,154),true)
   }
  }
  if(size>.001){
   begin(ex,ey,size,-19*sin(PI*fly));
   box(-ew/2,-25,ew,108,9,snow,ink,2.5);
   path('M'+(-ew/2)+' 80L-18 2H18L'+(ew/2)+' 80Z','#c6e5df',navy,2);
   if(closing>.46)path('M'+(-ew/2)+' -25L0 '+mix(-23,10,S(.46,1,closing))+'L'+(ew/2)+' -25Z',snow,ink,2);
   if(sec>=24.91&&fly<.35){
    box(-53,12,106,43,7,navy);
    text(0,35,'DoPT',26,91,snow,'DM',700)
   }
   end()
  }
 }

 if(t>=23.14){
  const fw=min(span*.643,short?301:276),fh=fw*.91;
  const ax=span*(wide?.61:short?.645:.627),ay=short?213:200;
  const cx=mix(dest,ax,unfold),cy=mix(gr-28,ay,unfold)-sin(PI*unfold)*71;
  if(unfold>.77){
   const tw=min(span-8,460);
   box((span-tw)*.5,4,tw,40,9,ink,steel,1);
   text(span*.5,24,'RTP 2026 · DoPT OM dated 23.12.2026',max(16,labelPx+1),tw-13,snow,'DM',700)
  }
  if(unfold>0){
   begin(cx,cy,unfold,-18*(1-unfold));begin(-fw/2,-fh/2);
   box(3,7,fw,fh,11,ink);box(0,0,fw,fh,10,orange,ink,2);
   box(0,0,fw,fh*.24,8,dim);box(0,fh*.19,fw,fh*.07,0,dim);
   for(const x of [.1,.23,.77,.9])box(fw*x-4,-8,8,22,4,steel,ink,1.6);
   if(unfold>.48){
    text(fw/2,fh*.155,'SUBMIT BY',fw*.106,fw*.84,snow,'DM',700);
    text(fw/2,fh*.538,'1 JAN',fw*.212,fw*.68,ink,'DM',700);
    text(fw/2,fh*.744,'2027',fw*.14,fw*.54,ink,'DM',700)
   }
   const arc=S(24.77,25.4,t);
   if(arc>0){g.beginPath();g.ellipse(fw/2,fh*.625,fw*.451,fh*.316,0,-1.76,-1.76+arc*2*PI);g.strokeStyle=snow;g.lineWidth=4;g.stroke()}
   end();end()
  }
  const panelWidth=min(span-12,short?484:407),factor=panelWidth/359;
  begin(span/2,456+175*(1-S(23.99,24.66,t)));
  box(-panelWidth/2,-55,panelWidth,108,11,ink,steel,1.6);
  box(-panelWidth*.45,-64,panelWidth*.9,30,14,m);
  text(-panelWidth*.219,-49,'e-HRMS help',short?19:16,panelWidth*.4,ink,'DM',700);
  text(panelWidth*.206,-49,'e-hrms.gov.in',short?20:17,panelWidth*.42,ink,'DM',700);
  begin(-panelWidth*.366,-11,.79,-14);
  path('M-14 -14C-21 -7 -9 14 7 17C17 18 17 9 12 7L6 4L1 8L-7 -1L-3 -5L-8 -15Z',m);end();
  text(18,-10,'011-43025373',short?30:27,panelWidth-88,snow,'DM',700);
  begin(-panelWidth/2+17,18);box(0,0,23,16,3,null,m,1.8);line('M1 2l10 8l11 -8',m,1.8);end();
  text(17,26,'support.ehrms-dopt@gov.in',19*factor,panelWidth-57,snow,'DM',700);
  end()
 }

 drawLead();
 const lens=gate(t,7.19,7.94,11.63,12.21);
 if(lens>0){
  const xx=grip[0]+20*lens,yy=mix(grip[1]-48*lens,rowY,gate(t,10.53,10.94,11.58,12.21));
  begin(grip[0],grip[1],lens);line('M0 0L20 '+((yy-grip[1])/lens),ink,10);line('M0 -2L20 '+((yy-grip[1])/lens),steel,4);end();
  begin(xx,yy,lens);oval(0,0,27,27,'#84d2dfba',ink,7);oval(0,0,27,27,null,m,2);
  box(-22,-6,44,12,3,t>=10.93?navy:steel);line('M-16 -9l9 -9',snow,3);end()
 }
 if(rig.tap>.32){
  begin(...finger,rig.tap);line('M3 -4l4 -6 M6 0l5 -1 M3 4l4 5',ink,2.3);end()
 }
 end();end();
 box(0,0,w,top+8,0,grad(0,0,0,top+8,'#03162bf8','#03162bdc','#03162b00'));
 box(0,bottom-3,w,h-bottom+3,0,grad(0,bottom-3,0,h,'#03162b00','#03162bf5','#03162bff'));
 return {officers:ranks.length,buildings,heroHeight:Z*scale,boards}
}
