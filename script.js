/* ─────────────────────────────────────────
   script.js  —  Juicy Landing Page
───────────────────────────────────────── */

// ── Scroll-reveal for product cards ──
const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// ── Volume button toggle ──
const volBtns = document.querySelectorAll('.vol-btn');
volBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    volBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── Navbar smooth-scroll for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Parallax: subtle hero title drift on mouse move ──
const heroCard = document.querySelector('.hero-card');
const heroTitle = document.querySelector('.hero-title');

if (heroCard && heroTitle) {
  heroCard.addEventListener('mousemove', e => {
    const { left, top, width, height } = heroCard.getBoundingClientRect();
    const cx = (e.clientX - left) / width  - 0.5;  // -0.5 … +0.5
    const cy = (e.clientY - top)  / height - 0.5;
    heroTitle.style.transform = `translate(${cx * 12}px, ${cy * 8}px)`;
  });
  heroCard.addEventListener('mouseleave', () => {
    heroTitle.style.transform = '';
  });
}

// ── Staggered can entrance after reveal ──
const canImgs = document.querySelectorAll('.can-img');
const canObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      canObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

canImgs.forEach(img => {
  img.style.opacity    = '0';
  img.style.transform  = 'translateY(40px)';
  img.style.transition = 'opacity 0.7s 0.25s cubic-bezier(.22,1,.36,1), transform 0.7s 0.25s cubic-bezier(.22,1,.36,1)';
  canObserver.observe(img);
});