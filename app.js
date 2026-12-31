const $=id=>document.getElementById(id), c=$('art'),g=c.getContext('2d'),song=$('song');
let w,h,u,dpr,t0=null,dx=0,dy=0,vx=0,vy=0,finger=null,muted=false,last=0;
function resize(){
 w=innerWidth;h=innerHeight;u=Math.min(w,h*.88);dpr=Math.min(2,devicePixelRatio||1);
 c.width=w*dpr;c.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0)
}
resize();addEventListener('resize',resize);
function audioState(){let playing=!song.paused;$('music').classList.toggle('playing',playing);$('music').setAttribute('aria-label',playing?'暂停音乐':'播放音乐')}
song.volume=.55;song.onplay=song.onpause=audioState;
function play(){song.play().catch(audioState)}
$('music').onclick=()=>{muted=!song.paused;if(muted)song.pause();else play()};
$('intro').onclick=()=>{
 if(t0!==null)return;
 swipes=0;scheduleHeart(driftAt+12);
 t0=performance.now();$('intro').classList.add('open');
 if(!muted)play();
};
$('again').onclick=()=>{
 t0=null;dx=dy=vx=vy=0;finger=null;launches=[];finaleStart=null;
 $('sky').style.filter='';$('intro').hidden=false;$('intro').classList.remove('open');
 song.pause();song.currentTime=0;$('start').focus();
};
function letter(show){
 if(show && (t0===null || (performance.now()-t0)/1000<readyAt || finaleStart!==null))return;
 if(show===!$('letter').hidden)return;
 $('letter').hidden=!show;finger=null;vx=vy=0;
 if(show){
  $('letter').firstElementChild.scrollTop=0;
  $('close').focus({preventScroll:true});
 }else{
  finaleStart=performance.now()/1000;
  launches=[];$('finale').hidden=false;$('finale').focus({preventScroll:true});
 }
}
$('read').onclick=()=>letter(true);
$('close').onclick=()=>letter(false);
$('finale').onclick=()=>{
 if(finaleStart===null||returnStart!==null)return;
 returnStart=performance.now();
 document.body.classList.add('returning');
};
$('letter').onclick=e=>{if(e.target===$('letter'))letter(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('letter').hidden)letter(false)});
const tau=Math.PI*2,rand=Math.random,sin=Math.sin,cos=Math.cos,cl=x=>Math.min(1,Math.max(0,x)),mod=(x,n)=>(x%n+n)%n;
const array=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const stars=array(110,()=>[rand(),rand(),rand(),rand()*6]);
const particles=array(1350,i=>[i/1350*tau,rand(),rand(),rand(),rand()]);
const wishes='新年快乐呀 早点休息 平安喜乐 想牵你的手 岁岁常欢愉 万事胜意 一起看日落 2027你好 别熬夜 好运连连 照顾好自己 很想你呀 万象更新 未来可期 前程似锦 期待下一次见面 要天天开心 梦想成真 所愿皆所得 记得吃早餐 爱你如初 多喜乐，长安宁 一起去看海 年年有今日 烟火向星辰 暴富暴美 我一直都在 新岁无忧 每天都想见你 保持好心情 你值得所有美好 想抱抱你 一起跨年啦 好好爱自己 要相信自己呀'.split(' ');
const palette=['#ffc4d9','#ffe0ac','#efc9ff','#ff9fc4','#fff0e4'];

