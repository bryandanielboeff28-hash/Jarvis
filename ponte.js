(function(){
if(!window.Nativo)return;var R=null,U={},n=0;
function Rec(){this.lang='pt-BR';this.continuous=false;this.interimResults=false}
Rec.prototype.start=function(){R=this;Nativo.ouvir(this.lang||'pt-BR')};
Rec.prototype.stop=Rec.prototype.abort=function(){Nativo.pararOuvir()};
window.SpeechRecognition=window.webkitSpeechRecognition=Rec;
window.__rec=function(t,v){if(!R)return;var f=R['on'+t];if(!f)return;
  if(t==='result'){var a=[{transcript:v,confidence:1}];a.isFinal=true;f.call(R,{resultIndex:0,results:[a]})}else f.call(R,{error:v})};
function Utt(t){this.text=t||'';this.lang='pt-BR';this.rate=1;this.pitch=1}
window.SpeechSynthesisUtterance=Utt;
var S={speaking:false,pending:false,paused:false,onvoiceschanged:null,
  getVoices:function(){return[{name:'Android',lang:'pt-BR',default:true,localService:true,voiceURI:'android'}]},
  speak:function(u){var id=String(++n);U[id]=u;S.speaking=true;Nativo.falar(String(u.text),u.lang||'pt-BR',+u.rate||1,+u.pitch||1,id)},
  cancel:function(){U={};S.speaking=false;Nativo.calar()},pause:function(){},resume:function(){},addEventListener:function(){},removeEventListener:function(){}};
Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true});
window.__tts=function(t,id){var u=U[id];if(!u)return;if(t!=='start'){delete U[id];S.speaking=Object.keys(U).length>0}var f=u['on'+t];if(f)f.call(u,{utterance:u})};
})();
