/* Osito English · Stories: una historia corta para escuchar, leer, responder y decir en voz alta (shadowing).
   Cada historia usa solo palabras y gramática de su unidad o de las anteriores. Las voces están en historias/<id>-<n>.mp3, y la versión lenta termina en -l.
   [id, unidad (0 = la primera), título, título en español, dibujo de escenas/, oraciones [inglés, español, voz a o b], preguntas [pregunta, bien, mal, mal]] */
const HISTORIAS = [
["a1-1-1",0,"Hello, Osito!","¡Hola, Osito!",1668,[["Hello! I am Osito.","¡Hola! Yo soy Osito.","a"],["I am happy today.","Hoy estoy feliz.","a"],["I have a friend.","Tengo una amiga.","a"],["She is Ana.","Ella es Ana.","a"],["Ana is my teacher.","Ana es mi profesora.","a"]],[["Osito is ___ today.","happy","hard","food"],["Ana is a ___.","teacher","dog","fish"]]],
["a1-1-2",0,"My food!","¡Mi comida!",190,[["I have a dog.","Tengo un perro.","a"],["He is Max.","Él es Max.","a"],["I have food today.","Hoy tengo comida.","a"],["No, Max!","¡No, Max!","a"],["This is my food!","¡Esta es mi comida!","a"]],[["Max is a ___.","dog","teacher","tree"],["I have ___ today.","food","a horse","a car"]]],
["a1-1-3",0,"I want pizza","Quiero pizza",29,[["Good morning, Ana!","¡Buenos días, Ana!","a"],["I want pizza, please.","Quiero pizza, por favor.","a"],["Pizza? Look at the time!","¿Pizza? ¡Mira la hora!","b"],["Please! I am happy with pizza.","¡Por favor! Soy feliz con pizza.","a"],["Yes, you have pizza today.","Sí, hoy tienes pizza.","b"]],[["I want ___, please.","pizza","a house","water"],["I am ___ with pizza.","happy","food","hard"]]],
["a1-1-4",0,"My best friend","Mi mejor amiga",153,[["Look! She is Ana.","¡Mira! Ella es Ana.","a"],["She is my best friend.","Ella es mi mejor amiga.","a"],["She is a great teacher.","Es una gran profesora.","a"],["I have a nice day with Ana.","Paso un lindo día con Ana.","a"],["Good night, Ana!","¡Buenas noches, Ana!","a"]],[["Ana is my best ___.","friend","food","house"],["She is a great ___.","teacher","car","horse"]]],
["a1-2-1",1,"Two cats","Dos gatos",509,[["I have two cats.","Tengo dos gatos.","a"],["One cat is black.","Un gato es negro.","a"],["One cat is white.","Un gato es blanco.","a"],["The black cat is big.","El gato negro es grande.","a"],["The white cat is on my bed!","¡El gato blanco está en mi cama!","a"]],[["I have ___ cats.","two","five","ten"],["The big cat is ___.","black","white","red"],["The white cat is on my ___.","bed","hat","phone"]]],
["a1-2-2",1,"The yellow hat","El sombrero amarillo",657,[["I am Leo.","Yo soy Leo.","a"],["I have a yellow hat.","Tengo un sombrero amarillo.","a"],["The sun is hot today.","El sol está fuerte hoy.","a"],["Look! A big bird!","¡Mira! ¡Un pájaro grande!","a"],["Goodbye, yellow hat!","¡Adiós, sombrero amarillo!","a"]],[["The hat is ___.","yellow","blue","black"],["The ___ is hot today.","sun","cat","phone"],["The ___ is big.","bird","chair","bed"]]],
["a1-2-3",1,"Ten shoes","Diez zapatos",759,[["I have ten shoes.","Tengo diez zapatos.","a"],["Two shoes are red.","Dos zapatos son rojos.","a"],["Two shoes are blue.","Dos zapatos son azules.","a"],["Six shoes are black.","Seis zapatos son negros.","a"],["Ten shoes! I am happy.","¡Diez zapatos! Estoy feliz.","a"]],[["I have ___ shoes.","ten","seven","three"],["___ shoes are black.","Six","Two","Nine"],["Two shoes are ___.","blue","green","pink"]]],
["a1-2-4",1,"Is this Ana?","¿Eres Ana?",878,[["This is my phone.","Este es mi teléfono.","a"],["Hello! Is this Ana?","¡Hola! ¿Eres Ana?","a"],["No, this is Luna.","No, soy Luna.","b"],["Luna? You are my cat!","¿Luna? ¡Tú eres mi gata!","a"],["Yes. I want food, please.","Sí. Quiero comida, por favor.","b"]],[["This is my ___.","phone","chair","hat"],["Luna is a ___.","cat","dog","bird"],["Luna: \"I want ___, please.\"","food","water","shoes"]]],
["a1-3-1",2,"Coffee or tea?","¿Café o té?",1201,[["Good morning! I am very tired.","¡Buenos días! Estoy muy cansado.","a"],["Here is coffee, and here is tea.","Aquí hay café y aquí hay té.","b"],["I don't like tea.","No me gusta el té.","a"],["Good. This is your coffee.","Bien. Este es tu café.","b"],["Thank you! I love coffee.","¡Gracias! Me encanta el café.","a"]],[["I am very ___.","tired","hungry","bad"],["I don't like ___.","tea","coffee","music"],["I love ___.","coffee","milk","apples"]]],
["a1-3-2",2,"I am hungry","Tengo hambre",2327,[["I am very hungry.","Tengo mucha hambre.","a"],["I want apples and milk.","Quiero manzanas y leche.","a"],["I see three apples here.","Veo tres manzanas aquí.","a"],["But I don't see the milk.","Pero no veo la leche.","a"],["Luna! You drink my milk!","¡Luna! ¡Te tomas mi leche!","a"]],[["I am very ___.","hungry","tired","good"],["I see three ___ here.","apples","books","cats"],["I don't see the ___.","milk","coffee","book"]]],
["a1-3-3",2,"My music","Mi música",419,[["I love music.","Me encanta la música.","a"],["I play music every day.","Toco música todos los días.","a"],["My friend plays, too.","Mi amigo también toca.","a"],["But my dog, Max, is not happy.","Pero mi perro, Max, no está feliz.","a"],["Max, don't go!","¡Max, no te vayas!","a"]],[["I love ___.","music","books","milk"],["My dog is not ___.","happy","big","black"],["Max, don't ___!","go","read","eat"]]],
["a1-3-4",2,"Come and play","Ven a jugar",14,[["Leo, come and play!","¡Leo, ven a jugar!","a"],["No. I need my book now.","No. Ahora necesito mi libro.","b"],["I have pizza here.","Aquí tengo pizza.","a"],["Pizza? I love pizza!","¿Pizza? ¡Me encanta la pizza!","b"],["Good! Now you want to come.","¡Bien! Ahora sí quieres venir.","a"]],[["Leo, come and ___!","play","read","drink"],["Leo: \"I need my ___ now.\"","book","apple","milk"],["Leo loves ___.","pizza","tea","books"]]],
["a1-4-1",3,"Six eggs","Seis huevos",865,[["The children are in the kitchen.","Los niños están en la cocina.","a"],["There are six eggs and an apple.","Hay seis huevos y una manzana.","a"],["These eggs are good.","Estos huevos están buenos.","a"],["But that egg is very bad!","¡Pero ese huevo está muy malo!","a"],["Open the window, please!","¡Abre la ventana, por favor!","a"]],[["The children are in the ___.","kitchen","park","car"],["There are six ___.","eggs","cups","keys"],["Open the ___, please!","window","book","box"]]],
["a1-4-2",3,"The box","La caja",308,[["There is a box in the room.","Hay una caja en el cuarto.","a"],["The children see the box.","Los niños ven la caja.","a"],["Is that a new book?","¿Es un libro nuevo?","a"],["No. Is that an umbrella?","No. ¿Es un paraguas?","b"],["No! A cat is in the box!","¡No! ¡Hay un gato en la caja!","a"]],[["The box is in the ___.","room","street","bag"],["The ___ see the box.","children","men","women"],["A ___ is in the box.","cat","book","pen"]]],
["a1-4-3",3,"An umbrella, please","Un paraguas, por favor",2475,[["I am in the street.","Estoy en la calle.","a"],["Those people have umbrellas.","Esas personas tienen paraguas.","a"],["I don't have an umbrella!","¡Yo no tengo paraguas!","a"],["A woman comes to me.","Una mujer viene hacia mí.","a"],["Here, take this umbrella.","Toma, lleva este paraguas.","b"]],[["I am in the ___.","street","kitchen","school"],["I don't have an ___.","umbrella","apple","egg"],["A ___ comes to me.","woman","boy","dog"]]],
["a1-4-4",3,"My new school","Mi nueva escuela",51,[["This is my new school.","Esta es mi nueva escuela.","a"],["The school is in a big city.","La escuela está en una ciudad grande.","a"],["There are ten children in my room.","Hay diez niños en mi aula.","a"],["That girl is Mia.","Esa niña es Mia.","a"],["Mia and I are friends now!","¡Mia y yo ya somos amigas!","a"]],[["The school is in a big ___.","city","park","room"],["There are ten ___ in my room.","children","tables","dogs"],["Mia is a ___.","girl","boy","man"]]],
["a1-5-1",4,"The old car","El carro viejo",339,[["My car is small and very old.","Mi carro es pequeño y muy viejo.","a"],["The other cars are new and fast.","Los otros carros son nuevos y rápidos.","a"],["Some people laugh at my car.","Algunas personas se ríen de mi carro.","a"],["Sometimes I am sad.","A veces me pongo triste.","a"],["But I really love my old car!","¡Pero de verdad quiero a mi carro viejo!","a"]],[["My car is very ___.","old","new","long"],["The other cars are ___.","fast","sad","sick"],["Sometimes I am ___.","sad","tall","ready"]]],
["a1-5-2",4,"A sick day","Un día enfermo",2098,[["I am sick today.","Hoy estoy enfermo.","a"],["I am cold and very tired.","Tengo frío y estoy muy cansado.","a"],["My friend Ana comes with hot tea.","Mi amiga Ana viene con té caliente.","a"],["I drink all the tea slowly.","Me tomo todo el té despacio.","a"],["Now I am fine. Thank you, Ana!","Ya estoy bien. ¡Gracias, Ana!","a"]],[["I am ___ today.","sick","busy","angry"],["Ana comes with hot ___.","tea","milk","food"],["Now I am ___.","fine","cold","late"]]],
["a1-5-3",4,"Always late","Siempre tarde",139,[["I am always late for school.","Siempre llego tarde a la escuela.","a"],["My teacher is never late.","Mi profesora nunca llega tarde.","a"],["Today I get up very early.","Hoy me levanto muy temprano.","a"],["I run fast. I am ready!","Corro rápido. ¡Estoy listo!","a"],["Oh, no! There is no school today.","¡Ay, no! Hoy no hay clases.","a"]],[["I am always ___ for school.","late","early","happy"],["My teacher is ___ late.","never","always","sometimes"],["Today I get up very ___.","early","late","slowly"]]],
["a1-5-4",4,"The tall man","El hombre alto",193,[["I see a tall man every day.","Veo a un hombre alto todos los días.","a"],["He is always sad.","Siempre está triste.","a"],["Today I say hello.","Hoy le digo hola.","a"],["The man is really nice.","El hombre es muy amable.","a"],["Now he is my friend, and he is happy.","Ahora es mi amigo y está feliz.","a"]],[["The man is ___.","tall","short","young"],["He is always ___.","sad","angry","busy"],["The man is really ___.","nice","cold","late"]]],
["a1-6-1",5,"My family","Mi familia",226,[["We are a big family.","Somos una familia grande.","a"],["My mother and father love music.","Mi mamá y mi papá aman la música.","a"],["My brother is tall, and my sister is a baby.","Mi hermano es alto y mi hermana es una bebé.","a"],["Our dog is always hungry.","Nuestro perro siempre tiene hambre.","a"],["We all love him!","¡Todos lo queremos!","a"]],[["We are a big ___.","family","school","dog"],["My sister is a ___.","baby","teacher","cat"],["Our ___ is always hungry.","dog","brother","mother"]]],
["a1-6-2",5,"Someone is here","Hay alguien aquí",587,[["I hear something in the kitchen.","Oigo algo en la cocina.","a"],["Someone is here!","¡Hay alguien aquí!","a"],["I call my father, but he is not home.","Llamo a mi papá, pero no está en casa.","a"],["I open the door slowly.","Abro la puerta despacio.","a"],["It is only our cat with her milk.","Es solo nuestra gata con su leche.","a"]],[["I hear something in the ___.","kitchen","street","car"],["My ___ is not home.","father","sister","baby"],["It is only our ___.","cat","mother","friend"]]],
["a1-6-3",5,"A big red box","Una caja grande y roja",451,[["My sister is seven today.","Mi hermana cumple siete hoy.","a"],["We have something for her.","Tenemos algo para ella.","a"],["It is in a big red box.","Está en una caja grande y roja.","a"],["Is it a new book?","¿Es un libro nuevo?","b"],["No! It is a baby cat, and it is yours!","¡No! Es un gatito, ¡y es tuyo!","a"]],[["My sister is ___ today.","seven","two","ten"],["It is in a big red ___.","box","bag","car"],["It is a baby ___.","cat","dog","bird"]]],
["a1-6-4",5,"Too many bags","Demasiadas bolsas",309,[["I see an old woman with many bags.","Veo a una señora mayor con muchas bolsas.","a"],["She is tired, and nobody helps her.","Está cansada y nadie la ayuda.","a"],["I call my friends.","Llamo a mis amigos.","a"],["We take her bags to her house.","Llevamos sus bolsas a su casa.","a"],["Thank you! You are all so nice.","¡Gracias! Todos son muy amables.","b"]],[["The woman has many ___.","bags","dogs","books"],["___ helps her.","Nobody","Everyone","My mother"],["We take her bags to her ___.","house","school","office"]]],
["a1-7-1",6,"Ana works at night","Ana trabaja de noche",582,[["Ana works in a big office.","Ana trabaja en una oficina grande.","a"],["She goes to work at night.","Va al trabajo de noche.","a"],["She doesn't drink coffee.","No toma café.","a"],["In the morning, she sleeps.","En la mañana, duerme.","a"],["Her cat sleeps with her, too!","¡Su gata también duerme con ella!","a"]],[["Ana works at ___.","night","home","school"],["She doesn't drink ___.","coffee","water","milk"],["In the morning, she ___.","sleeps","cooks","reads"]]],
["a1-7-2",6,"Leo cooks dinner","Leo cocina la cena",502,[["Leo is cooking dinner.","Leo está cocinando la cena.","a"],["His mother is reading a book.","Su mamá está leyendo un libro.","a"],["Oh, no! The dinner is burning!","¡Ay, no! ¡La cena se está quemando!","a"],["Leo opens the window.","Leo abre la ventana.","a"],["Now they are eating pizza.","Ahora están comiendo pizza.","a"]],[["Leo is ___ dinner.","cooking","buying","eating"],["His mother is ___.","reading","sleeping","working"],["Now they are eating ___.","pizza","eggs","apples"]]],
["a1-7-3",6,"Run, Max, run!","¡Corre, Max, corre!",177,[["Mia walks in the park every morning.","Mia camina en el parque todas las mañanas.","a"],["Her dog, Max, goes with her.","Su perro, Max, va con ella.","a"],["Max sees a cat.","Max ve un gato.","a"],["Now he is not walking. He is running!","Ahora no está caminando. ¡Está corriendo!","a"],["And Mia is running, too!","¡Y Mia también está corriendo!","a"]],[["Mia walks in the ___.","park","office","street"],["Max sees a ___.","cat","bird","boy"],["Now Max is ___.","running","walking","sleeping"]]],
["a1-7-4",6,"The money","El dinero",283,[["My father buys breakfast every week.","Mi papá compra el desayuno cada semana.","a"],["Today he doesn't have his money.","Hoy no tiene su dinero.","a"],["He looks in his bag. Nothing!","Mira en su bolso. ¡Nada!","a"],["My baby brother is laughing.","Mi hermanito se está riendo.","a"],["He is playing with the money!","¡Está jugando con el dinero!","a"]],[["My father buys ___.","breakfast","dinner","coffee"],["He looks in his ___.","bag","car","room"],["The baby is playing with the ___.","money","dog","food"]]],
["a1-8-1",7,"A new neighbor","Un vecino nuevo",77,[["Good morning! How are you?","¡Buenos días! ¿Cómo estás?","a"],["I am fine, thanks. Who are you?","Bien, gracias. ¿Quién eres?","b"],["My name is Leo. I live here now.","Me llamo Leo. Ahora vivo aquí.","a"],["Welcome, Leo! Where are you from?","¡Bienvenido, Leo! ¿De dónde eres?","b"],["I am from Mexico. Nice to meet you!","Soy de México. ¡Mucho gusto!","a"]],[["What is his name?","Leo","Max","Osito"],["Where is he from?","Mexico","Spain","New York"],["Where does Leo live now?","Here","In Spain","In an office"]]],
["a1-8-2",7,"What is in the bag?","¿Qué hay en la bolsa?",270,[["What do you have in that bag?","¿Qué tienes en esa bolsa?","a"],["It is a surprise.","Es una sorpresa.","b"],["Is it for me?","¿Es para mí?","a"],["Yes, it is for you.","Sí, es para ti.","b"],["Really? Why?","¿De verdad? ¿Por qué?","a"],["Because you are my best friend!","¡Porque eres mi mejor amiga!","b"]],[["What is in the bag?","A surprise","An umbrella","Money"],["Who is it for?","Her best friend","Her teacher","Her brother"]]],
["a1-8-3",7,"Where is the lake?","¿Dónde está el lago?",43,[["Excuse me, can you help me?","Disculpe, ¿me puede ayudar?","a"],["Of course! Where do you want to go?","¡Claro! ¿A dónde quiere ir?","b"],["I want to go to the lake.","Quiero ir al lago.","a"],["Go straight, and turn left at the park.","Siga recto y gire a la izquierda en el parque.","b"],["Is it far?","¿Está lejos?","a"],["No. You can walk.","No. Puede ir caminando.","b"]],[["Where does he want to go?","To the lake","To the park","To school"],["Turn ___ at the park.","left","right","straight"],["Is it far?","No, it isn't","Yes, it is","Nobody knows"]]],
["a1-8-4",7,"The wrong number","Número equivocado",36,[["Hello! Can I speak to Ana?","¡Hola! ¿Puedo hablar con Ana?","a"],["Ana? What number do you want?","¿Ana? ¿Qué número busca?","b"],["Is this her office?","¿Es su oficina?","a"],["No, this is a school. You have the wrong number.","No, esta es una escuela. Tiene el número equivocado.","b"],["Oh, I am very sorry!","¡Ay, lo siento mucho!","a"],["It is okay. Goodbye!","No pasa nada. ¡Adiós!","b"]],[["Who does she want?","Ana","Mia","Leo"],["This is a ___, not an office.","school","park","store"],["She has the wrong ___.","number","name","day"]]]
].map((h) => ({ id: h[0], u: h[1], t: h[2], te: h[3], pic: h[4], f: h[5], q: h[6] }));

