/* ---------- perfil de ella: va antes de armar las tarjetas ---------- */
const JOBS={nurse:["Enfermería","I'm a nurse in Colombia.","I'm a nurse back home. What about you?","a Colombian nurse"],health:["Salud, otra área","I work in health care in Colombia.","I work in health care back home. What about you?","a Colombian health care professional"],teacher:["Educación","I'm a teacher in Colombia.","I'm a teacher back home. What about you?","a Colombian teacher"],design:["Diseño o marketing","I work in marketing in Colombia.","I work in marketing back home. What about you?","a Colombian marketing professional"],office:["Administración o finanzas","I work in finance in Colombia.","I work in finance back home. What about you?","a Colombian finance professional"],sales:["Ventas o servicio al cliente","I work in sales in Colombia.","I work in sales back home. What about you?","a Colombian sales professional"],tech:["Tecnología","I work for a tech company in Colombia.","I work in tech back home. What about you?","a Colombian tech professional"],own:["Negocio propio","I run a small business in Colombia.","I run a small business back home. What about you?","a Colombian small business owner"],study:["Estudio","I'm a student in Colombia.","I'm a student back home. What about you?","a Colombian student"],other:["Otro","I have a full-time job in Colombia.","I have a full-time job back home. What about you?","a Colombian professional"]};
let me_={n:"Isabel",j:"nurse"};try{me_=JSON.parse(localStorage.getItem("nyc_me"))||me_}catch(e){}
const JOB=JOBS[me_.j]||JOBS.other, JK=JOBS[me_.j]?me_.j:"other";
{const f=id=>SCN.find(s=>s.id===id);
f(13).who="the host couple opening the door of their apartment: she is an old friend of the learner, he is her husband and has not met the learner's boyfriend before";
f(17).goal="Reaccionar, pedir contexto, entrar en el tema y opinar sin quedarte por fuera.";
f(19).goal="Agradecer algo concreto, recordar un momento e invitarlos a Colombia.";
SCN.splice(SCN.findIndex(s=>s.id===12)+1,0,
 {id:20,g:"ciudad",n:"Moverte por tu cuenta",who:"first a rideshare driver, then an overly curious stranger, and finally a helpful station agent late in the evening",goal:"Verificar el carro, poner límites con cortesía, pedir ayuda y avisar dónde estás."},
 {id:21,g:"ciudad",n:"Escapada a Boston",who:"a train conductor on the way to Boston, and then an apartment host at check-in",goal:"Confirmar tren y parada, coordinar la llegada, resolver un problema del alojamiento y pedir una recomendación."});
PLAN[12]=[21,11,1,0];PLAN[15]=[20,null,null,1];
TRIPDAYS[13][2]=[5,15];
TRIPDAYS.splice(14,1,["Lun","Teleférico de Roosevelt Island y tarde tranquila",[20,14]],["Mar","Museos y cena en East Harlem",[9,5]],["Mié","Tren a Boston y recorrido por el centro",[21,12]],["Jue","Harvard, brunch y regreso a New York",[21,6]],["Vie","SoHo y museo por la noche",[7,9]],["Sáb","Queens, arte y noche de museo",[20,8]],["Dom","Brunch de despedida y maleta",[5,19]],["Lun","Vuelo de regreso",[12,20]]);
Object.assign(STORY[0],{en:["I'm from Medellín, and I work in…","What I like most about my job is…","Outside of work, I'm really into…"]});
STORY[2].q="Cómo conociste a tu novio: dónde, qué pasó y qué pensaste.";
RAW[8][0]=["Cuando te presentan","Hey, nice to meet you! I'm JuanPa's girlfriend."];
RAW[8][1]=["Explicar de dónde los conoces","She's an old friend of mine. We're staying with them."];
RAW[8][2]=["Decir a qué te dedicas",JOB[2]];
RAW[10][0]=["Pedir en la barra","Can I get a margarita, please?"];
RAW[10][2]=["Brindar en tu cumpleaños","Thank you all for coming. Cheers!"];
RAW[10][3]=["Presentar a tu novio","This is my boyfriend. We're celebrating my birthday!"];
RAW[1][1]=["Cuánto te quedas","Three weeks. I fly home on February eighth."];
RAW[1][3]=["A qué te dedicas",JOB[1]];
RAW[2][1]=["Verificar el carro antes de subir","Hi, who are you here to pick up?"];
RAW[5][0]=["Llegar con reserva","Hi, we have a reservation for two at seven."];
RAW[6][3]=["Vas en sentido contrario",RAW[6][3][1]];
RAW[12][1]=["Deletrear","Can I spell my last name for you?"];
RAW[20]=[["Poner un límite con cortesía","I'm good, thanks. Have a nice night."],["Pedir ayuda a alguien del lugar","Excuse me, could you help me for a second?"],["Avisar dónde estás","I'm on my way. I'll text you when I get there."],["Preguntar por la ruta más segura","What's the safest way to get back to Queens?"]];
RAW[21]=[["Confirmar el tren","Is this the train to Boston?"],["Coordinar la llegada","Hi, I'm checking in today. Is two o'clock okay?"],["Algo no funciona","The heat isn't working. Could you take a look?"],["Pedir una recomendación","Is there a good place for brunch near here?"]];
}
const ME={name:me_.n||"a woman from Medellín",desc:JOB[3],stay:"three weeks",ctx:"The learner is an old friend of the wife. She and her boyfriend JuanPa stay in their apartment in Queens; she stays for three weeks.",who:"isa"};
