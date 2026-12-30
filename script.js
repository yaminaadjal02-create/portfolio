const sections = document.querySelectorAll('main section');
const links = document.querySelectorAll('nav a');

// Apparition douce des sections
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); });
});
sections.forEach((s) => { s.classList.add('reveal'); reveal.observe(s); });

// Menu actif
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
sections.forEach((s) => spy.observe(s));

// Schéma d’architecture cliquable
const buttons = document.querySelectorAll('.arch button');
buttons.forEach((button) => button.addEventListener('click', () => {
  buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
  document.getElementById('arch-info').textContent = button.dataset.info;
}));