const hHechas = () => est.h || (est.h = {});
/* La historia n de una unidad se abre al terminar n + 1 lecciones de esa unidad (o todas). */
function hAbierta(h) {
  const u = UNIDADES[h.u], n = HISTORIAS.filter((x) => x.u === h.u).indexOf(h) + 1, listas = u.lecciones.filter((l) => est.hechas[l.id]).length;
  return !!hHechas()[h.id] || listas >= Math.min(n + 1, u.lecciones.length);
}
/* La historia de hoy: la primera sin hacer de las unidades cercanas a la actual. En A1, si ya se hicieron todas, vuelve la menos practicada. */
function hPendiente() {
  const l = HISTORIAS.filter((h) => h.u >= unidadActual() - 3 && hAbierta(h)), n = (h) => hHechas()[h.id] || 0;
  return l.find((h) => !n(h)) || (enA1() && l.length ? l.reduce((a, h) => (n(h) < n(a) ? h : a)) : null);
}

let H = null; // historia en curso: { h, paso, i, vistas, bien, dudas }
let verH = null, desdeLista = false;
const hSalir = () => { if (DICT) DICT.cancelar(); wCallar(); H = null; if (desdeLista) historias(); else volver(); };

/* ---------- Lista: una unidad a la vista ---------- */
function historias() {
  ses = null; vista = 'historias'; desdeLista = true;
  const us = [...new Set(HISTORIAS.map((h) => h.u))].filter((u) => abierta(UNIDADES[u]));
  if (verH === null || !us.includes(verH)) verH = us[us.length - 1];
  const u = UNIDADES[verH], k = us.indexOf(verH);
  app.innerHTML = barraTitulo(enA1() ? 'Shadowing' : 'Stories') + `<main class="cuerpo">
      <div class="pager"><button class="flecha" id="antes" aria-label="Previous unit" ${k > 0 ? '' : 'disabled'}>${I.izq}</button>
        <section class="unidad"><b>${u.nivel} · Unit ${u.num || verH + 1}</b><span>${esc(tr(u.nombre || u.n))}</span></section>
        <button class="flecha" id="despues" aria-label="Next unit" ${k < us.length - 1 ? '' : 'disabled'}>${I.der}</button></div>
      <div class="cuentos">${HISTORIAS.filter((h) => h.u === verH).map((h) => { const ab = hAbierta(h);
        return `<button class="cuento ${ab ? '' : 'cerrado'}" data-id="${h.id}" ${ab ? '' : 'disabled'}><span class="tapa"><img src="escenas/${h.pic}.webp" alt="">${ab ? hHechas()[h.id] ? `<i>${I.check}</i>` : '' : `<i class="no">${I.candado}</i>`}</span><b>${esc(h.t)}</b></button>`; }).join('')}</div>
      ${HISTORIAS.some((h) => h.u === verH && !hAbierta(h)) ? '<p class="pista">Finish lessons in this unit to unlock more stories.</p>' : ''}
    </main>`;
  app.querySelector('#salir').onclick = inicio;
  app.querySelector('#antes').onclick = () => { verH = us[k - 1]; historias(); };
  app.querySelector('#despues').onclick = () => { verH = us[k + 1]; historias(); };
  app.querySelectorAll('.cuento').forEach((b) => b.onclick = () => historia(HISTORIAS.find((h) => h.id === b.dataset.id)));
}

