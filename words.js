/* Osito English · Words: dominio del banco de palabras.
   words.json: [palabra, significado, ejemplo, ejemplo en español, grupo, unidad 0-28, puesto en el orden]. audio/N.mp3 usa la posición N.
   Cada palabra pasa cuatro pruebas en días distintos: leerla, oírla, armarla con letras y usarla en una frase.
   Después de la cuarta espera 21 días; si entonces la escribe de memoria, queda dominada y se sigue repasando cada vez más tarde.
   Por palabra se guarda [día en que toca, etapa]. Etapa = pruebas pasadas; desde DOMINADA está dominada. */
const W = { datos: null, cargando: null, orden: null, audio: null };
const HOY = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const PLAZOS = [1, 3, 7, 21, 45, 90, 180];
const DOMINADA = 5;
const BANCO = 4054;
const CUPOS = { A1: 500, A2: 700, B1: 1000, B2: 1100, C1: 754 };
const POR_DIA = [5, 10, 15, 20, 30];
const maxRepasos = () => wEstado().n * 10; // tope por sesión: con 10 nuevas al día, 100 repasos

function wEstado() {
  if (!est.w || est.w.v !== 2) est.w = { v: 2, c: {}, n: est.w && POR_DIA.includes(est.w.n) ? est.w.n : 10, base: 0 };
  const w = est.w;
  if (!Array.isArray(w.hoy) || w.hoy[0] !== HOY()) w.hoy = [HOY(), 0, 0];
  return w;
}
const wVencidas = () => { const c = wEstado().c, h = HOY(); return Object.keys(c).map(Number).filter((id) => c[id][0] <= h).sort((a, b) => c[a][0] - c[b][0] || a - b); };
/* Cuántas tocan hoy, sin necesidad de tener cargado words.json. */
function wPendientes() {
  const w = wEstado(), r = wVencidas().length;
  if (r > maxRepasos()) return maxRepasos();
  return r + Math.max(0, Math.min(w.n - w.hoy[1], BANCO - Object.keys(w.c).length)) + (w.base ? Math.max(0, w.n - w.hoy[2]) : 0);
}
function wCuenta() {
  const c = wEstado().c; let dom = 0, puntos = 0, tot = 0;
  for (const k in c) { tot++; puntos += Math.min(c[k][1], DOMINADA); if (c[k][1] >= DOMINADA) dom++; }
  return { dom, aprendiendo: tot - dom, avance: puntos / (BANCO * DOMINADA) };
}

function wCargar() {
  if (W.datos) return Promise.resolve(W.datos);
  if (!W.cargando) {
    W.cargando = fetch('words.json?v=3').then((r) => { if (!r.ok) throw new Error('words'); return r.json(); })
      .then((d) => { W.datos = d; W.orden = d.map((_, i) => i).sort((a, b) => d[a][6] - d[b][6]); return d; })
      .catch((e) => { W.cargando = null; throw e; });
  }
  return W.cargando;
}
function wSonar(id) {
  const texto = W.datos ? W.datos[id][0] : '';
  try {
    wCallar();
    const a = new Audio('audio/' + id + '.mp3'), respaldo = () => { if (W.audio === a) { W.audio = null; decir(texto); } }; W.audio = a;
    a.onerror = respaldo;
    a.play().catch((e) => { if (e && e.name !== 'NotAllowedError' && e.name !== 'AbortError') respaldo(); });
  } catch (e) { decir(texto); }
}
function wCallar() {
  if (W.audio) { W.audio.pause(); W.audio = null; }
  if (sonando) { const a = sonando; sonando = null; a.pause(); }
  callarVoz();
}

/* Una lección terminada mete sus palabras en el repaso: ya se reconocieron, mañana toca oírlas. */
function wDesdeLeccion(l) {
  const c = wEstado().c;
  for (const id of (LX[l.id] || [0, []])[1]) if (!c[id]) c[id] = [HOY() + 1, 1];
}

