// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
if (navToggleButton && siteNav) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Active link highlighting on scroll
const sectionIds = ['home', 'experience', 'education', 'projects', 'skills', 'certifications', 'contact'];
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter((el) => el);
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));

function setActiveLink() {
  let current = sections[0];
  const scrollY = window.scrollY + 120; // offset for sticky header
  for (const section of sections) {
    if (section.offsetTop <= scrollY) {
      current = section;
    } else {
      break;
    }
  }
  navLinks.forEach((a) => a.classList.remove('active'));
  const active = navLinks.find((a) => a.getAttribute('href') === `#${current.id}`);
  if (active) active.classList.add('active');
}

window.addEventListener('scroll', setActiveLink, { passive: true });
window.addEventListener('load', () => {
  setActiveLink();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});