function point(a,r=1){return [w/2+u*r*.36*sin(a)**3,h*.48-u*r*.0225*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2)]}
function spark(x,y,r,alpha,color='#ffe5cd'){
 g.globalAlpha=cl(alpha);g.fillStyle=color;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.15,y-r*.14);g.lineTo(x+r*.76,y);g.lineTo(x+r*.15,y+r*.14);g.lineTo(x,y+r);g.lineTo(x-r*.15,y+r*.14);g.lineTo(x-r*.76,y);g.lineTo(x-r*.15,y-r*.14);g.closePath();g.fill()
}
function night(time){
 for(let [x,y,k,a] of stars)spark(mod(x*w+dx*.1,w),mod(y*h+dy*.1-time*k*2,h),1+k**5*6,.46+.44*sin(time*1.7+a));
 for(let i=0;i<3;i++){
 let q=mod(time*.21+i*.35,1);if(q>.29)continue;
 let x=w*(.95-.22*i)-q*u*2.3,y=h*(.06+.13*i)+q*u*1.25;
 let l=g.createLinearGradient(x,y,x+90,y-49);l.addColorStop(0,'#fff3dd');l.addColorStop(1,'#e5ccff00');
 g.globalAlpha=sin(q/.29*Math.PI)*.8;g.strokeStyle=l;g.beginPath();g.moveTo(x,y);g.lineTo(x+90,y-49);g.stroke();spark(x,y,4,g.globalAlpha)
 }
}
function writing(t){
 let p=cl((t-1.8)/4.9),fade=cl((t-.87)*2)*cl((8.3-t)*1.5);
 g.save();g.globalAlpha=fade;
 let l=g.createRadialGradient(w*.46,h*.41,0,w*.46,h*.41,Math.hypot(w,h)*.65);
 ['#fffbee','#ffefe1','#f5ced0','#df98ae'].forEach((s,i)=>l.addColorStop(i/3,s));g.fillStyle=l;g.fillRect(0,0,w,h);
 g.strokeStyle='#c3837244';g.strokeRect(14,14,w-28,h-28);
 for(let i=0;i<4;i++){
 g.save();g.translate(i%2?w:0,i>1?h:0);g.scale(i%2?-1:1,i>1?-1:1);
 for(let j=1;j<13;j++){
 let x=j*9,y=65-j*4+16*sin(j*2);g.fillStyle='#fff8efbb';
 for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+6*cos(k*tau/5),y+6*sin(k*tau/5),4,5,k*tau/5,0,tau);g.fill()}
 g.fillStyle='#dc8296';g.fillRect(x-1,y-1,3,3)
 }g.restore()}
 for(let [x,y,k,a] of stars){g.fillStyle='#ea8fa55c';g.beginPath();g.ellipse(x*w+sin(t+a)*14,mod(y*h+t*22,h),k*4,k*1.6,a+t,0,tau);g.fill()}
 g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<230*p;i++){
 let [x,y]=point(Math.PI+tau*i/230,.9+sin(i*4)*.1),size=u*.019;
 if(i%8===0) continue;
 g.globalAlpha=fade*.36;g.fillStyle='#de567d';g.font=size+'px serif';g.fillText(wishes[i%wishes.length],x,y)
 }
 const placed=[];
 for(let i=0;i<230*p;i+=3){
 let [x,y]=point(Math.PI+tau*i/230,.93),word=wishes[(placed.length*11)%wishes.length],size=u*.032,width=size*word.length;
 if(placed.some(([a,b,l])=>Math.abs(x-a)<(width+l)/2+2&&Math.abs(y-b)<size*1.2))continue;
 placed.push([x,y,width]);g.globalAlpha=fade;g.fillStyle='#a22b54';g.font=size+'px serif';g.fillText(word,x,y)
 }
 if(p<1){
 let [x,y]=point(Math.PI+p*tau);g.translate(x,y);g.rotate(.44);g.scale(u/400,u/400);
 g.globalAlpha=fade;g.shadowColor='#fc6296';g.shadowBlur=13;g.fillStyle='#ed8caf';g.fillRect(-7,-87,14,67);g.fillStyle='#ffe7b4';g.beginPath();g.moveTo(-7,-20);g.lineTo(0,0);g.lineTo(7,-20);g.fill();g.fillStyle='#b52e69';g.fillRect(-1,-6,2,7);g.fillStyle='#fff';g.font='10px serif';g.fillText('♥',0,-34);g.fillRect(-7,-76,14,2)
 }g.restore()
}
// A row is a fraction of the full heart width. The first four rows
// have separate left and right lobes, divided by a shrinking gap.
const heartRows=[
 [.66,'别熬夜|新年快乐呀',.34],
 [.84,'照顾好自己 梦想成真|多喜乐，长安宁 年年有今日',.22],
 [.93,'所求皆如愿 早点休息|岁岁常欢愉 好运连连',.13],
 [.98,'新岁启封 未来可期 万象更新|前程似锦 天天开心',.07],
 [1,'2027你好 保持微笑呀 新年快乐 万事胜意 岁岁欢愉'],
 [1,'前程似锦 岁岁常欢愉 2027你好 暴富暴美 年年有今日'],
 [.98,'梦想成真 万事胜意 所求皆如愿 多喜乐，长安宁 别熬夜'],
 [.935,'要相信自己呀 保持好心情 新岁无忧 一起去看海 新年快乐呀'],
 [.89,'早点休息 岁岁有今朝 所行化坦途 万象更新 梦想成真'],
 [.80,'照顾好自己 一切都会变好的 好好爱自己 未来可期'],
 [.69,'2027你好 新岁启封 万事胜意 前程似锦'],
 [.585,'奔赴下一场山海 万象更新 平安喜乐'],
 [.465,'新年快乐呀 多喜乐，长安宁'],
 [.35,'岁岁常欢愉 梦想成真'],
 [.215,'2027你好'],
 [.135,'前程似锦']
];
const skyFont='px "PingFang SC","Microsoft YaHei",sans-serif';
function layoutHeart(){
 const slots=[];
 g.save();g.font='100'+skyFont;
 heartRows.forEach(([width,line,gap=0],row)=>{
  const groups=line.split('|'), span=(width-gap)/groups.length;
  groups.forEach((group,side)=>{
   const parts=group.split(' '), lengths=parts.map(s=>g.measureText(s).width/100);
   const space=.012, total=lengths.reduce((a,b)=>a+b,0);
   const size=Math.min(.046,(span-space*(parts.length-1))/total);
   const start=-width/2+side*(span+gap);
   let left=start+(span-size*total-space*(parts.length-1))/2;
   parts.forEach((text,i)=>{
    const length=lengths[i]*size;
    slots.push({text,x:left+length/2,y:(row-7.5)*.055,size});
    left+=length+space;
   });
  });
 });
 g.restore();
 // Keep each phrase bound to its own destination throughout the flight.
 for(let i=slots.length-1;i>0;i--){
  const j=Math.floor(rand()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]];
 }
 return slots;
}
const slots=layoutHeart();
g.font="100"+skyFont;
const cloud=array(540,i=>{
 const target=slots[i],layer=i%3,z=[.22,.58,1][layer];
 const text=target?target.text:wishes[(i*13)%wishes.length];
 return {target,layer,z,width:g.measureText(text).width/100,speed:.25+.82*z,a:rand(),b:rand(),color:palette[i%5],
  text};
});
function comet(x,y,tailX,tailY,color,alpha){
 if(alpha<=0)return;
 const trail=g.createLinearGradient(tailX,tailY,x,y);
 trail.addColorStop(0,color+'00');trail.addColorStop(1,color);
 g.globalAlpha=alpha*.84;g.strokeStyle=trail;g.lineWidth=1.3;
 g.beginPath();g.moveTo(tailX,tailY);g.lineTo(x,y);g.stroke();
 halo(x,y,11,color,alpha*.75);spark(x,y,4.9,alpha,'#fff9df');
}
// Distribute the phrases that fly into the heart across the entire field.
function fieldOrder(count){
 const order=Array.from({length:count},(_,i)=>i);
 for(let i=count-1;i>0;i--){
  const j=Math.floor(cloud[i].a*(i+1));[order[i],order[j]]=[order[j],order[i]];
 }
 return order;
}
let field=[];
function words(t,opacity=1){
 const elapsed=t-gatherAt, assembling=elapsed<gatherDuration;
 const phase=assembling?elapsed/gatherDuration:(elapsed-gatherDuration-holdDuration)/scatterDuration;
 const mix=assembling?ease(phase):1-ease(phase);
 const streak=Math.sin(Math.PI*cl(phase));
 const opening=ease((t-driftAt)/1.65), pulse=ease((t-heartAt)/2);
 const size=Math.min(w*.934,h*.85,810);
 const cols=Math.ceil(w/119)+1,rows=Math.ceil(h/53)+2;
 const count=Math.min(cloud.length,Math.max(slots.length,cols*rows));
 if(field.length!==count)field=fieldOrder(count);
 const fieldW=w+126,fieldH=h+68;
 const motionTime=t-driftAt-cl(elapsed/(heartAt-gatherAt))*(heartAt-gatherAt);
 g.save();g.textAlign='center';g.textBaseline='middle';
 if(mix>0){
  halo(w*.5,h*.48,size*.69,'#b93994',mix*.38);
  halo(w*.51,h*.43,size*.34,'#fa987d',mix*.16);
 }
 // Fade the farther phrase as two depth layers pass through each other.
 const near=[];
 for(let layer=2;layer>=0;layer--){
  for(let i=layer;i<count;i+=3){
   const {target,a,b,z,speed,text,color}=cloud[i];
   if(!target&&mix===1)continue;
   const cell=field[i],row=Math.floor(cell/cols);
   const fx=mod((cell%cols+.5+.37*(row%2)+.19*a)*fieldW/cols+dx*speed+
       sin(motionTime*.45+b*6)*9+motionTime*speed*5,fieldW)-63;
   const fy=mod((row+.38+.33*b)*fieldH/rows+dy*speed+
       cos(motionTime*.55+a*6)*7,fieldH)-34;
   const edge=cl((Math.hypot(fx-w/2,fy-h*.48)-u*.18)/(u*.25));
   let alpha=(.18+.79*z)*(1-pulse*(.99-.8*edge))*cl((h-fy-22)/80)*cl(fy/60);
   const half=Math.min(105,cloud[i].width*(11.4+z*7.3))*.5;
   for(let j=0;j<near.length&&alpha>.01;j++){
    const other=near[j],gapY=Math.abs(fy-other.y);
    if(gapY>=25)continue;
    const gapX=Math.abs(fx-other.x)-half-other.half;
    if(gapX<8)alpha*=ease(Math.max((gapY-12)/13,(gapX+3)/11));
   }
   if(alpha>.13)near.push({x:fx,y:fy,half});
   const [sx,sy]=point(i*2.4);
   let x=fx+(sx-fx)*(1-opening),y=fy+(sy-fy)*(1-opening);
   let font=11.4+z*7.3,brightness=alpha*(target?1-mix:cl(1-mix*3));
   if(target&&mix>0){
    const tx=w*.5+target.x*size,ty=h*.48+target.y*size;
    const bend=(b-.5)*size*.26;
    x=fx+(tx-fx)*mix+bend*streak;y=fy+(ty-fy)*mix+size*.08*streak*(a-.5);
    font+=(size*target.size-font)*mix;
    brightness+=mix*(.92+.08*sin(t*2+i));
    if(streak>.01){
     const dir=assembling?1:-1;
     comet(x,y,x-(tx-fx)*.18*dir,y-(ty-fy)*.18*dir,color,streak);
     brightness*=1-ease(streak*1.45);
    }
   }
   if(brightness<.01)continue;
   g.globalAlpha=opacity*opening*brightness;g.fillStyle=color;
   g.font=font+skyFont;
   g.fillText(text,x,y,Math.max(105,size*.34*mix));
  }
 }
 g.restore();
}
function heart(t,formation=1){
 let p=formation*cl((t-13)/2.6),beat=1+.032*sin(t*3),tilt=sin(t*.6)*.17+sin(dx/200)*.32;
 g.globalCompositeOperation='lighter';
 let glow=g.createRadialGradient(w/2,h*.48,0,w/2,h*.48,u*.48);
 glow.addColorStop(0,'#ec408222');glow.addColorStop(1,'#ff338800');
 g.globalAlpha=p;g.fillStyle=glow;g.fillRect(0,0,w,h);
 g.save();g.globalAlpha=p*p*.75;g.strokeStyle='#ff92b9';g.shadowColor='#ff548e';g.shadowBlur=10;
 g.beginPath();
 for(let j=0;j<=180;j++){
 let [x,y]=point(j*tau/180,.968*beat);g.lineTo(w/2+(x-w/2)*cos(tilt),y)
 }
 g.stroke();g.lineWidth=5;g.globalAlpha=p*p*.16;g.stroke();g.restore();
 for(let i=0;i<particles.length;i++){
 let [a,b,k,m,j]=particles[i],x,y;
 if(i<1070){
 let r=(.72+.28*(1-b**3)+.023*sin(t*2+j*13))*beat;
 [x,y]=point(a*1350/1070+.025*sin(t+m*15),r);
 x=w/2+(x-w/2)*cos(tilt)+(k-.5)*u*.26*sin(tilt);y+=sin(dy/150)*u*.09*(k-.5);
 }else{
 let angle=b*tau+t*.56;x=w/2+u*.48*cos(angle);y=h*.48+u*(.092*sin(angle)-.18*cos(angle)+.012*(j-.5))
 }
 let scale=1+3*(1-p)**3;x=w/2+(x-w/2)*scale;y=h*.48+(y-h*.48)*scale;
 g.globalAlpha=p*(.38+.31*sin(t*2+j*18)+.21*m);g.fillStyle=i>=1070?'#ffcf8e':k>.8?'#ffe7cc':'#ff73a5';
 let size=1+m*1.8;g.fillRect(x,y,size,size);g.globalAlpha*=.12;g.fillRect(x-2,y-2,size+4,size+4);g.globalAlpha/= .12;if(i%45===0)spark(x,y,5,g.globalAlpha)
 }g.globalCompositeOperation='source-over'
}
// All dimensions are in CSS pixels. The scene clock starts with the wax seal.
const paperAt=17, driftAt=25, gatherDuration=1.35, holdDuration=4, scatterDuration=1.2;
let swipes=0,gatherAt,heartAt,readyAt;
function scheduleHeart(start){
 gatherAt=start;
 heartAt=start+gatherDuration+holdDuration+scatterDuration;
 readyAt=Math.max(38,heartAt+3.6);
}
scheduleHeart(driftAt+12);
const fireworks=[
 // burst time, x and y as fractions, radius, primary and secondary colors
 [2.0,.50,.34,.39,'#ffaf61','#fff3b9'],
 [3.1,.19,.52,.31,'#ff709e','#ffccaa'],
 [3.55,.81,.30,.33,'#b594ff','#fff1de'],
 [4.48,.64,.63,.24,'#ffb181','#ffe0b4'],
 [5.2,.32,.30,.34,'#ffb263','#ffefaf'],
 [5.7,.68,.36,.29,'#ff82ab','#ffe7b1'],
 [6.22,.50,.48,.49,'#ffb850','#fff2a2'],
 [8.2,.15,.21,.22,'#f477ac','#ffb386'],
 [8.86,.87,.66,.26,'#ffc071','#fff9bd']
];
const spokes=array(156,i=>{
 const a=i*2.39996, speed=.25+Math.sqrt(rand())*.75;
 return [cos(a)*speed,sin(a)*speed,.9+rand()*1.52,rand()*tau];
});
let launches=[], finaleStart=null, returnStart=null, lettering;
const returnDuration=1650;
function ease(value){
 const x=cl(value);
 return x*x*(3-2*x);
}
function halo(x,y,r,color,alpha){
 if(r<1||alpha<=0)return;
 let gradient=g.createRadialGradient(x,y,0,x,y,r);
 gradient.addColorStop(0,color);gradient.addColorStop(1,color+'00');
 g.globalAlpha=cl(alpha);g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2);
}
function burst(t,[at,fx,fy,r,color,second],opacity=1){
 const age=t-at;
 if(age<-.95||age>2.5)return;
 const x=fx*w,y=fy*h,R=r*u;
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 if(age<0){
  for(let j=0;j<36;j++){
   const f=1-j/36,s=cl(1+age/.95-j*.008);
   const px=x+(w*.5-x)*.32*(1-s)+sin(s*8)*7*(1-s),py=y+(h-y)*(1-s)**1.6;
   if(!j){halo(px,py,20,color,.72*opacity);spark(px,py,6,opacity)}
   g.fillStyle=j%2?color:second;g.globalAlpha=f*opacity;g.fillRect(px-1+sin(j*9)*j*.09,py,2*f,3);
  }
 }else{
  halo(x,y,R*(.3+age*.6),color,opacity*.42*Math.exp(-age*2.55));
  halo(x,y,32,second,opacity*.85*cl(1-age*3));
  const reach=s=>R*(1-Math.exp(-s*2.42)),gravity=s=>u*.088*s*s;
  const A=reach(age),B=reach(Math.max(0,age-.08)),C=reach(Math.max(0,age-.21));
  const fall=gravity(age),prevFall=gravity(Math.max(0,age-.08)),trailFall=gravity(Math.max(0,age-.21));
  for(let i=0;i<spokes.length;i++){
   const [a,b,life,phase]=spokes[i];if(age>=life)continue;
   const vx=a*cos(at)-b*sin(at),vy=a*sin(at)+b*cos(at);
   const px=x+vx*A,py=y+vy*A+fall;
   const alpha=opacity*cl((life-age)*1.2)*(.77+.23*sin(phase+age*16));
   g.strokeStyle=i%3?color:second;
   g.globalAlpha=.3*alpha;g.lineWidth=1.3;g.beginPath();g.moveTo(x+vx*C,y+vy*C+trailFall);g.lineTo(px,py);g.stroke();
   g.globalAlpha=alpha;g.lineWidth=1;g.beginPath();g.moveTo(x+vx*B,y+vy*B+prevFall);g.lineTo(px,py);g.stroke();
   g.fillStyle='#fff3ce';g.fillRect(px-1,py-1,1.9,1.9);
   if(i%9===0)spark(px,py,3.7,alpha,second);
  }
 }
 g.restore();
}
function launch(x,y){
 const now=performance.now()/1000;
 const scheme=fireworks[Math.floor(rand()*fireworks.length)];
 launches.push([now+.68,cl(x/w),Math.max(.12,Math.min(.83,y/h)),.24+.18*rand(),scheme[4],scheme[5]]);
 if(launches.length>6)launches.shift();
}
function letteringPoints(){
 // Sample rendered glyphs once, so sparks can settle on actual strokes.
 const mask=document.createElement('canvas');mask.width=700;mask.height=134;
 const ctx=mask.getContext('2d');ctx.fillStyle='#ffda90';ctx.font='600 96px serif';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText('雪涵，新年快乐',350,67);
 const data=ctx.getImageData(0,0,700,134).data, dots=[];
 for(let y=0;y<134;y+=4)for(let x=0;x<700;x+=4)
 if(data[(y*700+x)*4+3]>90)dots.push([(x-350)/700,(y-67)/700,rand(),rand()]);
 return {dots,mask};
}
function gold(t){
 if(!lettering)lettering=letteringPoints();
 const {dots,mask}=lettering,S=Math.min(u*.9,630),cx=w*.5,cy=h*.48;
 const fade=cl((t-6.12)*1.5)*cl((11.5-t)*1.2);
 g.save();g.globalCompositeOperation='lighter';
 g.globalAlpha=cl((t-7.48)*1.35)*cl(10.82-t);
 g.fillStyle='#ffdd9c';g.textAlign='center';g.font='normal '+Math.min(26,S*.057)+'px Georgia';
 g.fillText('2   0   2   7',cx,cy-S*.175);
 g.shadowBlur=16;g.shadowColor='#ffae41';
 g.drawImage(mask,cx-S/2,cy-S*67/700,S,S*134/700);g.shadowBlur=0;
 for(const [a,b,k,j] of dots){
  let settle=1-cl((t-6.12-.52*k)/1.64),release=cl((t-10.12-.78*j)/2.26);
  let x=cx+S*a+settle**2*S*(j-.5)*1.55+release*S*.16*sin(k*25+release);
  let y=cy+S*b+settle**2*S*(k-.46)*1.2+release*release*S*(.18+.85*k);
  g.globalAlpha=(release?cl((1-release)*1.1):fade)*(.52+.46*sin(j*19+t*4));
  g.fillStyle=release>.15?'#fffaff':j>.35?'#ffc366':'#fffaca';
  let r=.9+k*1.14;g.fillRect(x,y,r,r);
 }
 g.restore();
}
function snowfall(t){
 g.save();
 const snow=cl((t-10.3)/2.3)*cl((20-t)/2);
 const blue=g.createLinearGradient(0,0,0,h);blue.addColorStop(0,'#0e255d');blue.addColorStop(1,'#adbbda');
 g.fillStyle=blue;g.globalAlpha=snow*.64;g.fillRect(0,0,w,h);
 const dissolve=cl((t-15.8)/2.25);
 g.globalAlpha=dissolve*dissolve;g.fillStyle='#fff1e2';g.fillRect(0,0,w,h);
 for(let i=0;i<210;i++){
  const [a,b,k,m,j]=particles[i],r=1+3.5*k**4;
  const x=b*w+sin(a*12+t*.6)*22+(t-13)*6,y=mod(m*(h+30)+(t-11)*(24+58*k),h+30)-15;
  g.globalAlpha=(.35+j*.64)*snow;g.fillStyle='#fffafe';
  if(i%13){g.beginPath();g.arc(x,y,r*.72,0,tau);g.fill()}
  else{
   g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();
   for(let n=0;n<6;n++){
    let angle=n*tau/6+t*.45+j*6,L=5+6*k,ex=cos(angle)*L,ey=sin(angle)*L;
    g.moveTo(x,y);g.lineTo(x+ex,y+ey);
    for(let sign of [-1,1]){g.moveTo(x+.56*ex,y+.56*ey);g.lineTo(x+ex*.76+sign*.23*ey,y+ey*.76-sign*.23*ex)}
   }g.stroke()
  }
 }
 g.globalAlpha=cl(t-12.5)*cl(16.85-t);
 g.fillStyle='#fff8ec';g.font=Math.min(32,u*.064)+'px serif';g.textAlign='center';g.textBaseline='middle';
 g.shadowBlur=15;g.shadowColor='#233462';g.fillText('你看，下雪了。',w*.5,h*.47);
 g.restore();
}

