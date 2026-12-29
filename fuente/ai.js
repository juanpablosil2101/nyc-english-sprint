/* ---------- motores: claude.ai (sample, tts, dictado) o Gemini (sitio propio) ---------- */
const GEM=!window.claude?.use;
let gkey=GEM?LS.get("nyc_gkey",""):"";
const G="https://generativelanguage.googleapis.com/v1beta/";
const M={/* gratis al día: Flash-Lite 500, Flash 20, voz en vivo sin tope */fast:["gemini-3.5-flash-lite","gemini-3.1-flash-lite"],blind:["gemini-3.5-flash-lite","gemini-3.1-flash-lite"],duel:["gemini-3.1-flash-lite"],best:["gemini-3.8-flash","gemini-3.6-flash","gemini-3.5-flash-lite","gemini-3.1-flash-lite"],live:["gemini-4-live","gemini-3.8-live"],tts:["gemini-3.8-flash-lite-tts","gemini-3.8-flash-tts"]};
const gErr=(st,m)=>({code:st===429?"rate_limited":st===400||st===401||st===403?"bad_key":"failed",status:st,message:m||""});
async function gen(models,body){const slow=models===M.best?22000:15000;
  if(!gkey)throw gErr(401);let last;
  for(const m of models){let r;const ac=new AbortController(),to=setTimeout(()=>ac.abort(),slow);try{r=await fetch(G+"models/"+m+":generateContent",{method:"POST",signal:ac.signal,headers:{"Content-Type":"application/json","x-goog-api-key":gkey},body:JSON.stringify(body)})}catch(e){last=gErr(0,"red");continue}finally{clearTimeout(to)}
    if(r.ok)return r.json();let t="";try{t=(await r.json()).error?.message||""}catch(e){} last=gErr(r.status,t); if(/api key/i.test(t))throw gErr(401,t); if(last.code==="bad_key"&&r.status!==400)throw last}
  throw last}
const b64=u8=>{let s="";for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)};
async function gJson(prompt,{use="fast",wav,wavs,schema,temp=.7}={}){
  const parts=[];if(wavs)wavs.forEach((w,i)=>parts.push({text:["First recording:","Second recording:"][i]},{inlineData:{mimeType:"audio/wav",data:b64(w)}}));if(wav)parts.push({inlineData:{mimeType:"audio/wav",data:b64(wav)}});parts.push({text:prompt});
  const r=await gen(M[use],{contents:[{role:"user",parts}],generationConfig:{temperature:temp,responseMimeType:"application/json",...(schema?{responseSchema:schema}:{})}});
  const t=(r.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||"").join("");
  return JSON.parse(t.replace(/^```(json)?|```$/g,"").trim())}
const gemSample={json:(p,o={})=>gJson(p,{use:o.modelTier==="complex"?"best":"fast",wav:o.wav})};

/* ---------- audio: archivos nativos, TTS y micrófono ---------- */
const AUD=new Map([...CARDS.flatMap(c=>[[c.en,c.a||c.id],[c.q,c.qa||c.id+"q"]]),...KIT.flatMap((k,i)=>k[1].map((t,j)=>[t,"k"+i+"-"+j])),...STORY.flatMap((k,i)=>k.en.map((t,j)=>[t,(typeof HA!=="undefined"&&HA[i+"-"+j])||"h"+i+"-"+j]))]);
const player=new Audio(); player.preload="auto"; let playN=0;
function stopAudio(){playN++;player.pause();try{speechSynthesis?.cancel()}catch(e){}tts?.stop().catch(()=>{})}
/* devuelve true si sonó hasta el final */
function playSrc(src,rate=1){const n=++playN;return new Promise(res=>{player.pause();player.src=src;player.preservesPitch=true;player.playbackRate=rate;const done=v=>{player.onended=player.onerror=player.onpause=null;res(v&&n===playN)};player.onended=()=>done(true);player.onerror=()=>done(false);player.play().then(()=>{player.onpause=()=>{if(!player.ended)done(false)}}).catch(()=>done(false))})}
const ttsMem=new Map(); let packP=null; const pack=()=>packP=packP||fetch("voz-pack.json").then(r=>r.ok?r.json():null).catch(()=>null);
async function hear(text,rate=1){
  if(AUD.has(text)){if(GEM)return playSrc("voz/"+AUD.get(text)+".mp3",rate);const p=await pack();const d=p?.[AUD.get(text)];if(d){if(!ttsMem.has(text))ttsMem.set(text,URL.createObjectURL(new Blob([Uint8Array.from(atob(d),c=>c.charCodeAt(0))],{type:"audio/mpeg"})));return playSrc(ttsMem.get(text),rate)}}
  if(tts){try{await tts.speak(text,{rate:Math.max(.7,rate)});return true}catch(e){return false}}
  if(GEM&&gkey){try{let u=ttsMem.get(text);if(!u){const r=await gen(M.tts,{contents:[{parts:[{text:"Say in natural American English: "+text}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:"Puck"}}}}});const d=r.candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;if(!d)throw 0;const raw=Uint8Array.from(atob(d.data),c=>c.charCodeAt(0));u=URL.createObjectURL(new Blob([/wav/.test(d.mimeType)?raw:wavOf(new Int16Array(raw.buffer,0,raw.length>>1),24000)],{type:"audio/wav"}));ttsMem.set(text,u)}return playSrc(u,rate)}catch(e){}}
  return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate*.95;const v=speechSynthesis.getVoices().filter(v=>/en[-_]US/.test(v.lang));u.voice=v.find(v=>/natural|premium|enhanced|google|samantha/i.test(v.name))||v[0]||null;u.onend=()=>res(true);u.onerror=()=>res(false);speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){res(false)}})}
