const revealElements = Array.from(document.querySelectorAll('.reveal'));
const heroSection = document.querySelector('.hero.reveal');

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const showElement = (element) => {
  element.classList.add('is-visible');
};

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach(showElement);
} else if (revealElements.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

if (heroSection && !prefersReducedMotion) {
  requestAnimationFrame(() => showElement(heroSection));
}
