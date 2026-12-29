/* ---------- hoy ---------- */
function renderHeader(){
  const d=daysLeft(), trip=inTrip(), pct=Math.round(Math.min(1,Math.max(0,dayIdx()/DAYS))*100), st=streak(), [c,l]=pace(), n=dueDeck().length;
  $("#kLead").textContent=trip?"Hoy en New York es el día":after()?"Practicaste":"Vuelas a New York en";
  $("#kDays").textContent=trip?dayIdx()-DAYS+1:after()?sessions.length:d; $("#kDaysU").textContent=trip?"de "+TRIPDAYS.length:after()?pl(sessions.length,"sesión","sesiones"):pl(d,"día","días");
  $("#kPct").textContent=pct+"%"; $("#kTrack i").style.width=pct+"%";
  $("#kWeek").textContent=planDay()+1+" de "+DAYS; $("#kStreak").textContent=st+" "+pl(st,"día","días");
  $("#kHours").textContent=(total()/60).toFixed(1)+" de "+Math.round(goal()/60);
  $("#pace .dot").className="dot "+c; $("#paceT").textContent=l; $("#pace").setAttribute("aria-label","Ritmo: "+l+". Ver métricas");
  $("#tileFr").textContent=n?n+" "+pl(n,"frase","frases"):"Al día";
}
let steps=LS.get("nyc_steps",{});
const tick2=(id,v)=>{const key=iso(today());if(steps.d!==key)steps={d:key,v:{}};if(Array.isArray(steps.v))steps.v={};steps.v[id]=v;LS.set("nyc_steps",steps);const b=$("#st-"+id);if(b)b.checked=v};
function renderToday(){
  const t=todayPlan(), s=t.scn, trip=t.kind==="trip", key=iso(today()); if(steps.d!==key||Array.isArray(steps.v)) steps={d:key,v:{}};
  $("#tileSes").textContent=s.n; $("#pinT").textContent="Hoy: "+s.n; $("#mode").hidden=trip;
  $("#todayLabel").textContent=trip?`Día ${t.k+1} del viaje, 5 minutos antes de salir`:`${dayIdx()<0?"Mañana, día":"Día"} ${t.i+1}, ${t.p.t.toLowerCase()}`;
  $("#todayTitle").textContent=trip?t.t[1]:s.n; $("#todayWhy").textContent=trip?"Repasa en voz alta las frases que vas a usar hoy y calienta con un roleplay corto.":s.goal;
  document.querySelectorAll("#mode button").forEach(b=>{b.setAttribute("aria-pressed",!trip&&(+b.dataset.m===1)===t.light);b.onclick=()=>{modes[t.i]=+b.dataset.m;LS.set("nyc_modes",modes);if(!end)left=FULL();renderAll();drawT()}});
  const L=trip?[["fr","Frases de hoy","Escucha y responde","3",()=>show("frases")],...t.all.map((x,k)=>["r"+k,x.n,"Roleplay corto","2",()=>openRp(x)]),...(t.k>=3?[["h",STORY[t.k<8?5:6].t,"Para contarla esta noche en la casa","4",()=>openStory(t.k<8?5:6)]]:[])]
   :t.light?[["fr","Escucha y repite","Frases nuevas y repaso, con corrección","5",()=>show("frases")],["r1",s.n,"Roleplay corto, 6 turnos","8",()=>openRp(s)],["fin","Cierre","Repite tus correcciones en voz alta","2",null]]
   :[["fr","Escucha y repite","Frases nuevas y repaso, con corrección","8",()=>show("frases")],["r1",s.n,s.id===0?"Entrevista para medir tu nivel":"Roleplay principal","12",()=>openRp(s)],
     ...(t.story!=null?[["h",STORY[t.story].t,"Misma historia en 90, 60 y 45 segundos","6",()=>openStory(t.story)]]:[]),
     ...(t.two?[["r2",t.two.n,"Segundo roleplay","12",()=>openRp(t.two)]]:[]),["fin","Cierre","Repite 5 veces tus correcciones, en voz alta","7",null]];
  $("#todaySteps").innerHTML=L.map(x=>`<li><input class="ck" type="checkbox" id="st-${x[0]}" aria-label="Hecho: ${esc(x[1])}" ${steps.v[x[0]]?"checked":""}><${x[4]?"button":"div"} class="go-l" data-s="${x[0]}"><span class="g"><b>${esc(x[1])}</b><small>${esc(x[2])}</small></span><small class="num">${x[3]} min</small>${x[4]?'<svg class="i"><use href="#i-next"/></svg>':""}</${x[4]?"button":"div"}></li>`).join("");
  L.forEach(x=>{$("#st-"+x[0]).onchange=e=>{tick2(x[0],e.target.checked);cta()};if(x[4])$(`[data-s="${x[0]}"]`).onclick=x[4]});
  const cta=()=>{const nx=L.find(x=>x[4]&&!steps.v[x[0]]);$("#startRp").textContent=!nx?"Practicar otra vez":nx===L[0]?"Empezar a escuchar":"Seguir: "+nx[1];$("#startRp").onclick=(nx||L.find(x=>x[0][0]==="r"))[4]}; cta(); cta2=cta;
  $("#gateNow").innerHTML=trip?`<b>Meta de hoy</b><p><small>Una charla de 5 minutos con alguien nuevo, con tres preguntas tuyas.</small></p>`:`<b>Meta de esta fase</b><p><small>${esc(t.p.gate)}</small></p>`;
  const pd=trip?null:pending(); $("#late").hidden=!pd; if(pd){$("#late").innerHTML=`<div class="row sp"><div><b>Por recuperar</b><p><small>${esc(pd.n)}. Aún no lo practicas.</small></p></div><button class="btn" id="lateB">Practicar</button></div>`;$("#lateB").onclick=()=>openRp(pd)}
  const say=m=>{$("#copyMsg").hidden=false;$("#copyMsg").textContent=m};
  $("#copyVoice").onclick=async()=>{try{await navigator.clipboard.writeText(voicePrompt(s));say("Copiado. Pégalo en un chat nuevo de Claude y activa el modo voz. Al final registra los puntajes con el botón +.")}catch(e){say("Tu navegador no dejó copiar. Prueba desde Chrome o practica aquí con el roleplay.")}};
}
let cta2=()=>{};
let kitI=0;
function renderKit(){$("#kitSeg").innerHTML=KIT.map((k,i)=>`<button aria-pressed="${i===kitI}">${k[0]}</button>`).join("");[...$("#kitSeg").children].forEach((b,i)=>b.onclick=()=>{kitI=i;renderKit()});$("#kit").innerHTML=KIT[kitI][1].map(x=>`<li>${sayBtn(x)}</li>`).join("")}

