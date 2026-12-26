// ---------- Projects: edit this list to add or change work ----------
const PROJECTS = [
  {
    name: 'Septième', kind: 'Brand storefront', year: '2026',
    summary: 'Jewellery from Cairo, sold through a storefront that opens on a 3D bangle.',
    desc: 'The first screen is a gold bangle modelled in Three.js. It turns on its own and tips away as you scroll into the shop: earrings, rings, necklaces, bracelets and seven printed bangles, in English and Arabic.',
    list: ['Real-time 3D bangle that follows the scroll', '35 pieces, with on-white and in-the-box views', 'Bag, search and category filters', 'English and Arabic, right-to-left layout'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Brand design'],
    live: 'https://septieme-eg.vercel.app',
    note: 'Client project: the code is private.',
    layout: 'live', cover: 'septieme.webp', focus: '75%',
    alt: 'earrings on a black Septième card in their box, beside the brand name on red',
  },
  {
    name: 'Shella', kind: 'Full-stack app', year: '2026',
    summary: 'Plan a khoroga with your group of friends in Cairo.',
    desc: 'The group joins with one code, everyone sets their own budget, and Shella suggests places everyone can afford. Then the group votes, chats, gets directions and splits the bill.',
    list: ['172 Cairo places plus real venues from OpenStreetMap', 'Group chat with polls, reactions and push notifications', '412 automated end-to-end checks with Playwright'],
    stack: ['Node.js', 'Express', 'MongoDB', 'PWA', 'Web Push', 'Playwright'],
    live: 'https://shella-cairo.vercel.app',
    note: 'The code is private; the live app is open to try.',
    layout: 'bleed', cover: 'shella.webp', focus: '20%',
    alt: 'the Shella name over Cairo at night, with the 6 October Bridge lit orange',
  },
  {
    name: 'Ahwa', kind: 'Web app', year: '2026',
    summary: 'Find a café to study in, anywhere in Cairo.',
    desc: 'A map of real Cairo cafés built for students. It shows which places are open right now in Cairo time and filters for what you need.',
    list: ['341 cafés on an interactive map', 'Filters for Wi-Fi, outdoor seating, air-con and more', 'Full English and Arabic, right-to-left layout'],
    stack: ['React 19', 'TypeScript', 'Vite', 'Leaflet', 'OpenStreetMap'],
    live: 'https://ahwa-kappa.vercel.app', repo: 'https://github.com/mahmoudsharks09/ahwa',
    layout: 'side', cover: 'ahwa.webp', focus: '92%',
    alt: 'the Ahwa name in English and Arabic over El Fishawy café in Khan el-Khalili',
  },
  {
    name: 'Dent Tech', kind: 'E-commerce · Next.js', year: '2026',
    summary: 'A dental supply store for clinics, labs and students.',
    desc: 'Restorative, endo and impression materials from one supplier, with separate paths for clinics, dental labs and students and an order-on-a-call flow.',
    list: ['Shop by audience: clinic, lab or student', 'Product search and reservation flow', 'Built with Next.js and TypeScript'],
    stack: ['Next.js', 'TypeScript', 'React', 'Vercel'],
    live: 'https://denttech-eg.vercel.app',
    note: 'Client project: the code is private.',
    layout: 'offset', cover: 'denttech.webp', focus: '56%',
    alt: 'the Dent Tech name over a tray of dental instruments',
  },
  {
    name: 'GoMart', kind: 'E-commerce', year: '2026',
    summary: 'A full storefront with an admin dashboard.',
    desc: 'Shoppers browse by category, search, filter and manage a cart; signed-in staff get a dashboard to manage products and users.',
    list: ['Role-based login: Admin, Moderator, Tester', 'Create, edit and delete products', 'Light and dark theme'],
    stack: ['React 19', 'Vite', 'React Router', 'Bootstrap', 'DummyJSON'],
    live: 'https://gomart-amit.vercel.app', repo: 'https://github.com/mahmoudsharks09/GoMart',
    layout: 'bleed', cover: 'gomart.webp', focus: '62%',
    alt: 'the GoMart name over shelves of fresh vegetables',
  },
  {
    name: 'Serenite', kind: 'Landing page', year: '2026',
    summary: 'A one-page shop for Taif rose and oud oils.',
    desc: 'Collection, scent notes, delivery and FAQ on one page with a working bag. Plain HTML, CSS and JavaScript, no framework, no build step.',
    list: ['Single index.html, zero dependencies', 'Add-to-bag flow', 'Photo-led editorial layout'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://serenite-website-seven.vercel.app', repo: 'https://github.com/mahmoudsharks09/serenite-website',
    layout: 'side', cover: 'serenite.webp', focus: '53%',
    alt: 'the Serenite name behind a perfume bottle and a dark rose',
  },
  {
    name: 'B2Bridge', kind: 'Full-stack · REST API', year: '2026',
    summary: 'A B2B marketplace where companies find and hire service providers.',
    desc: 'Companies post service requests, providers send offers and show portfolios, and both sides leave reviews and track payments. React front end on a Node.js, Express and MySQL REST API.',
    list: ['REST API for 8 resources with search on each', 'Relational MySQL schema: companies, offers, requests, reviews, payments', 'React Router dashboard with Axios data loading'],
    stack: ['React', 'Vite', 'Axios', 'Node.js', 'Express', 'MySQL'],
    layout: 'offset', cover: 'b2bridge.webp', focus: '57%',
    alt: 'the B2Bridge name over a suspension bridge at night',
  },
];

const el = (id) => document.getElementById(id);
const slug = (p) => p.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Project entries ----------
const cover = (p, attrs) => `<img src="assets/covers/${p.cover}" width="2000" height="1250" ${attrs}>`;

const text = (p) => `
  <div class="entry__text">
    <h3 data-reveal>${p.name}</h3>
    <p class="entry__kind" data-reveal>${p.kind}, ${p.year}</p>
    <p class="entry__summary" data-reveal>${p.summary}</p>
    <div class="entry__more" data-reveal>
      <p>${p.desc}</p>
      <ul>${p.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="small">Built with ${p.stack.join(', ')}.${p.note ? ` ${p.note}` : ''}</p>
    </div>
    ${p.live || p.repo ? `<p class="entry__links" data-reveal>
      ${p.live ? `<a class="button" href="${p.live}" target="_blank" rel="noopener">Visit ${p.name}</a>` : ''}
      ${p.repo ? `<a class="link" href="${p.repo}" target="_blank" rel="noopener">Source code</a>` : ''}
    </p>` : ''}
  </div>`;

// The live entry runs the real site in a frame over a still, cropped to its 3D hero.
const media = (p) => {
  if (p.layout === 'live') return `
    <a class="stage" href="${p.live}" target="_blank" rel="noopener" aria-label="Open the ${p.name} site" data-live="${p.live}">
      <picture><source media="(max-width: 640px)" srcset="assets/stills/septieme-m.webp">
      <img src="assets/stills/septieme.webp" alt="" width="2000" height="1250" loading="lazy"></picture>
    </a>`;
  const img = cover(p, `alt="${p.alt}" loading="lazy"`);
  return p.live ? `<a class="frame" data-reveal href="${p.live}" target="_blank" rel="noopener">${img}</a>` : `<div class="frame" data-reveal>${img}</div>`;
};

el('projects').innerHTML = PROJECTS.map((p) => `
  <article class="entry entry--${p.layout}" id="${slug(p)}">${media(p)}${text(p)}</article>`).join('');

const stage = document.querySelector('[data-live]');
new IntersectionObserver(([e], io) => {
  if (!e.isIntersecting) return;
  io.disconnect();
  const f = document.createElement('iframe');
  f.title = 'Septième, running live';
  f.tabIndex = -1;
  f.scrolling = 'no'; // keep it on the 3D hero: the wheel scrolls this page, not the shop
  f.src = stage.dataset.live;
  // give the bangle time to load before it replaces the still
  f.onload = () => setTimeout(() => f.classList.add('is-on'), 2500);
  stage.append(f);
}, { rootMargin: '400px 0px' }).observe(stage);

// ---------- Hero reel: one project open at a time ----------
const reel = el('reel'), cap = el('reelCap');
reel.innerHTML = PROJECTS.map((p, i) => `
  <a href="#${slug(p)}" class="clip" style="--i:${i};--focus:${p.focus}" aria-label="${p.name}, ${p.kind}">${cover(p, 'alt=""')}</a>`).join('');
const clips = [...reel.children];
const open = (i) => {
  clips.forEach((c, n) => c.classList.toggle('is-open', n === i));
  cap.innerHTML = `<b>${PROJECTS[i].name}</b> ${PROJECTS[i].summary}`;
};
clips.forEach((c, i) => {
  c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(i); });
  c.addEventListener('focus', () => { if (c.matches(':focus-visible')) open(i); });
  // touch: the first tap opens a clip, the second goes to the project
  c.addEventListener('click', (e) => { if (!c.classList.contains('is-open')) { e.preventDefault(); open(i); } });
});
open(0);

// ---------- Reveal once, and play video only on screen ----------
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
document.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n));

const vio = new IntersectionObserver((entries) => entries.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting) v.play().catch(() => {}); else v.pause();
}), { threshold: 0.2 });
document.querySelectorAll('video').forEach((v) => { if (still) v.controls = true; else vio.observe(v); });