/* ---------- Voz de la historia ---------- */
let hLento = false;
const hAudio = (h, i, lento) => `historias/${h.id}-${i}${lento ? '-l' : ''}.mp3?v=2`; // subir el número si se vuelven a grabar
/* Toca una oración. La promesa dice si terminó (true) o si algo la interrumpió (false). */
function hSonar(h, i) {
  wCallar();
  const turno = turnoVoz;
  return new Promise((listo) => {
    const fin = () => listo(turno === turnoVoz), respaldo = () => { if (turno === turnoVoz) decir(h.f[i][0]).then(() => listo(turno + 1 === turnoVoz)); else listo(false); };
    const a = new Audio(hAudio(h, i, hLento)); sonando = a;
    a.onended = () => { if (sonando === a) sonando = null; fin(); };
    a.onpause = () => { if (!a.ended) listo(false); };
    a.onerror = respaldo;
    a.play().catch((e) => { if (e && (e.name === 'NotAllowedError' || e.name === 'AbortError')) listo(false); else respaldo(); });
  });
}
async function hTodo(h, marca) {
  for (let i = 0; i < h.f.length; i++) {
    if (marca) marca(i);
    if (!await hSonar(h, i)) return false;
    const t = turnoVoz; await new Promise((r) => setTimeout(r, 450)); if (t !== turnoVoz) return false;
  }
  return true;
}

