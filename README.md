# Sitio de Expediente Élite · `expediente.leart.group`

Sitio estático completo (HTML + CSS + JS, **sin build, sin frameworks, sin
dependencias externas**) según `FASE_02_BRIEF.md` §2, §3 y §5.

- **Estado (27-dic-2026):** versión final publicada en GitHub Pages. Ya están el
  **PDF final del Códice** (`web/codice.pdf`), la **portada final**, el **CNAME**
  y el dominio configurado en GitHub. Pendientes: propagación del CNAME/DNS y
  HTTPS, URL del video (aún no subido), activación/verificación de FormSubmit y
  revisión legal. Ver [checklist](#5-pendientes-y-checklist-de-actualización) y
  [`../LANZAMIENTO_FASE_02.md`](../LANZAMIENTO_FASE_02.md).
- **Preview local:** ver [§4](#4-previsualizar-en-local).
- **Gasto:** US$0. Sin fuentes externas, librerías, cookies, analítica ni
  rastreo. Las únicas llamadas externas son los enlaces a YouTube/leart.group y
  el envío del formulario a FormSubmit cuando el usuario lo envía.

---

## 1. Inventario

| Ruta | Qué es |
|---|---|
| `index.html` | Home: hero, expediente 01, Códice, la tesis (tres piezas), herramientas/servicios, suscripción |
| `codice/index.html` | Landing del Códice: descarga, índice de 10 páginas, para quién es / no es, CTA a herramientas y servicios |
| `herramientas/index.html` | Códice gratis + próximas herramientas (formulario) + servicios + FAQ |
| `servicios/index.html` | Las 7 capacidades de Leart Group + enlaces a `leart.group/servicios/...` + contacto |
| `expedientes/index.html` | Archivo: expediente 01 con miniatura B, tira de fotogramas, piezas cortas, aviso de nuevos expedientes |
| `gracias/index.html` | Confirmación del formulario (destino de `_next`; `noindex`) |
| `privacidad/index.html` | Política de privacidad del formulario (página propia; enlazada en footer y consentimiento) |
| `404.html` | Página de error propia (`noindex`; ajusta la base para github.io) |
| `robots.txt` | Allow general, bloqueo de `/gracias/`, sitemap |
| `sitemap.xml` | 6 URLs indexables (home, Códice, herramientas, servicios, expedientes, privacidad) |
| `assets/css/styles.css` | Toda la hoja de estilos (≈ 38 KB) |
| `assets/js/site.js` | Mejoras progresivas: actualización de enlaces al video + envío/fallback del formulario (≈ 7 KB) |
| `assets/img/` | Imágenes propias optimizadas + portada final + OG + SVGs. Inventario y reemplazos en [`assets/img/LEEME.md`](assets/img/LEEME.md) |
| `README.md` | Este documento |
| `codice.pdf` | PDF final del Códice (10 páginas; 948.304 bytes) |
| `CNAME` (en la raíz del repo) | `expediente.leart.group`; ya configurado en GitHub Pages |
| **Pendiente** | CNAME/DNS del usuario; URL del video; activación de FormSubmit; revisión de privacidad |

Tamaño de las páginas: 5–17 KB de HTML cada una. Imágenes: miniatura 135 KB,
fotograma 120 KB, contact sheet 125 KB, OG 130 KB; la portada provisional del
Códice pesa 1,1 MB (se sustituye por la final; si la final pesa mucho, conviene
optimizarla). No hay fuentes ni scripts de terceros.

---

## 2. Páginas y contenido

- **Home:** hero con el titular «El estatus no se compra. Se descifra.» y el
  subhead aprobados; CTA «Descargar el Códice» (lleva a `/codice/`) y «Ver el
  expediente 01» (YouTube); tarjeta del expediente 01 con miniatura B; sección
  del Códice; «Tres piezas. Una escalera.» con una cita del expediente; tarjetas
  de herramientas y servicios; formulario de suscripción; footer.
- **Códice:** promesa de 10 páginas, descarga directa, índice completo (10
  páginas), a quién sirve y a quién no, fuentes, CTA a herramientas y servicios,
  aviso de que es un marco y no una promesa de resultados.
- **Herramientas:** el Códice gratis como única herramienta disponible; las
  próximas herramientas se presentan como «en preparación», sin nombres,
  precios, fechas ni catálogo inventado; formulario de lista de espera; CTA a
  servicios; FAQ.
- **Servicios:** las 7 capacidades (producción audiovisual, diseño gráfico,
  desarrollo web, marketing digital, audiobranding y locución, producción
  musical, eventos) con una línea cada una y enlace a su ficha
  `https://leart.group/servicios/<slug>`; CTA a `leart.group/contacto` y al
  correo.
- **Expedientes:** expediente 01 con miniatura B, resumen, temas, duración
  (6:50), CTA al video/canal; tira de fotogramas del piloto; piezas cortas
  (48,9 s / 48,2 s / 43,2 s) enlazadas al canal; aviso de que lo nuevo se publica
  primero en YouTube.
- **Gracias:** recibo de confirmación con enlaces a Códice, inicio y canal;
  `noindex`.
- **Privacidad:** qué se recoge (correo, consentimiento, origen), para qué,
  FormSubmit como tramitador, cero cookies/analítica, baja y derechos, enlaces a
  la privacidad y términos de Leart Group. **Texto redactado por el equipo:
  debe revisarlo el lead/Leart Group antes de publicar** (hay un comentario
  `<!-- REVISAR ... -->` en la página).
- **404:** «Este archivo no existe» + accesos a inicio, Códice y expedientes.

Todo el copy evita cifras inventadas, precios, productos no reales, promesas de
ingresos y la palabra «viral». Hermès aparece solo como texto editorial (caso
2024 y desestimación 2025), sin logos ni fotos de marca.

---

## 3. Estructura de archivos

```text
web/
├─ index.html
├─ 404.html
├─ robots.txt
├─ sitemap.xml
├─ README.md
├─ codice/
│  └─ index.html
├─ herramientas/
│  └─ index.html
├─ servicios/
│  └─ index.html
├─ expedientes/
│  └─ index.html
├─ gracias/
│  └─ index.html
├─ privacidad/
│  └─ index.html
└─ assets/
   ├─ css/styles.css
   ├─ js/site.js
   └─ img/
      ├─ LEEME.md
      ├─ expediente-01-miniatura.jpg
      ├─ expediente-01-frame.jpg
      ├─ expediente-01-contact-sheet.jpg
      ├─ portada-codice.png        ← provisional; reemplazar
      ├─ og-image.jpg
      ├─ marca-expediente-elite.svg
      ├─ sello-expediente-elite.svg
      └─ favicon.svg
```

No hay generador ni build en la entrega: las páginas son HTML editables a mano.
La cabecera, el pie y los formularios están repetidos en cada página; si se
cambia la navegación o el footer, hay que actualizarlo en las 8 páginas.

---

## 4. Previsualizar en local

Desde la raíz del proyecto:

```bash
# Python 3 (en Windows puede ser `py -m http.server`)
python -m http.server 8787 --directory web
```

Abre `http://localhost:8787/`. Las URLs limpias funcionan porque cada ruta es
una carpeta con `index.html`. Para ver el 404 en local usa
`http://localhost:8787/404.html` (el servidor de Python no aplica el 404
personalizado; GitHub Pages sí).

Prueba en subcarpeta tipo GitHub Pages:

```bash
mkdir -p /tmp/gh/expediente-elite && cp -R web/* /tmp/gh/expediente-elite/
python -m http.server 8788 --directory /tmp/gh
# http://localhost:8788/expediente-elite/
```

---

## 5. Pendientes y checklist de actualización

### 5.1 Video (cuando esté subido a YouTube) — **un solo punto**

Abre `web/assets/js/site.js` y pega la URL del video en:

```js
var VIDEO_URL = "";
```

Los tres enlaces con `data-video-link` (hero de la home, sección del expediente
01 en la home, expediente 01 en `/expedientes/`) apuntan ahora al canal
`@ExpedienteÉlite`. Al rellenar `VIDEO_URL` pasan a apuntar al video sin tocar
el HTML. Si prefieres no depender de JS, sustituye también a mano esos tres
`href` (busca `data-video-link` en los HTML). No hay ningún ID de YouTube
inventado ni video incrustado.

- [ ] Pegar la URL del video en `VIDEO_URL`.
- [ ] Probar clic desde la home, `/expedientes/` y el hero.
- [ ] (Opcional) Si se quiere incrustar el reproductor, añadir el iframe en la
      sección «El expediente 01» de la home; no viene incluido a propósito.

### 5.2 PDF del Códice

- [ ] Copiar el PDF final como **`web/codice.pdf`** (raíz del sitio, nombre exacto).
- [ ] Probar la descarga desde el botón de `/codice/` y de `/herramientas/`.

Los botones usan `href="../codice.pdf"` desde las páginas interiores. En el
dominio eso resuelve exactamente a `https://expediente.leart.group/codice.pdf`;
en la prueba de proyecto a
`https://ceratolive-coder.github.io/expediente-elite/codice.pdf`. **Hasta que
copies el PDF, esos cuatro enlaces dan 404**; el resto del sitio no depende de
ellos.

### 5.3 Portada del Códice

- [ ] Sustituir `web/assets/img/portada-codice.png` por la portada final
      (idealmente PNG vertical A4, ≥1200 px de ancho, mismo nombre).
- [ ] Revisar que se vea bien en home, `/codice/` y `/herramientas/` (misma
      ruta en las tres).

La portada actual es **provisional**, generada por el equipo, con una banda
inferior visible «PORTADA PROVISIONAL · SE SUSTITUYE POR EL DISEÑO FINAL DEL
CÓDICE». No parece una portada final por accidente. Detalles en
`assets/img/LEEME.md`.

### 5.4 FormSubmit

El formulario está en `index.html` (id `form-inicio`, `origen=inicio`) y en
`herramientas/index.html` (id `form-herramientas`, `origen=herramientas`).
Ambos envían a `contacto@leart.group` con:

- `_subject`: «Expediente Élite · Alta en la lista (inicio)» / «…Lista de
  espera de herramientas».
- `_template=table`, `_captcha=false`, `_next=https://expediente.leart.group/gracias/`.
- Campos: `email` (obligatorio), `consentimiento` (checkbox obligatorio),
  `origen`; honeypot `_honey`.

**Importante (27-dic-2026):** FormSubmit no respondió a tiempo en las pruebas
del lead y de growth-stack. Por eso el envío **no depende** de que FormSubmit
conteste:

1. Con JavaScript, `site.js` intercepta el envío e intenta `POST` al endpoint
   AJAX de FormSubmit (`/ajax/contacto@leart.group`) con `Accept: application/json`
   y un timeout de **7 s**.
2. Solo si FormSubmit responde `success: "true"` se muestra la confirmación en
   la misma tarjeta (y un enlace a `/gracias/`).
3. Si falla, tarda, devuelve algo distinto o no hay `fetch`/`AbortController`,
   se abre el cliente de correo con `mailto:contacto@leart.group`, asunto y
   cuerpo prellenados (incluido el correo escrito), se muestra un aviso y se
   actualiza el enlace visible «Escríbenos a contacto@leart.group».
4. Sin JavaScript, el `<form>` hace POST nativo a FormSubmit y el enlace
   `mailto:` sigue visible.

- [ ] Hacer un envío de prueba real y **activar FormSubmit** con el correo de
      activación que llegará a `contacto@leart.group` (el primer envío puede
      requerir activación; si el AJAX devuelve error, el fallback mailto se abre).
- [ ] Probar el fallback (por ejemplo, con la red bloqueada o esperando > 7 s):
      debe abrirse el correo con el mensaje listo; si no, el enlace visible
      permite enviarlo a mano.
- [ ] Revisar que los correos que lleguen por el fallback se añadan a la lista
      (el fallback no suscribe automáticamente: es un correo más).
- [ ] Si cambia el correo de destino, actualizarlo en los dos forms, en
      `site.js` (`EMAIL`), en el footer, en `/gracias/` y en `/privacidad/`.
- [ ] Si se quiere que el fallback no abra el cliente de correo automáticamente,
      basta quitar la línea `window.location.href = mailto;` de `site.js`; el
      enlace visible sigue funcionando.

La página `/gracias/` es el destino de `_next` (ruta sin JS) y se enlaza desde
la confirmación de la tarjeta; no es obligatoria para el flujo con JS.

### 5.5 Dominio, GitHub Pages y CNAME

- [ ] Publicar el contenido de `web/` en la raíz del repo
      `ceratolive-coder/expediente-elite` (Pages desde la rama principal).
- [ ] Probar primero en `https://ceratolive-coder.github.io/expediente-elite/`.
- [ ] Cuando el DNS esté listo, crear el archivo `CNAME` en la raíz publicado
      con `expediente.leart.group` y apuntar el CNAME del DNS.
- [ ] Activar «Enforce HTTPS» cuando el certificado esté listo.

**No se creó `CNAME`** (tampoco hay `CNAME` en `web/`). El sitio usa rutas
relativas en todos los enlaces internos y assets, así que funciona en el dominio
propio y en la subcarpeta de github.io. `canonical`, `og:url`, `sitemap` y
`robots` usan ya `https://expediente.leart.group`.

### 5.6 Textos y legal

- [ ] Revisar `/privacidad/`: es una página propia para el formulario. Enlaza a
      `leart.group/legales/privacidad` y `/legales/terminos`. Si el lead prefiere
      enlazar solo la política de Leart Group, se puede sustituir el enlace del
      footer y del consentimiento; el contenido está separado en
      `privacidad/index.html`.
- [ ] Revisar el copy de servicios (una línea por capacidad) y los enlaces a las
      fichas de `leart.group/servicios/...`: los slugs usados son
      `produccion-audiovisual`, `diseno-grafico`, `desarrollo-web`,
      `marketing-digital`, `audiobranding`, `produccion-musical` y `eventos`.
      Si algún slug real difiere, corregir el `href` en `servicios/index.html`.
- [ ] Confirmar los handles/URLs: canal
      `https://www.youtube.com/@Expediente%C3%89lite`, contacto
      `contacto@leart.group`, Leart Group `https://leart.group`.
- [ ] Revisar los textos de fechas/duraciones (6:50, 2024/2025, 1899/1975/2008,
      48,9/48,2/43,2 s) contra el piloto y los renders.

---

## 6. Formulario: comportamiento y privacidad

- **Campos:** correo (obligatorio, `type=email`, `autocomplete=email`),
  consentimiento (checkbox obligatorio con enlace a privacidad) y un campo
  oculto `origen`. Honeypot `_honey`.
- **Estados:** `form-status` (`aria-live=polite`) anuncia «Enviando…», error o
  nada; en éxito se oculta `.form-fields` y se muestra `.form-success`.
- **Accesibilidad:** `<label>` visible, `aria-labelledby` en la tarjeta,
  botón real, foco visible, `mailto:` visible siempre.
- **Privacidad:** no hay cookies, píxeles, analítica ni almacenamiento local.
  Solo se envía a FormSubmit el correo, el consentimiento y el origen.
- **Fallback:** ver §5.4. El correo prellenado incluye el email, el origen y el
  consentimiento; el usuario debe pulsar Enviar en su cliente de correo.

---

## 7. Rutas relativas y 404

- Todos los enlaces internos y assets son relativos (`./`, `../`). Esto permite
  servir el sitio en el dominio raíz o en `/expediente-elite/` sin cambios.
- El botón de descarga es `../codice.pdf` desde `/codice/` y `/herramientas/`;
  en el dominio equivale a `/codice.pdf` (lo pedido en el brief). Si el lead
  necesita un `href="/codice.pdf"` literal, cambiar los 4 enlaces y asumir que
  solo funcionará en el dominio raíz.
- `404.html` usa `<base href="/">` y un script mínimo: en `*.github.io` (o en
  `localhost` bajo `/expediente-elite/`) cambia la base a `/expediente-elite/`
  para que estilos y enlaces funcionen también en la prueba de proyecto. En el
  dominio propio la base es `/`. Sin JavaScript, la 404 funciona en el dominio
  propio; en github.io un 404 anidado sin JS podría no cargar estilos.
- No hay `CNAME` incluido.

---

## 8. SEO, Open Graph y sitemap

- `title`, `meta description`, `canonical`, Open Graph y Twitter Card en todas
  las páginas. `og:image` = `https://expediente.leart.group/assets/img/og-image.jpg`
  (1200×630, generada por el equipo).
- JSON-LD `WebSite` en la home, con `publisher` Leart Group y `sameAs` al canal.
- `noindex` en `/gracias/` y `404.html`; `robots.txt` bloquea `/gracias/` y
  apunta al sitemap.
- `sitemap.xml` incluye home, Códice, herramientas, servicios, expedientes y
  privacidad, con `lastmod` 2026-12-27.
- `canonical`/`sitemap` ya usan el dominio final; si se prueba en github.io, los
  buscadores verán la URL canónica de producción (lo esperado).

---

## 9. Decisiones de diseño

- **Paleta:** `#0B1118` / `#111820` (fondo), `#F2E7D3` / `#E8D9BC` (papel),
  `#E8B654` / `#C8A35A` (oro), `#C74434` / `#B83A2E` (rojo), `#9FB0C0` (gris
  azulado). Variables CSS al principio de `assets/css/styles.css`.
- **Tipografía:** Georgia / Times New Roman para títulos y cuerpo editorial;
  Arial / Helvetica para labels, botones, HUD y microcopy. Sin fuentes externas.
- **Lenguaje de archivo:** carpeta con pestaña y fotograma en el hero, sellos
  circulares, estampas rojas, numeración «01», papel con grano (SVG inline en
  CSS), líneas finas, mucho aire, secciones alternando tinta y papel.
- **Imágenes:** todas propias. La miniatura B va en la tarjeta del video; el
  fotograma 0002 va en el hero; la hoja de contactos en `/expedientes/`. Sin
  logos reales, personas, stock ni fotos de prensa. Optimizadas a JPEG; la
  portada del Códice es la única pieza provisional.
- **Sello y marca:** SVG propios (carpeta + sello rojo; sello circular con
  texto en arco). No son logos de terceros.
- **Contenido:** sin herramientas inventadas, sin precios, sin IDs de YouTube,
  sin promesas de resultados; el Códice se presenta como marco de trabajo. La
  página de herramientas dice explícitamente que aún no hay nada de pago a la
  venta.
- **Micro-interacciones:** solo hover/transiciones suaves; sin animaciones de
  entrada que retrasen el contenido. `prefers-reduced-motion` desactiva
  transiciones y desplazamiento suave.
- **Sin JS obligatorio:** el contenido, la navegación y el enlace de correo
  funcionan sin JS; JS solo actualiza enlaces al video y mejora el formulario.

---

## 10. Accesibilidad y rendimiento

- HTML semántico: `header`, `nav`, `main#contenido`, `section` con
  `aria-labelledby`, `footer`, un solo `h1` por página, jerarquía de títulos.
- `skip-link` al contenido; `:focus-visible` con contraste; `aria-current` en la
  navegación; `aria-label` en la navegación; `alt` descriptivo en imágenes
  informativas y `alt=""` + `aria-hidden` en decorativas; `width`/`height` en
  todas las imágenes para evitar saltos.
- Formulario con labels, `required`, `aria-live` para el estado, mensaje de
  error/fallback visible y enlace `mailto:`.
- Contraste: tinta sobre papel (`#191A1A`/`#F2E7D3`) y papel sobre tinta; textos
  secundarios con contraste suficiente; los enlaces de papel usan tinta con
  subrayado rojo. Revisión visual con navegador pendiente (ver §11).
- Responsive: puntos de corte en 1040, 960, 780, 560 y 420 px. Header con nav
  que envuelve en móvil, hero y secciones en una columna, grids a una columna,
  botones a ancho completo, hero visual a ancho de pantalla, CTA oculto en
  pantallas muy pequeñas (sigue en la nav), sello y portada escalados.
- Rendimiento: sin librerías ni fuentes externas; CSS y JS cacheables; imágenes
  diferidas (`loading="lazy"`) salvo el fotograma del hero (precargado) y la
  portada de `/codice/`; `fetchpriority="high"` en las imágenes principales.
- La portada provisional de 1,1 MB es la imagen más pesada; se reemplazará.

---

## 11. Validación realizada

| Comprobación | Resultado |
|---|---|
| `node --check assets/js/site.js` | ✅ sin errores de sintaxis |
| Enlaces, anclas, recursos locales, `href` externos permitidos, `mailto` | ✅ 0 enlaces rotos; únicos pendientes: los 4 enlaces a `/codice.pdf` (el PDF lo copia el lead) |
| Formularios | ✅ 2 forms (home y herramientas) con `action`, `_subject`, `_template=table`, `_captcha=false`, `_next`, `origen`, honeypot, email y consentimiento obligatorios, privacidad, `mailto` visible y bloque de éxito/estado |
| Servidor local (`python -m http.server 8787`) | ✅ 200 en home, Códice, herramientas, servicios, expedientes, gracias, privacidad, 404, CSS, JS, robots y sitemap |
| Prueba en subcarpeta (`/expediente-elite/`, simulando github.io) | ✅ 8 páginas y 17 recursos con 200; sin enlaces absolutos al dominio propio; 404 con base `/expediente-elite/` |
| HTML | ✅ etiquetas balanceadas, ids únicos, un `h1` por página, `aria-labelledby` con destino, `lang=es`, `alt` y dimensiones en imágenes, `target=_blank` con `noopener` |
| SEO | ✅ title/description/canonical/OG/Twitter/JSON-LD; `noindex` en gracias y 404; `robots.txt` + sitemap con 6 URLs y archivos existentes |
| Copy editorial | ✅ sin marcadores, sin «viral», sin URLs/IDs de YouTube inventados, sin precios/productos inventados, sin CNAME; «Códice» y CTA revisados; Hermès solo como texto editorial |
| CSS | ✅ llaves balanceadas; sin `@import`/recursos externos; solo fuentes del sistema; todas las clases del HTML tienen regla o son hooks de JS |
| Prueba unitaria de `site.js` (DOM simulado en Node) | ✅ `success: "true"` → confirma en la tarjeta; error HTTP, JSON inválido y timeout (7 s) → abre `mailto:` con correo y origen prellenados, muestra aviso, mantiene campos y botón; `VIDEO_URL` actualiza href/target/rel |
| Capturas / QA visual en navegador | ⛔ bloqueado en mi sandbox (Chrome/headless-shell: `Acceso denegado` / `spawn EPERM`); **pendiente de tu revisión visual**, sobre todo el hero y los puntos de corte móviles |

No se probó el envío real a FormSubmit (el servicio estaba caído en las pruebas
del equipo): la lógica de éxito y de fallback sí está probada con un DOM
simulado. Conviene una prueba manual real con un correo (ver §5.4).

---

## 12. Mantenimiento

- No hay build: se edita HTML/CSS/JS directamente y se recarga.
- Cabecera, pie, navegación y formulario están repetidos en los 8 HTML. Si
  cambia un enlace de nav o un dato de footer, actualiza todas las páginas (y
  `/404.html`, donde los `href` son relativos a la base).
- `VIDEO_URL` es el único punto para el video; `assets/js/site.js` también
  concentra el fallback de correo y el correo de destino (`EMAIL`).
- Los pasos de reemplazo de imágenes están en `assets/img/LEEME.md`.
- Si se añade una página nueva: crear `<ruta>/index.html` con cabecera/pie,
  añadirla al `sitemap.xml`, al footer/nav si corresponde y al array `NAV` solo
  si se quiere en navegación.
- Para nuevos expedientes: duplicar la ficha en `/expedientes/` y actualizar
  el CTA del video; no hay generador automático.

---

## 13. Gasto y licencias

- **US$0** de gasto directo: sin cuentas nuevas, sin APIs pagas, sin fuentes ni
  librerías de pago, sin stock ni música.
- Recursos propios: textos del proyecto, miniaturas y frames del piloto 01,
  SVGs, OG y portada provisional generados por el equipo.
- FormSubmit es el único procesador del formulario (gratuito; se usa su
  endpoint público). YouTube y Leart Group son enlaces externos; sus políticas
  aplican al salir del sitio.