const trozos = (s) => s.toLowerCase().split(/[\/,;()]/).map((x) => x.trim()).filter(Boolean);
function wOtros(id, campo) {
  const d = W.datos[id], mios = new Set(trozos(d[1])), out = [], vistos = new Set([d[campo].toLowerCase()]);
  for (let i = 0; i < 300 && out.length < 3; i++) {
    const p = Math.max(0, Math.min(BANCO - 1, d[6] + Math.floor(Math.random() * 240) - 120)), x = W.datos[W.orden[p]];
    if (vistos.has(x[campo].toLowerCase()) || trozos(x[1]).some((y) => mios.has(y))) continue;
    vistos.add(x[campo].toLowerCase()); out.push(x[campo]);
  }
  return out;
}
/* Frase de ejemplo con la palabra tapada; si aparece con otra forma, no se muestra para no regalar la respuesta. */
function wHueco(d) {
  const p = d[2].toLowerCase().split(d[0].toLowerCase()); let i = 0;
  return p.length < 2 ? '' : p.map((x) => { const y = d[2].slice(i, i + x.length); i += x.length + d[0].length; return y; }).join('_____');
}
const sinPuntos = (s) => s.replace(/[.,!?;:«»"“”]/g, '').replace(/\s+/g, ' ').trim();
function wTipo(id, etapa) {
  const tipo = ['leer', 'oir', 'letras', 'usar', 'escribir'][etapa] || ['oir', 'usar', 'escribir'][(etapa - DOMINADA) % 3];
  return tipo === 'usar' && sinPuntos(W.datos[id][2]).split(' ').length < 2 ? 'escribir' : tipo;
}
/* «phone» con huecos: p _ _ _ _. La función dice qué letras se ven. */
const molde = (t, ver) => t.split(' ').map((x) => [...x].map((l, i) => (ver(i) || !/[a-z]/i.test(l) ? l : '_')).join(' ')).join('   ');
function wPregunta(id, tipo) {
  const d = W.datos[id], base = { wid: id };
  if (tipo === 'leer') return Object.assign(base, { t: 'elige', q: `What does «${d[0]}» mean?`, dice: d[0], ctx: d[2], ops: [d[1], ...wOtros(id, 1)], ok: d[1] });
  if (tipo === 'oir') return Object.assign(base, { t: 'escucha', titulo: 'Listen. What does it mean?', en: d[0], ops: [d[1], ...wOtros(id, 1)], ok: d[1] });
  if (tipo === 'usar') {
    const en = sinPuntos(d[2]), mias = en.toLowerCase().split(' '), extra = [];
    for (let i = 0; i < 60 && extra.length < 4; i++) {
      const x = mezclar(sinPuntos(W.datos[W.orden[Math.max(0, Math.min(BANCO - 1, d[6] + Math.floor(Math.random() * 200) - 100))]][2]).split(' '))[0].toLowerCase();
      if (x && !mias.includes(x) && !extra.includes(x)) extra.push(x);
    }
    return Object.assign(base, { t: 'ordena', frase: true, titulo: `Use «${d[0]}» in a sentence`, es: d[3], en, extra });
  }
  const formas = d[0].split(' / ');
  if (tipo === 'letras') { // primera vez que se escribe: con letras (o palabras) sueltas, sin teclado
    const f = formas[0], varias = f.includes(' '), mias = f.toLowerCase().split(varias ? ' ' : '');
    const banco = varias ? wOtros(id, 0).flatMap((x) => x.toLowerCase().split(/[ \/]+/)) : [...'aeioubcdfghklmnprstwy'];
    const extra = mezclar([...new Set(banco)].filter((x) => x && !mias.includes(x))).slice(0, 3);
    return Object.assign(base, { t: 'ordena', letras: !varias, titulo: 'Build the word', es: d[1], ctx: wHueco(d), en: varias ? f : f.toLowerCase(), extra });
  }
  return Object.assign(base, { t: 'escribe', titulo: 'Write the word', es: d[1], ctx: wHueco(d), pista: `It starts with «${formas[0][0]}»` + (formas[0].includes(' ') ? `, ${formas[0].split(' ').length} words` : `, ${formas[0].length} ${formas[0].length === 1 ? 'letter' : 'letters'}`),
    forma: molde(formas[0], (i) => i === 0), masForma: molde(formas[0], (i) => i % 2 === 0), resp: [d[0], ...formas] });
}
/* Anota el resultado: si pasa, sube de etapa y vuelve más tarde; si falla, baja y vuelve mañana.
   Con ayuda, o si la persona dice que aún no la sabe, se queda donde estaba y vuelve mañana: pedir ayuda no se castiga. */
function wAnotar(id, ok, quieto) {
  const c = wEstado().c, e = c[id] ? c[id][1] : 0;
  if (ok && !quieto) c[id] = [HOY() + PLAZOS[Math.min(e, PLAZOS.length - 1)], e + 1];
  else c[id] = [HOY() + 1, !ok && e >= DOMINADA ? 3 : quieto ? e : Math.max(0, e - 1)];
  if (ok) est.xp += 1;
  guardar();
}
/* Una palabra de un nivel anterior que no se sabía ocupa el lugar de una nueva de hoy: primero se llenan los vacíos. */
function wCederLugar() {
  const s = ses, u = s ? s.cola.filter((p) => p.t === 'carta' && p.nueva).pop() : null;
  if (!u) return;
  s.cola = s.cola.filter((p) => p.wid !== u.wid); s.total -= 2; s.preguntas--;
}

function wCola(extra) {
  const w = wEstado(), venc = wVencidas(), cola = [];
  for (const id of venc.slice(0, maxRepasos())) cola.push(Object.assign(wPregunta(id, wTipo(id, w.c[id][1])), { al: (ok, quieto) => wAnotar(id, ok, quieto) }));
  if (venc.length > maxRepasos()) return cola;
  const cupo = Math.max(0, w.n - w.hoy[1]) + (extra || 0);
  const nuevas = W.orden.filter((id) => !w.c[id] && W.datos[id][5] >= w.base).slice(0, cupo);
  // Palabras de los niveles que se saltaron con la prueba de ubicación: se comprueban eligiendo el significado. Si no la sabe, se le enseña ahí mismo como palabra nueva.
  const saltadas = w.base ? W.orden.filter((id) => !w.c[id] && W.datos[id][5] < w.base).slice(0, Math.max(0, w.n - w.hoy[2]) + (nuevas.length ? 0 : cupo)) : [];
  for (const id of saltadas) cola.push(Object.assign(wPregunta(id, 'leer'), { etiqueta: 'Do you know this word?', check: true, ctx: '', al: (ok) => {
    w.hoy[2]++; w.c[id] = [HOY() + 1, ok ? 1 : 0]; if (ok) est.xp += 1; else { w.hoy[1]++; wCederLugar(); } guardar(); } }));
  for (let i = 0; i < nuevas.length; i += 5) {
    const g = nuevas.slice(i, i + 5);
    for (const id of g) cola.push({ t: 'carta', wid: id, d: W.datos[id], nueva: true });
    for (const id of mezclar(g)) cola.push(Object.assign(wPregunta(id, 'leer'), { al: (ok, quieto) => { w.hoy[1]++; wAnotar(id, ok, quieto); } }));
  }
  return cola;
}

function palabras(extra) {
  ses = null; vista = 'palabras';
  app.innerHTML = barraTitulo('Words') + '<main class="cuerpo final"><p style="margin-top:30%">Loading your words…</p></main>';
  app.querySelector('#salir').onclick = volver;
  wCargar().then(() => {
    if (vista !== 'palabras') return;
    const cola = wCola(extra);
    if (!cola.length) { hecho('words'); return wFin(0, 0); }
    practicar({ etiqueta: 'Words', cola, fin: (s) => { hecho('words'); wFin(s.preguntas, s.primeras); } });
  }, () => { if (vista === 'palabras') app.querySelector('.cuerpo').innerHTML = '<div class="aviso">The words did not load. Check your internet and try again.</div>'; });
}

function wFin(n, bien) {
  vista = 'palabras';
  const c = wCuenta();
  app.innerHTML = barraTitulo('Words') + `<main class="cuerpo final">
      <img src="${OSO}" alt="" style="width:min(44%,170px)">
      <h2>${n ? 'Words done!' : 'No words to review now'}</h2>
      <p>${n ? `${bien} of ${n} right the first time.` : 'Come back tomorrow, or learn a few more now.'}</p>
      <div class="premios">
        <div class="premio">Learning<div>${c.aprendiendo}</div></div>
        <div class="premio">Mastered<div>${c.dom}</div></div>
        ${enA1() ? `<div class="premio">New today<div>${wEstado().hoy[1]}</div></div>` : `<div class="premio">Total<div>${BANCO}</div></div>`}
      </div>
    </main>
    <footer class="pie"><button class="boton" id="listo">Continue</button><button class="enlace" id="mas" style="margin-top:8px">Learn 5 more words</button></footer>`;
  app.querySelector('#salir').onclick = volver;
  app.querySelector('#listo').onclick = volver;
  app.querySelector('#mas').onclick = () => palabras(5);
}

/* Mi avance: palabras dominadas por nivel y palabras nuevas por día. */
function wAvance() {
  vista = 'palabras';
  app.innerHTML = barraTitulo('My progress') + '<main class="cuerpo"><p>Loading…</p></main>';
  app.querySelector('#salir').onclick = volver;
  wCargar().then(() => {
    if (vista !== 'palabras') return;
    const w = wEstado(), dom = {}, apr = {};
    for (const k in w.c) { const n = UNIDADES[W.datos[k][5]].nivel; if (w.c[k][1] >= DOMINADA) dom[n] = (dom[n] || 0) + 1; else apr[n] = (apr[n] || 0) + 1; }
    const actual = Object.keys(CUPOS).indexOf(UNIDADES[unidadActual()].nivel), g = gCuenta();
    app.querySelector('.cuerpo').innerHTML = `
      ${Object.keys(CUPOS).map((n, i) => i > actual ? `<div class="avance cerrado"><b>${n}</b><span>${I.candado}</span></div>`
        : `<div class="avance"><b>${n}</b><div><div class="barra"><i class="apr" style="width:${((dom[n] || 0) + (apr[n] || 0)) / CUPOS[n] * 100}%"></i><i class="dom" style="width:${(dom[n] || 0) / CUPOS[n] * 100}%"></i></div><small>${dom[n] || 0} mastered · ${apr[n] || 0} learning${enA1() ? '' : ` · ${CUPOS[n]} words`}</small></div></div>`).join('')}
      <div class="avance"><b>Gr.</b><div><div class="barra"><i class="apr" style="width:${g.vistos / g.total * 100}%"></i><i class="dom" style="width:${g.firmes / g.total * 100}%"></i></div><small>${g.firmes} strong · ${g.vistos - g.firmes} learning${enA1() ? '' : ` · ${g.total} grammar topics`}</small></div></div>
      <section class="ajuste"><h3>New words per day</h3><div class="temas">${POR_DIA.map((n) => `<button class="tema ${w.n === n ? 'activo' : ''}" data-n="${n}">${n}</button>`).join('')}</div></section>${enA1() ? `<div class="fila-enlaces">${ENLACES}</div>` : ''}`;
    if (enA1()) ponEnlaces();
    app.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { w.n = +b.dataset.n; guardar(); wAvance(); });
  }, () => { if (vista === 'palabras') app.querySelector('.cuerpo').innerHTML = '<div class="aviso">The words did not load. Check your internet and try again.</div>'; });
}
