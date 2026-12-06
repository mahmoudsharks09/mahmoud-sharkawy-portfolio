// ---------- Projects: edit this list to add or change work ----------
const PROJECTS = [
  {
    name: 'Shella', kind: 'Full-stack app', year: '2026', accent: '#ff6b3d',
    summary: 'Plan a khoroga with your group of friends in Cairo.',
    desc: 'The group joins with one code, everyone sets their own budget, and Shella suggests places everyone can afford. Then the group votes, chats, gets directions and splits the bill.',
    list: ['172 Cairo places plus real venues from OpenStreetMap', 'Group chat with polls, reactions and push notifications', '412 automated end-to-end checks with Playwright'],
    stack: ['Node.js', 'Express', 'MongoDB', 'PWA', 'Web Push', 'Playwright'],
    live: 'https://shella-cairo.vercel.app', img: 'assets/work/cover-shella.jpg?v=3',
    note: 'The code is private; the live app is open to try.',
  },
  {
    name: 'Ahwa', kind: 'Web app', year: '2026', accent: '#ffd166',
    summary: 'Find a café to study in, anywhere in Cairo.',
    desc: 'A map of real Cairo cafés built for students. It shows which places are open right now in Cairo time and filters for what you need.',
    list: ['341 cafés on an interactive map', 'Filters for Wi-Fi, outdoor seating, air-con and more', 'Full English and Arabic, right-to-left layout'],
    stack: ['React 19', 'TypeScript', 'Vite', 'Leaflet', 'OpenStreetMap'],
    live: 'https://ahwa-kappa.vercel.app', repo: 'https://github.com/mahmoudsharks09/ahwa', img: 'assets/work/cover-ahwa.jpg?v=3',
  },
  {
    name: 'Dent Tech', kind: 'E-commerce · Next.js', year: '2026', accent: '#7fe0b5',
    summary: 'A dental supply store for clinics, labs and students.',
    desc: 'Restorative, endo and impression materials from one supplier, with separate paths for clinics, dental labs and students and an order-on-a-call flow.',
    list: ['Shop by audience: clinic, lab or student', 'Product search and reservation flow', 'Built with Next.js and TypeScript'],
    stack: ['Next.js', 'TypeScript', 'React', 'Vercel'],
    live: 'https://denttech-eg.vercel.app', img: 'assets/work/cover-denttech.jpg?v=3',
    note: 'Client project: the code is private.',
  },
  {
    name: 'Septième', kind: 'Brand storefront', year: '2026', accent: '#b6a4ff',
    summary: 'Enamel bangles from Cairo, sold through an editorial storefront.',
    desc: 'A storefront built from the brand package up: collections ("gardens"), mix-and-stack, gifts and the brand story, in English and Arabic.',
    list: ['Editorial, photo-led layout', 'Collections, gifts and a stacking guide', 'English and Arabic'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Brand design'],
    live: 'https://septieme-eg.vercel.app', img: 'assets/work/cover-septieme.jpg?v=3',
    note: 'Client project: the code is private.',
  },
  {
    name: 'GoMart', kind: 'E-commerce', year: '2026', accent: '#ff6b3d',
    summary: 'A full storefront with an admin dashboard.',
    desc: 'Shoppers browse by category, search, filter and manage a cart; signed-in staff get a dashboard to manage products and users.',
    list: ['Role-based login: Admin, Moderator, Tester', 'Create, edit and delete products', 'Light and dark theme'],
    stack: ['React 19', 'Vite', 'React Router', 'Bootstrap', 'DummyJSON'],
    live: 'https://gomart-amit.vercel.app', repo: 'https://github.com/mahmoudsharks09/GoMart', img: 'assets/work/cover-gomart.jpg?v=3',
  },
  {
    name: 'Serenite', kind: 'Landing page', year: '2026', accent: '#ffd166',
    summary: 'A one-page shop for Taif rose and oud oils.',
    desc: 'Collection, scent notes, delivery and FAQ on one page with a working bag. Plain HTML, CSS and JavaScript, no framework, no build step.',
    list: ['Single index.html, zero dependencies', 'Add-to-bag flow', 'Photo-led editorial layout'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://serenite-website-seven.vercel.app', repo: 'https://github.com/mahmoudsharks09/serenite-website', img: 'assets/work/cover-serenite.jpg?v=3',
  },
  {
    name: 'B2Bridge', kind: 'Full-stack · REST API', year: '2026', accent: '#7fe0b5',
    summary: 'A B2B marketplace where companies find and hire service providers.',
    desc: 'Companies post service requests, providers send offers and show portfolios, and both sides leave reviews and track payments. React front end on a Node.js, Express and MySQL REST API.',
    list: ['REST API for 8 resources with search on each', 'Relational MySQL schema: companies, offers, requests, reviews, payments', 'React Router dashboard with Axios data loading'],
    stack: ['React', 'Vite', 'Axios', 'Node.js', 'Express', 'MySQL'],
    img: 'assets/work/cover-b2bridge.jpg?v=3',
  },
];


const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

document.getElementById('projects').innerHTML = PROJECTS.map((p, i) => `
  <article class="project reveal" style="--accent:${p.accent}">
    <div class="project__info">
      <span class="project__num">${String(i + 1).padStart(2, '0')} · ${p.year}</span>
      <h3>${p.name}</h3>
      <span class="project__kind">${p.kind}</span>
      <p class="project__summary">${p.summary}</p>
      <p class="project__desc">${p.desc}</p>
      <ul class="project__list">${p.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <div class="stack">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
      <div class="project__links">
        ${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">Visit live site <span><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></span></a>` : ''}
        ${p.repo ? `<a class="btn btn--ghost" href="${p.repo}" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg> Source code</a>` : ''}
      </div>
      ${p.note ? `<p class="project__note">${p.note}</p>` : ''}
    </div>
    ${p.live
      ? `<a class="shot" href="${p.live}" target="_blank" rel="noopener"><img src="${p.img}" alt="${p.name}: app screens showing the main features" loading="lazy"></a>`
      : `<div class="shot"><img src="${p.img}" alt="${p.name}: dashboard with a service request and offers" loading="lazy"></div>`}
  </article>`).join('');

// ---------- Hero: scroll steps drive the character ----------
const hero = document.querySelector('.hero');
const bubble = document.querySelector('.bubble');
const bubbleText = document.querySelector('.bubble__text');
const dude = document.querySelector('.dude');
const LINES = ['Hi! 👋', "I'm Mahmoud.", 'Let me show you ↓'];
let step = -1, talkTimer;

function setStep(n) {
  if (n === step) return;
  step = n;
  hero.dataset.step = n;
  bubbleText.textContent = LINES[n];
  bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
  dude.classList.add('talking');
  clearTimeout(talkTimer);
  talkTimer = setTimeout(() => dude.classList.remove('talking'), 1100);
}

function onScroll() {
  const r = hero.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  setStep(p < 0.3 ? 0 : p < 0.66 ? 1 : 2);
  document.querySelector('.nav').classList.toggle('scrolled', scrollY > 40);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ---------- Editor: waveform + playhead synced to the film ----------
const wave = document.getElementById('wave');
if (wave) {
  wave.innerHTML = Array.from({ length: 90 }, (_, i) => `<i style="height:${18 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 82}%"></i>`).join('');
  const film = document.getElementById('filmVideo');
  const head = document.getElementById('playhead');
  const tick = () => {
    if (film.duration) {
      const track = wave.getBoundingClientRect(), box = head.parentElement.getBoundingClientRect();
      head.style.left = (track.left - box.left + (film.currentTime / film.duration) * track.width) + 'px';
    }
    requestAnimationFrame(tick);
  };
  tick();
}
