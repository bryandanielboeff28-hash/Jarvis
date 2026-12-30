(function(){
window.jvLeve=innerWidth<700;window.jvMenu=false;
setInterval(function(){window.jvMenu=[].some.call(document.querySelectorAll('.side-menu'),function(m){var r=m.getBoundingClientRect();return r.width&&getComputedStyle(m).visibility!=='hidden'&&r.right>20&&r.left<innerWidth-20});['fx','fx2'].forEach(function(i){var e=document.getElementById(i);if(e)e.style.visibility=window.jvMenu&&performance.now()>2600?'hidden':''})},200);
var s=document.createElement('style');
s.textContent='#fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;opacity:.6}'+
'button{transition:box-shadow .2s,filter .2s;box-shadow:0 0 8px #00e5ff55,inset 0 0 8px #00e5ff22}button:hover{filter:brightness(1.4);box-shadow:0 0 22px #00e5ffcc,inset 0 0 14px #00e5ff55}'+
'input,textarea,select{border-color:#00e5ff!important;box-shadow:0 0 10px #00e5ff44}h1,h2,h3{text-shadow:0 0 12px #00e5ff}';
document.head.appendChild(s);
var c=document.createElement('canvas');c.id='fx';document.body.appendChild(c);
var x=c.getContext('2d'),W,H,P=[],T=0,last=0,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mx=.5,my=.5;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight});
function size(){var k=(window.jvLeve?1:Math.min(1.5,devicePixelRatio||1));W=innerWidth;H=innerHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0);P=[];for(var i=0;i<Math.min(window.jvLeve?18:80,W/16);i++)P.push([Math.random()*W,Math.random()*H,Math.random()-.5,Math.random()-.5])}
addEventListener('resize',size);size();
function arc(cx,cy,r,a,len,w,col){x.beginPath();x.arc(cx,cy,r,a,a+len);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
function reactor(cx,cy,R){
 for(var i=0;i<6;i++){var r=R*(1-i*.14),a=T*(i%2?-1:1)*(.3+i*.12);
  for(var k=0;k<3;k++)arc(cx,cy,r,a+k*2.094,1.3-i*.1,i%3?1:3,'rgba(0,229,255,'+(.45-i*.04)+')')}
 for(var j=0;j<60;j++){var an=j*Math.PI/30+T*.1,l=j%5?4:10;x.beginPath();x.moveTo(cx+Math.cos(an)*R*1.08,cy+Math.sin(an)*R*1.08);x.lineTo(cx+Math.cos(an)*(R*1.08+l),cy+Math.sin(an)*(R*1.08+l));x.lineWidth=1;x.strokeStyle='#00e5ff66';x.stroke()}}
function draw(t){
 if(!calm)requestAnimationFrame(draw);
 if(t-last<(window.jvLeve?50:33)||document.hidden||window.jvMenu)return;last=t;T=t/1000;x.clearRect(0,0,W,H);
 x.strokeStyle='#00e5ff0d';x.lineWidth=1;x.beginPath();
 for(var g=0;g<W;g+=48){x.moveTo(g,0);x.lineTo(g,H)}for(var h=(T*12)%48;h<H;h+=48){x.moveTo(0,h);x.lineTo(W,h)}x.stroke();
 P.forEach(function(p,i){p[0]=(p[0]+p[2]+W)%W;p[1]=(p[1]+p[3]+H)%H;x.fillStyle='#7df9ffaa';x.fillRect(p[0],p[1],2,2);
  for(var j=i+1;j<P.length;j++){var q=P[j],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<110){x.strokeStyle='rgba(0,229,255,'+(1-d/110)*.22+')';x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}}});
 [[.2,.25,'0,120,255'],[.8,.7,'150,60,255'],[.55,.9,'0,229,200']].forEach(function(a,i){var ax=W*a[0]+Math.sin(T*.3+i*2)*W*.12,ay=H*a[1]+Math.cos(T*.23+i)*H*.1,q=Math.max(W,H)*.35,gd=x.createRadialGradient(ax,ay,0,ax,ay,q);gd.addColorStop(0,'rgba('+a[2]+',.16)');gd.addColorStop(1,'rgba('+a[2]+',0)');x.fillStyle=gd;x.fillRect(0,0,W,H)});
 var R=Math.min(W,H)*.22;reactor(W,0,R);reactor(0,H,R*.8);
 var y=(T*140)%(H+200)-100,gr=x.createLinearGradient(0,y-60,0,y);gr.addColorStop(0,'#00e5ff00');gr.addColorStop(1,'#00e5ff22');x.fillStyle=gr;x.fillRect(0,y-60,W,60);
 x.strokeStyle='#00e5ffaa';x.lineWidth=2;[[8,8,1,1],[W-8,8,-1,1],[8,H-8,1,-1],[W-8,H-8,-1,-1]].forEach(function(k){x.beginPath();x.moveTo(k[0]+40*k[2],k[1]);x.lineTo(k[0],k[1]);x.lineTo(k[0],k[1]+40*k[3]);x.stroke()});
 x.fillStyle='#7df9ff99';x.font='11px monospace';if(W>700)x.fillText('J.A.R.V.I.S // ONLINE  '+new Date().toLocaleTimeString('pt-BR'),56,20);
 document.querySelectorAll('.side-menu').forEach(function(m){var r=m.getBoundingClientRect(),cs=getComputedStyle(m);if(r.width&&cs.visibility!=='hidden'&&r.right>0&&r.left<W)x.clearRect(r.left,r.top,r.width,r.height)});
 var bx=document.querySelector('div.box');if(bx){var q=bx.getBoundingClientRect();if(q.height){x.clearRect(q.left-4,q.top-4,q.width+8,H-q.top+4)}}}