function wavOf(pcm,rate=16000){const b=new ArrayBuffer(44+pcm.length*2),d=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>d.setUint8(o+i,c.charCodeAt(0)));w(0,"RIFF");d.setUint32(4,36+pcm.length*2,true);w(8,"WAVEfmt ");d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,rate,true);d.setUint32(28,rate*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,"data");d.setUint32(40,pcm.length*2,true);new Int16Array(b,44).set(pcm);return new Uint8Array(b)}
const join16=l=>{const o=new Int16Array(l.reduce((a,x)=>a+x.length,0));let i=0;for(const x of l){o.set(x,i);i+=x.length}return o};
const rms=p=>{let s=0;for(const v of p)s+=v*v;return Math.sqrt(s/(p.length||1))/32768};
let actx=null; const ctx=()=>{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running")actx.resume().catch(()=>{});return actx};
/* micrófono a PCM 16 kHz en bloques de ~64 ms */
async function openMic(onPcm){
  const c=ctx(), st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}});
  const src=c.createMediaStreamSource(st), R=c.sampleRate/16000; let buf=[],len=0,pos=0,carry=new Float32Array(0),node;
  const feed=f=>{const a=new Float32Array(carry.length+f.length);a.set(carry);a.set(f,carry.length);const out=[];while(pos+R<=a.length){let s=0,n=0;for(let k=Math.floor(pos);k<Math.floor(pos+R);k++){s+=a[k];n++}out.push(Math.max(-1,Math.min(1,s/(n||1)))*32767);pos+=R}const cut=Math.floor(pos);carry=a.slice(cut);pos-=cut;buf.push(Int16Array.from(out));len+=out.length;if(len>=1024){onPcm(join16(buf));buf=[];len=0}};
  try{if(!c.__w){await c.audioWorklet.addModule("mic.js");c.__w=1}node=new AudioWorkletNode(c,"mic");node.port.onmessage=e=>feed(e.data)}
  catch(e){node=c.createScriptProcessor(4096,1,1);node.onaudioprocess=e=>feed(new Float32Array(e.inputBuffer.getChannelData(0)))}
  const mute=c.createGain();mute.gain.value=0;src.connect(node);node.connect(mute);mute.connect(c.destination);
  return{stop(){try{src.disconnect();node.disconnect();mute.disconnect()}catch(e){}st.getTracks().forEach(t=>t.stop())}}}
const micErr=e=>e?.name==="NotAllowedError"?"No hay permiso de micrófono. Actívalo en el candado del navegador y vuelve a intentar.":e?.name==="NotFoundError"?"No encontré un micrófono en este equipo.":"No pude abrir el micrófono.";
/* graba una frase: para sola tras 1.2 s de silencio */
async function record(onState,max=12){
  stopAudio();const all=[];let spoke=false,quiet=0,t=0,floor=.008,fin,mic;const p=new Promise(r=>fin=r);
  const end=()=>{if(!mic)return;const m=mic;mic=null;m.stop();fin()};
  mic=await openMic(pcm=>{if(!mic)return;all.push(pcm);const d=pcm.length/16000,v=rms(pcm);t+=d;if(t<.25)floor=Math.max(.006,Math.min(.02,v*1.8));const on=v>floor*1.5;if(on){spoke=true;quiet=0}else quiet+=d;onState?.(Math.min(1,v*9));if((spoke&&quiet>1.2)||t>max||(!spoke&&t>6))end()});
  record.stop=end;await p;const pcm=join16(all);return{pcm,spoke,wav:wavOf(pcm)}}

