/* ============================
   LOADER
   ============================ */
const loader     = document.getElementById('loader');
const loaderText = document.getElementById('loaderText');
let count = 0;

const counter = setInterval(() => {
  count += Math.floor(Math.random() * 15) + 5;
  if (count >= 100) {
    count = 100;
    clearInterval(counter);
    setTimeout(() => loader.classList.add('done'), 300);
  }
  loaderText.textContent = String(count).padStart(3, '0');
}, 60);

/* ============================
   CANVAS BACKGROUND — GRID + PARTICLES
   ============================ */
const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function drawGrid() {
  ctx.clearRect(0, 0, W, H);
  const spacing = 50;
  ctx.fillStyle = 'rgba(245,230,66,0.12)';
  for (let x = 0; x < W; x += spacing) {
    for (let y = 0; y < H; y += spacing) {
      ctx.beginPath();
      ctx.arc(x, y, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = -Math.random() * 0.5 - 0.1;
    this.alpha = Math.random() * 0.4 + 0.1;
    this.r = Math.random() * 1.5 + 0.5;
    this.life = 1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 0.003;
    if (this.life <= 0 || this.y < 0) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(245,230,66,${this.alpha * this.life})`;
    ctx.fill();
  }
}

for (let i = 0; i < 60; i++) particles.push(new Particle());

function animCanvas() {
  drawGrid();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animCanvas);
}
animCanvas();

/* ============================
   NAVIGATION
   ============================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-center a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 160) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href').substring(1) === current);
  });
});

/* ============================
   SMOOTH SCROLL
   ============================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================
   PROJECTS — DATA & RENDER
   ============================ */
const projects = [
  {
    icon: '🛒',
    num: '001',
    title: 'Amazon Frontend Clone',
    desc: 'Pixel-perfect clone of the Amazon web interface — homepage, product listings, nav bar, cart UI, and add-to-cart interaction. Strong attention to layout fidelity.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/ThenuriPerera/Amazon-project',
    live: null
  },
  {
    icon: '▶',
    num: '002',
    title: 'YouTube Frontend Clone',
    desc: 'Faithful recreation of YouTube\'s web interface including homepage grid, sidebar, video cards, and search bar. Built for SESA Mentorship Task 01.',
    tech: ['HTML', 'CSS'],
    github: 'https://github.com/ThenuriPerera/Youtube-frontend',
    live: null
  },
  {
  icon: '👨‍💼',
  num: '003',
  title: 'Employee Registration System',
  desc: 'A web-based system for managing employee records including registration, data storage, and retrieval. Designed with structured forms and efficient data handling.',
  tech: ['Java', 'MySQL', 'HTML', 'CSS'],
  github: 'https://github.com/ThenuriPerera/EmployeeRegistrationSystem',
  live: null
},
{
  icon: '🔍',
  num: '004',
  title: 'Lost and Found Frontend',
  desc: 'Frontend interface for a lost and found platform allowing users to report and browse lost items. Clean UI with responsive layout and user-friendly navigation.',
  tech: ['HTML', 'CSS', 'JavaScript'],
  github: 'https://github.com/ThenuriPerera/lost-and-found-frontend',
  live: null
},
{
  icon: '📦',
  num: '005',
  title: 'Lost and Found System',
  desc: 'Full-stack lost and found system enabling users to post, search, and manage lost items. Includes backend integration and database management.',
  tech: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
  github: 'https://github.com/ThenuriPerera/lostandfound',
  live: null
}
];

const commitIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12">
  <circle cx="12" cy="12" r="3"/>
  <line x1="3" y1="12" x2="9" y2="12"/>
  <line x1="15" y1="12" x2="21" y2="12"/>
</svg>`;

const grid = document.getElementById('projectsGrid');

projects.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'proj-card reveal';
  card.style.transitionDelay = (i * 0.1) + 's';

  const tags = p.tech.map(t => `<span class="pc-tag">${t}</span>`).join('');

  card.innerHTML = `
    <div class="pc-header">
      <span class="pc-icon">${p.icon}</span>
      <span class="pc-num">${p.num}</span>
    </div>
    <div class="pc-title">${p.title}</div>
    <div class="pc-desc">${p.desc}</div>
    <div class="pc-tech">${tags}</div>
    <div class="pc-commit">${commitIcon}<span>${p.commit}</span></div>
  `;

  grid.appendChild(card);
});

/* ============================
   SKILLS — DATA & RENDER
   ============================ */
const skillsData = [
  { name: 'HTML & CSS',    pct: 88 },
  { name: 'JavaScript',    pct: 75 },
  { name: 'Python',        pct: 70 },
  { name: 'Java',          pct: 65 },
  { name: 'C',             pct: 60 },
  { name: 'SQL',           pct: 65 },
  { name: 'Git & GitHub',  pct: 78 },
];

const skillsList = document.getElementById('skillsList');

skillsData.forEach((skill, i) => {
  const row = document.createElement('div');
  row.className = 'skill-row reveal';
  row.style.transitionDelay = (i * 0.07) + 's';
  row.innerHTML = `
    <div class="skill-name">${skill.name}</div>
    <div class="skill-bar-wrap">
      <div class="skill-bar" style="--pct:${skill.pct}%"></div>
    </div>
    <div class="skill-pct">${skill.pct}%</div>
  `;
  skillsList.appendChild(row);
});

/* ============================
   SCROLL REVEAL + SKILL BAR ANIMATION
   ============================ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      const bar = entry.target.querySelector('.skill-bar');
      if (bar) {
        setTimeout(() => bar.classList.add('animated'), 100);
      }

      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ============================
   CONTACT FORM
   ============================ */
const contactForm = document.getElementById('contactForm');
const formMsg     = document.getElementById('formMsg');

contactForm.addEventListener('submit', async e => {
  e.preventDefault();

  const name    = contactForm.name.value.trim();
  const email   = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = '// ERR: Please fill in all required fields.';
    formMsg.style.color = '#ff4d6a';
    setTimeout(() => formMsg.textContent = '', 3500);
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    formMsg.textContent = '// ERR: Invalid email address.';
    formMsg.style.color = '#ff4d6a';
    setTimeout(() => formMsg.textContent = '', 3500);
    return;
  }

  const btn   = contactForm.querySelector('.btn-submit');
  const label = document.getElementById('submitLabel');
  label.textContent = 'Sending...';
  btn.disabled = true;

  await new Promise(r => setTimeout(r, 1100));

  formMsg.textContent = '// OK: Message sent! I\'ll reply within 24 hours.';
  formMsg.style.color = '#00f0c8';
  contactForm.reset();
  label.textContent = 'Send Message';
  btn.disabled = false;

  setTimeout(() => formMsg.textContent = '', 6000);
});
