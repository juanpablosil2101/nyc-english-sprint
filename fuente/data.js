const TRIP=new Date("2027-01-18T00:00:00-05:00"), BACK=new Date("2027-02-01T00:00:00-05:00"), START=new Date("2026-12-29T00:00:00-05:00"), DAYS=20;
/* host:1 = usa el perfil de los anfitriones en el roleplay; g = grupo */
const GR={casa:"En la casa",gente:"Reuniones y gente nueva",ciudad:"En la ciudad"};
const SCN=[
 {id:13,g:"casa",host:1,n:"Llegar a la casa",who:"the host couple opening the door of their apartment: she is an old friend of the learner's girlfriend, he is her husband and is meeting the learner for the first time",goal:"Saludar, agradecer, entregar un detalle y preguntar cómo funciona la casa."},
 {id:14,g:"casa",host:1,n:"Convivir cada día",who:"the husband of the host couple: first in the kitchen on a weekday morning, making coffee, and then that evening when everyone is back home",goal:"Saludar, ofrecer ayuda, pedir permiso para usar algo, preguntar cómo les fue y avisar a qué hora vuelves."},
 {id:15,g:"casa",host:1,n:"Cena y sobremesa",who:"the host couple at the dinner table, curious and relaxed, after a long day",goal:"Contar una historia corta, preguntar de vuelta y sostener 3 minutos de charla; luego intenta llegar a 5."},
 {id:16,g:"casa",host:1,n:"Planear juntos",who:"the host couple deciding tomorrow's plan with the learner; they have a car and strong opinions about the city",goal:"Proponer, aceptar, decir que no con tacto y acordar hora y lugar."},
 {id:19,g:"casa",host:1,n:"Despedirse y agradecer",who:"the host couple on the learner's last night, saying goodbye",goal:"Agradecer algo concreto, recordar un momento e invitarlos a Colombia."},
 {id:8,g:"gente",host:1,n:"Conocer a sus amigos",who:"a friend of the hosts who has just been introduced to the learner at a small gathering",goal:"Presentarte en 30 segundos, encontrar algo en común y seguir la charla."},
 {id:17,g:"gente",host:1,n:"Entrar en una charla de grupo",who:"three friends of the hosts (Mia, Chris and Dan) chatting with each other at a house party, in short, casual lines; every few lines leave an opening, but do not ask the learner directly unless they stay out twice; start every line with the speaker's name and a colon",goal:"Reaccionar, pedir contexto, entrar en el tema y opinar sin quedarte por fuera."},
 {id:18,g:"gente",host:1,n:"Carretera y chalet",who:"the host's husband driving three hours to the mountain with the learner in the passenger seat",goal:"Charla larga: música, trabajo, viajes, silencios cómodos y cambios de tema."},
 {id:10,g:"gente",n:"Fiesta, bar y brindis",who:"a bartender at a loud rooftop bar, and then a stranger who joins the birthday group",goal:"Pedir en la barra, presentar a tu grupo, brindar y cerrar una charla."},
 {id:1,g:"ciudad",n:"Inmigración en JFK",who:"a CBP officer at JFK passport control",goal:"Responder corto y con la verdad: motivo, duración, dónde te quedas, trabajo y regreso."},
 {id:2,g:"ciudad",n:"Del aeropuerto a la casa",who:"first an AirTrain station agent at JFK, then a rideshare driver",goal:"Encontrar el tren o el punto de recogida, confirmar destino y equipaje."},
 {id:4,g:"ciudad",n:"Pizza, bagels y deli",who:"a fast-talking cashier at a busy New York bagel shop with a line behind the learner",goal:"Pedir, personalizar, aclarar y pagar sin frenar la fila."},
 {id:5,g:"ciudad",n:"Brunch y restaurante",who:"a host and then a server at a busy Manhattan restaurant on a special occasion",goal:"Llegar con reserva, pedir recomendación, corregir un error y dividir la cuenta."},
 {id:6,g:"ciudad",n:"Subway y direcciones",who:"a New Yorker on the platform during a weekend service change",goal:"Confirmar línea y sentido, local o express, y qué hacer si cambió la ruta."},
 {id:7,g:"ciudad",n:"Outlet y devoluciones",who:"a sales associate at an outlet mall",goal:"Tallas, probarse, descuentos, devolver o cambiar."},
 {id:9,g:"ciudad",n:"Miradores y museos",who:"a ticket agent at a busy observation deck",goal:"Hora de entrada, cambiar el cupo, seguridad, maletas y fotos."},
 {id:3,g:"ciudad",n:"Alquiler y pistas de nieve",who:"a rental shop technician and then a snowboard instructor at a ski mountain",goal:"Alquilar equipo, decir tu nivel, entender una instrucción y avisar si algo duele."},
 {id:12,g:"ciudad",n:"Reservas y trenes",who:"a restaurant host on the phone, and then an Amtrak agent at the station",goal:"Reservar, cambiar la hora, deletrear tu nombre y resolver un retraso."},
 {id:11,g:"ciudad",n:"Farmacia y emergencia",who:"a pharmacist at a 24-hour pharmacy, and later a police officer",goal:"Explicar qué te pasa, entender la indicación y pedir ayuda."}];