/* ---------- anfitriones: privado por persona ---------- */
let hosts=LS.get("nyc_hosts",{}), hostDoc=null;
async function loadHosts(){try{const u=await window.claude.use("user"),id=await u?.id?.();if(!id||!db)return;hostDoc=db.collection("data/users/"+id).doc("anfitriones");const d=await hostDoc.get();const v=d?.data?.();if(v){hosts=v;LS.set("nyc_hosts",hosts);renderHosts()}}catch(e){hostDoc=null}}
function renderHosts(){const has=hosts.n||hosts.w||hosts.l||hosts.s;$("#hostSum").textContent=has?[hosts.n,hosts.w,hosts.l].filter(Boolean).join(". ")||"Perfil guardado.":"Son con quienes más vas a hablar. Cuéntale a la IA quiénes son y los roleplays se parecerán más a ellos.";$("#hostBtn").textContent=has?"Editar":"Contarle a la IA cómo son"}
$("#hostBtn").onclick=()=>{$("#hoN").value=hosts.n||"";$("#hoW").value=hosts.w||"";$("#hoL").value=hosts.l||"";$("#hoS").value=hosts.s||"";$("#hosts").showModal()};
$("#hoX").onclick=()=>$("#hosts").close();
$("#hostForm").onsubmit=async e=>{e.preventDefault();hosts={n:$("#hoN").value.trim(),w:$("#hoW").value.trim(),l:$("#hoL").value.trim(),s:$("#hoS").value};LS.set("nyc_hosts",hosts);renderHosts();$("#hosts").close();try{await hostDoc?.set(hosts)}catch(e){}};
const hostCtx=s=>s.host?`Host couple facts: ${hosts.n?"names: "+hosts.n+". ":""}${hosts.w?"jobs: "+hosts.w+". ":""}${hosts.l?"they like: "+hosts.l+". ":""}${hosts.s?"language: "+hosts.s+". ":""}The learner and his girlfriend stay in their apartment in Queens for two weeks. Never invent facts that contradict this.`:"";

