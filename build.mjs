// Builds the static site: every Figma section is a 2x render (src/shots/<id>.webp) published in two widths,
// with links and download buttons laid over it (site.config.mjs). Output: docs/ (what GitHub Pages serves).
import fs from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import config from './site.config.mjs';
import { sections } from './src/sections.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SHOTS = path.join(ROOT, 'src/shots');
const OUT = path.join(ROOT, 'docs');
const ASSETS = path.join(OUT, 'assets');
const sid = node => 'n' + node.replace(':', '-');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const box = o => `left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;${o.r ? `border-radius:${o.r}px;` : ''}`;

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(ASSETS, { recursive: true });

async function section(s, i) {
  const src = path.join(SHOTS, `${s.id}.webp`);
  if (!existsSync(src)) throw new Error(`Missing render: src/shots/${s.id}.webp`);
  for (const w of [3840, 1920]) {
    await sharp(src, { limitInputPixels: false }).resize({ width: w }).webp({ quality: w > 2000 ? 80 : 84 })
      .toFile(path.join(ASSETS, `${s.id}-${w}.webp`));
  }
  const img = `<img class="shot" src="assets/${s.id}-1920.webp" srcset="assets/${s.id}-1920.webp 1920w, assets/${s.id}-3840.webp 3840w" sizes="100vw" width="${config.designWidth}" height="${s.h}" alt="" ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const hots = (config.hotspots[s.node] || []).map(h => h.to
    ? `<a class="hot" href="#${sid(h.to)}" data-target="${sid(h.to)}" aria-label="${esc(h.label)}" style="${box(h)}"></a>`
    : `<a class="hot" href="${esc(h.href)}" target="_blank" rel="noopener" aria-label="${esc(h.label)}" style="${box(h)}"></a>`).join('');
  const btns = (config.buttons[s.node] || []).map(b =>
    `<a class="btn" href="${esc(b.href)}" target="_blank" rel="noopener" style="${box(b)}">${esc(b.label)}</a>`).join('');
  const vids = (config.videos[s.node] || []).map(v =>
    `<video class="shot-video" src="media/${v.file}" autoplay muted loop playsinline preload="metadata" style="${box(v)}"></video>`).join('');
  return `<section id="${s.id}" class="frame" style="height:${s.h}px">${img}${vids}${hots}${btns}</section>`;
}
const body = (await Promise.all(sections.map(section))).join('\n');

// Bottom floating menu (desktop: pill with every chapter; phone: prev / current / next + sheet with the list).
const items = config.menu.map(([label, node], i) => ({ label, id: sid(node), n: String(i + 1).padStart(2, '0') }));
const menu = `<div class="dock-glass" aria-hidden="true"></div>
<nav class="dock" aria-label="Capítulos">
  <div class="dock-bar">
    <ul class="dock-list">${items.map(m => `<li><a href="#${m.id}" data-target="${m.id}">${m.label}</a></li>`).join('')}</ul>
    <button class="dock-step dock-prev" type="button" aria-label="Capítulo anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button class="dock-current" type="button" aria-haspopup="dialog" aria-expanded="false"><span class="dock-num">01</span><span class="dock-label">${items[0].label}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>
    <button class="dock-step dock-next" type="button" aria-label="Capítulo siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
  </div>
</nav>
<div class="sheet" role="dialog" aria-modal="true" aria-label="Capítulos" hidden>
  <div class="sheet-backdrop" data-close></div>
  <div class="sheet-panel">
    <div class="sheet-head"><span>${config.brand}</span><button type="button" data-close aria-label="Cerrar">Cerrar</button></div>
    <ol class="sheet-list">${items.map(m => `<li><a href="#${m.id}" data-target="${m.id}"><span class="dock-num">${m.n}</span>${m.label}</a></li>`).join('')}</ol>
  </div>
</div>`;

const v = Date.now().toString(36); // version stamp so browsers fetch fresh CSS/JS after each deploy
const page = (await fs.readFile(path.join(ROOT, 'src/index.html'), 'utf8'))
  .replace('{{LANG}}', config.lang).replace('{{TITLE}}', config.title)
  .replace('{{DESCRIPTION}}', config.description).replace('{{GOOGLE_FONTS}}', config.googleFonts)
  .replace('{{SITE_JSON}}', JSON.stringify({ menu: items, designWidth: config.designWidth }))
  .replace('<!--SECTIONS-->', body).replace('<!--MENU-->', menu)
  .replace('href="styles.css"', `href="styles.css?v=${v}"`).replace('src="main.js"', `src="main.js?v=${v}"`);
await fs.writeFile(path.join(OUT, 'index.html'), page);
await fs.copyFile(path.join(ROOT, 'src/main.js'), path.join(OUT, 'main.js'));
await fs.copyFile(path.join(ROOT, 'src/styles.css'), path.join(OUT, 'styles.css'));
const avatar = path.join(ROOT, 'src/icons/avatar.png');
await sharp(avatar).resize(32, 32).png().toFile(path.join(OUT, 'favicon-32.png'));
await sharp(avatar).resize(180, 180).png().toFile(path.join(OUT, 'apple-touch-icon.png'));
await fs.cp(path.join(ROOT, 'src/media'), path.join(OUT, 'media'), { recursive: true });
await fs.writeFile(path.join(OUT, '.nojekyll'), '');
console.log(`Built ${sections.length} sections`);
