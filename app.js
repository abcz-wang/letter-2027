const $=id=>document.getElementById(id), c=$('art'),g=c.getContext('2d'),song=$('song');
document.querySelectorAll('.name')[1].textContent=document.querySelector('.name').textContent;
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
$('intro').onclick=()=>{if(t0!==null)return;t0=performance.now();$('intro').classList.add('open');if(!muted)play()};
$('again').onclick=()=>{t0=null;dx=dy=vx=vy=0;$('sky').style.filter='';$('intro').hidden=false;$('intro').classList.remove('open');$('start').focus()};
function letter(show){$('letter').hidden=!show;if(show){$('letter').firstElementChild.scrollTop=0;$('close').focus({preventScroll:true})}else $('read').focus()}
$('read').onclick=()=>letter(true);$('close').onclick=()=>letter(false);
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
function words(t){
 let cols=Math.ceil(w/124)+2,rows=Math.ceil(h/60)+3,n=Math.min(cloud.length,cols*rows),q=cl((t-7.7)/1.6),pulse=cl((t-13)/2);
 g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<n;i++){
 let [a,b,z,s,color]=cloud[i],speed=.4+.7*cloud[Math.floor(i/cols)][2];
 let x=mod((i%cols+.12*a+.5*(Math.floor(i/cols)%2))*124+dx*speed+sin(t*.32+b*6)*12+(t-8)*speed*4,cols*124)-124;
 let y=mod((Math.floor(i/cols)+.35*b)*60+dy*.8+cos(t*.33+a*6)*9,rows*60)-60;
 let [sx,sy]=point(i*2.4);x+=(sx-x)*(1-q)**2;y+=(sy-y)*(1-q)**2;
 let edge=cl((Math.hypot(x-w/2,y-h*.48)-u*.18)/(u*.25));
 g.globalAlpha=(.25+.73*z)*q*(1-pulse*(.99-.8*edge))*cl((h-y-20)/90)*cl(y/50);
 g.fillStyle=color;g.font=(12+z*7)+'px serif';g.fillText(s,x,y,116)
 }
}
function heart(t){
 let p=cl((t-13)/2.6),beat=1+.032*sin(t*3),tilt=sin(t*.6)*.17+sin(dx/200)*.32;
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
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(2,(now-last)/16.67);if(dt<.91)return;last=now;
 let t=t0===null?-1:(now-t0)/1000;
 if(!finger){dx+=vx*dt;dy+=vy*dt;vx*=.944**dt;vy*=.944**dt}
 g.clearRect(0,0,w,h);night(now/1000);
 if(t>0&&t<1.9)for(let [a,b,k] of particles.slice(0,165)){let r=t*u*b*.55;spark(w*.5+cos(a)*r,h*.51+sin(a)*r-u*t*.13,2+4*k,1-t/1.9)}
 if(t>.86&&t<8.3)writing(t);
 if(t>6.8&&$('sky').style.filter==='')$('sky').style.filter='brightness(.54) saturate(1.3)';
 if(t>7.7)words(t);if(t>13)heart(t);
 $('intro').hidden=t>1.5;$('hint').hidden=t<9||t>14;
 for(let id of ['heart','read','again'])$(id).hidden=t<15.4||!$('letter').hidden
}
requestAnimationFrame(frame);
addEventListener('pointerdown',e=>{
 if(t0===null||performance.now()-t0<7700||!$('letter').hidden||!e.isPrimary||e.target.closest('button:not(#heart)'))return;
 finger={id:e.pointerId,x:e.clientX,y:e.clientY,d:0,heart:e.target===$('heart')};vx=vy=0
});
addEventListener('pointermove',e=>{
 if(!finger||finger.id!==e.pointerId)return;
 vx=e.clientX-finger.x;vy=e.clientY-finger.y;dx+=vx;dy+=vy;finger.d+=Math.hypot(vx,vy);finger.x=e.clientX;finger.y=e.clientY
});
addEventListener('pointerup',e=>{if(finger&&finger.id===e.pointerId){if(finger.heart&&finger.d<9)letter(true);finger=null}});
addEventListener('pointercancel',()=>finger=null);
$('heart').onclick=e=>{if(e.detail===0)letter(true)};
