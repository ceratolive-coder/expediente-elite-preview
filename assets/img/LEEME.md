# Imágenes del sitio · origen y reemplazos

Todos los recursos son propios del proyecto (piloto 01 de Expediente Élite) o
generados por el equipo. **No hay stock, fotos de prensa, logos de marcas ni
fuentes externas.**

| Archivo | Origen | Notas |
|---|---|---|
| `expediente-01-miniatura.jpg` | `piloto-01/miniaturas/miniatura_B.png` (1280×720) | optimizada a JPEG q88; tarjeta del video en home y `/expedientes/` |
| `expediente-01-frame.jpg` | `piloto-01/renders/frame_0002.png` (1920×1080) | optimizada a JPEG q84 (1600×900); visual del hero |
| `expediente-01-contact-sheet.jpg` | `piloto-01/renders/preview_contact_sheet.jpg` | optimizada (1600×673); tira de fotogramas en `/expedientes/` |
| `portada-codice.png` | **final**, desde `codice/portada.png` (redimensionada a 1200×1700) | portada del Códice; 27-dic-2026 |
| `og-image.jpg` | generada por el equipo (1200×630) | imagen para Open Graph / Twitter |
| `marca-expediente-elite.svg` | propia | monograma de carpeta + sello, cabecera y pie |
| `sello-expediente-elite.svg` | propia | sello circular decorativo |
| `favicon.svg` | propia | favicon |

## Portada del Códice

La portada final ya está instalada (desde `codice/portada.png`, 1200×1700). Las tres apariciones (home, `/codice/` y `/herramientas/`) usan la misma ruta.

## Reemplazar el PDF

Copia el PDF final como `web/codice.pdf`. Los botones de descarga apuntan a
`../codice.pdf` desde las páginas interiores, que en el dominio resuelve a
`https://expediente.leart.group/codice.pdf` (y en la prueba de proyecto a
`https://ceratolive-coder.github.io/expediente-elite/codice.pdf`).
