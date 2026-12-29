// Original motion graphics, drawn over the lower edge of the location photography.
export function illustrate(canvas,mode,accent,t,u,index,cue){
 const c=canvas.getContext('2d'),{sin,cos,PI,exp,abs}=Math,T=PI*2;
 const w=canvas.width,h=canvas.height;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
 c.scale(w/440,h/166);c.lineCap='round';c.lineJoin='round';
 const white='#f6fcff',navy='#081d34',orange='#ff733b';
 const lerp=(a,b,r)=>a+(b-a)*r;
 const arc=(x,y,r,ink,th=0,a=0,b=T)=>{
  c.beginPath();c.arc(x,y,r,a,b);if(th){c.lineWidth=th;c.strokeStyle=ink;c.stroke()}else{c.fillStyle=ink;c.fill()}
 };
 const rect=(x,y,b,h,col,r=0)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,b,h,r);c.fill()};
 const path=(pts,col,th=0)=>{
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
  if(th){c.strokeStyle=col;c.lineWidth=th;c.stroke()}else{c.closePath();c.fillStyle=col;c.fill()}
 };
 const line=(x,y,X,Y,col,th=1)=>path([[x,y],[X,Y]],col,th);
 const text=(x,y,s,size,color=white,limit=360)=>{
  c.font='700 '+size+'px DM, sans-serif';c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y,limit)
 };
 const glow=(x,y,col,r=4)=>{c.save();c.shadowColor=col;c.shadowBlur=14;arc(x,y,r,col);arc(x,y,r*.56,white);c.restore()};
 const curve=(fn,a,b,col,th=1,steps=70)=>path(Array.from({length:steps+1},(_,i)=>fn(lerp(a,b,i/steps))),col,th);
 const dash=(fn,col,th=1)=>{c.setLineDash([4,7]);c.lineDashOffset=-t*12;curve(fn,0,1,col,th);c.setLineDash([])};
 const dial=(x,y,n,col=accent)=>{arc(x,y,10,navy);arc(x,y,10,col,1.5);text(x,y+4,n,11,col)};
 const run=(t*.14)%1;
 if(mode==='bus'){
  const road=v=>[v*480-20,103+11*sin(v*7.5+1)+9*cos(v*11)];
  curve(road,0,1,'#061c2a',19);curve(road,0,1,accent,16);curve(road,0,1,'#20394b',13);dash(road,white,1.6);
  for(let j=0;j<5;j++){
   const [x,y]=road(.135+j*.184);line(x,y-7,x,y-30,white,1.3);
   dial(x,y-35,String(j+8),index===j+1?'#ffb055':white)
  }
  const q=.02+run*.96,[x,y]=road(q),future=road(q+.003);
  c.save();c.translate(x,y);c.rotate(Math.atan2(future[1]-y,future[0]-x));c.fillStyle='#ffc664';
  rect(-36,-36,72,33,orange,6);rect(-36,-35,72,19,navy,5);
  for(let j=0;j<6;j++)rect(-33+j*11,-32,9,13,j===5?accent:'#f9e0ac',1);
  rect(-36,-14,72,5,white);line(23,-14,31,-9,accent,3);
  rect(33,-10,4,4,'#fff0a4');for(let s of [-22,22]){arc(s,-3,6,navy);arc(s,-3,3,'#b7dbe6')}
  c.restore()
 }else if(mode==='cable'){
  const cable=v=>[v*460-10,18+53*v+19*sin(v*PI)];
  for(let a of [.12,.84]){
   const [x,y]=cable(a);line(x-5,y,x-11,y+77,navy,5);line(x+5,y,x+11,y+77,navy,5);line(x-16,y,x+16,y,accent,4)
  }
  curve(cable,0,1,navy,5);curve(cable,0,1,white,1.3);
  for(let j=0;j<2;j++){
   const s=j?.66:1,[x,y]=cable(j?1-run:run);
   c.save();c.translate(x,y);c.rotate(.055*sin(t*3+j));c.scale(s,s);
   rect(-10,-3,20,6,navy,2);line(0,0,0,23,navy,4);rect(-28,21,56,40,j?accent:'#ea4329',9);
   rect(-30,20,60,5,white,2);rect(-27,27,54,21,navy,3);
   for(let i of [-23,-6,11]){rect(i,29,13,16,'#4d96ad');line(i+2,38,i+7,32,'#b4eff7',2)}
   rect(-9,53,18,2,navy);c.restore()
  }
  for(let j=0;j<17;j++){
   const x=6+j*26,y=98+30*sin(x/440*PI);
   polyFlag(x,y,j)
  }
  function polyFlag(x,y,j){const f=4*sin(t*3+j);path([[x,y],[x+20,y+2],[x+18+f,y+18],[x+f,y+15]],['#349dec',white,'#fa513e','#28b080',accent][j%5])}
 }else if(mode==='pulse'){
  const beat=(x)=>{const f=(x+t*53)%124;return 94-10*exp(-((f-23)**2)/34)+12*exp(-((f-41)**2)/8)-54*exp(-((f-47)**2)/8)+25*exp(-((f-54)**2)/12)-17*exp(-((f-80)**2)/64)};
  for(let j=0;j<22;j++)line(j*22,35,j*22,135,'#a5ffed26',.8);
  const fn=v=>[440*v,beat(440*v)];
  curve(fn,0,1,'#36ffc643',8,360);curve(fn,0,1,accent,2.8,360);glow(...fn(run),accent,6);
  c.save();c.translate(75+290*run,62+sin(t*6)*.7);
  rect(-40,-28,54,31,white,3);path([[12,-17],[28,-17],[38,-5],[38,3],[12,3]],white);
  path([[16,-14],[27,-14],[33,-5],[16,-5]],navy);rect(-40,-3,78,4,'#ed433f');
  rect(-19,-24,6,17,'#ef3c38');rect(-25,-18,18,6,'#ef3c38');
  for(const a of [-25,24]){arc(a,4,7,navy);arc(a,4,3,white)}
  glow(4,-30,'#fd694b',4+sin(t*6));c.restore()
 }else if(mode==='orbit'){
  const center=[218,87];arc(...center,36,'#29204a');arc(...center,35,accent,2);
  for(let j=0;j<3;j++)arc(...center,40+j*4,'#ffdb9299',1,t+j*2,t+j*2+1.7);
  text(218,85,'ONE',14,white);text(218,101,'LOGIN',13,accent);
  ['PPO','BANK','LIFE CERT.','HELP'].forEach((name,j)=>{
   const x=[48,118,322,392][j],y=[99,51,51,99][j]+sin(t*2+j)*5;
   const p=q=>[lerp(x,218,q),lerp(y,87,q)-19*sin(q*PI)];
   curve(p,.2,.65,'#ffeba8a1',1.5);glow(...p(.23+.42*((t*.41+j*.26)%1)),accent,4);
   rect(x-30,y-17,60,34,'#f6eddd',10);text(x,y+4,name,12,'#241b42')
  })
 }else if(mode==='scan'){
  const f=sin(t*1.4)*.5+.5;
  c.save();c.translate(107,100);c.rotate(-.09);
  for(let j=0;j<4;j++){
   rect(-52+j*3,-47-j*2,93,72,j===3?'#fbf5d9':'#be9069',4)
  }
  for(let k=0;k<6;k++)line(-30,-40+k*8,30-k%3*12,-40+k*8,'#6f7c91',2);
  rect(-45,-51+64*f,94,4,accent);c.restore();
  for(let j=0;j<6;j++)for(let n=0;n<8;n++){const x=167+((n/8+t*.55+j*.095)%1)*99;rect(x,61+j*10+sin(x*.09+j)*5,4,4,(j+n)%3?accent:white)}
  c.save();c.translate(333,88);c.rotate(.056*sin(t));rect(-59,-39,118,78,'#e3f8ff',8);rect(-58,-25,116,10,'#127ebf');arc(-33,1,8,'#0b5588');rect(-46,12,26,12,'#0b5588',5);
  for(let i=0;i<3;i++)line(-9,i*10-4,43,i*10-4,'#477297',2);
  arc(49,27,16,'#00866d');path([[42,26],[48,32],[56,22]],white,3);c.restore()
 }else if(mode==='chess'){
  const board=(x,y)=>{const d=.66+.068*y;return [220+(x-4)*35*d+sin(t*.5)*8,63+y*11]};
  for(let j=0;j<8;j++)for(let i=0;i<8;i++)path([board(i,j),board(i+1,j),board(i+1,j+1),board(i,j+1)],(i+j)%2?'#57332a':'#ffdfa7');
  function piece(x,y,col,r,horse){
   c.save();c.translate(x,y);c.scale(r,r);c.shadowColor='#080000bb';c.shadowBlur=5;
   if(horse){
    const h=new Path2D('M-18 -5 Q-13 -21 0 -28 L-13 -25 L-20 -32 L-10 -44 L-12 -52 L-5 -48 L1 -52 L3 -45 Q20 -40 15 -5Z');
    c.fillStyle=col;c.fill(h);arc(-7,-39,1.5,navy)
   }else{path([[-9,-4],[-3,-22],[3,-22],[10,-4]],col);arc(0,-24,7,col)}
   rect(horse?-21:-12,-6,horse?42:24,7,col,3);c.restore()
  }
  for(const i of [1,2,4,6])piece(...board(i+.5,1.5),'#22202a',.8);
  const m=sin(t*1.28)*.5+.5,hop=sin(m*PI),[x,y]=board(3.5+m,6.5-m*2);
  piece(x,y-38*hop,'#fff7dd',1.22,true);for(const i of [1,6])piece(...board(i+.5,6.5),'#fff8e3',1)
 }else if(mode==='sprint'){
  for(let i=0;i<6;i++){
   const fn=f=>[f*450-5,52+15*i+sin(f*4+i*.1+t*.32)*13];
   curve(fn,0,1,'#fff8',1);if(i===5)break;
   const x=(t*(.125+i*.011)+i*.14)%1;
   curve(fn,Math.max(0,x-.15),x,[accent,'#f981bc','#82eadb',white,'#fe8251'][i],5);
   glow(...fn(x),accent,5.2)
  }
  for(let b=0;b<10;b++)for(let k=0;k<2;k++)rect(387+k*9,43+b*9,9,9,(b+k)%2?white:navy)
 }else if(mode==='plane'){
  const fly=v=>[20+400*v,126-75*sin(v*PI)-v*27];
  dash(fly,white,1.8);for(const n of [0,.29,.67,1])glow(...fly(n),accent,4);
  const [x,y]=fly(run),[x2,y2]=fly(run+.01);
  c.save();c.translate(x,y);c.rotate(Math.atan2(y2-y,x2-x));
  c.shadowBlur=12;c.shadowColor='#002339';path([[31,0],[23,-4],[5,-5],[-8,-31],[-14,-31],[-9,-5],[-23,-4],[-29,-12],[-32,-12],[-29,0],[-32,12],[-29,12],[-23,4],[-9,5],[-14,31],[-8,31],[5,5],[23,4]],white);
  line(-23,0,19,0,orange,2);c.restore()
 }else if(mode==='network'){
  const nodes=[[43,49],[137,109],[306,49],[393,108]];
  nodes.forEach(([x,y],i)=>{
   const fn=v=>[lerp(x,220,v),lerp(y,79,v)+sin(v*PI)*26*(i%2?1:-1)];
   curve(fn,0,1,'#a4ecfb99',1.5);
   for(let k=0;k<3;k++)glow(...fn((t*.35+k/3+i*.1)%1),accent,3);
   arc(x,y,25,navy);arc(x,y,25,accent,1.2);text(x,y-2,'ABCD'[i],12,accent);text(x,y+14,[128,91,85,146][i],13)
  });
  arc(220,79,35,'#e9fbff');text(220,84,'450',22,navy);text(220,99,'OFFICERS',9,navy)
 }else if(mode==='lift'){
  for(let j=0;j<10;j++){
   const yy=(j*18+t*25)%162;line(78,yy,176,yy,'#a5e5ff66');line(264,yy,362,yy,'#a5e5ff66')
  }
  rect(161,16,118,130,'#071e32',4);rect(167,20,106,123,'#a1deed44');
  const v=8+40*Math.min(1,u*3);
  for(let i=0;i<2;i++){const x=i?220+v:167;rect(x,20,53-v,123,'#7496ae');line(x,20,x,142,white)}
  text(220,95,index>0&&index<6?String(index*2).padStart(2,'0'):'CSS',25,accent);
  for(let i=0;i<2;i++){const y=60+i*9-5*sin(t*3);path([[207,y],[220,y-9],[233,y]],accent,3)}
 }else{
  for(let j=0;j<5;j++){
   const x=(j+.5)*88,z=sin(t*.6+j)*17;path([[x+z,0],[x-39,133],[x+39,133]],'#ffe28e14');
   const radius=14+(j===index-1?8:0);
   const pts=Array.from({length:10},(_,k)=>[x+sin(k*PI/5)*radius*(k%2 ? .48 : 1),82-cos(k*PI/5)*radius*(k%2 ? .48 : 1)]);
   c.save();c.shadowBlur=14;c.shadowColor=accent;path(pts,accent);c.restore()
  }
  for(let k=0;k<44;k++){const x=(k*73)%440,y=(k*53+t*15)%153;arc(x,y,.7+sin(k+t)**2,'#fff3aeaa')}
  line(32,121,408,121,accent);glow(32+376*run,121,accent,4)
 }
}