/* ---------- evaluación de una frase ---------- */
const NUM={"7":"seven","10":"ten","4":"four","2":"two","6":"six","8":"eight","1":"one"};
const EXP={"i'm":"i am","it's":"it is","that's":"that is","here's":"here is","where's":"where is","she's":"she is","we're":"we are","we'll":"we will","i'd":"i would","i've":"i have","let's":"let us","don't":"do not","gonna":"going to","kinda":"kind of","wanna":"want to","lemme":"let me","'bout":"about","ok":"okay","o'clock":"oclock"};
const norm=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/([.:])(?=\d)/g," ").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean).flatMap(w=>(EXP[NUM[w]||w]||NUM[w]||w).split(" ")).map(w=>w.replace(/'/g,""));
/* cuántas palabras de la frase se entendieron, en orden */
function match(target,heard){
  const T=target.split(/\s+/).filter(Boolean).map(w=>({w,n:norm(w)})), A=T.flatMap((t,i)=>t.n.map(x=>({x,i}))), B=norm(heard), m=A.length,n=B.length;
  const D=Array.from({length:m+1},()=>new Uint16Array(n+1)); const eq=(a,b)=>a===b||(["huanpa","juanpa","wanpa","osorio","juan","pablo","medellin"].includes(a)&&b.length>2&&b[0]&&/^(h|j|w|o|p|m)/.test(b));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)D[i][j]=eq(A[i].x,B[j])?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
  const hit=new Set();let i=0,j=0;while(i<m&&j<n){if(eq(A[i].x,B[j])&&D[i][j]===D[i+1][j+1]+1){hit.add(i);i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++}
  const words=T.map((t,k)=>({w:t.w,ok:t.n.length?A.every((a,q)=>a.i!==k||hit.has(q)):true}));const real=T.filter(t=>t.n.length).length;return{words,got:words.filter((w,k)=>w.ok&&T[k].n.length).length,of:real}}
const S_=(p,r)=>({type:"OBJECT",properties:p,required:r||Object.keys(p)}), STR={type:"STRING"}, INT={type:"INTEGER"};
async function judge(target,rec){
  /* transcripción a ciegas: el modelo no sabe qué frase era, así no la adivina */
  const blind=gJson("Transcribe exactly the English words you hear in this short recording by a non-native speaker. Do not fix or guess: write what it actually sounds like, even if odd. If a word is unintelligible write [?]. If there is no speech return an empty string.",{use:"blind",wav:rec.wav,temp:0,schema:S_({heard:STR})}).catch(e=>({err:e}));
  /* duelo a ciegas: nativo y aprendiz con la misma vara; sin referencia no hay nota */
  const coach=refWav(target).then(ref=>!ref?{err:{code:"noref"}}:gJson(`Two different people were asked to say this English phrase: "${target}". Either, both or neither may be a native speaker. Work only from what is audible and treat each recording separately.
For each: said = the words you hear; sounds = how it really sounds, as a rough respelling, sound by sound; score = 0 to 100 for how close it is to natural American pronunciation (sounds, word stress, linking, rhythm): 95 native, 80 light accent, 65 clear accent, 50 strong accent that takes effort, 0 if it is not this phrase. Use the whole scale.
Then, for the SECOND recording only, issues: at most 2 words whose sound differs audibly from American pronunciation, most damaging first; empty if none. word = the word; heardAs = respelling of how it was said; tip = instrucción EN ESPAÑOL, máximo 16 palabras, qué hacer con la boca, el acento o la duración.`,{use:"duel",wavs:[ref,rec.wav],temp:0,schema:S_({first:S_({said:STR,sounds:STR,score:INT}),second:S_({said:STR,sounds:STR,score:INT}),issues:{type:"ARRAY",items:S_({word:STR,heardAs:STR,tip:STR})}})})).catch(e=>({err:e}));
  const [b,c]=await Promise.all([blind,coach]); if(b.err&&c.err)throw b.err;
  const m=match(target,b.err?target:b.heard), u=m.of?m.got/m.of:0, sc=c.err||u<.5?null:Math.max(0,Math.min(100,Math.round((+c.second?.score||0)+Math.max(0,95-(+c.first?.score||95)))));
  return{...m,heard:b.err?null:b.heard,score:sc,issues:sc==null||sc>=92?[]:(c.issues||[]).slice(0,2),rhythm:"",partial:!!b.err||(!!c.err&&c.err.code!=="noref")}}
const verdict=r=>{const u=r.of?r.got/r.of:0, s=r.score??(u*100);return u>=.85&&s>=80?2:u>=.6&&s>=60?1:0};
const refC=new Map();
async function refWav(t){if(refC.has(t))return refC.get(t);const src=AUD.has(t)?"voz/"+AUD.get(t)+".mp3":ttsMem.get(t);if(!src)return null;try{const a=await new OfflineAudioContext(1,1,16000).decodeAudioData(await (await fetch(src)).arrayBuffer()),f=a.getChannelData(0),w=wavOf(Int16Array.from(f,v=>Math.max(-1,Math.min(1,v))*32767));refC.set(t,w);return w}catch(e){return null}}

/* ---------- conversación en vivo con Gemini ---------- */
let live=null;
class Live{
  constructor(o){Object.assign(this,o);this.q=[];this.t=0;this.mine=[];this.hang=0;this.dead=false;this.muted=false}
  async start(){
    this.c=ctx();this.mic=await openMic(p=>this.push(p));
    if(this.dead){this.mic.stop();return}
    let err;for(const m of M.live){try{await this.connect(m);return}catch(e){err=e;if(this.dead)return;if(e.code==="bad_key"||e.code==="rate_limited")break}}
    this.stop();throw err}
  connect(model){return new Promise((ok,no)=>{let ready=false;const ws=new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key="+encodeURIComponent(gkey));ws.binaryType="arraybuffer";
    const to=setTimeout(()=>{try{ws.close()}catch(e){}no({code:"failed",message:"timeout"})},12000);
    ws.onopen=()=>ws.send(JSON.stringify({setup:{model:"models/"+model,generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:this.voice||"Puck"}}}},systemInstruction:{parts:[{text:this.system}]},inputAudioTranscription:{},outputAudioTranscription:{},realtimeInputConfig:{automaticActivityDetection:{prefixPaddingMs:200,silenceDurationMs:[1400,900,600][lvl-1]}}}}));
    ws.onmessage=e=>{let d;try{d=JSON.parse(typeof e.data==="string"?e.data:new TextDecoder().decode(e.data))}catch(x){return}
      if(d.setupComplete){clearTimeout(to);ready=true;this.ws=ws;this.model=model;ok();ws.send(JSON.stringify({realtimeInput:{text:"(The learner is here. Open the scene now with your first line.)"}}));return}
      if(d.goAway)this.onEnd?.("time");const s=d.serverContent;if(!s)return;
      if(s.interrupted){this.flush();this.onState?.("listen")}
      if(s.inputTranscription?.text)this.onText?.("me",s.inputTranscription.text);
      if(s.outputTranscription?.text)this.onText?.("ai",s.outputTranscription.text);
      for(const p of s.modelTurn?.parts||[])if(p.inlineData?.data)this.play(p.inlineData.data);
      if(s.turnComplete)this.onTurn?.()};
    ws.onclose=e=>{clearTimeout(to);const m=e.reason||"";const er={code:/quota|exhaust|rate/i.test(m)?"rate_limited":/api key|permission/i.test(m)?"bad_key":"failed",message:m};if(!ready)no(er);else if(!this.dead){this.onEnd?.(er.code);this.stop()}}})}
  push(p){if(this.dead)return;const v=rms(p),on=v>.012;this.onLevel?.(Math.min(1,v*9));if(this.muted)return;if(on)this.hang=6;if(this.hang>0){this.hang--;this.mine.push(p);if(this.mine.length>2100)this.mine.shift()}
    if(this.ws?.readyState===1)this.ws.send(JSON.stringify({realtimeInput:{audio:{data:b64(new Uint8Array(p.buffer,p.byteOffset,p.byteLength)),mimeType:"audio/pcm;rate=16000"}}}))}
  play(d){const raw=Uint8Array.from(atob(d),c=>c.charCodeAt(0)),i=new Int16Array(raw.buffer,0,raw.length>>1),b=this.c.createBuffer(1,i.length,24000),f=b.getChannelData(0);for(let k=0;k<i.length;k++)f[k]=i[k]/32768;const s=this.c.createBufferSource();s.buffer=b;s.connect(this.c.destination);this.t=Math.max(this.t,this.c.currentTime+.06);s.start(this.t);this.t+=b.duration;this.q.push(s);this.onState?.("talk");s.onended=()=>{this.q=this.q.filter(x=>x!==s);if(!this.q.length&&!this.dead)this.onState?.("listen")}}
  flush(){this.q.forEach(s=>{try{s.onended=null;s.stop()}catch(e){}});this.q=[];this.t=0}
  text(t){if(this.ws?.readyState===1)this.ws.send(JSON.stringify({realtimeInput:{text:t}}))}
  wav(sec=120){const n=Math.ceil(sec*16000/1024),l=this.mine.slice(-n);return l.length?wavOf(join16(l)):null}
  stop(){this.dead=true;this.flush();this.mic?.stop();this.mic=null;try{this.ws?.close(1000)}catch(e){}}
}

