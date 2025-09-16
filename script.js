(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const THEME_KEY = 'prefers-theme';
  const storedTheme = localStorage.getItem(THEME_KEY);
  if (storedTheme === 'light' || storedTheme === 'dark') {
    root.setAttribute('data-theme', storedTheme);
    if (themeToggle) themeToggle.textContent = storedTheme === 'dark' ? '🌞' : '🌙';
  }

  function toggleTheme() {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    if (themeToggle) themeToggle.textContent = next === 'dark' ? '🌞' : '🌙';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll offset for sticky header
  const headerHeight = document.querySelector('.site-header')?.offsetHeight || 64;
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const rect = target.getBoundingClientRect();
        const offset = window.pageYOffset + rect.top - (headerHeight + 8);
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  // Contact form helper to prevent mailto data loss and show a toast
  function onContactSubmit(event) {
    try {
      const form = event.currentTarget;
      if (!form) return true;
      const data = new FormData(form);
      const name = (data.get('name') || '').toString();
      const email = (data.get('email') || '').toString();
      const message = (data.get('message') || '').toString();
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const subject = encodeURIComponent('Portfolio contact');
      window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
      event.preventDefault();
      toast('Opening your mail app...');
      return false;
    } catch (_) {
      return true;
    }
  }

  function toast(text) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { el.remove(); }, 300);
    }, 1800);
  }

  // Expose minimal app API
  window.app = { onContactSubmit };
})();


