/* Osito English · Today: la sesión diaria y el repaso espaciado de gramática. */

/* ---------- Gramática: cada tema vuelve con otras frases a los 1, 3, 7, 16, 35 y 90 días ---------- */
const PLAZOS_G = [1, 3, 7, 16, 35, 90, 180];
const FIRME = 5;               // pasó también el repaso de los 35 días
const MAX_TEMAS = 5;           // temas por sesión, tres preguntas cada uno
const TEMAS_G = () => LECCIONES.filter((l) => FRASES_GRAMATICA[l.id]);
const gEstado = () => est.g || (est.g = {});       // id de lección -> [día en que toca, repasos pasados seguidos]
const gVencidos = () => { const g = gEstado(), h = HOY(); return TEMAS_G().filter((l) => g[l.id] && g[l.id][0] <= h).sort((a, b) => g[a.id][0] - g[b.id][0]); };
function gCuenta() { const g = gEstado(), t = TEMAS_G(); return { total: t.length, vistos: t.filter((l) => g[l.id]).length, firmes: t.filter((l) => g[l.id] && g[l.id][1] >= FIRME).length }; }
function gDesdeLeccion(l) { const g = gEstado(); if (FRASES_GRAMATICA[l.id] && !g[l.id]) g[l.id] = [HOY() + PLAZOS_G[0], 0]; }
/* Temas que se saltaron con la prueba de ubicación: entran al repaso de a tres por día para comprobarlos. */
function gSembrar(lecciones) { const g = gEstado(); let k = 0; for (const l of lecciones) if (FRASES_GRAMATICA[l.id] && !g[l.id]) g[l.id] = [HOY() + 1 + Math.floor(k++ / 3), 1]; }

const frasesDe = (l) => l.fr ? l.fr.map((f) => [f[1], f[0]]) : (l.pasos || []).filter((p) => p.t === 'ordena' && !p.es.startsWith('Spell')).map((p) => [p.en, p.es]);
function gPreguntas(l) {
  const e = gEstado()[l.id], items = FRASES_GRAMATICA[l.id].split('\n').map((x) => x.split('|')), n = e[2] || 0;
  // e[2] recuerda por dónde va la rotación, para que no salgan siempre las mismas frases.
  const cloze = [0, 1].map((k) => { const x = items[(n * 2 + k) % items.length]; return { t: 'elige', q: x[0], ops: x.slice(1), ok: x[1], say: x[0].includes('— ') || / - /.test(x[0]) ? x[1] : x[0].replace('___', x[1]) }; });
  const f = frasesDe(l), out = cloze;
  if (f.length) { const x = f[n % f.length]; out.push(hayVoz() ? { t: 'escribe', dicta: true, titulo: 'Listen and write', resp: [x[0]] } : { t: 'ordena', es: x[1], en: x[0], extra: [] }); }
  return out;
}
function gramatica() {
  const temas = gVencidos().slice(0, MAX_TEMAS), cola = [], notas = {};
  for (const l of temas) {
    const ps = gPreguntas(l); notas[l.id] = { faltan: ps.length, bien: 0, de: ps.length };
    for (const p of ps) cola.push(Object.assign(p, { etiqueta: tr(l.nombre), al: (ok) => {
      const r = notas[l.id]; r.faltan--; if (ok) { r.bien++; est.xp += 1; }
      if (r.faltan) return guardar();
      const e = gEstado()[l.id], pasa = r.de - r.bien <= 1, k = pasa ? e[1] + 1 : Math.max(0, e[1] - 2);
      gEstado()[l.id] = [HOY() + (pasa ? PLAZOS_G[Math.min(k, PLAZOS_G.length - 1)] : 1), k, (e[2] || 0) + 1];
      guardar();
    } }));
  }
  if (!cola.length) { hecho('grammar'); return volver(); }
  practicar({ etiqueta: 'Grammar', cola, fin: (s) => { if (!gVencidos().length || temas.length === MAX_TEMAS) hecho('grammar'); finPractica('Grammar done!', s); } });
}

/* ---------- Listening: frases de lo ya estudiado, sin español ---------- */
function escuchar() {
  if (!W.datos) { wCargar().then(escuchar, () => { W.datos = null; escucharYa(); }); return; }
  escucharYa();
}
function escucharYa() {
  const vistas = LECCIONES.filter((l) => est.hechas[l.id] || gEstado()[l.id]);
  let f = mezclar((vistas.length ? vistas : [LECCIONES[0], LECCIONES[1]]).slice(-30).flatMap(frasesDe)).map((x) => x[0]);
  // Los primeros días hay pocas lecciones hechas: se completa con ejemplos de palabras ya vistas.
  if (W.datos) f.push(...mezclar(Object.keys(wEstado().c)).map((id) => sinPuntos(W.datos[id][2])).filter((x) => x.split(' ').length > 1));
  f = [...new Set(f)].slice(0, 6);
  const cola = f.map((en, i) => i % 2 ? { t: 'escribe', dicta: true, titulo: 'Listen and write', resp: [en] }
    : { t: 'ordena', dicta: true, titulo: 'Build what you hear', en, extra: mezclar([...new Set(f.filter((x) => x !== en).flatMap((x) => x.split(' ')))].filter((w) => !en.toLowerCase().split(' ').includes(w.toLowerCase()))).slice(0, 4) });
  practicar({ etiqueta: 'Listening', cola, fin: (s) => { hecho('listen'); finPractica('Listening done!', s); } });
}

