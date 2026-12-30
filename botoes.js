(function(){
var P='html body :is(#leftmenu,#menu) .mb button.btn.btn.btn',C='var(--rgb,0,229,255)';
var s=document.createElement('style');
s.textContent='@keyframes jvluz{0%{transform:translateX(-120%)}100%{transform:translateX(330%)}}'+
P+'{display:flex!important;align-items:center;gap:14px;min-height:62px;padding:9px 40px 9px 10px!important;border-radius:20px!important;border:1.5px solid transparent!important;text-align:left;'+
'position:relative;background:linear-gradient(120deg,rgba('+C+',.28),#06182b 55%,#0a1030) padding-box,linear-gradient(120deg,rgb('+C+'),rgba('+C+',.15) 40%,#ffcf6b99 75%,rgb('+C+')) border-box!important;box-shadow:none!important}'+
P+'.jvb{overflow:hidden}'+
P+'.jvb::before{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(105deg,transparent,#ffffff2e,transparent);transform:translateX(-120%);animation:jvluz 1.4s ease-in-out both;pointer-events:none}'+
P+' .jvi{flex:0 0 42px;height:42px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;background:radial-gradient(circle at 35% 25%,#ffffff55,rgba('+C+',.4) 40%,#04121f);border:1px solid rgba('+C+',.8);box-shadow:inset 0 -6px 10px #0006}'+
'@media(prefers-reduced-motion:reduce){'+P+'::before{animation:none}}';
document.head.appendChild(s);
var re=/^\s*((?:\p{Extended_Pictographic}|[\u2654-\u265F])[\uFE0F\u200D\p{Extended_Pictographic}]*)\s*/u;
function arruma(){document.querySelectorAll('#leftmenu .mb button.btn,#menu .mb button.btn').forEach(function(b){
 if(b.querySelector('.jvi'))return;var n=b.firstChild;if(!n||n.nodeType!==3)return;var m=n.nodeValue.match(re);if(!m)return;
 n.nodeValue=n.nodeValue.slice(m[0].length);var i=document.createElement('span');i.className='jvi';i.textContent=m[1];b.insertBefore(i,n)})}
arruma();setInterval(arruma,1500);
var vez=0;setInterval(function(){var a=document.querySelector('.jvb');if(a)a.classList.remove('jvb');var l=document.querySelectorAll('#leftmenu:not([hidden]) .mb button.btn,#menu:not([hidden]) .mb button.btn');if(l.length)l[vez++%l.length].classList.add('jvb')},1500);
})();
