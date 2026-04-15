(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // ========== PAGE LOADER ==========
  window.addEventListener('load', () => {
    const loader = $('.page-loader');
    if (loader) setTimeout(() => loader.classList.add('hidden'), 400);
  });

  // ========== THEME TOGGLE ==========
  const themeToggle = $('.theme-toggle');
  const savedTheme = localStorage.getItem('d4-theme');
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? '' : 'light';
    if (next) document.documentElement.setAttribute('data-theme', next);
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('d4-theme', next);
  });

  // ========== NAVBAR SCROLL ==========
  const navbar = $('.navbar');
  const onScroll = () => {
    if (window.scrollY > 40) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ========== DROPDOWN (touch-friendly) ==========
  $$('.navbar__dropdown').forEach(dd => {
    const trigger = dd.querySelector('.navbar__link');
    trigger?.addEventListener('click', (e) => {
      // On touch / no-hover devices, first tap opens dropdown
      if (!matchMedia('(hover: hover)').matches) {
        e.preventDefault();
        dd.classList.toggle('open');
      }
    });
  });
  document.addEventListener('click', (e) => {
    $$('.navbar__dropdown.open').forEach(dd => {
      if (!dd.contains(e.target)) dd.classList.remove('open');
    });
  });

  // ========== MOBILE MENU ==========
  const burger = $('.navbar__burger');
  const mobileMenu = $('.mobile-menu');
  const toggleMenu = () => {
    mobileMenu?.classList.toggle('open');
    document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
    const icon = burger?.querySelector('i');
    if (icon) icon.setAttribute('data-lucide', mobileMenu?.classList.contains('open') ? 'x' : 'menu');
    if (window.lucide) window.lucide.createIcons();
  };
  burger?.addEventListener('click', toggleMenu);
  $$('.mobile-menu a').forEach(a => a.addEventListener('click', () => {
    if (mobileMenu?.classList.contains('open')) toggleMenu();
  }));

  // Mobile submenu (Hizmetler) — accordion toggle
  $$('.mobile-submenu').forEach(sub => {
    const trigger = sub.querySelector('.mobile-submenu__trigger');
    trigger?.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = sub.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // ========== SMOOTH SCROLL (extra anchor offset) ==========
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href');
      if (target && target.length > 1) {
        const el = $(target);
        if (el) {
          e.preventDefault();
          const y = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

  // ========== CONTACT FORM (mailto) ==========
  const form = $('#contact-form');
  if (form) {
    const setError = (field, hasError) => {
      field.closest('.form-field')?.classList.toggle('form-field--error', hasError);
    };
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name_.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value;
      const message = form.message.value.trim();

      let valid = true;
      if (!name) { setError(form.name_, true); valid = false; } else setError(form.name_, false);
      if (!email || !emailRx.test(email)) { setError(form.email, true); valid = false; } else setError(form.email, false);
      if (!service) { setError(form.service, true); valid = false; } else setError(form.service, false);
      if (!message || message.length < 10) { setError(form.message, true); valid = false; } else setError(form.message, false);

      if (!valid) return;

      const subject = encodeURIComponent(`Dijital4 Teklif Talebi — ${service}`);
      const body = encodeURIComponent(
        `Ad Soyad: ${name}\nE-posta: ${email}\nTelefon: ${phone || '-'}\nHizmet: ${service}\n\nMesaj:\n${message}`
      );
      window.location.href = `mailto:info@dijital4.com?subject=${subject}&body=${body}`;

      const success = $('.form-success');
      success?.classList.add('show');
      form.reset();
      setTimeout(() => success?.classList.remove('show'), 6000);
    });

    $$('input, select, textarea', form).forEach(el => {
      el.addEventListener('input', () => setError(el, false));
      el.addEventListener('change', () => setError(el, false));
    });
  }

  // ========== AOS INIT ==========
  if (window.AOS) {
    window.AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      easing: 'ease-out-cubic'
    });
  }

  // ========== LUCIDE ICONS ==========
  if (window.lucide) window.lucide.createIcons();

  // ========== CURRENT YEAR ==========
  const yearEl = $('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
