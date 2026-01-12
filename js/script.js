// Mobile burger menu
const burger = document.getElementById('headerBurger');
const menu = document.getElementById('headerMobileMenu');
const header = document.querySelector('.main-header');
const hero = document.querySelector('.hero');

if (burger && menu) {
  burger.addEventListener('click', () => {
    menu.classList.toggle('open');
    burger.classList.toggle('open');
  });

  // Close menu after clicking a link
  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.classList.remove('open');
    });
  });
}

if (header) {
  const onScroll = () => {
    header.classList.toggle('is-sticky', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

if (hero) {
  requestAnimationFrame(() => hero.classList.add('is-visible'));
}

const sections = Array.from(document.querySelectorAll('section')).filter(
  (section) => !section.classList.contains('hero')
);

sections.forEach((section) => section.classList.add('section-reveal'));

if (sections.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { rootMargin: '0px 0px -20% 0px', threshold: 0.12 }
  );

  sections.forEach((section) => revealObserver.observe(section));
}

const navLinks = Array.from(document.querySelectorAll('.header-nav a'));
const navTargets = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (navTargets.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0.1 }
  );

  navTargets.forEach((target) => navObserver.observe(target));
}

const catalogRoot = document.getElementById('catalog-root');

const decorateStatusCells = (root) => {
  root.querySelectorAll('td').forEach((cell) => {
    const text = cell.textContent.trim().toLowerCase();
    const statusClass = text.includes('в наличии')
      ? 'in-stock'
      : text.includes('под заказ')
        ? 'on-order'
        : null;

    if (!statusClass || cell.querySelector('.status-badge')) {
      return;
    }

    const badge = document.createElement('span');
    badge.className = `status-badge ${statusClass}`;
    badge.textContent = cell.textContent.trim();
    cell.textContent = '';
    cell.appendChild(badge);
  });
};

if (catalogRoot) {
  decorateStatusCells(catalogRoot);

  const observer = new MutationObserver(() => {
    decorateStatusCells(catalogRoot);
  });

  observer.observe(catalogRoot, { childList: true, subtree: true });
}
