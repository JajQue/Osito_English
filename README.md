# Osito English

App para aprender inglés desde el español, estilo juego, con Osito como mascota. Uso privado: máximo 5 personas invitadas.

## Qué hay aquí

| Archivo | Para qué |
|---|---|
| `index.html` | Toda la app: curso, ejercicios, pantallas y conexión con el servidor. No necesita compilarse. |
| `oso.jpg`, `cara.jpg`, `icono-*.png` | Imágenes de Osito y el ícono de la app. |
| `manifest.webmanifest` | Permite fijar la app en la pantalla de inicio del teléfono. |
| `words.js` | Banco de palabras: pruebas, plazos y avance por nivel. |
| `hoy.js` | Sesión Today, repaso de gramática y listening. |
| `gramatica.js` | 575 frases para repasar los 115 temas de gramática. |
| `words.json` | 4054 palabras: palabra, traducción, ejemplo, traducción del ejemplo, grupo, unidad y orden. |
| `audio/` | Un audio por palabra; el nombre es la posición de la palabra en `words.json`. |
| `escenas.js` y `escenas/` | Ilustraciones estilo anime, una por oración de ejemplo, para las 500 palabras de A1 (creadas con Gemini). El nombre es la posición de la palabra en `words.json`. |
| `historias.js` y `historias/` | Stories: 32 historias propias de A1 (4 por unidad) y dos audios por oración (normal y lento, terminado en `-l`), creados con Kokoro versión completa, voces `af_heart` y `af_bella` (licencia Apache 2.0). El nombre es la historia y el número de oración. |
| `voz.js` y `frases/` | Ejercicios de hablar dentro de las lecciones (`t: 'di'`), por ahora en la unidad 1 de A1, y el audio modelo de cada frase. |
| `vendor/supabase.js` | Librería de Supabase (versión 2.119.2), incluida para no depender de otro sitio. |
| `supabase/migrations/` | Tablas y reglas de seguridad de la base de datos. |
| `supabase/functions/osito/` | Función del servidor que conversa con Gemini. |

## Cómo funciona

