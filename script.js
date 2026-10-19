(() => {
  const toggle = document.querySelector('.language-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  let language = 'en';

  toggle.addEventListener('click', () => {
    language = language === 'en' ? 'ne' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-ne]').forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    toggle.querySelectorAll('span:not(.divider)').forEach((span, index) => {
      span.classList.toggle('active', language === 'en' ? index === 0 : index === 1);
    });
    menuButton.setAttribute('aria-label', language === 'en' ? 'Open navigation' : 'नेभिगेसन खोल्नुहोस्');
    toggle.setAttribute('aria-label', language === 'en' ? 'Switch language' : 'भाषा परिवर्तन गर्नुहोस्');
  });

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }));

  document.querySelector('#year').textContent = new Date().getFullYear();
  document.documentElement.classList.add('js-ready');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
  }
})();
