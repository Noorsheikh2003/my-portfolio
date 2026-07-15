/* ============================================
   DATA
============================================ */
const SKILLS = [
  { name: 'HTML5', icon: 'fa-brands fa-html5', level: 100 },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', level: 80 },
  { name: 'JavaScript', icon: 'fa-brands fa-js', level: 60 },
  { name: 'Dart', icon: 'fa-solid fa-bolt', level: 85 },
  { name: 'Flutter', icon: 'fa-solid fa-mobile-screen', level: 85 },
  { name: 'Python', icon: 'fa-brands fa-python', level: 60 },
  { name: 'Git', icon: 'fa-brands fa-git-alt', level: 100 },
  { name: 'GitHub', icon: 'fa-brands fa-github', level: 100 },
  { name: 'Responsive Design', icon: 'fa-solid fa-mobile', level: 80 },
];

const PROJECTS = [
  {
    title: 'ResiLink Web (Admin Management System)',
    desc: 'A platform for residential societies to manage residents, billing, security, and maintenance requests in one place.',
    tech: ['HTML', 'CSS', 'JAVASCRIPT'],
    icon: 'fa-solid fa-city',
  },
  {
    title: 'ResiLink App (Resident & Staff Management System)',
    desc: 'A app with two dashboards, one for resident to pay bills and report complaints and  other for Staff to resolve complains.',
    tech: ['Flutter', 'Dart', 'VS Code'],
    icon: 'fa-solid fa-city',
  },
  {
    title: 'Netflix Clone',
    desc: 'A Netflix clone featuring a sleek, responsive interface built with front-end web technologies.',
    tech: ['HTML5', 'CSS3'],
    icon: 'fa-solid fa-clone',
  },
  {
    title: 'Homify',
    desc: 'A app with two dashboards for local services like Plumber, Electriction and etc, provider dashboard to provides local services while the customer dashboard to benefits customers from services.',
    tech: ['Flutter', 'Dart', 'FireBase'],
    icon: 'fa-solid fa-users',
  },
];

// const TIMELINE = [
//   {
//     date: '2025 — Present',
//     title: 'Frontend Developer Intern',
//     org: 'Software House · Internship',
//     desc: 'Built and maintained responsive UI components, collaborated on REST API integration, and improved page performance across client projects.',
//   },
//   {
//     date: '2024',
//     title: 'Capstone Project — Smart Society System',
//     org: 'University Capstone',
//     desc: 'Led a team of four to design and build a full-stack society management system, from database schema to mobile UI.',
//   },
//   {
//     date: '2023',
//     title: 'Mobile App Development Project',
//     org: 'Academic Coursework',
//     desc: 'Developed a cross-platform Flutter application integrating Firebase authentication and real-time data sync.',
//   },
//   {
//     date: '2022',
//     title: 'Started BS Software Engineering',
//     org: 'University',
//     desc: 'Began formal study of software engineering fundamentals, programming, and systems design.',
//   },
// ];

// const CERTS = [
//   { title: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2023', icon: 'fa-solid fa-laptop-code' },
//   { title: 'JavaScript Algorithms & Data Structures', issuer: 'freeCodeCamp', year: '2023', icon: 'fa-solid fa-code' },
//   { title: 'Flutter & Dart — The Complete Guide', issuer: 'Udemy', year: '2024', icon: 'fa-solid fa-mobile-screen' },
//   { title: 'Python for Everybody', issuer: 'Coursera', year: '2024', icon: 'fa-brands fa-python' },
//   { title: 'Git & GitHub Essentials', issuer: 'Coursera', year: '2023', icon: 'fa-brands fa-git-alt' },
//   { title: 'UI/UX Design Fundamentals', issuer: 'Google', year: '2025', icon: 'fa-solid fa-pen-ruler' },
// ];

