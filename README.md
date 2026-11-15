# Template de landing para cabañas

![Inicio](docs/inicio.jpg)

Landing de una página para alojamientos de montaña, hecha con **Vite + React**. Es solo front: no tiene servidor ni base de datos, y se publica como sitio estático.

Todo lo que cambia entre un cliente y otro (textos, fotos, precios, contacto y colores) vive en un único archivo: [`src/config/site.js`](src/config/site.js). Los componentes no hace falta tocarlos.

| Cabañas | Galería | Contacto |
| --- | --- | --- |
| ![Cabañas](docs/cabanas.jpg) | ![Galería](docs/galeria.jpg) | ![Contacto](docs/contacto.jpg) |

## Comandos

```bash
pnpm install   # instala dependencias
pnpm dev       # servidor de desarrollo en http://localhost:5173
pnpm build     # genera la carpeta dist/ lista para publicar
pnpm preview   # prueba el build localmente
```

## Armar un cliente nuevo

1. Copiar la carpeta del proyecto y correr `pnpm install`.
2. Reemplazar las fotos en `public/images/` (ver más abajo).
3. Editar `src/config/site.js`: nombre, colores, textos, cabañas, tarifas, contacto.
4. Revisar con `pnpm dev`.
5. Antes de publicar, quitar el bloqueo a buscadores (ver "Demo vs. sitio real").
6. `pnpm build` y subir `dist/` a Netlify, Vercel o similar.

## Qué se edita en `site.js`

| Bloque | Qué controla |
| --- | --- |
| `brand` | Nombre, subtítulo y colores de toda la web |
| `contact` | WhatsApp, teléfono, email, dirección y redes |
| `hero` | Foto principal y texto del botón del buscador |
| `intro` | Presentación, estadísticas y foto |
| `cabins` | Tarjetas de cada cabaña |
| `amenities` | Servicios con ícono |
| `gallery` | Fotos de la galería |
| `experiences` | Las estaciones del año |
| `rates` | Temporadas y precios |
| `testimonials` | Opiniones de huéspedes |
| `location` | Distancias y link de Google Maps |
| `faq` | Preguntas frecuentes |

### Colores

En `brand.colors`: `bg` (fondo), `surface` (tarjetas), `primary` (azul pizarra de la tarifa destacada y el contacto), `accent` (detalles cobre) y `button` (botones).

### WhatsApp

Va en formato internacional, sin `+`, sin espacios y sin el `0` ni el `15`: `54` + `9` + código de área + número. Ejemplo: `5491123882616`. Ese mismo número se usa en el buscador, el formulario, el botón de cada cabaña y el botón flotante. El campo `phone` es solo el texto que se muestra.

### Íconos de servicios

En `amenities.items`, el campo `icon` acepta estos nombres:

`flame`, `croissant`, `wifi`, `bath`, `car`, `paw`, `bed`, `compass`, `mountain`, `utensils`, `tv`, `snowflake`

Si el nombre no existe, se muestra el ícono de montaña. Para sumar uno nuevo, agregarlo al mapa `icons` de `src/components/Amenities.jsx` (los íconos son de [Lucide](https://lucide.dev)).

### Galería

Cada foto de `gallery.items` puede llevar un `size` que define cuánto ocupa en la grilla de 4 columnas:

- `big`: 2 columnas por 2 filas
- `tall`: 1 columna por 2 filas (ideal para fotos verticales)
- `wide`: 2 columnas por 1 fila
- sin `size`: 1 por 1

Conviene alternar tamaños para que el mosaico cierre sin huecos. La combinación actual, con 8 fotos, es 1 `big`, 3 `tall`, 2 `wide` y 2 sin tamaño; si se cambia la cantidad o los tamaños, revisar que la grilla no deje espacios vacíos.

### Texto con salto de línea

Las descripciones de las estadísticas aceptan `\n` para cortar la línea en un lugar puntual.

## Fotos

- Van en `public/images/` y se referencian desde `site.js` como `/images/nombre.jpg`.
- Optimizarlas antes de subirlas: unos **1800 px** de lado largo y entre **200 y 500 KB** cada una. Las fotos de cámara pesan varios MB y hacen lenta la página en el celular.
- La foto principal (`hero.image`) funciona mejor horizontal, con la zona derecha despejada, porque ahí se apoya la tarjeta del buscador.

## Mapa

No hay mapa incrustado. El botón "Ver en Google Maps" abre el link de `location.mapsUrl`. Para un cliente real, pegar el link de su ubicación (en Google Maps: Compartir, Copiar vínculo).

## Demo vs. sitio real

Este proyecto viene preparado como **demo**, para mostrar a clientes potenciales:

- `index.html` tiene `<meta name="robots" content="noindex, nofollow" />`.
- `public/robots.txt` tiene `Disallow: /`.

Los dos le piden a Google que no muestre la página. **Para un sitio real, hay que borrar ambos**, o nunca va a aparecer en los buscadores.

## Estructura

```
src/
  config/site.js        contenido y colores (lo único que se edita por cliente)
  components/           una sección por archivo
  components/ui/        calendario, selector y avisos propios
  hooks/useReveal.js    animación de aparición al hacer scroll
  styles.css            estilos
public/images/          fotos
```
