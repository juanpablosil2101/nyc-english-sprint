/* ---------- plan de 20 días y modo viaje ---------- */
const noon=d=>Math.round((d-new Date(2026,11,29))/DAY);           /* día calendario local: 0 = 29 dic */
const dayIdx=()=>noon(today()), inTrip=()=>dayIdx()>=DAYS&&dayIdx()<DAYS+TRIPDAYS.length, after=()=>dayIdx()>=DAYS+TRIPDAYS.length;
const planDay=()=>Math.min(DAYS-1,Math.max(0,dayIdx()));
const daysLeft=()=>Math.max(0,DAYS-dayIdx());
const phaseOf=i=>PH.find(p=>i+1>=p.d[0]&&i+1<=p.d[1]);
let modes=LS.get("nyc_modes",{});
const isLight=i=>i in modes?!!modes[i]:!!PLAN[i][3];
const minOf=i=>isLight(i)?15:45;
const FULL=()=>(inTrip()||after()?5:minOf(planDay()))*6e4;
function todayPlan(){
  if(inTrip()||after()){const k=Math.min(TRIPDAYS.length-1,dayIdx()-DAYS),t=TRIPDAYS[k];return{kind:"trip",k,t,scn:byId(t[2][0]),all:t[2].map(byId)}}
  const i=planDay(),[a,b,h]=PLAN[i],light=isLight(i);
  return{kind:"plan",i,light,p:phaseOf(i),scn:byId(a),two:light||b==null?null:byId(b),story:light||h==null?null:h};
}
const inPlan=s=>noon(new Date(s.date+"T00:00"))>=-1;               /* cuenta desde la noche del 28 */
const planned=()=>sessions.filter(inPlan);
function scnStats(id){const s=sessions.filter(x=>x.scn==id);return{n:s.length,last:s.at(-1)?.S??null,best:s.length?Math.max(...s.map(x=>+x.S||0)):null}}
function streak(){const set=new Set(sessions.map(s=>s.date));let n=0,d=today();const back=()=>d.setDate(d.getDate()-1);if(!set.has(iso(d)))back();while(set.has(iso(d))){n++;back()}return n}
const total=()=>planned().reduce((a,s)=>a+(+s.min||0),0);
const goal=()=>PLAN.reduce((a,_,i)=>a+minOf(i),0);
const expected=()=>PLAN.reduce((a,_,i)=>a+(i<dayIdx()?minOf(i):0),0);   /* solo días ya terminados */
function pace(){if(inTrip())return["ok","En New York"];if(after())return["ok","Viaje completo"];const t=total(),x=expected();return dayIdx()<0?["ok","Empiezas mañana"]:!x?["ok","Día 1"]:t>=x*.75?["ok","En ritmo"]:t>=x*.4?["mid","Un poco atrás"]:["no","Por recuperar"]}
const stateOf=b=>b==null?["na","Sin practicar"]:b>=3.5?["ok","Listo"]:b>=3?["mid","Casi"]:["no","Reforzar"];
/* frases: entran cuando su escenario aparece en el plan, máximo 10 nuevas al día */
function opened(){const n=Math.min(DAYS-1,Math.max(0,dayIdx())),o=[];for(let i=0;i<=n;i++)[PLAN[i][0],PLAN[i][1]].forEach(x=>{if(x&&x!==99&&!o.includes(x))o.push(x)});if(inTrip()||after())SCN.forEach(s=>o.includes(s.id)||o.push(s.id));return o}
function dueDeck(){
  if(inTrip()){const ids=todayPlan().t[2];return CARDS.filter(c=>ids.includes(c.s)&&!(cardState[c.id]?.day===iso(today())))}
  const A=ALL(), rev=A.filter(c=>cardState[c.id]&&cardState[c.id].due<=Date.now()), t=iso(today()), used=A.filter(c=>cardState[c.id]?.first===t).length;
  const fresh=[...myFixes().filter(c=>!cardState[c.id]),...opened().flatMap(id=>CARDS.filter(c=>c.s===id&&!cardState[c.id]))].slice(0,Math.max(0,NEWMAX-used));
  return [...rev,...fresh];
}
/* tus propios errores se vuelven tarjetas */
function myFixes(){return sessions.flatMap(s=>(s.fx||(s.err?.includes(" → ")?[{said:s.err.split(" → ")[0],better:s.err.split(" → ")[1]}]:[])).map((f,i)=>({id:"x"+s.ts+"-"+i,s:+s.scn,es:"Dilo mejor: «"+f.said+"»",en:f.better,mine:1}))).concat(sessions.flatMap(s=>(s.pr||[]).map((x,i)=>({id:"p"+s.ts+"-"+i,s:+s.scn,es:"Pronuncia bien: "+x.word,en:x.phrase,tip:x.tip,mine:1})))).slice(-18)}
const ALL=()=>[...myFixes(),...CARDS];
/* lo más importante que ya debía estar practicado y no lo está */
function pending(){const i=dayIdx();if(i<1||i>=DAYS)return null;const seen=[];for(let k=0;k<i;k++)[PLAN[k][0],PLAN[k][1]].forEach(x=>{if(x!=null&&x!==99&&!seen.includes(x))seen.push(x)});
  const t=todayPlan(),skip=[t.scn.id,t.two?.id];const w={casa:0,gente:1,ciudad:2};return seen.filter(x=>!skip.includes(x)&&!(x===0&&i>7)&&!planned().some(s=>s.scn==x)).map(byId).sort((a,b)=>(w[a.g]??0)-(w[b.g]??0))[0]||null}

