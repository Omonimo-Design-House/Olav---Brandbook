// Visible top-level frames of "Brand Guidelines · Plantilla" (9:190), page "01 · Plantilla" of Brandbook — Olavé,
// in order: [node id, height in px]. Hidden frames are left out. "Frame 7" (41:446), the floating MENÚ button,
// is replaced by the bottom navigation bar (src/main.js).
export const sections = [
  ['2:2', 984],        // 01 · Portada
  ['8:227', 1420],     // 02 · Introducción
  ['2:12', 1428],      // 03 · Índice
  ['2:86', 1080],      // 03 · Core Values
  ['8:294', 1655],     // 04 · ADN
  ['8:410', 1375],     // 05 · Nuestra Misión
  ['8:445', 749],      // 06 · Pilares
  ['10:208', 1563],    // 07 · Personalidad
  ['12:264', 1183],    // 08 · Voz
  ['4074:586', 1960],  // Voz · En la práctica
  ['13:208', 1080],    // 09 · Logotipo
  ['3:14', 678],       // 10 · Logo estándar
  ['14:353', 678],     // 11 · Logo con descriptor
  ['14:397', 714],     // 12 · Logotipo clear space
  ['15:511', 1081],    // 13 · Logotipo orientación
  ['17:1225', 989],    // 14 · Logotipo tamaños
  ['15:661', 1221],    // 15 · Logotipo ejemplos de aplicación
  ['15:927', 1639],    // 16 · Logotipo usos incorrectos
  ['4020:287', 1080],  // 17 · Monograma
  ['4018:274', 678],   // 18 · Monograma estándar
  ['8026:1085', 678],  // 18b · Monograma con contenedor
  ['4020:304', 714],   // 19 · Monograma clear space
  ['4022:394', 800],   // 20 · Monograma orientación
  ['4023:320', 1080],  // 21 · Monograma ejemplos de aplicación
  ['4023:496', 1243],  // 22 · Monograma usos incorrectos
  ['6017:3736', 795],  // 22b · Emblema descriptor
  ['8026:1131', 795],  // 22c · Emblema frase
  ['19:2758', 1080],   // 28 · Color
  ['20:2771', 1779],   // 29 · Color paleta principal
  ['20:2897', 1121],   // 30 · Color armonías
  ['31:1034', 1157],   // 32 · Color usos incorrectos
  ['27:485', 1080],    // 33 · Tipografía
  ['27:498', 2543],    // 34 · Tipografía títulos
  ['27:597', 685],     // 35 · Tipografía subtítulos
  ['27:573', 686],     // 36 · Tipografía texto corrido
  ['33:1232', 919],    // 37 · Tipografía jerarquía visual
  ['31:1142', 1678],   // 38 · Tipografía usos incorrectos
  ['27:654', 1080],    // Divisor · Lenguaje Visual
  ['4027:320', 900],   // Lenguaje Visual · Líneas y contenedores
  ['4043:310', 1080],  // Divisor · Fotografía
  ['23:471', 1031],    // Fotografía · Principios
  ['4043:333', 1001],  // Fotografía · Producto
  ['4043:371', 1031],  // Fotografía · Personas
  ['4043:409', 971],   // Fotografía · Detalle
  ['4043:447', 1031],  // Fotografía · Espacios
  ['4075:600', 1546],  // Fotografía · Usos incorrectos
  ['29:776', 1080],    // Divisor · Key Visuals
  ['29:789', 5465],    // Key Visuals · Piezas
  ['30:867', 937],     // Descargar manual
  ['30:904', 846],     // Cierre
].map(([node, h]) => ({ node, h, id: `n${node.replace(':', '-')}` }));
