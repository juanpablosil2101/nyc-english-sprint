// Repaso de NYC English Sprint. Mismas frases, plan y cajas de memoria que la app.
const APP = "https://juanpablosil2101.github.io/nyc-english-sprint/";
// [id, situación, frase]
const CARDS = [
  ["s13-1", "Te abren la puerta", "Hi! It's so nice to finally meet you!"],
  ["s13-2", "Agradecer que te reciben", "Thank you so much for having us."],
  ["s13-3", "Entregar un detalle", "We brought you a little something from Colombia."],
  ["s13-4", "Preguntar por los zapatos", "Should I take my shoes off?"],
  ["s13-5", "Preguntar reglas de la casa", "Is there anything we should know about the apartment?"],
  ["s14-1", "Buenos días en la cocina", "Morning! Did you sleep well?"],
  ["s14-2", "Ofrecer ayuda", "Can I give you a hand with that?"],
  ["s14-3", "Pedir permiso para usar la lavadora", "Is it okay if I do some laundry later?"],
  ["s14-4", "Preguntar por su día", "How was work today?"],
  ["s14-5", "Avisar a qué hora vuelves", "We'll be back around ten. Is that okay?"],
  ["s15-1", "Elogiar la comida", "This is so good! Did you make it yourself?"],
  ["s15-2", "Preguntar cómo se conocieron", "So, how did you two meet?"],
  ["s15-3", "Empezar una historia", "That reminds me of the time we got lost in…"],
  ["s15-4", "Decir que ya no quieres más comida", "No more for me, thanks. I'm stuffed!"],
  ["s15-5", "Ofrecerte a lavar los platos", "You cooked, so let me do the dishes."],
  ["s16-1", "Proponer un plan", "How about we go to Brooklyn tomorrow?"],
  ["s16-2", "Aceptar con ganas", "I'm down! What time works for you?"],
  ["s16-3", "Decir que no con tacto", "I think we'll take it easy tonight, but thanks for inviting us."],
  ["s16-4", "Dejar que ellos elijan", "We're up for anything. What would you do?"],
  ["s16-5", "Acordar punto y hora", "Let's meet in front of the station at six."],
  ["s19-1", "Agradecer algo concreto", "Thank you for everything. You made us feel at home."],
  ["s19-2", "Recordar un momento", "My favorite part was dinner at the cabin."],
  ["s19-3", "Invitarlos", "You have to come visit us in Colombia."],
  ["s19-4", "Dejar la puerta abierta", "Let's keep in touch, okay?"],
  ["s19-5", "Despedirte", "Take care. We're going to miss you guys!"],
  ["s8-1", "Cuando te presentan", "Hey, I'm Juan Pablo, but everyone calls me JuanPa."],
  ["s8-2", "Explicar de dónde los conoces", "We're staying with them. She's an old friend of my girlfriend's."],
  ["s8-3", "Explicar tu trabajo fácil", "I work in tech. I help companies automate the boring stuff."],
  ["s8-4", "Encontrar algo en común", "No way, me too! How did you get into that?"],
  ["s8-5", "Preguntar por el grupo", "So how do you all know each other?"],
  ["s17-1", "Te perdiste algo", "Wait, I missed that. Who are we talking about?"],
  ["s17-2", "Entrar en el tema", "Oh, that happened to me too!"],
  ["s17-3", "Estar de acuerdo", "Yeah, I totally agree."],
  ["s17-4", "No estar de acuerdo", "I see your point, but I'm not so sure."],
  ["s17-5", "Opinar sobre algo de tu país", "It's kind of different in Colombia, actually."],
  ["s18-1", "Música en el carro", "Do you mind if I play some music?"],
  ["s18-2", "Retomar un tema", "So you were telling me about your job."],
  ["s18-3", "Preguntar por su historia", "Did you grow up in New York?"],
  ["s18-4", "Parar en el camino", "Could we stop for coffee somewhere?"],
  ["s18-5", "Ofrecer pagar la gasolina", "Let me pay for gas."],
  ["s10-1", "Pedir en la barra", "Can I get two beers, please?"],
  ["s10-2", "Preguntar qué hay", "What do you have on tap?"],
  ["s10-3", "Brindar", "Here's to the birthday girl. Cheers!"],
  ["s10-4", "Presentar a tu novia", "This is my girlfriend. It's her birthday!"],
  ["s10-5", "Cerrar una charla", "It was great talking to you. Enjoy your night!"],
  ["s1-1", "Motivo del viaje", "I'm here on vacation."],
  ["s1-2", "Cuánto te quedas", "Two weeks. I fly home on February first."],
  ["s1-3", "Dónde te quedas", "I'm staying with friends in Queens. Here's the address."],
  ["s1-4", "A qué te dedicas", "I work for a tech company in Colombia."],
  ["s2-1", "Buscar el tren", "Excuse me, which way is the AirTrain to Jamaica?"],
  ["s2-2", "Confirmar el carro", "Hi, are you here for Juan Pablo?"],
  ["s2-3", "Maletas", "Could you pop the trunk, please?"],
  ["s2-4", "Tráfico", "How long does it usually take at this hour?"],
  ["s4-1", "Pedir un bagel", "Can I get an everything bagel with cream cheese?"],
  ["s4-2", "Tostado y para llevar", "Toasted, please. And that's to go."],
  ["s4-3", "No entendiste", "Sorry, what was that?"],
  ["s4-4", "Eso es todo", "That's it, thanks. Can I tap my card?"],
  ["s5-1", "Llegar con reserva", "Hi, we have a reservation for two under Osorio."],
  ["s5-2", "Pedir recomendación", "What do you recommend? It's our first time here."],
  ["s5-3", "Te trajeron algo equivocado", "Sorry, I don't think this is what I ordered."],
  ["s5-4", "Pedir y dividir la cuenta", "Can we get the check, please? And can we split it?"],
  ["s6-1", "Confirmar el tren", "Is this the train to Queens?"],
  ["s6-2", "Preguntar si es local o expreso", "Is this a local or an express?"],
  ["s6-3", "Cambio de ruta", "Is the 7 running today?"],
  ["s6-4", "Vas en sentido contrario", "I think I'm going the wrong way. How do I get back?"],
  ["s7-1", "Solo mirando", "I'm just looking, thanks."],
  ["s7-2", "Otra talla", "Do you have this in a medium?"],
  ["s7-3", "Probarte algo", "Where are the fitting rooms?"],
  ["s7-4", "Devolver", "I'd like to return this. Here's my receipt."],
  ["s9-1", "Llegar con entrada", "Hi, we have tickets for four o'clock."],
  ["s9-2", "Cambiar la hora", "Can we switch to an earlier time?"],
  ["s9-3", "Dejar abrigos", "Is there a coat check?"],
  ["s9-4", "Pedir una foto", "Would you mind taking a picture of us?"],
  ["s3-1", "Alquilar equipo", "I'd like to rent a snowboard and boots for the day."],
  ["s3-2", "Decir tu nivel", "I'm a beginner. This is pretty new to me."],
  ["s3-3", "Las botas no quedan", "These boots are too tight. Can I try a bigger size?"],
  ["s3-4", "Avisar un dolor", "I fell and my wrist hurts. Where's ski patrol?"],
  ["s12-1", "Reservar mesa", "Hi, I'd like to book a table for two on Sunday at seven."],
  ["s12-2", "Deletrear", "It's Osorio: O, S, O, R, I, O."],
  ["s12-3", "Cambiar la hora", "Could we move it to eight instead?"],
  ["s12-4", "Tren retrasado", "Do you know how long the delay is?"],
  ["s11-1", "Explicar síntomas", "I've had a sore throat since yesterday."],
  ["s11-2", "Preguntar la dosis", "How often should I take this?"],
  ["s11-3", "Perdiste algo", "I lost my phone. Can you help me?"],
  ["s11-4", "Urgente", "I need help. It's an emergency."],
];
const SCENES = {"1": "Inmigración en JFK", "2": "Del aeropuerto a la casa", "3": "Alquiler y pistas de nieve", "4": "Pizza, bagels y deli", "5": "Brunch y restaurante", "6": "Subway y direcciones", "7": "Outlet y devoluciones", "8": "Conocer a sus amigos", "9": "Miradores y museos", "10": "Fiesta, bar y brindis", "11": "Farmacia y emergencia", "12": "Reservas y trenes", "13": "Llegar a la casa", "14": "Convivir cada día", "15": "Cena y sobremesa", "16": "Planear juntos", "17": "Entrar en una charla de grupo", "18": "Carretera y chalet", "19": "Despedirse y agradecer"};
const PLAN = [[0, 13, 0, 0], [8, 1, 0, 0], [13, null, null, 1], [14, null, null, 1], [14, 2, 1, 0], [15, 4, 2, 0], [16, 5, 2, 0], [15, 12, 3, 0], [8, 7, 3, 0], [17, 6, 4, 0], [18, 3, 4, 0], [10, 9, 1, 0], [17, 11, 1, 0], [15, null, null, 1], [19, null, null, 1], [18, null, null, 1], [17, null, null, 1], [16, null, null, 1], [99, 13, 2, 0], [1, null, null, 1]];
// lo que pasa cada día del viaje y sus escenarios
const TRIPDAYS = [["Vuelo de ida", [1]], ["Llegada y primera noche", [1, 2, 13]], ["Outlet y hockey", [7, 18]], ["Brunch, High Line y tacos", [5, 9, 10]], ["Carretera y nieve", [18, 3]], ["Snowboard y cena", [3, 15]], ["Regreso y noche en casa", [14, 16]], ["Downtown, ferry y museo", [9, 6]], ["Midtown y mirador", [9, 5]], ["SoHo y Chinatown", [7, 4]], ["Washington en tren", [12, 9]], ["Central Park y patinaje", [6, 16]], ["Fiesta de cumpleaños", [10, 17, 8]], ["Broadway y despedida", [5, 19]], ["Vuelo de regreso", [12]]];
const DAY = 86400000, WAIT = { 1: 1, 2: 2, 3: 4, 4: 6 }, NEWMAX = 10;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  const p = {};
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, options) => formatOf("es-CO", { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const START = dayAt(2026, 12, 29), TRIP = dayAt(2027, 1, 18), DAYS = 20;
const nameOf = id => (id === 0 ? "Diagnóstico" : id === 99 ? "Ensayo general" : SCENES[id]);

// Una frase guardada: [caja, día en que vuelve, primer día, último repaso en segundos]
const deckOf = (state, today) => {
  const i = today - START, seen = state.cards ?? {}, trip = i >= DAYS && i < DAYS + TRIPDAYS.length;
  const dayDone = id => (seen[id] ? seen[id][4] : -1);
  let open = [];
  for (let k = 0; k <= Math.min(DAYS - 1, Math.max(0, i)); k++) for (const x of PLAN[k].slice(0, 2)) if (x && x !== 99 && !open.includes(x)) open.push(x);
  if (i >= DAYS) for (const x of Object.keys(SCENES).map(Number)) if (!open.includes(x)) open.push(x);
  const of = c => +c[0].slice(1, c[0].indexOf("-"));
  let due;
  if (trip) { const ids = TRIPDAYS[i - DAYS][1]; due = CARDS.filter(c => ids.includes(of(c)) && dayDone(c[0]) !== today); }
  else {
    const used = CARDS.filter(c => seen[c[0]]?.[2] === today).length;
    due = [...CARDS.filter(c => seen[c[0]] && seen[c[0]][1] <= today), ...open.flatMap(s => CARDS.filter(c => of(c) === s && !seen[c[0]])).slice(0, Math.max(0, NEWMAX - used))];
  }
  const free = CARDS.filter(c => seen[c[0]]).sort((a, b) => seen[a[0]][3] - seen[b[0]][3]);   // repaso libre: primero la que hace más que no ves
  const card = due[0] ?? free[0] ?? CARDS.find(c => of(c) === open[0]) ?? CARDS[0];
  return { card, left: due.length, done: CARDS.filter(c => dayDone(c[0]) === today).length, scene: of(card) };
};
const planOf = today => { const i = today - START; return i >= DAYS ? (TRIPDAYS[i - DAYS] ? TRIPDAYS[i - DAYS][0] : "Viaje completo") : nameOf(PLAN[Math.max(0, i)][0]); };
const phraseLink = (state, card) => {   // lleva a la app lo que calificaste aquí
  const recent = Object.entries(state.cards ?? {}).sort((a, b) => b[1][3] - a[1][3]).slice(0, 24).map(([id, c]) => [id, c[0], c[1], c[2], c[3].toString(36)].join("."));
  return APP + "#frases=" + card[0] + "&w=" + recent.join(",");
};

const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const GROUND = "#241840", WELL = "#38295C", INK = "#FFFFFF", GRAY = "#FFFFFFB3", LIT = "#FFB648", DARK = "#FFFFFF2E";
const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: LIT, color: INK, lineGap: 2, padding: 4, ...FULL };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 13, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const main = (label, action, args, o = {}) => Button({ action, args, maxWidth: o.maxWidth }, t(label, o.font ?? 15, "semibold", { color: GROUND, height: 40, padding: { horizontal: 14 }, background: LIT, clip: "capsule", ...o }));
const quiet = (label, action, args, o = {}) => Button({ action, args, maxWidth: o.maxWidth }, t(label, o.font ?? 15, "semibold", { height: 40, padding: { horizontal: 14 }, border: { color: "#FFFFFF4D", width: 1 }, clip: "capsule", ...o }));
const voice = (state, card, h, label) => Link(phraseLink(state, card), label
  ? HStack({ spacing: 6, height: h, padding: { horizontal: 14 }, background: WELL, clip: "capsule", maxWidth: "infinity" }, Icon("microphone", { font: 17, color: LIT }), t(label, 15, "semibold"))
  : Icon("microphone", { label: "Decirla con voz en la app", font: 17, color: LIT, width: h, height: h, background: WELL, clip: "circle" }));

// El edificio: una ventana por frase. Se enciende al verla y brilla más con cada repaso.
const windows = (state, o) => Dots({ data: CARDS.map(c => { const s = (state.cards ?? {})[c[0]]; return s ? 0.4 + 0.15 * s[0] : 0; }), columns: 17, gap: 0.35, shape: "square", color: LIT, empty: DARK, label: "Edificio con una ventana por frase", ...o });
const seenCount = state => Object.keys(state.cards ?? {}).length;
const leftWords = d => (d.left ? (d.left === 1 ? "Queda 1 hoy" : "Quedan " + d.left + " hoy") : "Repaso libre");
const tripWords = today => { const n = TRIP - today; return n > 1 ? "Vuelas en " + n + " días" : n === 1 ? "Vuelas mañana" : n === 0 ? "Hoy vuelas" : n > -15 ? "Día " + (1 - n) + " en New York" : "Viaje completo"; };

const phrase = (ctx, d, h, size, es) => VStack({ align: "leading", spacing: 6, height: h, ...LEFT, frameAlign: "topLeading" },
  second(ctx.state.shown ? d.card[1] : nameOf(d.scene), 15, LEFT),
  t(ctx.state.shown ? d.card[2] : d.card[1], ctx.state.shown ? size : es, "bold", { lineLimit: 3, accentable: true, ...LEFT }));
const buttons = (ctx, d, font = 15) => HStack({ spacing: 8, margin: { horizontal: -4 } }, ctx.state.shown
  ? [quiet("Otra vez", "grade", { ok: false }, { font, maxWidth: "infinity" }), main("Me salió", "grade", { ok: true }, { font, maxWidth: "infinity" })]
  : [main("Ver en inglés", "show", undefined, { font, maxWidth: "infinity" })]);
const big = (ctx, d, today) => [
  HStack({ spacing: 8 }, t(leftWords(d), 17, "semibold", { contentTransition: "numericText", ...LEFT }), second(tripWords(today), 15)),
  phrase(ctx, d, 96, 20, 20), buttons(ctx, d), VStack({ margin: { horizontal: -4 } }, voice(ctx.state, d.card, 40, "Escuchar y decir en la app"))];
const tower = (ctx, h) => VStack({ align: "leading", spacing: 8 }, windows(ctx.state, { width: Math.min(302, Math.round(h * 3.52)), height: h }), second(seenCount(ctx.state) + " de " + CARDS.length + " frases vistas", 13, { contentTransition: "numericText" }));
const nextDays = (today, n) => VStack({ align: "leading", spacing: 0 }, t("Tu plan", 17, "semibold", { height: 28, ...LEFT, frameAlign: "topLeading" }),
  Array.from({ length: n }, (_, k) => today + k).map(day => HStack({ spacing: 8, height: 30 },
    t(day === today ? "Hoy" : sayDay(day, { weekday: "short", day: "numeric" }), 13, day === today ? "semibold" : "regular", { width: 58, frameAlign: "leading", color: day === today ? LIT : GRAY }),
    t(planOf(day), 13, day === today ? "semibold" : "regular", LEFT))));

widget = {
  layout: 2,
  initialState: { cards: {}, shown: false },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    show(ctx) { ctx.state.shown = true; },
    grade(ctx, args) {
      const today = dayOf(ctx.now, ctx.timeZone), d = deckOf(ctx.state, today), id = d.card[0], old = ctx.state.cards[id], sec = Math.floor(ctx.now / 1000);
      const box = !args?.ok ? 1 : d.left ? Math.min(4, (old?.[0] ?? 0) + 1) : old?.[0] ?? 1;   // el repaso libre no sube de caja
      const back = d.left || !args?.ok || !old ? today + WAIT[box] : old[1];
      ctx.state.cards = { ...ctx.state.cards, [id]: [box, back, old?.[2] ?? today, Math.max(sec, (old?.[3] ?? 0) + 1), today] };
      ctx.state.shown = false;
    },
  },
  render(ctx) {
    const f = ctx.family, today = dayOf(ctx.now, ctx.timeZone), d = deckOf(ctx.state, today), shown = ctx.state.shown;
    const col = { ...root, align: "leading", spacing: 0 }, gap = (n = 8) => Spacer({ minLength: n });
    if (f === "small") return VStack({ ...col, lineGap: 0 },
      shown ? t(d.card[2], d.card[2].length > 44 ? 13 : 15, "semibold", { lineLimit: 5, accentable: true, ...LEFT })
        : VStack({ align: "leading", spacing: 4 }, second(leftWords(d), 15, { contentTransition: "numericText" }), t(d.card[1], d.card[1].length > 26 ? 15 : 17, "bold", { lineLimit: 3, accentable: true, ...LEFT })),
      gap(4),
      HStack({ spacing: 8, margin: { horizontal: -4, bottom: -4 } }, shown
        ? [Button({ action: "grade", args: { ok: false }, maxWidth: "infinity" }, Icon("arrow-counter-clockwise", { label: "Otra vez", font: 17, color: INK, height: 32, maxWidth: "infinity", background: WELL, clip: "capsule" })),
          Button({ action: "grade", args: { ok: true }, maxWidth: "infinity" }, Icon("check", { label: "Me salió", font: 17, weight: "bold", color: GROUND, height: 32, maxWidth: "infinity", background: LIT, clip: "capsule" }))]
        : main("Ver en inglés", "show", undefined, { font: 13, height: 32, maxWidth: "infinity" })));
    if (f === "medium") return HStack({ ...root, spacing: 16, align: "top" },
      VStack({ align: "leading", spacing: 0, ...FULL },
        shown ? t(d.card[2], 17, "bold", { lineLimit: 3, accentable: true, ...LEFT })
          : VStack({ align: "leading", spacing: 4 }, second(leftWords(d) + (nameOf(d.scene).length < 13 ? " · " + nameOf(d.scene) : ""), 15, LEFT), t(d.card[1], 20, "bold", { lineLimit: 2, accentable: true, ...LEFT })),
        gap(8),
        HStack({ spacing: 8, margin: { leading: -4, bottom: -4 } }, shown
          ? [quiet("Otra vez", "grade", { ok: false }, { font: 13, height: 36, maxWidth: "infinity", padding: 0 }), main("Me salió", "grade", { ok: true }, { font: 13, height: 36, maxWidth: "infinity", padding: 0 })]
          : main("Ver en inglés", "show", undefined, { height: 36, maxWidth: "infinity" }), voice(ctx.state, d.card, 36))),
      windows(ctx.state, { columns: 5, width: 37, height: 122 }));
    if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" },
      VStack({ align: "leading", spacing: 0, ...FULL }, big(ctx, d, today).flatMap((x, i) => (i ? [gap(12), x] : [x]))),
      VStack({ align: "leading", spacing: 0, ...FULL }, tower(ctx, 92), gap(16), nextDays(today, 5)));
    const parts = big(ctx, d, today);
    return VStack(col, parts[0], gap(12), parts[1], gap(8), parts[2], Spacer({ minLength: 8, maxHeight: 8 }), parts[3], gap(16), f === "extraLarge" ? [tower(ctx, 84), gap(16), nextDays(today, 4)] : tower(ctx, 50));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const d = deckOf(ctx.state, dayOf(ctx.now, ctx.timeZone)); return Gauge({ value: d.done, max: Math.max(1, d.done + d.left), valueLabel: String(d.left), label: "Frases", style: "circularCapacity" }); },
    rectangular: ctx => { const d = deckOf(ctx.state, dayOf(ctx.now, ctx.timeZone)); return VStack({ align: "leading", spacing: 0, ...LEFT }, Text("Inglés: " + (d.left ? "quedan " + d.left : "al día"), { font: 15, weight: "semibold", lineLimit: 1 }), Text(d.card[1], { font: 15, lineLimit: 2 })); },
    inline: ctx => { const d = deckOf(ctx.state, dayOf(ctx.now, ctx.timeZone)); return Text(d.left ? "Inglés: " + d.left + (d.left === 1 ? " frase" : " frases") : "Inglés: al día", { lineLimit: 1 }); },
  },
};