/* ---------- La historia, paso a paso ---------- */
function historia(h) {
  H = { h, i: 0, notas: [], q: 0, qn: h.q.length };
  h.f.forEach((_, i) => { const a = new Audio(); a.preload = 'auto'; a.src = hAudio(h, i, hLento); }); // se descargan mientras escucha
  hOir();
}
const hTope = (p) => `<div class="tope"><button class="cerrar" id="salir" aria-label="Back">${I.x}</button><div class="barra"><i style="width:${p}%"></i></div></div>`;
const hBotonLento = () => `<button class="tema ${hLento ? 'activo' : ''}" id="lento" aria-pressed="${hLento}">Slow</button>`;
const hPonLento = () => { const b = app.querySelector('#lento'); b.onclick = () => { hLento = !hLento; b.classList.toggle('activo', hLento); b.setAttribute('aria-pressed', hLento); }; };

function hOir() { // 1. Escuchar; la oración que suena se ve debajo del dibujo
  const h = H.h; ses = null; vista = 'historia';
  app.innerHTML = hTope(6) + `<main class="cuerpo"><span class="etiqueta">Listen</span><h2 class="pregunta">${esc(h.t)}</h2>
      <div class="dibujo foto oye-hist"><img src="escenas/${h.pic}.webp" alt=""></div>
      <p class="letras" id="letras" aria-live="polite">${esc(h.f[0][0])}</p>
      <div class="mandos"><button class="altavoz grande" id="oir" aria-label="Play the story">${I.voz}</button>${hBotonLento()}</div></main>
    <footer class="pie"><button class="boton" id="seguir">Read it</button></footer>`;
  app.querySelector('#salir').onclick = hSalir; hPonLento();
  const oir = app.querySelector('#oir'), tocar = () => { oir.classList.add('suena'); hTodo(h, (i) => { const l = app.querySelector('#letras'); if (l) l.textContent = h.f[i][0]; }).then(() => { if (!sonando) oir.classList.remove('suena'); }); };
  oir.onclick = () => { if (sonando) { wCallar(); oir.classList.remove('suena'); } else tocar(); };
  app.querySelector('#seguir').onclick = hLeer;
  tocar();
}