const DIAG={id:0,n:"Diagnóstico",who:"Sam, a friendly American conversation examiner. Start with very easy questions and raise the difficulty every two turns: present, past, future plans, opinion, hypothetical. Ask one question per turn and never correct",goal:"8 respuestas para medir tu nivel real y ajustar la dificultad."};
const SIM={id:99,host:1,n:"Ensayo general",who:"several people through one full day in New York, changing scene every three learner turns and announcing it in brackets: the hosts at breakfast, a subway stranger, a server, and a group of the hosts' friends at night",goal:"Un día completo encadenado, sin pistas."};
/* día: [escenario principal, segundo o null, historia o null, liviano] desde el 29 de diciembre */
const PLAN=[
 [0,13,0,0],[8,1,0,0],[13,null,null,1],[14,null,null,1],[14,2,1,0],
 [15,4,2,0],[16,5,2,0],[15,12,3,0],[8,7,3,0],[17,6,4,0],
 [18,3,4,0],[10,9,1,0],[17,11,1,0],
 [15,null,null,1],[19,null,null,1],[18,null,null,1],[17,null,null,1],[16,null,null,1],
 [99,13,2,0],[1,null,null,1]];
const PH=[
 {n:1,t:"Romper el hielo",d:[1,5],desc:"Diagnóstico, tu presentación, la llegada y los primeros días en la casa.",gate:"Presentarte en 30 segundos y saludar a los anfitriones sin pausas de más de 5 segundos."},
 {n:2,t:"Vivir con ellos",d:[6,9],desc:"Sobremesa, planes juntos y conocer a sus amigos.",gate:"3 minutos de sobremesa en inglés con al menos 3 preguntas tuyas."},
 {n:3,t:"Grupo y ciudad",d:[10,13],desc:"Charlas de grupo, carretera, nieve y fiesta.",gate:"Entrar 3 veces en una charla de grupo sin que te pregunten, y hacer al menos 1 pregunta."},
 {n:4,t:"Mantener el ritmo",d:[14,18],desc:"Cinco días de 15 minutos desde el celular, para la semana del 11 al 15.",gate:"Completar los 5 días y decir 8 de cada 10 tarjetas de repaso sin mirar el inglés."},
 {n:5,t:"Ensayo general",d:[19,20],desc:"Un día completo de New York y repaso de inmigración antes de volar.",gate:"Logro de 3 o más en el ensayo general, sin pasarte al español."}];
const STORY=[
 {t:"Quién soy y qué hago",q:"Nombre, ciudad, trabajo en palabras simples y algo que te gusta.",en:["I'm from Medellín, and I work in tech.","Basically, I help companies automate boring work.","Outside of work, I'm really into…"]},
 {t:"Medellín en un minuto",q:"Cómo es, qué cambió y qué les mostrarías si van.",en:["People call it the city of eternal spring.","What surprises most visitors is…","If you ever come, I'd take you to…"]},
 {t:"Cómo nos conocimos",q:"Cómo conociste a tu novia: dónde, qué pasó y qué pensaste.",en:["So, funny story…","At first I thought…, but then…","And we've been together ever since."]},
 {t:"Algo que salió mal en un viaje",q:"Un problema de viaje: situación, problema y cómo terminó.",en:["This one time, we were in…","The worst part was…","Looking back, it's pretty funny."]},
 {t:"Un reto que me costó",q:"Algo difícil que lograste: por qué empezaste y qué aprendiste.",en:["I'd never done anything like it before.","Halfway through, I almost gave up.","It taught me that…"]},
 {t:"Mi primera impresión de New York",q:"Qué esperabas, qué te sorprendió y qué quieres repetir.",en:["I expected it to be…, but it's actually…","What I love so far is…","I could get used to this."]},
 {t:"Mi mejor día aquí",q:"Cuenta un día completo en orden, como si volvieras a la casa por la noche.",en:["We started the day at…","After that, we ended up…","The highlight was definitely…"]}];
