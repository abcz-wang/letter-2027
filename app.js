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
const cloud=array(360,i=>[rand(),rand(),rand(),wishes[(i*13)%wishes.length],palette[i%5]]);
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
function words(t,opacity=1){
 let cols=Math.ceil(w/124)+2,rows=Math.ceil(h/60)+3,n=Math.min(cloud.length,cols*rows),q=cl((t-7.7)/1.6),pulse=cl((t-13)/2);
 g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<n;i++){
 let [a,b,z,s,color]=cloud[i],speed=.4+.7*cloud[Math.floor(i/cols)][2];
 let x=mod((i%cols+.12*a+.5*(Math.floor(i/cols)%2))*124+dx*speed+sin(t*.32+b*6)*12+(t-8)*speed*4,cols*124)-124;
 let y=mod((Math.floor(i/cols)+.35*b)*60+dy*.8+cos(t*.33+a*6)*9,rows*60)-60;
 let [sx,sy]=point(i*2.4);x+=(sx-x)*(1-q)**2;y+=(sy-y)*(1-q)**2;
 let edge=cl((Math.hypot(x-w/2,y-h*.48)-u*.18)/(u*.25));
 g.globalAlpha=opacity*(.25+.73*z)*q*(1-pulse*(.99-.8*edge))*cl((h-y-20)/90)*cl(y/50);
 g.fillStyle=color;g.font=(12+z*7)+'px serif';g.fillText(s,x,y,116)
 }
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
const paperAt=17, driftAt=25, heartAt=34, readyAt=38;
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
 const message=final?'轻点夜空，放一朵烟花':t>26.6&&t<33.8?'轻轻滑动，看看星空里的祝福':'';
 $('hint').hidden=!closed||!message;
 if($('hint').textContent!==message)$('hint').textContent=message;
}
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(2,(now-last)/16.67);if(dt<.91)return;last=now;
 let t=t0===null?-1:(now-t0)/1000;
 if(!finger){dx+=vx*dt;dy+=vy*dt;vx*=.944**dt;vy*=.944**dt}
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
 if(t>driftAt)words(7.7+(t-driftAt)*5.3/(heartAt-driftAt),returning?ease(progress/.78):1);
 if(t>heartAt)heart(13+(t-heartAt)*.75,returning?ease((progress-.14)/.86):1);
}
requestAnimationFrame(frame);
addEventListener('pointerdown',e=>{
 if(t0===null||!$('letter').hidden||!e.isPrimary||e.target.closest('button:not(#heart)'))return;
 if(returnStart!==null)return;
 if(finaleStart!==null){launch(e.clientX,e.clientY);return}
 if(performance.now()-t0<driftAt*1000)return;
 finger={id:e.pointerId,x:e.clientX,y:e.clientY,d:0,heart:e.target===$('heart')};vx=vy=0
});
addEventListener('pointermove',e=>{
 if(!finger||finger.id!==e.pointerId)return;
 vx=e.clientX-finger.x;vy=e.clientY-finger.y;dx+=vx;dy+=vy;finger.d+=Math.hypot(vx,vy);finger.x=e.clientX;finger.y=e.clientY
});
addEventListener('pointerup',e=>{if(finger&&finger.id===e.pointerId){if(finger.heart&&finger.d<9)letter(true);finger=null}});
addEventListener('pointercancel',()=>finger=null);
$('heart').onclick=e=>{if(e.detail===0)letter(true)};
