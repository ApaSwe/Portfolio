// ==============================
// Fade-in sektioner
// ==============================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.section').forEach((el) => observer.observe(el));

// ==============================
// Sticky header – ändra klass vid scroll
// ==============================
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ==============================
// Navigation toggle för mobil
// ==============================
const navToggleBtn = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');

if (navToggleBtn && navList) {
  navToggleBtn.addEventListener('click', () => {
    const expanded = navToggleBtn.getAttribute('aria-expanded') === 'true';
    navToggleBtn.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('open');
  });
}

// Stäng navigeringen om man klickar på en länk (mobil)
document.querySelectorAll('#nav-list a').forEach((link) => {
  link.addEventListener('click', () => {
    if (navList.classList.contains('open')) {
      navList.classList.remove('open');
      navToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
});

// ==============================
// Dynamiskt årtal i footer
// ==============================
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