function hLeer() { // 2. Leer y oír a la vez
  const h = H.h; wCallar(); vista = 'historia';
  app.innerHTML = hTope(25) + `<main class="cuerpo"><span class="etiqueta">Read</span><h2 class="pregunta" style="margin-bottom:8px">${esc(h.t)}</h2>
      <div class="lineas">${h.f.map((f, i) => `<button class="linea ${f[2] === 'b' ? 'otra' : ''}" data-i="${i}"><b>${esc(f[0])}</b><small hidden>${esc(f[1])}</small></button>`).join('')}</div></main>
    <footer class="pie"><div class="mandos"><button class="tema" id="oir">Play all</button>${hBotonLento()}<button class="tema" id="ayuda">Help in Spanish</button></div><button class="boton" id="seguir">Continue</button></footer>`;
  const ls = [...app.querySelectorAll('.linea')], marca = (i) => ls.forEach((l, k) => l.classList.toggle('ahora', k === i));
  app.querySelector('#salir').onclick = hSalir; hPonLento();
  ls.forEach((l, i) => l.onclick = () => { marca(i); hSonar(h, i).then((ok) => { if (ok) marca(-1); }); });
  app.querySelector('#oir').onclick = () => hTodo(h, marca).then((ok) => { if (ok) marca(-1); });
  const ay = app.querySelector('#ayuda'); ay.onclick = () => { const ver = ay.classList.toggle('activo'); app.querySelector('.cuerpo').classList.toggle('con-es', ver); app.querySelectorAll('.linea small').forEach((s) => { s.hidden = !ver; }); };
  app.querySelector('#seguir').onclick = hPreguntas;
}

