s=open('base.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
r('App de inglés express en español para un viaje a Nueva York: cuenta regresiva, sesión diaria con timer, ruta de cuatro fases, doce escenarios con roleplay de IA, tarjetas de frases con repetición espaciada y métricas de avance.','App de inglés conversacional en español para un viaje a Nueva York: plan de 20 días, sesión diaria guiada, roleplays con IA por voz o texto, historias contra reloj, tarjetas de frases con repetición espaciada, guía por día de viaje y métricas de avance.')
# css nuevo
r('/* rutas */' if '/* rutas */' in s else '/* ruta */','''/* pasos, historia, voz */
.go-l{display:flex;gap:16px;align-items:center;flex:1;text-align:left;min-height:44px}
.go-l .g{flex:1}.go-l svg{width:20px;height:20px;color:var(--amber)}
.kit{display:grid;gap:8px}.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips button,.chips span{min-height:44px;display:inline-flex;align-items:center;padding:8px 16px;border-radius:24px;background:var(--in);text-align:left}
.seg.two{grid-template-columns:repeat(2,minmax(0,1fr))}.seg.auto{grid-template-columns:repeat(auto-fit,minmax(88px,1fr))}
.seg.segb{margin-bottom:16px;border-radius:32px;padding:8px;background:none}
.clock{font-size:var(--t1);font-weight:500;line-height:1;letter-spacing:-.055em;text-align:center;font-variant-numeric:tabular-nums}
.rounds{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center}
.rounds div{padding:8px;border-radius:16px;background:var(--in);color:var(--soft)}.rounds .on{background:var(--in2);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--amber)}.rounds .ok{color:var(--ok)}
.msg{position:relative}.say{display:flex;gap:8px;align-items:flex-start}.say .ico{width:44px;height:44px;flex:none;margin:-12px -12px -12px 0;color:var(--amber)}
.rec{background:#ff7d6b!important;color:#2a0c08!important}
#story,#hosts{width:min(560px,100% - 32px);margin:auto;max-height:calc(100dvh - 32px);overflow:auto;border:1px solid rgba(255,236,222,.17)}
.day{display:grid;gap:8px;grid-template-columns:48px minmax(0,1fr);padding:16px 0;border-top:1px solid var(--line)}.day:first-child{border:0;padding-top:0}
.day .n{width:48px;text-align:center;line-height:1.2}.day .n b{display:block;font-size:var(--t2)}
.day.now .n{color:var(--amber)}.day .chips{margin-top:8px}.day .chips button{padding:8px 16px;font-size:var(--t4)}
.gh{padding:16px 8px 8px;font-weight:600}
.two-b{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(136px,1fr))}

/* ruta */''')
r('.bars{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:4px;','.bars{display:grid;grid-template-columns:repeat(20,minmax(0,1fr));gap:4px;')
r('.goal{position:absolute;left:0;right:0;border-top:1.5px dashed rgba(255,238,226,.45);pointer-events:none}','.bars .bk{position:absolute;bottom:26px;left:50%;transform:translateX(-50%);width:100%;max-width:32px;border-radius:8px;background:var(--in);z-index:0}.bars i{position:relative}.bars .num{white-space:nowrap;height:18px}')
r('<symbol id="i-redo"','''<symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M6 11.500a6 6 0 0 0 12 0M12 17.500V21"/></symbol>
<symbol id="i-vol" viewBox="0 0 24 24"><path d="M4 10v4h3.500L12 18V6L7.500 10H4ZM15.500 9.500a3.500 3.500 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/></symbol>
<symbol id="i-next" viewBox="0 0 24 24"><path d="m9.500 6 6 6-6 6"/></symbol>
<symbol id="i-redo"''')
# hoy
r('<h1 class="lead">Vuelas a New York en</h1>','<h1 class="lead" id="kLead">Vuelas a New York en</h1>')
r('<small>Inicio 21 oct</small><small>Tiempo del plan</small><small>Vuelo 18 ene</small>','<small>Inicio 29 dic</small><small>Plan de 20 días</small><small>Vuelo 18 ene</small>')
r('<small>Semana</small>','<small>Día</small>')
cut('<div class="cols">\n    <div class="glass pad stack" id="sesion">','</section>\n\n<section class="view" id="v-ruta"','''<div class="cols">
    <div class="glass pad stack" id="sesion">
      <div class="row sp"><small id="todayLabel"></small><b class="num" id="timer" aria-label="Tiempo restante">45:00</b></div>
      <div><h2 id="todayTitle"></h2><p class="lead" id="todayWhy" style="margin-top:8px"></p></div>
      <div class="seg two" id="mode" role="group" aria-label="Duración de hoy"><button data-m="0">Completa, 45 min</button><button data-m="1">Corta, 15 min</button></div>
      <ol class="list" id="todaySteps"></ol>
      <button class="btn go" id="startRp">Empezar</button>
      <div class="two-b"><button class="btn" id="tStart">Iniciar timer</button><button class="btn" id="copyVoice">Copiar para modo voz</button></div>
      <small id="copyMsg" role="status" hidden></small>
      <div class="in" id="gateNow"></div>
      <div class="in" id="late" hidden></div>
    </div>
    <div class="stack">
      <div class="glass pad stack">
        <div><h2>Tus anfitriones</h2><p class="lead" id="hostSum" style="margin-top:8px"></p></div>
        <button class="btn" id="hostBtn">Contarle a la IA cómo son</button>
      </div>
      <div class="glass pad stack">
        <div><h2>Kit de conversación</h2><p class="lead" style="margin-top:8px">Tres salidas para no quedarte en silencio.</p></div>
        <div class="seg" id="kitSeg" role="group" aria-label="Tipo de frase"></div>
        <ul class="phr" id="kit" lang="en"></ul>
      </div>
    </div>
  </div>
''')
# ruta
cut('<header class="vh"><p class="lead">Vas en la fase','</section>','''<header class="vh"><p class="lead" id="rL">Vas en la fase</p><div class="big"><b id="rN">–</b><span id="rU">de 5</span></div><p class="lead" id="rT"></p></header>
  <div class="seg two segb glass" id="rSeg" role="group" aria-label="Qué ver"><button data-r="plan">Plan de estudio</button><button data-r="viaje">Tu viaje</button></div>
  <div class="glass pad"><ol class="route" id="route"></ol><div id="trip" hidden></div></div>
''')
r('<span>de 12</span></div><p class="lead">Toca uno para practicarlo con la IA. Queda listo con Survival de 3.5 o más.</p>','<span id="eT"></span></div><p class="lead">Toca uno para practicarlo con la IA. Queda listo con un logro de 3.5 o más.</p>')
r('<ul class="scn" id="scnGrid"></ul>','<div id="scnGrid"></div>')
# metricas
r('<p class="lead">Minutos esta semana</p><div class="big"><b id="mN">0</b><span>de 150</span></div>','<p class="lead">Minutos practicados</p><div class="big"><b id="mN">0</b><span id="mT"></span></div>')
r('<h2>Minutos por semana</h2>','<h2>Minutos por día</h2>')
r('<h2>Survival por escenario</h2>','<h2>Logro por escenario</h2>')
# metodo
cut('<header class="vh"><p class="lead">El método usa','</section>\n</main>','''<header class="vh"><p class="lead">El método combina</p><div class="big"><b>5</b><span>técnicas</span></div><p class="lead">El plan parte de lo que vas a hacer allá, no de un temario de gramática. Más de la mitad de los roleplays son con tus anfitriones y su gente.</p></header>
  <div class="cols" style="margin:0">
    <div class="glass pad"><ul class="list">
      <li><div class="g"><b>Tareas reales primero</b><small>Task-based language teaching: cada escenario sale de tu itinerario. Un reanálisis de 2022 encontró un efecto positivo moderado (g = 0.61), menor que el reportado en 2019.</small></div></li>
      <li><div class="g"><b>Misma historia, menos tiempo</b><small>Técnica 4/3/2, adaptada a 90, 60 y 45 segundos. Repetir con el reloj encima ayuda a hablar con menos pausas.</small></div></li>
      <li><div class="g"><b>Frases completas</b><small>Bloques listos para usar. En los estudios, su uso se asocia con menos pausas al hablar.</small></div></li>
      <li><div class="g"><b>Repaso espaciado para 20 días</b><small>Cada frase vuelve a 1, 2, 4 y 6 días. Para plazos de pocas semanas, el intervalo óptimo ronda el 20 % del plazo.</small></div></li>
      <li><div class="g"><b>Pocas correcciones</b><small>Una por turno como máximo y tres al final, para que no pierdas el hilo.</small></div></li>
    </ul></div>
    <div class="stack">
      <div class="glass pad"><h2 style="margin-bottom:16px">Reglas del sprint</h2><ul class="list">
        <li><div class="g"><b>Habla, no escribas</b><small>Usa el micrófono de la app o el del teclado. Si solo escribes, no entrenas la boca ni el oído.</small></div></li>
        <li><div class="g"><b>Pregunta de vuelta</b><small>En cada roleplay social, al menos tres preguntas tuyas. Es lo que mantiene viva una charla.</small></div></li>
        <li><div class="g"><b>Un día difícil no se pierde</b><small>Cambia a la sesión corta. Quince minutos sostienen el hábito y el repaso.</small></div></li>
        <li><div class="g"><b>Allá sigue la práctica</b><small>Pide a tus anfitriones que te hablen en inglés en un momento fijo del día, como el desayuno.</small></div></li>
      </ul></div>
      <div class="glass pad"><h2>Expectativa honesta</h2><p style="margin-top:8px">En 20 días no se sube un nivel completo de inglés. Lo alcanzable es <b>responder sin congelarte en situaciones que ya ensayaste</b>: convivir, contar tus historias, seguir una charla y resolver el viaje.</p></div>
      <div class="glass pad"><h2 style="margin-bottom:16px">Fuentes</h2><ul class="list">
        <li><a class="g" href="https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi...........80e168d3ba3c7fa4b4a8a6cbbae83b83">Xuan, Cheung y Liu (2022), enseñanza por tareas</a></li>
        <li><a class="g" href="https://www.lrdc.pitt.edu/perfettilab/pubpdfs/de%20Jong%20Language%20Learning.pdf">De Jong y Perfetti (2011), técnica 4/3/2</a></li>
        <li><a class="g" href="https://eric.ed.gov/?id=EJ1253795">Frases hechas y fluidez (ERIC EJ1253795)</a></li>
        <li><a class="g" href="https://www.yorku.ca/ncepeda/publications/CVRWP2008.html">Cepeda y otros (2008), repaso espaciado</a></li>
      </ul></div>
    </div>
  </div>
''')
r('.lead{color:var(--soft)}','.lead{color:var(--soft)}a{color:var(--amber);text-underline-offset:4px}')
# registro
r('<small>Copia los puntajes del debrief de Coach Sam, de 1 a 5.</small>','<small>Copia los puntajes que te dio el modo voz, de 1 a 5.</small>')
r('value="25" inputmode="numeric"','value="15" inputmode="numeric"')
r('>Survival<input','>Logro<input')
r('<label class="f">Precisión<input type="number" id="lfP"','<label class="f">Interacción<input type="number" id="lfI" min="1" max="5" step=".5" value="3" inputmode="decimal" required></label>\n    <label class="f">Precisión<input type="number" id="lfP"')
# roleplay
r('<div class="row"><textarea id="rpIn"','<div class="row"><button class="ico" id="rpMic" aria-label="Hablar" style="background:var(--in2);flex:none" hidden><svg class="i"><use href="#i-mic"/></svg></button><textarea id="rpIn"')
r('<dialog id="rp" aria','''<dialog id="hosts" class="glass pad" aria-labelledby="hoH"><form id="hostForm" style="display:grid;gap:16px">
  <div class="row sp"><h2 id="hoH">Tus anfitriones</h2><button type="button" class="ico" id="hoX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <small id="hoNote">Con esto la IA los interpreta mejor. Todo es opcional.</small>
  <label class="f">Cómo se llaman<input type="text" id="hoN" maxlength="80" placeholder="Ella y él"></label>
  <label class="f">A qué se dedican<input type="text" id="hoW" maxlength="160"></label>
  <label class="f">Qué les gusta<input type="text" id="hoL" maxlength="200" placeholder="Comida, deportes, series"></label>
  <label class="f">Cómo hablan inglés<select id="hoS"><option value="">No sé todavía</option><option value="both native American English speakers">Los dos son nativos</option><option value="she speaks Spanish and English, he is a native English speaker who knows little Spanish">Ella habla español, él casi no</option><option value="both fluent but non-native English speakers">Los dos lo hablan como segundo idioma</option></select></label>
  <button class="btn go" type="submit">Guardar</button>
</form></dialog>

<dialog id="story" class="glass pad" aria-labelledby="stT"><div class="stack">
  <div class="row sp"><small>Misma historia, menos tiempo</small><button class="ico" id="stX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <div><h2 id="stT"></h2><p class="lead" id="stQ" style="margin-top:8px"></p></div>
  <ul class="phr" id="stE" lang="en"></ul>
  <div class="rounds" id="stR"></div>
  <div class="clock" id="stC" role="timer">1:30</div>
  <button class="btn go" id="stGo">Empezar vuelta 1</button>
  <small id="stM" role="status">Cuéntala en voz alta en inglés. No pares a corregirte; si te falta una palabra, descríbela.</small>
</div></dialog>

<dialog id="rp" aria''')
# script
i=s.index('const pl=(n,a,b)=>'); 
s=s.replace('const pl=(n,a,b)=>n===1?a:b, VIEWS','const byId=id=>+id===0?DIAG:+id===99?SIM:SCN.find(s=>s.id==id), pl=(n,a,b)=>n===1?a:b, VIEWS')
cut('/* ---------- plan ---------- */','/* ---------- hoy ---------- */',open('plan.js').read())
cut('/* ---------- hoy ---------- */','/* ---------- roleplay con IA ---------- */',open('hoy.js').read())
cut('/* ---------- roleplay con IA ---------- */','/* ---------- timer ---------- */',open('rest.js').read())
r('let end=0, left=1500e3','let end=0, left=FULL()')
r('left=1500e3;$("#tStart").textContent="Otra ronda"','left=FULL();$("#tStart").textContent="Otra ronda"')
r('left<1500e3?left:0','left<FULL()?left:0')
r('const FIELDS=["lfScn","lfMin","lfF","lfC","lfP","lfS","lfErr","rpIn"]','const FIELDS=["lfScn","lfMin","lfF","lfC","lfI","lfP","lfS","lfErr","rpIn","hoN","hoW","hoL","hoS"]')
r('  connect();\n}','  connect(); voice();\n}')
r('d.logOpen)$("#log").showModal();','d.logOpen)$("#log").showModal(); if(d.hostOpen)$("#hosts").showModal(); drawT();')
r('logOpen:$("#log").open','logOpen:$("#log").open,hostOpen:$("#hosts").open')
r('db.collection("cards").onSnapshot','loadHosts(); db.collection("cards").onSnapshot')
r('renderDeck();renderMetrics()},bad)','renderDeck();renderHeader();renderMetrics()},bad)')
r('$("#goSes").onclick=$("#pin").onclick=()=>$("#sesion")','const goSes=()=>$("#sesion")')
r('"auto":"smooth"});\nfunction light','"auto":"smooth"});\n$("#goSes").onclick=$("#pin").onclick=goSes;\nfunction light')
r('function renderAll(){renderHeader();','function renderAll(){renderKit();renderHosts();renderHeader();')
r('{day=iso(today());renderAll();place()}','{day=iso(today());if(!end)left=FULL();renderAll();drawT();place()}')
r('<div class="flash" id="card" aria-live="polite"></div>','<div class="rounds" id="stages" style="margin-top:16px"></div><div class="flash" id="card" aria-live="polite"></div>')
r('<div class="grade" id="cardBtns"></div>','<div class="grade" id="cardBtns"></div><small id="deckMsg" role="status" style="display:block;margin-top:16px;min-height:20px"></small>')
r('Lee la situación, di la frase <b>en voz alta</b> y luego revélala. Cada acierto la aleja más días.','Primero la escuchas, luego la repites y al final contestas con ella. Cada acierto la aleja más días.')
r('/* ruta */','''.orb{--l:0;width:112px;height:112px;border-radius:50%;margin:24px auto;display:grid;place-items:center;background:radial-gradient(circle at 34% 28%,#ffd9a8,#ffa956 58%,#d9743a);color:var(--onamber);box-shadow:0 0 calc(24px + var(--l)*72px) calc(var(--l)*20px) #ff9b4a80;transition:box-shadow .08s,transform .2s}
.orb svg{width:40px;height:40px;stroke-width:1.5}.orb.on{animation:pulse 1.1s ease-in-out infinite}.orb.rec{background:radial-gradient(circle at 34% 28%,#ffc9b8,#ff7d6b 60%,#c94a45)}.orb.wait{opacity:.6;animation:pulse 1.1s ease-in-out infinite}
.wd span{white-space:nowrap}.wd .ok{color:var(--ok)}.tips{display:grid;gap:12px;text-align:left;margin-top:16px}.tips small{display:block}.tips .say .ico{margin:0}
.cue{margin-top:8px}.lk{min-height:44px;text-decoration:underline;text-underline-offset:4px;color:var(--soft)}
#liveBox{text-align:center}#liveBox .orb{width:88px;height:88px;margin:8px auto}#liveBox .orb svg{width:32px;height:32px}
#key,#move{width:min(520px,100% - 32px);margin:auto;max-height:calc(100dvh - 32px);overflow:auto;border:1px solid rgba(255,236,222,.17)}
/* ruta */''')
r('<div class="glass comp">','''<div class="glass comp" id="liveBox" hidden><button class="orb wait" id="liveOrb" aria-label="Pausar o seguir hablando"><svg class="i"><use href="#i-mic"/></svg></button><b id="liveT" role="status">Conectando…</b><div class="row" style="margin-top:16px"><button class="btn" id="rpHint2" style="flex:1">Pista</button><button class="btn" id="rpEnd2" style="flex:2">Evaluar la charla</button></div></div>
  <div class="glass comp" id="textBox">''')
r('<button class="btn" id="rpRetry" hidden>Reintentar</button>','<button class="btn" id="rpRetry" hidden>Reintentar</button><button class="btn" id="rpSwap" hidden>Escribir</button>')
r('<small id="storeNote"></small>','<button class="btn" id="mvB">Pasar mi progreso a otro dispositivo</button><small id="storeNote"></small>')
r('<dialog id="hosts"','''<dialog id="key" class="glass pad" aria-labelledby="gH"><form id="keyForm" style="display:grid;gap:16px" autocomplete="off">
  <div class="row sp"><h2 id="gH">Conecta Gemini</h2><button type="button" class="ico" id="gX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <p class="lead">Con tu clave gratuita la app conversa contigo por voz y corrige tu pronunciación.</p>
  <ol class="list"><li><b>1</b><span class="g">Abre <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> y copia tu clave.</span></li><li><b>2</b><span class="g">Pégala aquí. Se guarda solo en este dispositivo.</span></li></ol>
  <label class="f">Clave de Gemini<input type="password" id="gKey" autocomplete="off" spellcheck="false" required></label>
  <small>En el nivel gratuito, Google puede usar tu voz y tus textos para mejorar sus productos. No cuentes datos sensibles.</small>
  <button class="btn go" type="submit" id="gGo">Guardar y probar</button><button class="btn" type="button" id="gDel" hidden>Borrar la clave de este dispositivo</button><small id="gMsg" role="status"></small>
</form></dialog>
<dialog id="move" class="glass pad" aria-labelledby="mvH"><div class="stack">
  <div class="row sp"><h2 id="mvH">Pasar mi progreso</h2><button class="ico" id="mvX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <p class="lead">Copia aquí, pega en el otro dispositivo y carga. La clave de Gemini no se incluye.</p>
  <textarea id="mvT" rows="4" aria-label="Progreso" placeholder="Pega aquí el progreso copiado"></textarea>
  <div class="two-b"><button class="btn" id="mvOut">Copiar el mío</button><button class="btn go" id="mvIn">Cargar</button></div><small id="mvM" role="status"></small>
</div></dialog>

<dialog id="hosts"''')
r('<div class="glass pad"><h2 style="margin-bottom:16px">Reglas del sprint</h2>','''<div class="glass pad stack" id="gemCard" hidden><div><h2>Gemini en vivo</h2><p class="lead" id="gemS" style="margin-top:8px"></p></div><button class="btn go" id="gemB">Conectar</button></div>
      <div class="glass pad stack" id="gemLink"><div><h2>Versión con Gemini en vivo</h2><p class="lead" style="margin-top:8px">Conversación hablada sin turnos y corrección de cada sonido con tu propia voz.</p></div><a class="btn go" href="https://juanpablosil2101.github.io/nyc-english-sprint/" target="_blank" rel="noopener" style="text-decoration:none">Abrir</a></div>
      <div class="glass pad"><h2 style="margin-bottom:16px">Reglas del sprint</h2>''')
r('<b>Frases completas</b><small>Bloques listos para usar. En los estudios, su uso se asocia con menos pausas al hablar.</small>','<b>Escucha, repite, responde</b><small>Primero el oído, después tu voz y al final la frase dentro de una conversación, sin leer. Los bloques completos se asocian con menos pausas.</small>')
r('<b>Pocas correcciones</b><small>Una por turno como máximo y tres al final, para que no pierdas el hilo.</small>','<b>Pocas correcciones</b><small>Máximo dos sonidos por frase y tres al final de cada charla. Se corrige lo que impide entenderte, no el acento.</small>')
r('connect(); voice();','connect(); voice(); gemUI(); if(!GEM)pack(); if(GEM&&!gkey)openKey();')
s=s.replace('.route li','.route>li').replace('.route .n{','.route>li>.n{').replace('.route .done .n,.route .now .n{','.route>.done>.n,.route>.now>.n{').replace('.route .now .n{','.route>.now>.n{').replace('.route .n svg{','.route>li>.n svg{')
r('@keyframes in{from{opacity:0;transform:translateY(8px)}}','@keyframes in{from{transform:translateY(8px)}}')
r('>Terminar y evaluar</button>','>Evaluar</button>')
r('.comp textarea{','.comp .btn{padding:8px 12px;white-space:nowrap}.comp textarea{')
d=open('data.js').read()+open('cues.js').read()
r('/* ---------- plan de 20 días',open('ai.js').read()+'/* ---------- plan de 20 días')
r('Aquí en claude','Aquí en claude') if 'Aquí en claude' in s else None
open('src.html','w').write(s); open('index.html','w').write(s.replace('/*DATA*/',d))

host=s.replace('/*DATA*/',d)
csp="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self' blob:; connect-src 'self' blob: https://generativelanguage.googleapis.com wss://generativelanguage.googleapis.com; base-uri 'none'; form-action 'none'"
a='<meta charset="utf-8">';assert host.count(a)==1
host=host.replace(a,a+'\n<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n<meta name="referrer" content="no-referrer">\n<link rel="manifest" href="manifest.json"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="NYC Sprint"><meta name="robots" content="noindex">')
host=host.replace('</script>\n</body>','if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});\n</script>\n</body>')
host=host.replace('Guardando en este navegador. Abre la app desde claude.ai para sincronizar entre dispositivos.','Tu progreso se guarda en este navegador.')
import os;os.makedirs('site',exist_ok=True);open('site/index.html','w').write(host)

# ---------- versión de ella ----------
import json,subprocess
raw=open('data.js').read();me=raw.index('const ME={');me2=raw.index('\n',me);raw2=raw[:me]+raw[me2+1:]
i=raw2.index('const CARDS=');cu=open('cues.js').read();k=cu.index('CARDS.forEach(')
data2=raw2[:i]+open('isa.js').read()+raw2[i:]+cu[:k]+open('isa-cues.js').read()+cu[k:]
js="const fs=require('fs');globalThis.localStorage={getItem:()=>null};const A=(0,eval)('(()=>{'+fs.readFileSync('/tmp/a.js','utf8')+';return{CARDS,STORY,KIT}})()'),B=(0,eval)('(()=>{'+fs.readFileSync('/tmp/b.js','utf8')+';return{CARDS,STORY,JOBS}})()');const o={},L=[];const m=new Map(A.CARDS.map(c=>[c.id,c]));B.CARDS.forEach(c=>{const p=m.get(c.id);if(['s1-4','s8-3'].includes(c.id)){}else if(!p||p.en!==c.en){o[c.id]='i-'+c.id;L.push({f:'i-'+c.id,t:c.en,v:0})}if(!p||p.q!==c.q){o[c.id+'q']='i-'+c.id+'q';L.push({f:'i-'+c.id+'q',t:c.q,v:1})}});const H={};B.STORY.forEach((s,i)=>s.en.forEach((t,j)=>{if(A.STORY[i].en[j]!==t){H[i+'-'+j]='i-h'+i+'-'+j;L.push({f:'i-h'+i+'-'+j,t,v:0})}}));Object.entries(B.JOBS).forEach(([k,v])=>[1,2].forEach(n=>L.push({f:'i-j-'+k+'-'+n,t:v[n],v:0})));fs.writeFileSync('isa-lines.json',JSON.stringify(L));console.log(JSON.stringify({o,H}))"
open('/tmp/a.js','w').write(d);open('/tmp/b.js','w').write(data2)
z=json.loads(subprocess.check_output(['node','-e',js]))
data2+='\nconst HA='+json.dumps(z['H'])+';{const O='+json.dumps(z['o'])+';CARDS.forEach(c=>{c.a=O[c.id];c.qa=O[c.id+"q"]});CARDS.find(c=>c.id==="s1-4").a="i-j-"+JK+"-1";CARDS.find(c=>c.id==="s8-3").a="i-j-"+JK+"-2"}\n'
data2=data2.replace('BACK=new Date("2027-02-01T00:00:00-05:00")','BACK=new Date("2027-02-08T00:00:00-05:00")');assert "2027-02-08T" in data2
h=host.replace(d,data2);assert h!=host
def rr(a,b,n=None):
    global h
    assert h.count(a)>0 and (n is None or h.count(a)==n),(h.count(a),a);h=h.replace(a,b)
rr('"voz/"','"../voz/"');rr('night-soft.jpg','../night-soft.jpg');rr('night-wide.jpg','../night-wide.jpg');rr('night-tall.jpg','../night-tall.jpg');rr('"mic.js"','"../mic.js"',1);rr('href="icon-','href="../icon-');rr('register("sw.js")','register("../sw.js")',1)
rr('content="NYC Sprint"','content="NYC Sprint Isa"',1)
rr('nyc_','isa_')
rr('<div class="glass pad stack" id="gemCard"','<div class="glass pad stack"><div><h2>Sobre ti</h2><p class="lead" style="margin-top:8px">Tu nombre y a qué te dedicas cambian tus frases y tus conversaciones.</p></div><button class="btn" id="meB2">Editar</button></div>\n      <div class="glass pad stack" id="gemCard"',1)
rr('<dialog id="key"','<dialog id="meD" class="glass pad" aria-labelledby="meH"><form id="meForm" style="display:grid;gap:16px"><h2 id="meH">Hola, esta es tu app</h2><p class="lead">Tu avance es solo tuyo y se guarda en este dispositivo.</p><label class="f">Tu nombre<input type="text" id="meN" maxlength="40" autocomplete="given-name" required></label><label class="f">A qué te dedicas<select id="meJ" required></select></label><button class="btn go" type="submit">Continuar</button></form></dialog>\n<dialog id="key"',1)
rr('#key,#move{','#key,#move,#meD{',1)
rr('if(GEM&&!gkey)openKey();','if(!me_.n)openMe_();else if(GEM&&!gkey)openKey();',1)
rr('/* ---------- conexión con Gemini','function openMe_(){$("#meN").value=me_.n||"";$("#meJ").innerHTML=`<option value="">Elige una opción</option>`+Object.entries(JOBS).map(([k,v])=>`<option value="${k}">${esc(v[0])}</option>`).join("");$("#meJ").value=me_.j||"";$("#meD").showModal()}\n$("#meB2").onclick=openMe_;$("#meForm").onsubmit=e=>{e.preventDefault();LS.set("isa_me",{n:$("#meN").value.trim(),j:$("#meJ").value});location.reload()};\n/* ---------- conexión con Gemini',1)
os.makedirs('site/isa',exist_ok=True);h=h.replace('Conecta Gemini','Activa la voz')
open('site/isa/index.html','w').write(h)
mf=json.load(open('manifest.json'));mf['name']='NYC English Sprint, Isa';mf['short_name']='NYC Sprint Isa';mf['icons']=[{**x,'src':'../'+x['src']} for x in mf['icons']];json.dump(mf,open('site/isa/manifest.json','w'))
# ---------- guía de la clave para ella ----------
def one(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
i=h.index('<dialog id="key"');j=h.index('</dialog>',i)+9
h=h[:i]+'''<dialog id="key" class="glass pad" aria-labelledby="gH"><form id="keyForm" style="display:grid;gap:18px" autocomplete="off">
  <div class="row sp"><h2 id="gH">Activa la voz</h2><button type="button" class="ico" id="gX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <p class="lead">Para conversar contigo, la app necesita una clave gratis de Google. Se hace una sola vez, en unos 2 minutos. No pagas nada ni necesitas suscripción.</p>
  <ol class="list">
   <li><b>1</b><span class="g">Toca <strong>Abrir Google</strong> y entra con tu Gmail personal.<a class="btn" style="margin-top:10px;text-decoration:none" href="https://aistudio.google.com/apikey?hl=es" target="_blank" rel="noopener">Abrir Google</a></span></li>
   <li><b>2</b><span class="g">Si te muestra las condiciones, léelas y acéptalas para seguir.</span></li>
   <li><b>3</b><span class="g">Verás una lista con una clave ya creada. Toca el icono de copiar, el de los dos cuadritos.
    <span class="kdemo" aria-hidden="true"><span><i>...AB12</i><em>Default Gemini Key</em></span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="3" width="12" height="14" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/></svg></span>
    <details><summary>No veo el icono</summary><p>Toca las letras azules de la clave y luego toca <strong>Copiar clave</strong>.</p></details>
    <details><summary>La lista está vacía</summary><p>Toca <strong>Crear clave de API</strong>, confirma y copia la clave que aparece.</p></details></span></li>
   <li><b>4</b><span class="g">Vuelve a esta página y pega la clave aquí.<button class="btn" type="button" id="gPaste" style="margin-top:10px">Pegar clave</button></span></li></ol>
  <label class="f">Tu clave<input type="password" id="gKey" autocomplete="off" spellcheck="false" required></label>
  <button class="btn go" type="submit" id="gGo">Activar</button><small id="gMsg" role="status"></small>
  <small>Google no te pedirá tarjeta. Si ves “Configurar la facturación”, no la toques. No le compartas tu clave a nadie. Google puede usar tu voz y tus textos para mejorar sus productos, así que no cuentes datos privados.</small>
  <button class="btn" type="button" id="gLater">Ahora no, solo escuchar frases</button><button class="btn" type="button" id="gDel" hidden>Borrar la clave de este dispositivo</button>
</form></dialog>'''+h[j:]
one('#key,#move,#meD{','#key .list li{align-items:flex-start}#key .list .btn{display:flex;width:100%;justify-content:center}.kdemo{display:flex;justify-content:space-between;align-items:center;margin:10px 0;padding:12px 14px;border-radius:14px;background:var(--in2)}.kdemo i,.kdemo em{display:block;font-style:normal}.kdemo i{color:#8ab4ff}.kdemo em{font-size:13px;opacity:.75}.kdemo svg{box-sizing:content-box;padding:7px;border-radius:10px;outline:2px solid #ffb35c;color:#ffb35c}#key summary{cursor:pointer;padding:8px 0;font-size:15px;text-decoration:underline;text-underline-offset:3px}#key details p{margin:0 0 8px;font-size:15px}\n#key,#move,#meD{')
one('const k=$("#gKey").value.trim(),m=$("#gMsg");','const k=cleanKey($("#gKey").value),m=$("#gMsg");')
one('"Google no aceptó esa clave ("+x+"). Cópiala completa desde AI Studio."','x===429||x>=500?"Google está ocupado. Espera un minuto y toca Activar otra vez.":"Esa clave no funcionó. Vuelve al paso 3, cópiala con el icono y pégala de nuevo."')
one('$("#gemB").onclick=()=>openKey();','const cleanKey=t=>(t.match(/AIza[\\w-]{30,}|AQ\\.[\\w.-]{20,}/)||[t.replace(/\\s+/g,"")])[0];$("#gLater").onclick=()=>$("#key").close();$("#gPaste").onclick=async()=>{const m=$("#gMsg");try{const t=await navigator.clipboard.readText();if(!t.trim())throw 0;$("#gKey").value=cleanKey(t);m.textContent="Clave pegada. Ahora toca Activar."}catch(e){$("#gKey").focus();m.textContent="Mantén el dedo en el recuadro y elige Pegar."}};$("#gemB").onclick=()=>openKey();')
h=h.replace('Conecta Gemini','Activa la voz')
open('site/isa/index.html','w').write(h)
# ---------- activación de Isabel con un enlace privado ----------
i=h.index('<dialog id="key"');j=h.index('</dialog>',i)+9;old=h[i:j]
ol=old[old.index('<ol class="list">'):old.index('</ol>')+5].replace('<button class="btn" type="button" id="gPaste" style="margin-top:10px">Pegar clave</button>','').replace('Vuelve a esta página y pega la clave aquí.','Vuelve a esta página y pégala arriba.')
h=h[:i]+'''<dialog id="key" class="glass pad" aria-labelledby="gH"><form id="keyForm" style="display:grid;gap:18px" autocomplete="off">
  <div class="row sp"><h2 id="gH">Activa la voz</h2><button type="button" class="ico" id="gX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <p class="lead">Toca el enlace de activación que te envió JuanPa y la app queda lista. También puedes copiar ese mensaje y pegarlo aquí.</p>
  <button class="btn" type="button" id="gPaste">Pegar</button>
  <label class="f">Mensaje o enlace de activación<input type="password" id="gKey" autocomplete="off" spellcheck="false" required></label>
  <button class="btn go" type="submit" id="gGo">Activar</button><small id="gMsg" role="status"></small>
  <button class="btn" type="button" id="gLater">Ahora no, solo escuchar frases</button><button class="btn" type="button" id="gDel" hidden>Desactivar la voz en este dispositivo</button>
  <details><summary>Prefiero usar mi propia cuenta de Google</summary>'''+ol+'''</details>
</form></dialog>
<dialog id="wel" class="glass pad" aria-labelledby="welH"><div class="stack"><h2 id="welH"></h2><p class="lead">Tu app está lista. Ya puedes conversar y practicar tu pronunciación. Cuando te pida usar el micrófono, toca Permitir.</p><small>Google puede usar tu voz y tus textos para mejorar sus productos, así que no cuentes datos privados.</small><button class="btn go" id="welB">Empezar</button></div></dialog>'''+h[j:]
one('#key,#move,#meD{width','#key,#move,#meD,#wel{width')
one('let gkey=GEM?LS.get("isa_gkey",""):"";','''const actKey=()=>{const m=location.hash.match(/^#activar=(.+)$/);if(!m)return"";let k="";try{k=(decodeURIComponent(m[1]).match(/AIza[\\w-]{30,}|AQ\\.[\\w.-]{20,}/)||[""])[0]}catch(e){}history.replaceState(null,"",location.pathname);if(k)LS.set("isa_gkey",k);return k};
const act0=actKey();let gkey=act0||LS.get("isa_gkey","");''')
one('addEventListener("hashchange",()=>{','const welcome=()=>{document.querySelectorAll("dialog[open]").forEach(d=>d.close());$("#welH").textContent="Hola, "+(me_.n||"Isabel");$("#wel").showModal()};$("#welB").onclick=()=>$("#wel").close();\naddEventListener("hashchange",()=>{const a=actKey();if(a){gkey=a;sample=gemSample;gemUI();voiceUI();welcome();return}')
one('if(!me_.n)openMe_();else if(GEM&&!gkey)openKey();','if(act0)welcome();else if(!gkey)openKey();')
one('$("#gemCard").hidden=!GEM;','$("#gemCard").hidden=!!gkey;')
one('<h2>Gemini en vivo</h2>','<h2>Voz y pronunciación</h2>')
one('"Clave pegada. Ahora toca Activar."','"Pegado. Ahora toca Activar."')
one('"Esa clave no funcionó. Vuelve al paso 3, cópiala con el icono y pégala de nuevo."','"No funcionó. Copia otra vez el mensaje completo que te envió JuanPa."')
h=h.replace('Gemini rechazó la clave. Revísala en el botón','La voz se desactivó. Pídele a JuanPa un enlace nuevo o revisa el botón')
open('site/isa/index.html','w').write(h)
# botón en la app de JuanPa: arma el enlace en su navegador, con su clave guardada
q=open('site/index.html').read()
def o2(a,b):
    global q
    assert q.count(a)==1,(q.count(a),a);q=q.replace(a,b)
o2('<div class="glass pad stack" id="gemLink">','<div class="glass pad stack" id="isaCard" hidden><div><h2>Activar la app de Isabel</h2><p class="lead" style="margin-top:8px">Copia un mensaje con su enlace, ya activado con tu clave. Envíaselo solo a ella: quien tenga el enlace puede usar tu clave.</p></div><button class="btn go" id="isaB">Copiar mensaje para Isabel</button><small id="isaM" role="status"></small></div>\n      <div class="glass pad stack" id="gemLink">')
o2('function gemUI(){','$("#isaB").onclick=async()=>{const t="Isabel, tu app de inglés ya está lista. Toca este enlace y empieza a practicar: "+new URL("isa/#activar="+encodeURIComponent(gkey),location.origin+location.pathname).href;try{await navigator.clipboard.writeText(t);$("#isaM").textContent="Copiado. Pégalo en el chat de Isabel."}catch(e){$("#isaM").textContent="No pude copiarlo. Toca el botón otra vez."}};\nfunction gemUI(){$("#isaCard").hidden=!gkey;')
open('site/index.html','w').write(q)
# ---------- celular y widget (solo la app de JuanPa) ----------
import shutil;shutil.copy('qr.js','site/qr.js')
q=open('site/index.html').read()
o2('#key,#move{','#key,#move,#cel{')
o2('<div class="glass pad stack" id="isaCard"','<div class="glass pad stack"><div><h2>Seguir en el celular</h2><p class="lead" style="margin-top:8px">Pasa tu progreso y tu conexión con Gemini al celular con un código QR.</p></div><button class="btn go" id="celB">Mostrar código</button></div>\n      <div class="glass pad stack" id="isaCard"')
o2('<dialog id="move"','''<dialog id="cel" class="glass pad" aria-labelledby="ceH"><div class="stack">
  <div class="row sp"><h2 id="ceH">Seguir en el celular</h2><button class="ico" id="ceX" aria-label="Cerrar" style="background:var(--in2)"><svg class="i"><use href="#i-x"/></svg></button></div>
  <p class="lead">Escanéalo con la cámara del celular y abre el enlace en Safari o Chrome.</p>
  <div id="ceQ" style="background:#fff;border-radius:16px;padding:16px;width:min(440px,100%);margin:0 auto"></div>
  <small id="ceM" role="status"></small>
  <button class="btn" id="ceC">Copiar enlace completo</button>
  <small>El código contiene tu clave de Gemini. No lo publiques ni lo compartas.</small></div></dialog>
<dialog id="move"''')
o2('due:d.getTime(),first:','t:Date.now(),due:d.getTime(),first:')
o2('$("#isaB").onclick=','''/* cada frase conserva su último repaso */
function mergeCards(c){let n=0;for(const [k,v] of Object.entries(c||{})){const o=cardState[k];if(!v||typeof v!=="object"||!(v.box>=1&&v.box<=4))continue;if(!o||(v.t||0)>(o.t||0)||((v.t||0)===(o.t||0)&&v.due>o.due)){cardState[k]={...o,...v,first:o?.first||v.first,p:Math.max(o?.p||0,v.p||0)};n++}}if(n)LS.set("nyc_cards",cardState);return n}
const b64u=a=>{let s="";a.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\\+/g,"-").replace(/\\//g,"_").replace(/=+$/,"")};
const pipe=async(a,T)=>new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(T)).arrayBuffer());
const celLink=async f=>{const ss=f===0?sessions:sessions.map(({ts,date,scn,min,F,C,P,I,S,lv,h,src})=>({ts,date,scn,min,F,C,P,I,S,lv,h,src})),d={v:1,k:gkey,hosts:f<2?hosts:{},cards:cardState,sessions:f<2?ss:ss.slice(-8),steps,modes,lvl};
  return location.origin+location.pathname+"#movil="+b64u(await pipe(new TextEncoder().encode(JSON.stringify(d)),new CompressionStream("deflate-raw")))};
$("#ceX").onclick=()=>$("#cel").close();
$("#celB").onclick=async()=>{$("#ceQ").innerHTML="";$("#ceM").textContent="Preparando…";$("#cel").showModal();try{
  if(!window.qrcode)await new Promise((a,b)=>{const s=document.createElement("script");s.src="qr.js";s.onload=a;s.onerror=b;document.head.append(s)});
  let u="",f=0;for(;f<3;f++){u=await celLink(f);if(u.length<640)break}
  if(u.length>1100){$("#ceM").textContent="Ya hay mucho progreso para un código. Usa Copiar enlace completo y ábrelo en el celular.";return}
  const r=qrcode(0,"L");r.addData(u,"Byte");r.make();$("#ceQ").innerHTML=r.createSvgTag({cellSize:4,margin:0,scalable:true});$("#ceQ svg").style.cssText="display:block;width:100%;height:auto";$("#ceM").textContent=f?"Incluye frases, calificaciones y conexión. Para llevar también tus correcciones, usa el enlace completo.":"Incluye todo tu progreso hasta ahora.";
  }catch(e){$("#ceM").textContent="No pude crear el código. Usa Copiar enlace completo."}};
$("#ceC").onclick=async()=>{try{const u=await celLink(0);await navigator.clipboard.writeText(u);$("#ceM").textContent="Copiado. Ábrelo en el celular."}catch(e){$("#ceM").textContent="No pude copiarlo. Toca otra vez."}};
/* #movil= trae el progreso; #frases=id&w= abre una frase y recibe lo repasado en el widget */
async function takeHash(){
  let m=location.hash.match(/^#movil=([\\w-]+)$/);
  if(m){history.replaceState(null,"",location.pathname);try{const a=Uint8Array.from(atob(m[1].replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0)),d=JSON.parse(new TextDecoder().decode(await pipe(a,new DecompressionStream("deflate-raw"))));if(d.v!==1||!Array.isArray(d.sessions))throw 0;
    if(typeof d.k==="string"&&d.k){gkey=d.k;LS.set("nyc_gkey",gkey);sample=gemSample}if(d.hosts?.n||d.hosts?.w||d.hosts?.l){hosts=d.hosts;LS.set("nyc_hosts",hosts)}
    const by=new Map(sessions.map(s=>[s.ts,s]));d.sessions.forEach(s=>by.has(s.ts)||by.set(s.ts,s));sessions=[...by.values()].sort((a,b)=>a.ts-b.ts);LS.set("nyc_sessions",sessions);mergeCards(d.cards);
    if(d.steps?.d===iso(today())){steps={d:d.steps.d,v:{...d.steps.v,...(steps.d===d.steps.d?steps.v:{})}};LS.set("nyc_steps",steps)}modes={...d.modes,...modes};LS.set("nyc_modes",modes);
    gemUI();voiceUI();renderAll();document.querySelectorAll("dialog[open]").forEach(x=>x.close());$("#ceQ").innerHTML="";$("#ceQ").hidden=$("#ceC").hidden=true;$("#cel .lead").textContent="Listo. Tu progreso y la conexión con Gemini ya están en este celular.";$("#cel small:last-child").textContent="";$("#cel").showModal()
  }catch(e){$("#ceQ").hidden=true;$("#ceM").textContent="Ese código no se pudo leer. Genera uno nuevo en el computador.";$("#cel").showModal()}return}
  m=location.hash.match(/^#frases=([\\w-]+)(?:&w=([\\w.,-]*))?$/);
  if(m){const c={};(m[2]||"").split(",").forEach(x=>{const [id,b,du,fi,t]=x.split("."),D=n=>{const u=new Date(n*864e5);return new Date(u.getUTCFullYear(),u.getUTCMonth(),u.getUTCDate())};const ms=parseInt(t,36)*1e3;if(CARDS.some(k=>k.id===id)&&+b>=1&&+du>2e4&&ms>0&&ms<Date.now()+6e4)c[id]={box:+b,due:D(+du).getTime(),first:iso(D(+fi)),day:iso(new Date(ms)),t:ms}});
    history.replaceState(null,"",location.pathname+"#frases");const n=mergeCards(c),k=CARDS.find(x=>x.id===m[1]);if(n)renderAll();show("frases");if(k&&!busyD){$("#deckFilter").value=dueDeck().some(x=>x.id===k.id)?"due":"all";newCard(k);stage="listen";renderDeck()}}}
$("#isaB").onclick=''')
o2('addEventListener("hashchange",()=>{','addEventListener("hashchange",()=>{if(/^#(movil|frases)=/.test(location.hash)){takeHash();return}')
o2('else if(GEM&&!gkey)openKey();' if 'else if(GEM&&!gkey)openKey();' in q else 'if(GEM&&!gkey)openKey();','if(/^#(movil|frases)=/.test(hash0))takeHash();else if(GEM&&!gkey)openKey();')
o2('d=d||{}; renderAll(); const h=location.hash.slice(1);','d=d||{}; renderAll(); const hash0=location.hash, h=hash0.slice(1);')
open('site/index.html','w').write(q)
