/* ============================================================
   Diamond Detailing — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- AOS Init ------------------------------------------ */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: 'mobile'
    });
  }

  /* ---- Navbar Scroll Shadow ------------------------------ */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
      const scrollTop = document.querySelector('.scroll-top');
      if (scrollTop) scrollTop.classList.toggle('visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ---- Scroll To Top ------------------------------------- */
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Mobile Menu --------------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---- Active Nav Link ----------------------------------- */
  const path = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    const isHome = (href === '/' || href === '/index.html' || href.endsWith('/index.html') && href.split('/').length <= 2);
    const isActive = isHome
      ? (path === '/' || path === '/index.html')
      : href !== '/' && path.includes(href.replace('/index.html', '').replace('index.html', ''));

    if (isActive || (href.length > 1 && path.startsWith(href.split('/index')[0]) && href !== '/')) {
      link.classList.add('active');
    }
    // More precise active detection
    link.classList.remove('active');
    const normalPath = path.replace(/\/index\.html$/, '/').replace(/index\.html$/, '');
    const normalHref = href.replace(/\/index\.html$/, '/').replace(/index\.html$/, '');
    if (normalHref === '/' && (normalPath === '/' || normalPath === '')) {
      link.classList.add('active');
    } else if (normalHref !== '/' && normalHref.length > 1 && normalPath.startsWith(normalHref)) {
      link.classList.add('active');
    }
  });

  /* ---- Counter Animation --------------------------------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const duration = 1800;
      const startTime = performance.now();
      const isFloat = target % 1 !== 0;

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  /* ---- Dynamic Add-Ons ----------------------------------- */
  const addonsMap = {
    'mobile-basic':   ['Deep Seat Shampoo (+$40)', 'Pet Hair Removal (+$25)', 'Odour Elimination (+$30)'],
    'premium-detail': ['Ceramic Glass Coat (+$50)', 'Scratch Removal (+$80)', 'Engine Bay Clean (+$60)'],
    'exterior-wash':  ['Clay Bar (+$45)', 'Iron Decontamination (+$25)', 'Tyre Shine (+$15)'],
    'specialised':    ['Contact us for a custom quote']
  };

  const serviceSelect = document.getElementById('service-type');
  const addonsSelect = document.getElementById('add-ons');

  if (serviceSelect && addonsSelect) {
    const updateAddons = () => {
      const val = serviceSelect.value;
      const options = addonsMap[val] || [];
      addonsSelect.innerHTML = '<option value="">Select an add-on (optional)</option>';
      options.forEach((opt, i) => {
        const option = document.createElement('option');
        option.value = `addon-${i}`;
        option.textContent = opt;
        if (opt.toLowerCase().includes('contact us')) {
          option.disabled = true;
        }
        addonsSelect.appendChild(option);
      });
    };
    serviceSelect.addEventListener('change', updateAddons);
    updateAddons();
  }

  /* ---- Date Picker Minimum = Today ----------------------- */
  const dateInput = document.getElementById('pref-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
  }

  /* ---- Booking Form Validation & Submit ------------------ */
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const required = bookingForm.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        field.classList.remove('error');
        if (!field.value.trim()) {
          field.classList.add('error');
          valid = false;
        }
      });

      if (valid) {
        const formWrap = document.querySelector('.booking-form-wrap');
        const formEl = document.getElementById('booking-form');
        const success = document.getElementById('booking-success');
        if (formEl && success) {
          formEl.style.display = 'none';
          success.classList.add('visible');
          formWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        const firstError = bookingForm.querySelector('.error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    // Remove error on input
    bookingForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('error'));
    });
  }

});