function hPreguntas() { // 3. Preguntas, con el motor de las lecciones
  const guarda = H;
  practicar({ etiqueta: 'Questions', cola: H.h.q.map((q) => ({ t: 'elige', q: q[0], ops: q.slice(1), ok: q[1], say: q[1] })),
    fin: (s) => { H = guarda; H.q = s.primeras; H.i = 0; hDecir(); } });
  app.querySelector('#salir').onclick = hSalir;
}

/* ---------- 4. Decirla: escuchar, repetir y compararse ---------- */
const IGUALES = [['two', 'to', 'too', '2'], ['there', 'their', 'theyre'], ['here', 'hear'], ['for', 'four', '4'], ['see', 'sea'], ['red', 'read'], ['no', 'know'], ['by', 'buy', 'bye'], ['its', 'itis'], ['your', 'youre'], ['our', 'hour', 'are'],
  ['one', 'won', '1'], ['three', '3'], ['five', '5'], ['six', '6'], ['seven', '7'], ['eight', 'ate', '8'], ['nine', '9'], ['ten', '10'], ['okay', 'ok'], ['mia', 'mea', 'maya'], ['ana', 'anna', 'hannah'], ['leo', 'lio', 'leah'], ['luna', 'lunah'], ['max', 'macs'], ['osito', 'ocito'], ['oh', 'o'], ['an', 'and', 'a'], ['mother', 'mom']];