function controls(t,final){
 const closed=$('letter').hidden, ready=t>=readyAt&&!final&&closed;
 $('intro').hidden=t>1.5;
 $('finale').hidden=!closed||!final;
 for(let id of ['heart','read','again'])$(id).hidden=!ready;
 const message=final?'轻点夜空，放一朵烟花':t>26.6&&t<gatherAt?'轻轻滑动，看看星空里的祝福':'';
 $('hint').hidden=!closed||!message;
 if($('hint').textContent!==message)$('hint').textContent=message;
}
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(2,(now-last)/16.67);if(dt<.91)return;last=now;
 let t=t0===null?-1:(now-t0)/1000;
 if(t>=gatherAt&&t<heartAt){vx=vy=0;finger=null}
 if(!finger){
  const decay=Math.exp(-dt/9);
  dx+=vx*9*(1-decay);dy+=vy*9*(1-decay);vx*=decay;vy*=decay;
 }
 const returning=returnStart!==null;
 const progress=returning?cl((now-returnStart)/returnDuration):0;
 if(progress===1){
  returnStart=null;finaleStart=null;launches=[];
  document.body.classList.remove('returning');
 }
 const final=finaleStart!==null;
 controls(t,final);
 if(progress===1)$('read').focus({preventScroll:true});
 if(!$('letter').hidden)return;
 g.globalAlpha=1;g.clearRect(0,0,w,h);night(now/1000);
 const dim=final||t>=1;
 if(dim!==$('sky').classList.contains('dim')){
  $('sky').classList.toggle('dim',dim);
  $('sky').style.filter=dim?'brightness(.54) saturate(1.3)':'';
 }
 if(final){
  const seconds=now/1000;
  launches=launches.filter(item=>seconds-item[0]<2.55);
  const opacity=1-ease(progress/.82);
  if(opacity>0)for(const item of launches)burst(seconds,item,opacity);
  if(!returning)return;
 }
 if(t<0)return;
 if(t<1.9)for(let [a,b,k] of particles.slice(0,165)){let r=t*u*b*.55;spark(w*.5+cos(a)*r,h*.51+sin(a)*r-u*t*.13,2+4*k,1-t/1.9)}
 if(t<11.5)for(const item of fireworks)burst(t,item);
 if(t>6.12&&t<13.25)gold(t);
 if(t>10.3&&t<18.5)snowfall(t);
 if(t>paperAt&&t<26)writing(.87+(t-paperAt)*(8.3-.87)/9);
 if(t>driftAt)words(t,returning?ease(progress/.78):1);
 if(t>heartAt)heart(13+(t-heartAt)*.75,returning?ease((progress-.14)/.86):1);
}
requestAnimationFrame(frame);
addEventListener('pointerdown',e=>{
 if(t0===null||!$('letter').hidden||!e.isPrimary||e.target.closest('button:not(#heart)'))return;
 if(returnStart!==null)return;
 if(finaleStart!==null){launch(e.clientX,e.clientY);return}
 const t=(performance.now()-t0)/1000;
 if(t<driftAt||(t>=gatherAt&&t<heartAt))return;
 finger={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,
  time:e.timeStamp,d:0,heart:e.target===$('heart')};
 vx=vy=0;
});
addEventListener('pointermove',e=>{
 if(!finger||finger.id!==e.pointerId)return;
 const mx=e.clientX-finger.x,my=e.clientY-finger.y;
 const dt=Math.max(5,e.timeStamp-finger.time);
 const weight=1-Math.exp(-dt/26);
 vx+=(mx*16.67/dt-vx)*weight;vy+=(my*16.67/dt-vy)*weight;
 dx+=mx;dy+=my;finger.d+=Math.hypot(mx,my);
 finger.x=e.clientX;finger.y=e.clientY;finger.time=e.timeStamp;
});
addEventListener('pointerup',e=>{
 if(!finger||finger.id!==e.pointerId)return;
 const drag=finger;finger=null;
 const coast=Math.exp(-Math.max(0,e.timeStamp-drag.time-18)/42);
 const factor=coast*Math.min(1,18/Math.max(.01,Math.hypot(vx,vy)));
 vx*=factor;vy*=factor;
 if(drag.heart&&drag.d<9){letter(true);return}
 const t=(performance.now()-t0)/1000;
 if(t<gatherAt&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>=Math.min(42,u*.1)){
  if(++swipes===3)scheduleHeart(Math.min(gatherAt,Math.max(driftAt+1.7,t+.2)));
 }
});
addEventListener('pointercancel',()=>{finger=null;vx=vy=0});
$('heart').onclick=e=>{if(e.detail===0)letter(true)};