/* ---------- Sesión de práctica: usa el mismo motor de las lecciones, sin corazones ---------- */
function practicar(o) {
  vista = 'leccion';
  ses = { libre: true, l: { nombre: o.etiqueta, palabras: [] }, etiqueta: o.etiqueta, cola: o.cola, total: o.cola.length, preguntas: o.cola.filter((p) => p.t !== 'carta').length,
    tips: 0, hechos: 0, vidas: 5, fallos: 0, primeras: 0, resp: null, estado: 'pensando', fin: o.fin };
  paso();
}
function avanzarLibre(ok, nose) {
  const s = ses, p = s.cola.shift();
  s.hechos++;
  if (!p.repetido && p.t !== 'carta') { if (ok) s.primeras++; if (p.al) p.al(ok, !!nose || s.ayudado); }
  if (!ok) { // se practica otra vez, sin cambiar la nota
    s.fallos++; s.total++; s.cola.push(Object.assign({}, p, { repetido: true }));
    // En A1, si es lo último que queda, primero se vuelve a ver la palabra: repetirla al instante no sirve de repaso.
    if (s.cola.length === 1 && p.wid != null && !nose && !p.check && enA1()) { s.total++; s.cola.unshift({ t: 'carta', otra: true, wid: p.wid, d: W.datos[p.wid] }); }
    // Si no la sabía, primero se le enseña: palabra, significado, dibujo y audio.
    if (p.wid != null && (nose || (p.check && !p.repetido))) { s.total++; s.cola.unshift({ t: 'carta', wid: p.wid, d: W.datos[p.wid] }); }
  }
  if (!s.cola.length) { ses = null; wCallar(); return s.fin(s); }
  paso();
}
function finPractica(titulo, s) {
  vista = 'resultado';
  app.innerHTML = `<main class="cuerpo final">
      <img src="${OSO}" alt="Osito celebra">
      <h2>${titulo}</h2>
      <p>${s.primeras} of ${s.preguntas} right the first time.</p>
    </main>
    <footer class="pie"><button class="boton" id="listo">Continue</button></footer>`;
  app.querySelector('#listo').onclick = volver;
  app.querySelector('#listo').focus();
}

/* ---------- A1: primero se aprende en la unidad y luego se practica ----------
   Por ahora solo en A1. Los demás niveles siguen con la pantalla Today. */
const enA1 = () => UNIDADES[Math.max(0, unidadActual())].nivel === 'A1';
/* Barra del nivel, sin números: mitad lecciones terminadas y mitad palabras. */
function avanceA1() {
  const l = UNIDADES.filter((u) => u.nivel === 'A1').flatMap((u) => u.lecciones);
  return 50 * l.filter((x) => est.hechas[x.id]).length / l.length + 50 * Math.min(1, wCuenta().avance * BANCO / CUPOS.A1);
}
/* Lo de hoy: lección, palabras, shadowing, charla y, solo cuando algo ya toca, gramática. */
function pasosA1() {
  const h = tEstado().h, g = Math.min(MAX_TEMAS, gVencidos().length), w = wPendientes(), cuento = hPendiente();
  const ps = [
    { k: 'lesson', n: 'Lesson', d: '', nada: pendiente() >= LECCIONES.length, ir: () => empezar(pendiente()) },
    { k: 'words', n: 'Words', d: w ? `${w} to do` : 'Done', ico: I.cartas, nada: !w, ir: () => palabras() },
    { k: 'story', n: 'Shadowing', d: h.story ? 'Done' : cuento ? 'Repeat' : 'After lesson 2', ico: I.voz, nada: !cuento, cerrado: !cuento, ir: () => { desdeLista = false; historia(cuento); } },
    { k: 'talk', n: 'Talk', d: h.talk ? 'Done' : 'With Osito', ico: I.chat, nada: !IA, ir: hablar }
  ];
  if (g || h.grammar) ps.push({ k: 'grammar', n: 'Grammar', d: h.grammar ? 'Done' : 'Review', ico: I.lapiz, nada: !g, ir: gramatica });
  return ps.map((p) => Object.assign(p, { hecho: !!h[p.k], listo: !!h[p.k] || p.nada }));
}

