/* ============================================================
   NAVBAR — scroll effect & active link
   ============================================================ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky bg
  navbar.classList.toggle('scrolled', window.scrollY > 30);

  // Active nav highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ============================================================
   TYPING ANIMATION
   ============================================================ */
(function typeTitle() {
  const el   = document.getElementById('typed-text');
  const text = 'AX 컨설턴트';
  let   i    = 0;

  function tick() {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(tick, i < 3 ? 120 : 80);
    }
  }

  setTimeout(tick, 900);
})();

/* ============================================================
   INTERSECTION OBSERVER — fade-in elements
   ============================================================ */
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay ? parseInt(entry.target.dataset.delay) : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ============================================================
   SERVICE CARDS — staggered slide-in
   ============================================================ */
const svcObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay ? parseInt(entry.target.dataset.delay) : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      svcObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.svc-card').forEach(el => svcObserver.observe(el));

/* ============================================================
   COUNT-UP ANIMATION
   ============================================================ */
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      countUp(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.count-up').forEach(el => countObserver.observe(el));

function countUp(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const fps      = 60;
  const steps    = duration / (1000 / fps);
  const increment = target / steps;
  let   current  = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 1000 / fps);
}

/* ============================================================
   PROJECT CARDS — staggered delay
   ============================================================ */
// Already handled via fade-in + data-delay on each card

/* ============================================================
   CONTACT FORM — simple feedback
   ============================================================ */
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    submitBtn.textContent = '전송 중...';
    submitBtn.disabled    = true;

    // Simulate async send
    setTimeout(() => {
      submitBtn.textContent              = '전송 완료 ✓';
      submitBtn.style.background         = '#00a676';
      submitBtn.style.boxShadow          = '0 8px 28px rgba(0,166,118,.3)';

      setTimeout(() => {
        submitBtn.textContent  = '메시지 보내기';
        submitBtn.style.background = '';
        submitBtn.style.boxShadow  = '';
        submitBtn.disabled     = false;
        form.reset();
      }, 3000);
    }, 1200);
  });
}

/* ============================================================
   SMOOTH ANCHOR SCROLL (extra polish)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
