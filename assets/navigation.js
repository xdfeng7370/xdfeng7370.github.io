(function () {
  const header = document.querySelector('.topbar');
  const button = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  function setMenuOpen(open) {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
  }

  button.addEventListener('click', () => setMenuOpen(!menu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.classList.contains('open') || button.contains(event.target)) return;
    if (!menu.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenuOpen(false);
      button.focus();
    }
  });
  window.matchMedia('(max-width: 980px)').addEventListener('change', () => setMenuOpen(false));

  // Research has its own active link. Only the homepage tracks scroll position.
  const sections = document.querySelectorAll('.home-section');
  if (!sections.length) return;

  const links = header.querySelectorAll('a[href^="#"]');
  let current;
  function updateSection() {
    const marker = header.offsetHeight + window.innerHeight * 0.2;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > marker) break;
      active = section;
    }
    if (current === active) return;
    current = active;
    for (const link of links) {
      const selected = link.hash === '#' + active.id;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  updateSection();
})();
