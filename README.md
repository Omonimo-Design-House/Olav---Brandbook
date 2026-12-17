# Olavé® — Brand guidelines

Versión web de la página **01 · Plantilla** (versión 1) de Brandbook — Olavé, diseñada en Figma por Omónimo Design House.
GitHub Pages sirve la carpeta `docs/`: https://omonimo-design-house.github.io/Olav---Brandbook/

## Actualizar

```bash
npm install
npm run build
git add -A && git commit -m "Actualizar web" && git push
```

- `src/shots/*.webp`: una imagen por lámina de Figma, al 200 % (3840 px de ancho). El nombre es el id del frame (`n2-12` = nodo `2:12`).
- `src/sections.mjs`: orden y alto de las láminas.
- `site.config.mjs`: menú inferior, enlaces del índice y botones de descarga (carpeta de entrega en Google Drive).
- `src/media/`: videos que van encima de una lámina (historias y posts en Key Visuals); posición en `site.config.mjs > videos`.
- Menú: barra flotante abajo (`src/main.js`, `src/styles.css`). En escritorio muestra todos los capítulos; en celular, anterior / actual / siguiente y una hoja con la lista.
