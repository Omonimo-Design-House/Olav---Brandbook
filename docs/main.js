// Runtime for the static Figma page: fit-to-screen scaling, in-page navigation, bottom menu.
// Configuration comes from site.config.mjs via window.SITE (injected by build.mjs).
const { designWidth } = window.SITE;

// Scale the fixed-width design to the viewport. A transform (not CSS zoom) renders the
// same in Safari/iPadOS, Chrome and Firefox. Floating elements are scaled separately
// because position:fixed does not work inside a transformed ancestor.
const stage = document.querySelector('.stage');
const page = document.querySelector('.page');
const fit = () => {
  const s = document.documentElement.clientWidth / designWidth;
  page.style.transform = `scale(${s})`;
  stage.style.height = `${page.offsetHeight * s}px`;
};
fit();
window.addEventListener('resize', fit);

// Index rows and other in-page hotspots: smooth scroll to the target section.
document.querySelectorAll('.hot[data-target]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const el = document.getElementById(a.dataset.target);
  if (el) window.scrollTo({ top: el.offsetTop * document.documentElement.clientWidth / designWidth, behavior: 'smooth' });
}));

// ---------- Bottom floating menu ----------
// Replaces Figma's round MENÚ button. Desktop/tablet: one pill with every chapter, the current one
// highlighted. Phones: previous / current chapter / next, and the current one opens a sheet with the list.
// It slides away while you scroll down to read and comes back when you scroll up or stop.
{
  const dock = document.querySelector('.dock');
  const sheet = document.querySelector('.sheet');
  const glass = document.querySelector('.dock-glass');
  const away = on => [dock, glass].forEach(el => el.classList.toggle('dock-away', on));
  new ResizeObserver(() => { glass.style.width = dock.offsetWidth + 'px'; glass.style.height = dock.offsetHeight + 'px'; }).observe(dock);
  const items = window.SITE.menu;
  const secs = items.map(m => document.getElementById(m.id));
  const scale = () => document.documentElement.clientWidth / designWidth;
  const topOf = el => el.offsetTop * scale();
  const go = i => {
    const el = secs[Math.max(0, Math.min(items.length - 1, i))];
    if (el) window.scrollTo({ top: topOf(el), behavior: 'smooth' });
  };
  let current = -1;
  const setCurrent = i => {
    if (i === current) return;
    current = i;
    document.querySelectorAll('.dock-list a, .sheet-list a').forEach(a =>
      a.toggleAttribute('aria-current', a.dataset.target === items[i].id));
    dock.querySelector('.dock-num').textContent = String(i + 1).padStart(2, '0');
    dock.querySelector('.dock-label').textContent = items[i].label;
    dock.querySelector('.dock-prev').disabled = i === 0;
    dock.querySelector('.dock-next').disabled = i === items.length - 1;
    const a = dock.querySelector(`.dock-list a[data-target="${items[i].id}"]`);
    const list = dock.querySelector('.dock-list');
    if (a && list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
  };
  let lastY = window.scrollY, idle;
  const onScroll = () => {
    const y = window.scrollY, probe = y + window.innerHeight * 0.4;
    let i = 0;
    secs.forEach((el, k) => { if (el && topOf(el) <= probe) i = k; });
    setCurrent(i);
    if (sheet.hidden) {
      if (y > lastY + 4 && y > 200) away(true);
      else if (y < lastY - 4) away(false);
      clearTimeout(idle);
      idle = setTimeout(() => away(false), 900);
    }
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  const open = () => { sheet.hidden = false; requestAnimationFrame(() => sheet.classList.add('open')); dock.querySelector('.dock-current').setAttribute('aria-expanded', 'true'); };
  const close = () => { sheet.classList.remove('open'); dock.querySelector('.dock-current').setAttribute('aria-expanded', 'false'); setTimeout(() => { sheet.hidden = true; }, 250); };
  document.querySelectorAll('.dock-list a, .sheet-list a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (!sheet.hidden) close();
    go(items.findIndex(m => m.id === a.dataset.target));
  }));
  dock.querySelector('.dock-prev').addEventListener('click', () => go(current - 1));
  dock.querySelector('.dock-next').addEventListener('click', () => go(current + 1));
  dock.querySelector('.dock-current').addEventListener('click', open);
  sheet.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) close(); });
}

// Videos over the renders: the still underneath shows until the video is really playing.
document.querySelectorAll('.shot-video').forEach(v => {
  v.addEventListener('playing', () => v.classList.add('on'));
  new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: '200px' }).observe(v);
});
