# CRISOSA Logistic Solutions — sitio web

Sitio estático de **CRISOSA Logistic Solutions** (Tijuana, B.C.). HTML, CSS y
JavaScript, sin dependencias y sin build en Vercel: se publica la raíz del
repositorio. `tools/build.py` regenera el HTML a partir de `tools/parts/` y del
marco común (cabecera, pie, formulario).

Paleta oficial: `#008BBB`, `#009B8B`, `#13303C`, `#3D4F57`, `#7A8A92`,
`#EFF8FA` / `#F7FBFC`, `#D9E8EE`. La marca de esquina es el cuadrado verde y
la barra azul del membretado.

## Qué se promueve

1. **Almacenaje 3PL** (`/almacenaje/`) — la oferta principal.
2. **Empaque, EPP y cuarto limpio** (`/empaque/`).
3. **Shelter** (`/shelter/`) — arranque greenfield en menos de 90 días.

Comercio exterior (`/comercio-exterior/`) queda como apoyo. Cifras públicas:
fundada en 1994, 30+ años, CAGR 20% en dólares 1996–2025, cerca de 45,000 m²
en 8 inmuebles: 6 con operación IMMEX (dos en Ciudad Industrial, Tijuana;
uno en Valle Redondo, sobre el Blvd. 2000; uno en Rosarito; uno en Lerma;
uno en Piedras Negras) y 2 en Ciudad Industrial dedicados a otras
operaciones, con el cliente en el inmueble completo. Cinco están en
Tijuana. IVA/IEPS AAA desde 2015, C-TPAT, IMMEX, OEA en proceso.

Contacto: Emilio Vives, ventas@crisosa.com, +52 (664) 607-2000,
US +1 (619) 710-7190. WhatsApp es otra línea: +52 664 693 3534
(`WA` en `tools/build.py`).

## Formulario

No hay backend ni credenciales en el repositorio. El formulario hace un
`POST` tradicional a FormSubmit (`https://formsubmit.co/ventas@crisosa.com`),
sin el endpoint `/ajax/` y sin `_captcha=false`, para que FormSubmit muestre
su reCAPTCHA. El honeypot es el campo nativo `_honey`. Tras la verificación,
FormSubmit redirige a `https://www.crisosa.com/gracias/`. Los campos siguen
siendo `company`, `name`, `email`, `phone`, `service`, `volume` y `message`,
más `_subject`, `_template`, `_replyto` y `_next`. La primera vez, FormSubmit
manda un correo de activación a ventas@crisosa.com; hay que abrirlo antes de
que lleguen las solicitudes. Teléfono, WhatsApp y correo quedan al lado.

El mismo formulario está en inicio, contacto, almacenaje, empaque, shelter,
comercio exterior y los tres casos de soluciones.

## Casos prácticos

`/soluciones/` es el índice. Cada caso es una página en
`/soluciones/<slug>/`, registrada en `EXTRAS` dentro de `tools/build.py`
(no entra al menú: se enlaza desde la tarjeta del índice).

Los casos publicados, sin nombre de cliente, son acero para manufactura
(`/soluciones/acero-anexo-2/`, alta en el programa IMMEX de CRISOSA),
dispositivos médicos (`/soluciones/dispositivos-medicos/`, permisos de
COFEPRIS y de la FDA validados antes de mover mercancía) y comercio
electrónico de canastas y regalos (`/soluciones/comercio-electronico/`,
ampliación IMMEX e IVA-IEPS y exportación de temporada). Ese tercer caso
no nombra a la empresa ni usa fotos de su producto: las imágenes son las
naves que ya están en `assets/img/opt/`. Las fotos de los otros dos casos
están en `assets/img/casos/acero/` y `assets/img/casos/medico/` (WebP).
Otro caso puede sumarse o quitarse sin tocar estas páginas: basta su
carpeta, su entrada en `EXTRAS` y su tarjeta.

`tools/parts/caso.ejemplo.html` sigue siendo una plantilla vacía. No se
publica. Para un caso nuevo: crea `tools/parts/caso-<slug>.html`, añade la
entrada en `EXTRAS` y en `META`, y una tarjeta en `tools/parts/soluciones.html`.
Sólo datos confirmados. Luego:

```bash
python3 tools/build.py
```

## Editar

- Texto de una página: `tools/parts/<slug>.html`. Los dos idiomas van en
  `data-es` y `data-en`, en un elemento que no tenga hijos.
- Cabecera, pie, formulario, metas y sitemap: `tools/build.py`.
- Fotos publicadas: `assets/img/opt/` (WebP). No sustituirlas por imágenes
  generadas. Los JPG de `assets/img/generated/` no se publican.

```bash
python3 tools/build.py
python3 -m http.server 8080
```

## Vercel

No hay build. `vercel.json` fija `outputDirectory: "."`. La rama de producción
es `main`. `SITE_URL` (por defecto `https://www.crisosa.com`) alimenta
canonical, Open Graph y el sitemap; se puede fijar al correr `tools/build.py`.