/* ============================================
   RENDER
============================================ */
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = SKILLS.map((s, i) => `
    <div class="skill-card glass reveal reveal--delay-${(i % 3) + 1}">
      <div class="skill-card__top">
        <span class="skill-card__icon"><i class="${s.icon}"></i></span>
        <span class="skill-card__name">${s.name}</span>
        <span class="skill-card__pct">${s.level}%</span>
      </div>
      <div class="skill-bar"><div class="skill-bar__fill" data-level="${s.level}"></div></div>
    </div>
  `).join('');
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = PROJECTS.map((p, i) => `
    <div class="project-card glass reveal reveal--delay-${(i % 2) + 1}">
      <div class="project-card__media"><i class="${p.icon}"></i></div>
      <div class="project-card__body">
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.desc}</p>
        <div class="project-card__tech">
          ${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
        <div class="project-card__actions">
         
        </div>
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
  const wrap = document.getElementById('timeline');
  wrap.innerHTML = TIMELINE.map((t, i) => `
    <div class="timeline-item reveal reveal--delay-${(i % 3) + 1}">
      <span class="timeline-item__dot"></span>
      <div class="timeline-item__card glass">
        <p class="timeline-item__date">${t.date}</p>
        <h3 class="timeline-item__title">${t.title}</h3>
        <p class="timeline-item__org">${t.org}</p>
        <p class="timeline-item__desc">${t.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderCerts() {
  const grid = document.getElementById('certGrid');
  grid.innerHTML = CERTS.map((c, i) => `
    <div class="cert-card glass reveal reveal--delay-${(i % 3) + 1}">
      <div class="cert-card__preview"><i class="${c.icon}"></i></div>
      <div class="cert-card__body">
        <p class="cert-card__title">${c.title}</p>
        <p class="cert-card__issuer">${c.issuer}</p>
        <p class="cert-card__year">${c.year}</p>
      </div>
    </div>
  `).join('');
}

renderSkills();
renderProjects();
// renderTimeline();
// renderCerts();

/* ============================================
   NAVBAR — scroll state + mobile menu
============================================ */
const nav = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  updateScrollProgress();
}, { passive: true });

navBurger.addEventListener('click', () => {
  nav.classList.toggle('menu-open');
  navBurger.classList.toggle('open');
});

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('menu-open');
    navBurger.classList.remove('open');
  });
});

/* ============================================
   SCROLL PROGRESS BAR
============================================ */
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
}

/* ============================================
   CURSOR GLOW (desktop only)
============================================ */
const cursorGlow = document.getElementById('cursorGlow');
if (window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.classList.add('active');
  });
  document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
}

/* ============================================
   SCROLL REVEAL (Intersection Observer)
============================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');

      // Trigger skill bar fill when its card reveals
      const fill = entry.target.querySelector('.skill-bar__fill');
      if (fill) {
        requestAnimationFrame(() => {
          fill.style.width = fill.dataset.level + '%';
        });
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
// In case DOMContentLoaded already fired (script at end of body), observe immediately too
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================
   HERO STAT COUNT-UP
============================================ */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const duration = 1400;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.floor(eased * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero__stat-num').forEach(el => statObserver.observe(el));

/* ============================================
   TYPED TEXT LOOP (hero code window)
============================================ */
const typedTextEl = document.getElementById('typedText');
const PHRASES = ["'Frontend'", "'Mobile Apps'", "'Clean Code'", "'UI/UX'"];
let phraseIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  if (!typedTextEl) return;
  const current = PHRASES[phraseIndex];

  if (!deleting) {
    charIndex++;
    typedTextEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedTextEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % PHRASES.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
typeLoop();

/* ============================================
   CONTACT FORM (front-end only)
============================================ */
const contactForm = document.getElementById('contactForm');
const submitText = document.getElementById('submitText');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const original = submitText.textContent;
  submitText.textContent = 'Sending...';

  setTimeout(() => {
    submitText.textContent = 'Message Sent ✓';
    setTimeout(() => {
      submitText.textContent = original;
      contactForm.reset();
    }, 2200);
  }, 900);
});



/* ============================================
   FOOTER YEAR
============================================ */
document.getElementById('year').textContent = new Date().getFullYear();
