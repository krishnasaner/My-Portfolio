/**
 * Main — scroll animations, nav, hamburger
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Intersection Observer (staggered 80ms) ──── */
  const animEls = document.querySelectorAll('.anim-in');
  let batch = [];
  let batchTimer = null;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        batch.push(entry.target);
        observer.unobserve(entry.target);
      }
    });

    // Flush batch with staggered delays
    if (batch.length && !batchTimer) {
      batchTimer = requestAnimationFrame(() => {
        batch.forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 80);
        });
        batch = [];
        batchTimer = null;
      });
    }
  }, { threshold: 0.1 });

  animEls.forEach(el => observer.observe(el));

  /* ── 2. Smooth scroll for all anchor links ──────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 56;
      window.scrollTo({ top: y, behavior: 'smooth' });

      // Close mobile nav
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  /* ── 3. Active nav link on scroll ───────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function setActive() {
    const sy = window.pageYOffset + 80;
    let cur = '';
    sections.forEach(s => {
      if (sy >= s.offsetTop && sy < s.offsetTop + s.offsetHeight) cur = s.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ── 4. Hamburger ───────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }
});