/* ---------- Today ---------- */
let desdeHoy = false;
const volver = () => { wCallar(); if (desdeHoy) hoy(); else inicio(); };
const unidadActual = () => { const l = LECCIONES[Math.min(pendiente(), LECCIONES.length - 1)]; return UNIDADES.findIndex((u) => u.lecciones && u.lecciones.includes(l)); };
function tEstado() { if (!est.t || est.t.d !== HOY()) est.t = { d: HOY(), h: {}, talk: 0 }; return est.t; }
function sumaRacha() { if (est.ultimo !== dia(0)) { est.racha = est.ultimo === dia(1) ? est.racha + 1 : 1; est.ultimo = dia(0); } }
function hecho(k) { tEstado().h[k] = 1; sumaRacha(); guardar(); }
const barraTitulo = (t) => `<div class="tope"><button class="cerrar" id="salir" aria-label="Back">${I.x}</button><h1 class="titulo-chat">${t}</h1></div>`;

/* Las partes de hoy. "nada" = no hay nada que hacer en esa parte, así que no frena la sesión. */
function partes() {
  const t = tEstado(), g = Math.min(MAX_TEMAS, gVencidos().length), w = wPendientes(), l = LECCIONES[pendiente()], cuento = t.h.listen && !t.h.story ? null : hPendiente();
  return [
    { k: 'words', n: 'Words', d: w ? `${w} ${w === 1 ? 'word' : 'words'}` : 'Nothing to review', nada: !w, ir: () => palabras() },
    { k: 'grammar', n: 'Grammar', d: g ? `${g} ${g === 1 ? 'topic' : 'topics'}` : 'Nothing to review', nada: !g, ir: gramatica },
    { k: 'lesson', n: 'New lesson', d: l ? tr(l.nombre) : 'Course finished', nada: !l, ir: () => empezar(pendiente()) },
    // Una historia nueva cuando hay una abierta; si no, seis frases para escuchar.
    cuento ? { k: 'listen', n: 'Story', d: cuento.t, nada: false, ir: () => { desdeLista = false; historia(cuento); } }
      : { k: 'listen', n: 'Listening', d: hayVoz() ? '6 sentences' : 'No voice on this phone', nada: !hayVoz(), ir: escuchar },
    { k: 'talk', n: 'Talk', d: 'One real conversation', nada: !IA, ir: hablar }
  ].map((p) => Object.assign(p, { listo: !!t.h[p.k] || p.nada }));
}
const partesListas = () => partes().filter((p) => p.listo).length;

function hoy() {
  ses = null; vista = 'hoy'; desdeHoy = true;
  const ps = partes(), sig = ps.find((p) => !p.listo);
  app.innerHTML = barraTitulo('Today') + `
    <main class="cuerpo hoy">
      <div class="partes">${ps.map((p, i) => `<button class="parte ${p.listo ? 'lista' : p === sig ? 'sigue' : ''}" data-i="${i}" ${p.nada ? 'disabled' : ''}>
        <span class="punto">${p.listo ? I.check : i + 1}</span><span><b>${p.n}</b><small>${esc(tEstado().h[p.k] ? 'Done' : p.d)}</small></span></button>`).join('')}</div>
      ${sig ? '' : `<p class="pista" style="margin-top:14px">All done today! See you tomorrow.</p>`}
    </main>
    <footer class="pie"><button class="boton verde" id="seguir-hoy">${sig ? `${ps.some((p) => p.listo && !p.nada) ? 'Next' : 'Start'}: ${sig.n}` : 'Back to home'}</button></footer>`;
  app.querySelector('#salir').onclick = inicio;
  app.querySelectorAll('.parte').forEach((b) => b.onclick = () => ps[+b.dataset.i].ir());
  app.querySelector('#seguir-hoy').onclick = () => (sig ? sig.ir() : inicio());
}

/* Junta el progreso de dos dispositivos: por cada palabra o tema gana el que va más avanzado en el calendario. */
function juntar(fuentes) {
  const masNuevo = (a, b) => { const r = Object.assign({}, a); for (const k in b || {}) if (!r[k] || b[k][0] > r[k][0]) r[k] = b[k]; return r; };
  const ws = fuentes.map((f) => f.w).filter((w) => w && w.v === 2);
  if (ws.length) est.w = Object.assign({}, ws[0], { c: ws.reduce((c, w) => masNuevo(c, w.c), {}), base: Math.max(...ws.map((w) => w.base || 0)) });
  est.g = fuentes.reduce((g, f) => masNuevo(g, f.g), {});
  est.d = {}; for (const f of fuentes) for (const k in f.d || {}) est.d[k] = Math.max(est.d[k] || 0, f.d[k]); // conversaciones terminadas
  est.h = {}; for (const f of fuentes) for (const k in f.h || {}) est.h[k] = Math.max(est.h[k] || 0, f.h[k]); // historias terminadas
  const ts = fuentes.map((f) => f.t).filter((t) => t && t.d === HOY());
  if (ts.length) est.t = { d: HOY(), h: Object.assign({}, ...ts.map((t) => t.h)), talk: Math.max(...ts.map((t) => t.talk || 0)) };
}