const hPalabras = (s) => limpio(s).replace(/-/g, ' ').split(' ').map((w) => w.replace(/[^a-z0-9]/g, '')).filter(Boolean);
function hParecida(a, b) { // misma palabra, homófona, o una letra de diferencia en palabras largas
  if (a === b || IGUALES.some((g) => g.includes(a) && g.includes(b))) return true;
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1 || a + 's' === b || b + 's' === a) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
/* Alinea lo que se oyó con la oración y dice, palabra por palabra, cuáles se entendieron. */
function hComparar(oracion, dijo) {
  const vis = oracion.split(' '), a = [], de = [], b = hPalabras(dijo);
  vis.forEach((v, k) => hPalabras(v).forEach((w) => { a.push(w); de.push(k); }));
  const t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = hParecida(a[i], b[j]) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const ok = vis.map(() => true);
  for (let i = 0, j = 0; i < a.length;) {
    if (j < b.length && hParecida(a[i], b[j])) { i++; j++; } else if (j >= b.length || t[i + 1][j] >= t[i][j + 1]) ok[de[i++]] = false; else j++;
  }
  const n = ok.filter(Boolean).length;
  return { ok, n, de: vis.length, pasa: n / vis.length >= 0.75 };
}

function hDecir() {
  const h = H.h, f = h.f[H.i];
  wCallar(); if (H.voz) URL.revokeObjectURL(H.voz);
  Object.assign(H, { voz: null, res: null, dijo: '', ocupado: false, aviso: null, intentos: 0, es: false }); vista = 'leer';
  hPintar();
  hSonar(h, H.i);
}
function hPintar() {
  if (!H || vista !== 'leer') return;
  const h = H.h, f = h.f[H.i], r = H.res, vis = f[0].split(' ');
  const dice = !r ? '' : r.pasa ? (r.n === r.de ? 'Perfect!' : 'Great! Almost every word.') : r.n ? 'Good try. Listen to the red words and say it again.' : 'I heard something different. Listen and try again.';
  app.innerHTML = hTope(50 + H.i / h.f.length * 50) + `<main class="cuerpo"><span class="etiqueta">Say it · ${H.i + 1} of ${h.f.length}</span><h2 class="pregunta">Shadowing: listen and repeat</h2>${r || H.aviso ? '' : `<div class="dibujo foto corto"><img src="escenas/${h.pic}.webp" alt=""></div>`}
      <div class="decir">${vis.map((w, k) => `<span class="${r ? (r.ok[k] ? 'si' : 'no') : ''}">${esc(w)}</span>`).join(' ')}<small ${H.es ? '' : 'hidden'}>${esc(f[1])}</small></div>
      <div class="mandos"><button class="tema" id="oir">${I.voz} Osito</button>${H.voz ? `<button class="tema" id="yo">${I.voz} You</button>` : ''}${hBotonLento()}</div>
      ${H.ocupado ? '<p class="pista">Osito is listening to your voice…</p>' : ''}
      ${r ? `<div class="oido ${r.pasa ? 'bien' : ''}" role="status"><b>${dice}</b>${r.pasa ? '' : `<span>I heard: “${esc(H.dijo)}”</span>`}</div>` : ''}
      ${H.aviso ? `<div class="aviso" role="alert">${esc(H.aviso.en)}${H.aviso.es ? `<button class="enlace" id="ayuda">Help in Spanish</button><p hidden>${esc(H.aviso.es)}</p>` : ''}</div>` : ''}
      ${H.es || r || H.aviso ? '' : '<button class="enlace" id="ver-es" style="margin-top:4px">Help in Spanish</button>'}</main>
    <footer class="pie"><div class="oye" id="oye" role="status" ${oyendo ? '' : 'hidden'}>Listening… tap red to finish<i></i></div>
      <div class="entrada">${DICT ? `<button class="redondo mic ${oyendo ? 'oyendo' : ''}" id="mic" aria-label="Record your voice" ${H.ocupado ? 'disabled' : ''}>${I.mic}</button>` : ''}
      <button class="boton ${r && r.pasa ? 'verde' : 'claro'}" id="seguir">${r && r.pasa || H.voz && !H.ocupado || !DICT ? 'Continue' : 'Skip'}</button></div></footer>`;
  app.querySelector('#salir').onclick = hSalir; hPonLento();
  app.querySelector('#oir').onclick = () => hSonar(h, H.i);
  const yo = app.querySelector('#yo'), mic = app.querySelector('#mic'), ay = app.querySelector('#ayuda'), ver = app.querySelector('#ver-es');
  if (yo) yo.onclick = () => { wCallar(); const a = new Audio(H.voz); sonando = a; a.onended = () => { if (sonando === a) sonando = null; }; a.play().catch(() => {}); };
  if (mic) mic.onclick = () => (oyendo ? DICT.stop() : hMic());
  if (ay) ay.onclick = () => { ay.nextElementSibling.hidden = false; ay.hidden = true; };
  if (ver) ver.onclick = () => { H.es = true; app.querySelector('.decir small').hidden = false; ver.hidden = true; };
  app.querySelector('#seguir').onclick = hOtra;
}
function hMic() {
  const yo = H, i = H.i;
  if (H.ocupado || oyendo) return;
  if (DICT.esperando()) return fallaMic('espera');
  H.aviso = null; H.res = null; hPintar();
  DICT.start().catch((e) => fallaMic(e && e.code, e && e.detalle));
  setTimeout(() => { if (H === yo && H.i === i && vista === 'leer' && DICT.esperando()) fallaMic('espera'); }, 5000);
}
async function hOyo(audio, blob) { // llega la grabación
  const yo = H, i = H.i, sigue = () => H === yo && H.i === i && vista === 'leer';
  if (H.voz) URL.revokeObjectURL(H.voz);
  H.voz = URL.createObjectURL(blob); H.intentos++;
  if (!IA) return hPintar();
  H.ocupado = true; hPintar();
  const { r, aviso } = await oirLectura(audio);
  if (!sigue()) return;
  H.ocupado = false; H.aviso = aviso;
  if (r) { H.dijo = r.dijo; H.res = hComparar(H.h.f[i][0], r.dijo); H.notas[i] = Math.max(H.notas[i] || 0, H.res.n / H.res.de); }
  hPintar();
}
/* Envía la voz y recibe lo que se oyó, o un aviso para la persona. También la usan las lecciones. */
async function oirLectura(audio) {
  let aviso = null, r = null;
  try {
    const { data, error } = await Promise.race([sb.functions.invoke('osito', { body: { leer: true, audio } }), new Promise((_, no) => setTimeout(() => no({ code: 'lento' }), 20000))]);
    if (error) { let motivo = ''; try { motivo = (await error.context.json()).error; } catch (e2) {} throw { code: motivo || 'red' }; }
    if (!data || typeof data.dijo !== 'string') throw { code: 'ia' };
    r = data;
  } catch (e) {
    aviso = { audio: { en: 'I did not hear English words. Speak close to the phone and try again.' }, limite_diario: { en: 'You used all your voice checks today. You can still listen, repeat and compare: tap Osito, then You.' },
      red: { en: 'No connection. You can still compare: tap Osito, then You.' }, sin_sesion: { en: 'Your session ended. Close the app, open it and sign in again.' } }[e && e.code] || { en: 'I could not check your voice now. Compare it yourself: tap Osito, then You.' };
  }
  return { r, aviso };
}
function hOtra() {
  if (DICT) DICT.cancelar();
  if (H.i + 1 < H.h.f.length) { H.i++; return hDecir(); }
  hFin();
}