requestAnimationFrame(draw);
var ondas=[];addEventListener('pointerdown',function(e){ondas.push([e.clientX,e.clientY,performance.now()])});
var c2=document.createElement('canvas');c2.id='fx2';c2.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483001';document.body.appendChild(c2);
var y=c2.getContext('2d'),ini=performance.now();
var ult=0;(function hud(t){requestAnimationFrame(hud);if(document.hidden||t-ult<(window.jvLeve?50:33)||(window.jvMenu&&t-ini>2300))return;ult=t;var k=(window.jvLeve?1:Math.min(2,devicePixelRatio||1)),W=innerWidth,H=innerHeight;if(c2.width!==Math.round(W*k)||c2.height!==Math.round(H*k)){c2.width=W*k;c2.height=H*k}y.setTransform(k,0,0,k,0,0);y.clearRect(0,0,W,H);
ondas=ondas.filter(function(o){var p=(t-o[2])/600;if(p>1)return false;[1,.6].forEach(function(m){y.beginPath();y.arc(o[0],o[1],Math.max(0,p*90*m),0,7);y.strokeStyle='rgba(255,190,60,'+(1-p)+')';y.lineWidth=2;y.stroke()});return true});
var coberto=[[W-100,H*.5],[100,H*.4]].some(function(p){var e=document.elementFromPoint(p[0],p[1]);while(e&&e!==document.body&&e!==document.documentElement){var cs=getComputedStyle(e);if(cs.position==='fixed'||e.tagName==='BUTTON')return true;e=e.parentElement}return false});if(W>1100&&!coberto){y.font='11px monospace';['NÚCLEO','MEMÓRIA','REDE','VOZ','SENSORES'].forEach(function(n,i){var py=H*.3+i*34,v=.55+.4*Math.abs(Math.sin(t/900+i*1.7));y.fillStyle='#7df9ffaa';y.fillText(n,24,py);for(var k=0;k<20;k++){y.fillStyle=k<v*20?(k>16?'#ffbe3ccc':'#00e5ffaa'):'#00e5ff22';y.fillRect(24+k*8,py+6,5,8)}});
for(var b=0;b<28;b++){var a=8+Math.abs(Math.sin(t/220+b*.7)*Math.cos(t/410+b))*70;y.fillStyle='#00e5ff88';y.fillRect(W-200+b*6,H*.5-a/2,3,a)}}
var d=(t-ini)/2200;if(d<1&&!calm){y.fillStyle='rgba(0,6,16,'+(d<.8?.96:(1-d)*4.8)+')';y.fillRect(0,0,W,H);y.textAlign='center';y.fillStyle='#7df9ff';y.font='bold 28px monospace';y.fillText('INICIANDO J.A.R.V.I.S',W/2,H/2-20);y.fillRect(W/2-140,H/2,280*Math.min(1,d*1.25),4);y.textAlign='left'}})(ini);
})();