/* día de viaje: [día de la semana, qué pasa, escenarios] */
const TRIPDAYS=[
 ["Lun","Vuelo de ida",[1]],["Mar","Llegada, primera pizza y primera noche en la casa",[1,2,13]],["Mié","Outlet y hockey opcional",[7,18]],["Jue","Brunch de celebración, High Line, mirador y tacos",[5,9,10]],
 ["Vie","Carretera a la montaña y primera tarde de nieve",[18,3]],["Sáb","Snowboard y cena en el chalet",[3,15]],["Dom","Regreso y noche tranquila en casa",[14,16]],["Lun","Downtown, ferry, puente y museo",[9,6]],
 ["Mar","Midtown y mirador",[9,5]],["Mié","SoHo, Chinatown y East Village",[7,4]],["Jue","Washington en tren, ida y vuelta",[12,9]],["Vie","Central Park, Jersey City y patinaje",[6,16]],
 ["Sáb","Fiesta de cumpleaños: brunch, terraza y noche",[10,17,8]],["Dom","Broadway y cena de despedida",[5,19]],["Lun","Vuelo de regreso",[12]]];
const KIT=[
 ["Reparar",["Sorry, I missed that. What did you say?","Could you say that a little slower?","What does “…” mean?","You mean…, right?","How do you say… in English?"]],
 ["Reaccionar",["No way! Seriously?","That sounds amazing.","Oh no, what happened?","That makes sense.","Same here!"]],
 ["Devolver",["What about you?","How did you guys end up here?","What was that like?","So what happened next?","What do you recommend?"]]];
