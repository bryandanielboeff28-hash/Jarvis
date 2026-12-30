(function(){
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Exo+2:wght@400;500;600&display=swap';document.head.appendChild(l);
var s=document.createElement('style');
s.textContent="html body .card,html body .tile{border-radius:18px!important;border:1px solid rgba(var(--rgb,0,229,255),.3)!important;background-image:linear-gradient(160deg,#ffffff12,#ffffff02);box-shadow:0 10px 28px #0006,inset 0 1px 0 #ffffff14;transition:transform .18s,box-shadow .18s}"+
"html body .tile:hover{transform:translateY(-4px);box-shadow:0 14px 34px #0008,0 0 22px rgba(var(--rgb,0,229,255),.45)}html body .tile .ib{font-size:30px;filter:drop-shadow(0 0 8px rgba(var(--rgb,0,229,255),.8))}"+
"html body .chip{border-radius:999px!important;border:1px solid rgba(var(--rgb,0,229,255),.45)!important;background:linear-gradient(135deg,rgba(var(--rgb,0,229,255),.2),#ffffff05)!important}"+
"html body button[id^=m]:not(#mic):not(#more){border-radius:14px!important;margin-top:4px;border:1px solid rgba(var(--rgb,0,229,255),.22)!important;background-image:linear-gradient(90deg,rgba(var(--rgb,0,229,255),.14),transparent)!important}html body button[id^=m]:not(#mic):not(#more):hover{transform:translateX(5px);border-color:rgb(var(--rgb,0,229,255))!important}"+
"html body input:not([type=checkbox]):not([type=radio]):not([type=range]),html body select,html body textarea:not(#in){border-radius:12px!important;border:1px solid rgba(var(--rgb,0,229,255),.4)!important}html body input:focus,html body select:focus{box-shadow:0 0 0 3px rgba(var(--rgb,0,229,255),.3)!important}"+
"html body input[type=checkbox],html body input[type=range]{accent-color:rgb(var(--rgb,0,229,255))}html body h2,html body h3{letter-spacing:.06em}"+
"html body #tgrid .trow{gap:12px}html body #tgrid .tg{background:linear-gradient(90deg,rgb(var(--rgb,0,229,255)),transparent) bottom/100% 1px no-repeat;padding-bottom:6px}"+
"html body #tgrid .sw{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:18px;border:1px solid rgba(var(--rgb,0,229,255),.3);background:linear-gradient(160deg,#ffffff12,#ffffff03);backdrop-filter:blur(8px)}"+
"html body #tgrid .sw i{width:46px;height:46px;border-radius:50%;box-shadow:inset 0 -8px 14px #0007,inset 0 6px 10px #fff6,0 6px 16px #0008}"+
"html body #tgrid .sw.on{border:2px solid rgb(var(--rgb,0,229,255));box-shadow:0 0 24px rgba(var(--rgb,0,229,255),.55)}html body #tgrid .sw.on i{outline:2px solid #fff;outline-offset:3px}"+
"@property --g{syntax:'<angle>';inherits:false;initial-value:0deg}@keyframes gira{to{--g:360deg}}@keyframes brilho{to{background-position:200% 0}}@keyframes entra{from{opacity:0;transform:translateY(14px) scale(.97)}}"+
"html body header.topbar.topbar .tb-brand h1{font-family:Orbitron,sans-serif!important;letter-spacing:.35em;background:linear-gradient(90deg,#7df9ff,#fff,#ffcf6b,#fff,#7df9ff);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;text-shadow:none;filter:drop-shadow(0 0 10px #00e5ffaa);animation:brilho 5s linear infinite}"+
"#chat .msg{animation:entra .4s ease-out}"+
"#chat .msg-a .m{background:linear-gradient(145deg,#062a40e6,#03121fe6)!important;border:1px solid #00e5ff55!important;border-left:3px solid #00e5ff!important;border-radius:6px 20px 20px 20px!important;box-shadow:0 8px 30px #0008,0 0 18px #00e5ff22,inset 0 1px 0 #ffffff14;backdrop-filter:blur(10px);line-height:1.65}"+
"#chat .msg-u .m{background:linear-gradient(135deg,#0089b8,#2449c9)!important;border:1px solid #9ff6ff66!important;border-radius:20px 6px 20px 20px!important;box-shadow:0 8px 26px #0060ff55,inset 0 1px 0 #ffffff33;color:#fff!important}"+
"html body div.box.box.box{border:1.5px solid transparent!important;background:linear-gradient(#04121fee,#04121fee) padding-box,conic-gradient(from var(--g),#00e5ff,#2b6cff55,#ffcf6b,#2b6cff55,#00e5ff) border-box!important;animation:gira 6s linear infinite;box-shadow:0 0 34px #00b7ff44!important}"+
"@media (prefers-reduced-motion:reduce){header.topbar h1,.box,#chat .msg{animation:none}}"+
"body,button,textarea,input{font-family:'Exo 2',system-ui,sans-serif}"+
"#fx{opacity:.85}#chat .msg-a .m{text-shadow:0 1px 3px #000c}"+
"button{box-shadow:0 0 6px #00e5ff22;transition:transform .18s,box-shadow .18s,filter .18s}button:hover{transform:translateY(-2px);box-shadow:0 6px 18px #00e5ff55}"+
"#in{box-shadow:none!important}"+
"#send{background:linear-gradient(135deg,#00e5ff,#2b6cff)!important;color:#fff!important;opacity:1!important;box-shadow:0 0 18px #00b7ff88}"+
"::selection{background:#00e5ff;color:#021422}::-webkit-scrollbar{width:8px}::-webkit-scrollbar-thumb{background:linear-gradient(#00e5ff,#2b6cff);border-radius:8px}";
document.head.appendChild(s);
setInterval(function(){var v=getComputedStyle(document.body).getPropertyValue('--rgb').split(',').map(Number);if(v.length<3||v.some(isNaN))return;
var r=v[0]/255,g=v[1]/255,b=v[2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,h=!d?0:M===r?60*((g-b)/d%6):M===g?60*((b-r)/d+2):60*((r-g)/d+4);
var f=d<.1?'grayscale(1)':'hue-rotate('+Math.round(h-186)+'deg)';['fx','fx2'].forEach(function(i){var e=document.getElementById(i);if(e)e.style.filter=f})},700);
})();
