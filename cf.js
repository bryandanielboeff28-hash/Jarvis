(function(){
var URL_IA='https://jarvis-ai.bryandanielboeff28.workers.dev',SENHA='jarvis-amigos-2027';
var ESTILO='Responda em português do Brasil. Entenda o pedido antes de responder e confira contas passo a passo. Se não souber, diga. Comece pela resposta, use parágrafos curtos, listas quando ajudarem e no máximo 2 emojis. Não use tabelas.';
function tem(f){try{return !!(window[f]&&window[f]())}catch(e){return false}}
if(tem('__geminiKey')||tem('__claudeKey')||tem('__puterOn')||window.JARVIS_GROQ_KEY)return; /* quem tem chave própria continua com ela */
window.__geminiKey=function(){return 'cloudflare'};
window.__usaGemini=function(){return true};
setInterval(function(){var w=document.createTreeWalker(document.body,4),n;while(n=w.nextNode())if(n.nodeValue.indexOf('Gemini (Google)')>-1&&n.nodeValue.length<80)n.nodeValue='Online · IA do Cloudflare · Llama 3.3'},1000);
var orig=window.fetch.bind(window);
window.fetch=function(i,o){
 var u=typeof i==='string'?i:(i&&i.url)||String(i);
 if(/\/chat\/completions/.test(u)&&o&&typeof o.body==='string'){
  var b=JSON.parse(o.body);
  var msg=[{role:'system',content:ESTILO}].concat(b.messages);
  function aviso(t){t='⚠️ '+t;return b.stream?new Response('data: '+JSON.stringify({choices:[{delta:{content:t}}]})+'\n\ndata: [DONE]\n\n',{headers:{'Content-Type':'text/event-stream'}}):new Response(JSON.stringify({choices:[{message:{role:'assistant',content:t}}]}),{headers:{'Content-Type':'application/json'}})}
  return orig(URL_IA,{method:'POST',signal:o.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+SENHA},body:JSON.stringify({stream:!!b.stream,messages:msg})}).then(function(r){
   if(r.ok)return r;
   return aviso(r.status===401?'A SENHA do Worker jarvis-ai está diferente. Troque para '+SENHA+' e implante.':'A IA do Cloudflare respondeu com erro '+r.status+'. Pode ser o código, a ligação AI ou a cota do dia.');
  },function(e){if(e.name==='AbortError')throw e;return aviso('Não consegui falar com a IA. Confira a internet, o endereço do Worker jarvis-ai e se o código dele foi implantado.')});
 }
 return orig(i,o);
};
})();