/* ---------- ruta, viaje y escenarios ---------- */
let rv="plan";
function renderRoute(){
  const trip=inTrip(), i=planDay(), now=phaseOf(i), V=rv==="viaje";
  $("#rL").textContent=V?"Tu viaje dura":"Vas en la fase"; $("#rN").textContent=V?TRIPDAYS.length:now.n; $("#rU").textContent=V?"días":"de "+PH.length;
  $("#rT").textContent=V?"Cada día tiene los escenarios y frases que vas a necesitar. Toca uno para ensayarlo.":now.t+". "+now.desc;
  document.querySelectorAll("#rSeg button").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.r===rv);b.onclick=()=>{rv=b.dataset.r;renderRoute()}});
  $("#route").hidden=V; $("#trip").hidden=!V;
  $("#route").innerHTML=PH.map(p=>{const c=trip||after()||p.n<now.n?"done":p.n===now.n?"now":"", ds=[];for(let k=p.d[0]-1;k<p.d[1];k++){const [a,b]=PLAN[k];ds.push(`<li><div class="g"><small>Día ${k+1}, ${minOf(k)} min</small>${[a,b].filter(x=>x!=null).map(x=>`<div>${esc(byId(x).n)}</div>`).join("")}</div></li>`)}
   return `<li class="${c}"><span class="n">${p.n}</span><h3>${p.t}</h3><p class="lead">${esc(p.desc)}</p><div class="in"><ul class="list">${ds.join("")}</ul></div><p><b>Meta:</b> ${esc(p.gate)}</p></li>`}).join("")
   +`<li class="${trip?"now":""}"><span class="n"><svg class="i"><use href="#i-plane"/></svg></span><div class="row sp"><h3>New York</h3><small>18 de enero</small></div><p class="lead">La app cambia a modo viaje: 5 minutos cada mañana con las frases del día.</p></li>`;
  $("#trip").innerHTML=TRIPDAYS.map((t,k)=>`<div class="day ${trip&&k===dayIdx()-DAYS?"now":""}"><div class="n"><small>${t[0]}</small><b class="num">${k+1}</b></div><div><b>${esc(t[1])}</b><div class="chips">${t[2].map(x=>`<button data-x="${x}">${esc(byId(x).n)}</button>`).join("")}</div></div></div>`).join("");
  document.querySelectorAll("#trip [data-x]").forEach(b=>b.onclick=()=>openRp(byId(b.dataset.x)));
}
function renderScn(){
  $("#eN").textContent=SCN.filter(s=>(scnStats(s.id).best??0)>=3.5).length; $("#eT").textContent="de "+SCN.length;
  const t=todayPlan(), T=t.kind==="trip"?t.t[2]:[t.scn.id,t.two?.id];
  $("#scnGrid").innerHTML=Object.entries(GR).map(([g,l])=>`<h2 class="gh">${l}</h2><ul class="scn">`+SCN.filter(s=>s.g===g).map(s=>{const st=scnStats(s.id),[c,l]=stateOf(st.best),h=T.includes(s.id);
   return `<li><button data-id="${s.id}" class="${h?"today":""}"><span class="n">${SCN.indexOf(s)+1}</span><b>${esc(s.n)}</b><small>${esc(s.goal)}</small>
   <span class="${c}"><span class="row sp"><small class="${c}">${h?"Hoy, "+l.toLowerCase():l}</small><small>${st.n} ${pl(st.n,"sesión","sesiones")}</small></span><span class="mt" style="display:block"><i style="width:${(st.best??0)*20}%"></i></span></span></button></li>`}).join("")+"</ul>").join("");
  document.querySelectorAll("#scnGrid button").forEach(b=>b.onclick=()=>openRp(byId(b.dataset.id)));
}

