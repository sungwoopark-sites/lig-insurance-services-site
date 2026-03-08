/* ===== MAIN.JS — LIG Insurance Services ===== */
(function () {
  'use strict';

  /* ---- Mobile Nav ---- */
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggle && navLinks) {
    var isMobile = function () { return window.innerWidth <= 720; };

    function setMobileTabindex(hidden) {
      if (!isMobile()) return;
      var links = navLinks.querySelectorAll('a');
      links.forEach(function (link) {
        link.setAttribute('tabindex', hidden ? '-1' : '0');
        link.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      });
    }

    // On mobile, start with links hidden
    setMobileTabindex(true);
    window.addEventListener('resize', function () {
      if (!isMobile()) {
        toggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.removeAttribute('tabindex');
          link.removeAttribute('aria-hidden');
        });
      } else {
        var isOpen = navLinks.classList.contains('open');
        setMobileTabindex(!isOpen);
      }
    }, { passive: true });

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
      setMobileTabindex(expanded);
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        setMobileTabindex(true);
      }
    });

    // Close on nav link click (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (isMobile()) {
          toggle.setAttribute('aria-expanded', 'false');
          navLinks.classList.remove('open');
          setMobileTabindex(true);
        }
      });
    });
  }

  /* ---- Header scroll shrink ---- */
  const header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.28)';
      } else {
        header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.18)';
      }
    }, { passive: true });
  }

  /* ---- Scroll animations (IntersectionObserver) ---- */
  const animatedEls = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (animatedEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animatedEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all immediately
    animatedEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Contact form submission ---- */
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      try {
        const data = new FormData(form);
        const res = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });

        if (res.ok) {
          form.reset();
          if (successMsg) {
            successMsg.style.display = 'block';
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else {
          alert('There was a problem submitting your request. Please call us at (714) 486-1824.');
        }
      } catch (_) {
        alert('Network error. Please call us at (714) 486-1824.');
      } finally {
        btn.disabled = false;
        btn.textContent = original;
      }
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

})();
