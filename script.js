// Souligne dans le menu la section que l'on est en train de lire
const links = document.querySelectorAll('nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle('active', link.hash === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-30% 0px -60% 0px' });

document.querySelectorAll('main section').forEach((section) => observer.observe(section));