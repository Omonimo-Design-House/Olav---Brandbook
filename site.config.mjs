// Everything that changes between projects lives here. build.mjs reads it.
const PDF = 'https://drive.google.com/file/d/1TYZ9K_mh2QGeAtjJp1tC8O2nDJs3Drt2/view?usp=sharing';
const LOGO = 'https://drive.google.com/drive/folders/1ZdY5GoTxrQVy34qW0-OY4Bf1XdsSYkpb?usp=sharing';
const TIPOGRAFIAS = 'https://drive.google.com/drive/folders/1t9x0y97vzy_MYfXyemawATcSZCJ9C_WT?usp=sharing';

export default {
  lang: 'es',
  title: 'Olavé® — Brand guidelines',
  brand: 'Olavé® · Brand guidelines',
  description: 'Brand guidelines de Olavé®, boutique del sueño, por Omónimo Design House.',
  googleFonts: 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:ital,opsz,wght@0,6..144,100..1000;1,6..144,100..1000&display=swap',
  designWidth: 1920,

  // Bottom floating menu. label -> section node id.
  menu: [
    ['Inicio', '2:2'],
    ['Índice', '2:12'],
    ['Core values', '2:86'],
    ['Logotipo', '13:208'],
    ['Monograma', '4020:287'],
    ['Color', '19:2758'],
    ['Tipografía', '27:485'],
    ['Lenguaje visual', '27:654'],
    ['Fotografía', '4043:310'],
    ['Key visuals', '29:776'],
  ],

  // Clickable areas over a section render, in Figma px relative to the section: { x, y, w, h, to | href }.
  // `to` scrolls to a section node id; `href` opens a link in a new tab.
  hotspots: {
    '2:12': [ // Índice rows
      { x: 365, y: 420, w: 718, h: 120, to: '2:86', label: 'Core Values' },
      { x: 365, y: 541, w: 718, h: 120, to: '13:208', label: 'Logotipo' },
      { x: 365, y: 663, w: 718, h: 120, to: '4020:287', label: 'Monograma' },
      { x: 365, y: 784, w: 718, h: 120, to: '19:2758', label: 'Color' },
      { x: 365, y: 906, w: 718, h: 119, to: '27:485', label: 'Tipografía' },
      { x: 365, y: 1026, w: 718, h: 120, to: '27:654', label: 'Lenguaje Visual' },
      { x: 1119, y: 420, w: 721, h: 120, to: '4043:310', label: 'Fotografía' },
      { x: 1119, y: 541, w: 721, h: 120, to: '29:776', label: 'Key Visuals' },
    ],
    // "Descargar manual": the button is part of the render, this is the link on top of it.
    '30:867': [{ x: 661, y: 714, w: 268, h: 70, href: PDF, label: 'Descargar en PDF', r: 37 }],
  },

  // Videos laid over a section render (Figma video fills), in Figma px relative to the section. Files in src/media.
  videos: {
    '29:789': [
      { file: 'historias-carrusel.mp4', x: 79, y: 3300, w: 1761, h: 991, r: 24 }, // Historias
      { file: 'posts-secuencia-1080.mp4', x: 536, y: 4382, w: 315, h: 363 },           // Posts (recuadro)
    ],
  },

  // Download buttons drawn in HTML over a section render (Figma "Frame 1" glass pills).
  buttons: {
    '2:12': [{ x: 365, y: 1218, w: 268, h: 70, label: 'descargar en PDF', href: PDF }],
    '13:208': [{ x: 365, y: 875, w: 180, h: 70, label: 'descargar', href: LOGO }],
    '27:485': [{ x: 365, y: 905, w: 180, h: 70, label: 'descargar', href: TIPOGRAFIAS }],
  },
};