function hFin() { // 5. Final: lo que conviene repetir
  wCallar(); if (H.voz) URL.revokeObjectURL(H.voz);
  const h = H.h, flojas = h.f.map((f, i) => [i, H.notas[i]]).filter((x) => x[1] != null && x[1] < 0.75).slice(0, 2);
  hHechas()[h.id] = (hHechas()[h.id] || 0) + 1; est.xp += 10; tEstado().h.story = 1; hecho('listen'); vista = 'resultado';
  const dichas = h.f.filter((_, i) => H.notas[i] >= 0.75).length;
  app.innerHTML = `<main class="cuerpo final"><img src="${OSO}" alt="Osito celebra"><h2>Story complete!</h2>
      <div class="premios"><div class="premio">Points<div>+10</div></div><div class="premio">Questions<div>${H.q}/${H.qn}</div></div><div class="premio">Said well<div>${dichas}/${h.f.length}</div></div></div>
      ${flojas.length ? `<div class="ideas repaso"><b>Practice again:</b>${flojas.map((x) => `<div><button class="altavoz" data-i="${x[0]}" aria-label="Listen">${I.voz}</button><span>${esc(h.f[x[0]][0])}</span></div>`).join('')}</div>` : ''}
    </main><footer class="pie"><button class="boton" id="listo">Continue</button></footer>`;
  app.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => hSonar(h, +b.dataset.i));
  app.querySelector('#listo').onclick = hSalir; app.querySelector('#listo').focus();
}
