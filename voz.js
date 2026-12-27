/* Osito English · Hablar dentro de la lección: se ve la idea en español, se dice en inglés y la app marca qué palabras se entendieron.
   Paso: { t: 'di', es, en, a: audio en frases/, nombre: true si la persona dice su propio nombre }. No quita corazones y nunca bloquea. */
let boca = null; // { p, vista en inglés, res, dijo, voz, ocupado, aviso, intentos }
const bLimpia = () => { if (boca && boca.voz) URL.revokeObjectURL(boca.voz); boca = null; };
function pasoDecir(p) { boca = { p, ver: false, res: null, dijo: '', voz: null, ocupado: false, aviso: null, intentos: 0 }; bPintar(); }
function bSonar() {
  wCallar();
  const p = boca.p, a = new Audio(`frases/${p.a}.mp3`); sonando = a;
  a.onended = () => { if (sonando === a) sonando = null; };
  a.onerror = () => { if (sonando === a) { sonando = null; decir(p.en); } };
  a.play().catch(() => {});
}
/* «I am Jairo», «I'm Ana» o «My name is Luis»: vale cualquier nombre. */
function bPresenta(dijo) {
  const w = hPalabras(dijo), k = w.findIndex((x, i) => x === 'i' && w[i + 1] === 'am'), n = w.findIndex((x, i) => x === 'name' && w[i + 1] === 'is');
  const pasa = (k >= 0 && w.length > k + 2) || (n >= 0 && w.length > n + 2);
  return { ok: [k >= 0, k >= 0, pasa], n: pasa ? 3 : k >= 0 ? 2 : 0, de: 3, pasa };
}
function bPintar() {
  const b = boca, s = ses; if (!b || !s || vista !== 'leccion') return;
  const p = b.p, r = b.res, vis = p.en.split(' '), abierta2 = b.ver || !!r;
  const dice = !r ? '' : r.n ? 'Good try. Listen to the red words and say it again.' : 'I heard something different. Listen and try again.';
  app.innerHTML = `<div class="tope"><button class="cerrar" id="salir" aria-label="Salir de la lección">${I.x}</button>
      <div class="barra"><i style="width:${Math.max(4, s.hechos / s.total * 100)}%"></i></div><span class="dato vidas">${I.corazon}${s.vidas}</span></div>
    <main class="cuerpo"><h2 class="pregunta">Say it in English</h2>
      <div class="escena"><img src="${OSO}" alt=""><div class="burbuja"><span>${esc(p.es)}</span></div></div>
      ${abierta2 ? `<div class="decir">${vis.map((w, k) => `<span class="${r ? (r.ok[k] ? 'si' : 'no') : ''}">${esc(w)}</span>`).join(' ')}</div>
      <div class="mandos"><button class="tema" id="oir">${I.voz} Osito</button>${b.voz ? `<button class="tema" id="yo">${I.voz} You</button>` : ''}</div>` : ''}
      ${b.ocupado ? '<p class="pista">Osito is listening to your voice…</p>' : ''}
      ${r ? `<div class="oido" role="status"><b>${dice}</b><span>I heard: “${esc(b.dijo)}”</span></div>` : ''}
      ${b.aviso ? `<div class="aviso" role="alert">${esc(b.aviso.en)}${b.aviso.es ? `<button class="enlace" id="ayuda">Help in Spanish</button><p hidden>${esc(b.aviso.es)}</p>` : ''}</div>` : ''}</main>
    <footer class="pie" id="pie"><div class="oye" id="oye" role="status" ${oyendo ? '' : 'hidden'}>Listening… tap red to finish<i></i></div>
      <div class="entrada"><button class="redondo mic ${oyendo ? 'oyendo' : ''}" id="mic" aria-label="Record your voice" ${b.ocupado ? 'disabled' : ''}>${I.mic}</button>
      <button class="boton claro" id="otro">${abierta2 || b.aviso ? 'Continue' : 'Show me'}</button></div></footer>`;
  app.querySelector('#salir').onclick = () => { if (DICT) DICT.cancelar(); bLimpia(); volver(); };
  const oir = app.querySelector('#oir'), yo = app.querySelector('#yo'), ay = app.querySelector('#ayuda');
  if (oir) oir.onclick = bSonar;
  if (yo) yo.onclick = () => { wCallar(); const a = new Audio(b.voz); sonando = a; a.onended = () => { if (sonando === a) sonando = null; }; a.play().catch(() => {}); };
  if (ay) ay.onclick = () => { ay.nextElementSibling.hidden = false; ay.hidden = true; };
  app.querySelector('#mic').onclick = () => (oyendo ? DICT.stop() : bMic());
  app.querySelector('#otro').onclick = () => (abierta2 || b.aviso ? bSeguir() : (b.ver = true, bPintar(), bSonar()));
}
function bMic() {
  const b = boca; if (b.ocupado || oyendo) return;
  if (DICT.esperando()) return fallaMic('espera');
  if (b.res) b.ver = true;
  b.aviso = null; b.res = null; bPintar();
  DICT.start().catch((e) => fallaMic(e && e.code, e && e.detalle));
  setTimeout(() => { if (boca === b && vista === 'leccion' && DICT.esperando()) fallaMic('espera'); }, 5000);
}
async function bOyo(audio, blob) {
  const b = boca; if (b.voz) URL.revokeObjectURL(b.voz);
  b.voz = URL.createObjectURL(blob); b.ocupado = true; bPintar();
  const { r, aviso } = await oirLectura(audio);
  if (boca !== b || vista !== 'leccion') return;
  b.ocupado = false; b.aviso = aviso;
  if (!r) return bPintar();
  b.intentos++; b.dijo = r.dijo; b.res = b.p.nombre ? bPresenta(r.dijo) : hComparar(b.p.en, r.dijo);
  if (!b.res.pasa) return bPintar();
  const p = b.p; b.ver = true; bPintar();
  app.querySelector('.oido').remove(); app.querySelector('.mandos').remove();
  if (p.nombre) { const d = app.querySelector('.decir'); d.innerHTML = `<span class="si">${esc(b.dijo)}</span>`; }
  bLimpia();
  veredicto(true, p.nombre ? null : { en: p.en, es: p.es, voz: `frases/${p.a}.mp3` }, false);
}
/* Seguir sin haberlo logrado: no resta corazones ni nota. Si lo intentó, vuelve una vez al final de la lección. */
function bSeguir() {
  const s = ses, b = boca; if (DICT) DICT.cancelar(); wCallar();
  if (b.res && !b.p.repetido) { s.total++; s.tips++; s.cola.push(Object.assign({}, b.p, { repetido: true })); }
  bLimpia(); s.tips += b.p.repetido ? 0 : 1;
  avanzar(true, true);
}