- **Entrada:** con Google. Solo entran los correos de la tabla `permitidos` (tope de 5).
- **Prueba de nivel:** la primera vez, la persona elige entre empezar de cero o hacer la prueba. La prueba hace dos preguntas por unidad (una de gramática y una de armar la frase), se detiene al fallar las dos de una unidad o al sumar tres fallos, y ubica a la persona en la primera unidad donde falló. Las unidades anteriores quedan abiertas para repasar. Se puede repetir desde el inicio con "Level test".
- **Inicio de A1 (en prueba, solo este nivel):** arriba las lecciones de la unidad; debajo la práctica del día: Words, Shadowing, Talk y, solo cuando algún tema ya toca, Grammar. El botón de abajo lleva siempre al paso que sigue. La barra del nivel no muestra cantidades. Reset, Level test y Sign out están dentro de My progress.
- **Talk en A1:** si la persona se sale de la situación, Osito vuelve a su pregunta y ese intento no gasta un turno (`fuera` en la función `osito`).
- **Today (A2 en adelante):** la sesión diaria, en cinco partes: palabras, gramática, lección nueva, listening y charla. Cada parte se marca al terminarla.
- **Words:** banco de 4054 palabras repartido por nivel (A1 500, A2 700, B1 1000, B2 1100, C1 754) y por unidad. Cada palabra pasa cuatro pruebas en días distintos: leerla, oírla, armarla con letras y usarla en una frase. Los plazos son 1, 3, 7 y 21 días; si a los 21 la escribe de memoria, queda dominada y sigue volviendo a los 45, 90 y 180. Si falla, baja de etapa y vuelve mañana. Quien entra por la prueba de nivel comprueba también las palabras de los niveles anteriores eligiendo su significado; si no sabe una, se le enseña ahí mismo y ocupa el lugar de una nueva del día. Pedir ayuda o tocar "I don't know yet" no baja de etapa.
- **Después de cada respuesta:** bien o mal, se muestra la frase completa, suena y se puede oír otra vez.
- **Gramática:** 115 temas con repaso a los 1, 3, 7, 16, 35 y 90 días, con frases propias que rotan (`gramatica.js`).
- **Progreso:** se guarda en el teléfono y en la nube (tabla `progreso`); cada persona ve solo lo suyo.
- **Conversación:** la app llama a la función `osito`, y esta habla con Gemini. La clave de Gemini vive solo en los secretos de Supabase (`GEMINI_API_KEY`), nunca en este repositorio.
- **Conversaciones con final:** 30 escenas de la vida real en Estados Unidos, 6 por nivel (`dialogos.js` y `ESCENAS` en el servidor). De 4 turnos en A1 a 8 en C1. Si la persona se despide, Osito también. Al terminar se repasan hasta dos frases corregidas. Si no se entiende lo que dijo, Osito pide que lo repita y ese intento no gasta un turno.
- **Voz:** la app graba la voz de la persona y se la envía a Gemini, que escucha el audio real, corrige palabras y pronunciación, y responde. Primero aparece el texto y luego suena la voz de Gemini; si no llega en 3,5 segundos o se acabó el cupo del día, se usa la del teléfono. El micrófono solo se abre cuando la persona lo toca, y en cada turno hay dos ideas de respuesta.
- **Gramática por nivel:** Osito conversa solo con la gramática de las unidades que la persona ya abrió y la hace practicar la de su unidad actual. La lista está en la función `osito` (`GRAMATICA`) y sigue la ruta del curso, de A1 a C1.
- **Stories:** cada historia se escucha viendo la oración que suena, se lee completa, se responden dos o tres preguntas y se repite oración por oración (shadowing). Usa solo palabras y gramática de unidades ya vistas y se abre a medida que se terminan lecciones. En Today aparece una historia nueva mientras haya; si no, seis frases de listening.
- **Decir la oración:** la app graba la voz y la función `osito` (modo `leer`) devuelve lo que oyó. Gemini no recibe la oración esperada, porque al conocerla la da por dicha aunque solo haya ruido. La app compara palabra por palabra y nunca bloquea el avance.
- **Límite:** 100 mensajes de conversación u oraciones leídas por persona al día.

## Contenido del curso

Curso completo de A1 a C1: 29 unidades, 144 lecciones, 1031 palabras y expresiones. La gramática llega hasta C1; el vocabulario propio del curso cubre lo básico, y se amplía con el repaso de vocabulario. Las unidades y niveles se descubren al terminar los anteriores. Todo el contenido (frases, ejercicios, explicaciones) es original.

## Tareas comunes

- **Invitar a alguien:** agregar su correo de Gmail, en minúsculas, en la tabla `permitidos` desde el panel de Supabase.
- **Cambiar el modelo de Gemini:** crear el secreto `GEMINI_MODEL` en Supabase con el nombre del modelo. Si no existe, se usa `gemini-3.5-flash-lite` (rápido y con más cupo gratis) con `gemini-3.1-flash-lite` y `gemini-3.8-flash` de respaldo.
- **Cambiar la voz de Osito:** secretos `GEMINI_TTS_MODEL` (por defecto `gemini-3.8-flash-tts`, con `gemini-3.8-flash-lite-tts` de respaldo) y `GEMINI_VOZ` (por defecto `Kore`).
- **Publicar cambios:** la página se sirve con GitHub Pages desde la rama `main`; al subir cambios se actualiza sola.

## Copias de seguridad

Con cada cambio importante se crea una rama `copia-AAAA-MM-DD` con la versión publicada ese día. Para volver a una, se restaura `main` desde esa rama. Estas copias guardan la app, no el progreso de las personas: ese está en Supabase y no debe subirse aquí porque el repositorio es público.

## Seguridad

No subir nunca claves secretas a este repositorio. La clave pública de Supabase que aparece en `index.html` es pública por diseño: los datos los protegen las reglas del servidor.