const ME={name:"JuanPa",desc:"a Colombian tech professional",stay:"two weeks",ctx:"The learner and his girlfriend stay in their apartment in Queens for two weeks.",who:"jp"};
const RAW={
 13:[["Te abren la puerta","Hi! It's so nice to finally meet you!"],["Agradecer que te reciben","Thank you so much for having us."],["Entregar un detalle","We brought you a little something from Colombia."],["Preguntar por los zapatos","Should I take my shoes off?"],["Preguntar reglas de la casa","Is there anything we should know about the apartment?"]],
 14:[["Buenos días en la cocina","Morning! Did you sleep well?"],["Ofrecer ayuda","Can I give you a hand with that?"],["Pedir permiso para usar la lavadora","Is it okay if I do some laundry later?"],["Preguntar por su día","How was work today?"],["Avisar a qué hora vuelves","We'll be back around ten. Is that okay?"]],
 15:[["Elogiar la comida","This is so good! Did you make it yourself?"],["Preguntar cómo se conocieron","So, how did you two meet?"],["Empezar una historia","That reminds me of the time we got lost in…"],["Decir que ya no quieres más comida","No more for me, thanks. I'm stuffed!"],["Ofrecerte a lavar los platos","You cooked, so let me do the dishes."]],
 16:[["Proponer un plan","How about we go to Brooklyn tomorrow?"],["Aceptar con ganas","I'm down! What time works for you?"],["Decir que no con tacto","I think we'll take it easy tonight, but thanks for inviting us."],["Dejar que ellos elijan","We're up for anything. What would you do?"],["Acordar punto y hora","Let's meet in front of the station at six."]],
 19:[["Agradecer algo concreto","Thank you for everything. You made us feel at home."],["Recordar un momento","My favorite part was dinner at the cabin."],["Invitarlos","You have to come visit us in Colombia."],["Dejar la puerta abierta","Let's keep in touch, okay?"],["Despedirte","Take care. We're going to miss you guys!"]],
 8:[["Cuando te presentan","Hey, I'm Juan Pablo, but everyone calls me JuanPa."],["Explicar de dónde los conoces","We're staying with them. She's an old friend of my girlfriend's."],["Explicar tu trabajo fácil","I work in tech. I help companies automate the boring stuff."],["Encontrar algo en común","No way, me too! How did you get into that?"],["Preguntar por el grupo","So how do you all know each other?"]],
 17:[["Te perdiste algo","Wait, I missed that. Who are we talking about?"],["Entrar en el tema","Oh, that happened to me too!"],["Estar de acuerdo","Yeah, I totally agree."],["No estar de acuerdo","I see your point, but I'm not so sure."],["Opinar sobre algo de tu país","It's kind of different in Colombia, actually."]],
 18:[["Música en el carro","Do you mind if I play some music?"],["Retomar un tema","So you were telling me about your job."],["Preguntar por su historia","Did you grow up in New York?"],["Parar en el camino","Could we stop for coffee somewhere?"],["Ofrecer pagar la gasolina","Let me pay for gas."]],
 10:[["Pedir en la barra","Can I get two beers, please?"],["Preguntar qué hay","What do you have on tap?"],["Brindar","Here's to the birthday girl. Cheers!"],["Presentar a tu novia","This is my girlfriend. It's her birthday!"],["Cerrar una charla","It was great talking to you. Enjoy your night!"]],
 1:[["Motivo del viaje","I'm here on vacation."],["Cuánto te quedas","Two weeks. I fly home on February first."],["Dónde te quedas","I'm staying with friends in Queens. Here's the address."],["A qué te dedicas","I work for a tech company in Colombia."]],
 2:[["Buscar el tren","Excuse me, which way is the AirTrain to Jamaica?"],["Confirmar el carro","Hi, are you here for Juan Pablo?"],["Maletas","Could you pop the trunk, please?"],["Tráfico","How long does it usually take at this hour?"]],
 4:[["Pedir un bagel","Can I get an everything bagel with cream cheese?"],["Tostado y para llevar","Toasted, please. And that's to go."],["No entendiste","Sorry, what was that?"],["Eso es todo","That's it, thanks. Can I tap my card?"]],
 5:[["Llegar con reserva","Hi, we have a reservation for two under Osorio."],["Pedir recomendación","What do you recommend? It's our first time here."],["Te trajeron algo equivocado","Sorry, I don't think this is what I ordered."],["Pedir y dividir la cuenta","Can we get the check, please? And can we split it?"]],
 6:[["Confirmar el tren","Is this the train to Queens?"],["Preguntar si es local o expreso","Is this a local or an express?"],["Cambio de ruta","Is the 7 running today?"],["Vas en sentido contrario","I think I'm going the wrong way. How do I get back?"]],
 7:[["Solo mirando","I'm just looking, thanks."],["Otra talla","Do you have this in a medium?"],["Probarte algo","Where are the fitting rooms?"],["Devolver","I'd like to return this. Here's my receipt."]],
 9:[["Llegar con entrada","Hi, we have tickets for four o'clock."],["Cambiar la hora","Can we switch to an earlier time?"],["Dejar abrigos","Is there a coat check?"],["Pedir una foto","Would you mind taking a picture of us?"]],
 3:[["Alquilar equipo","I'd like to rent a snowboard and boots for the day."],["Decir tu nivel","I'm a beginner. This is pretty new to me."],["Las botas no quedan","These boots are too tight. Can I try a bigger size?"],["Avisar un dolor","I fell and my wrist hurts. Where's ski patrol?"]],
 12:[["Reservar mesa","Hi, I'd like to book a table for two on Sunday at seven."],["Deletrear","It's Osorio: O, S, O, R, I, O."],["Cambiar la hora","Could we move it to eight instead?"],["Tren retrasado","Do you know how long the delay is?"]],
 11:[["Explicar síntomas","I've had a sore throat since yesterday."],["Preguntar la dosis","How often should I take this?"],["Perdiste algo","I lost my phone. Can you help me?"],["Urgente","I need help. It's an emergency."]]};
const CARDS=SCN.flatMap(s=>RAW[s.id].map((c,i)=>({id:"s"+s.id+"-"+(i+1),s:s.id,es:c[0],en:c[1]})));
const BOXDAYS={1:1,2:2,3:4,4:6}, NEWMAX=10;
