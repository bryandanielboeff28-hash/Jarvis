(function(){
var r=document.getElementById('reactor');if(!r)return;
var st=document.createElement('style');
st.textContent="html body *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html body div.side-menu{background:linear-gradient(180deg,#06182b,#020a14)!important}"+
"html body :is(#leftmenu,#menu) .mb button.btn.btn.btn{position:relative;min-height:54px;margin:5px 0!important;padding:12px 40px 12px 18px!important;border-radius:16px!important;border:1px solid rgba(var(--rgb,0,229,255),.45)!important;background:linear-gradient(90deg,rgb(var(--rgb,0,229,255)) 0 4px,transparent 4px),linear-gradient(135deg,rgba(var(--rgb,0,229,255),.3),rgba(var(--rgb,0,229,255),.06) 55%,#ffffff0a)!important;color:#fff!important;font-weight:600;letter-spacing:.02em;box-shadow:0 6px 16px #0008,inset 0 1px 0 #ffffff26!important;transition:transform .12s!important}"+
"html body :is(#leftmenu,#menu) .mb button.btn.btn:active{transform:scale(.97)!important}"+
"html body header.topbar button#more.topbar-x,html body #leftmore,html body #more{width:46px!important;height:46px!important;min-width:46px;padding:0!important;border-radius:50%!important;border:2px solid transparent!important;font-size:0!important;color:transparent!important;"+
"background:radial-gradient(circle at 50% 35%,rgba(var(--rgb,0,229,255),.35),#04121f 70%) padding-box,conic-gradient(from 45deg,rgb(var(--rgb,0,229,255)),#ffffff22,#ffcf6b,#ffffff22,rgb(var(--rgb,0,229,255))) border-box!important;box-shadow:0 0 16px rgba(var(--rgb,0,229,255),.55),inset 0 0 10px rgba(var(--rgb,0,229,255),.35)!important}"+
"html body #leftmore>*,html body #more>*{display:none!important}"+
"html body #leftmore::after,html body #more::after{content:''!important;display:block!important;position:absolute;left:50%;top:50%;width:20px;height:2.5px;margin:-1px 0 0 -10px;border-radius:3px;background:#fff;box-shadow:0 -7px 0 #fff,0 7px 0 #fff,0 0 8px rgb(var(--rgb,0,229,255))}"+
"html body #leftmore:active,html body #more:active{transform:scale(.9)!important}"+
"html body div.box.box.box{background:linear-gradient(#04121f,#04121f) padding-box,linear-gradient(135deg,rgb(var(--rgb,0,229,255)),rgba(var(--rgb,0,229,255),.25)) border-box!important;animation:none!important}"+
"html body div.box #fast,html body div.box #think,html body div.box #webb,html body div.box #attach,html body div.box #mic,html body div.box #send{height:40px!important;min-height:40px!important;box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;transform:none!important;margin-top:0!important;flex:0 0 auto}"+
"html body div.box #attach,html body div.box #mic,html body div.box #send{width:40px!important;min-width:40px!important;padding:0!important;border-radius:50%!important}"+
"html body div.box #fast,html body div.box #think,html body div.box #webb{border-radius:999px!important}"+
"@media(max-width:600px){html body div.box #fast,html body div.box #think,html body div.box #webb{font-size:11px!important;padding-left:3px!important;padding-right:3px!important;min-width:0!important;white-space:nowrap}html body div.box #attach,html body div.box #mic,html body div.box #send{width:40px!important;min-width:40px!important}}"+
"html body .tb-brand #reactor{width:46px!important;height:46px!important;min-width:46px;border:0!important;background:none!important;box-shadow:none!important;animation:none!important;position:relative;display:inline-block;margin-right:6px;vertical-align:middle}#reactor::before,#reactor::after{display:none!important}"+
"html body #send{background:linear-gradient(135deg,rgb(var(--rgb,0,229,255)),rgba(var(--rgb,0,229,255),.55))!important;box-shadow:0 0 18px rgba(var(--rgb,0,229,255),.6)!important}";
document.head.appendChild(st);r.textContent='';
var c=document.createElement('canvas'),k=Math.min(3,devicePixelRatio||1);c.width=c.height=46*k;c.style.cssText='position:absolute;inset:0;width:46px;height:46px';r.appendChild(c);
var x=c.getContext('2d');x.scale(k,k);
var ult=0;(function d(t){requestAnimationFrame(d);if(document.hidden||window.jvMenu||t-ult<50)return;ult=t;var T=t/1000,cor=getComputedStyle(document.body).getPropertyValue('--rgb').trim()||'0,229,255';x.clearRect(0,0,46,46);
var g=x.createRadialGradient(23,23,0,23,23,14);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba('+cor+',.7)');g.addColorStop(1,'rgba('+cor+',0)');x.fillStyle=g;x.fillRect(0,0,46,46);
for(var n=0;n<90;n++){var y=1-2*(n+.5)/90,q=Math.sqrt(1-y*y),a=n*2.39996+T*.9,z=Math.sin(a)*q;x.fillStyle='rgba('+cor+','+(.25+(z+1)*.37)+')';var s=.8+(z+1)*.5;x.fillRect(23+Math.cos(a)*q*16,23+y*16,s,s)}
[0,1,2].forEach(function(i){x.save();x.translate(23,23);x.rotate(i*1.05+T*.25);x.beginPath();x.ellipse(0,0,21,7,0,0,7);x.strokeStyle='rgba('+cor+',.6)';x.lineWidth=1;x.stroke();var e=T*(1.6+i*.4)+i*2;x.fillStyle='#fff';x.beginPath();x.arc(Math.cos(e)*21,Math.sin(e)*7,1.6,0,7);x.fill();x.restore()})})(0);
})();
