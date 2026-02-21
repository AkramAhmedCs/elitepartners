/* ============================================================
   ELITE PARTNERS — Main JavaScript
   Handles: Mobile nav, scroll reveal, active nav, form validation
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── DOM References ───────────────────────────────────────
  const header      = document.getElementById('header');
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const leadForm    = document.getElementById('leadForm');
  const formSuccess = document.getElementById('formSuccess');
  const navLinks    = document.querySelectorAll('.nav-links a, .mobile-nav-link');
  const sections    = document.querySelectorAll('section[id]');

  // ─── Mobile Navigation Toggle ─────────────────────────────
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ─── Header Shadow on Scroll ──────────────────────────────
  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Initial check

  // ─── Active Nav Link Highlighting ─────────────────────────
  const activateNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', activateNav, { passive: true });

  // ─── Scroll Reveal (Intersection Observer) ────────────────
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Smooth Scroll for Anchor Links ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ─── Form Validation & Submission ─────────────────────────
  const validateField = (field) => {
    const group = field.closest('.form-group');
    if (!group) return true;

    let isValid = true;

    if (field.required) {
      if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(field.value.trim());
      } else if (field.tagName === 'SELECT') {
        isValid = field.value !== '';
      } else {
        isValid = field.value.trim().length > 0;
      }
    }

    if (isValid) {
      group.classList.remove('error');
    } else {
      group.classList.add('error');
    }
    return isValid;
  };

  // Real-time validation on blur
  leadForm.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.closest('.form-group').classList.contains('error')) {
        validateField(field);
      }
    });
  });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const requiredFields = leadForm.querySelectorAll('[required]');
    let allValid = true;

    requiredFields.forEach(field => {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    if (allValid) {
      // Simulate successful submission
      leadForm.style.display = 'none';
      formSuccess.classList.add('show');

      // Reset after 4 seconds for demo purposes
      setTimeout(() => {
        leadForm.reset();
        leadForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
        leadForm.style.display = '';
        formSuccess.classList.remove('show');
      }, 4000);
    } else {
      // Shake the submit button briefly
      const submitBtn = leadForm.querySelector('.btn-submit');
      submitBtn.style.animation = 'shake 0.4s ease';
      setTimeout(() => submitBtn.style.animation = '', 400);
    }
  });

  // Simple shake keyframes injected via JS
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      50% { transform: translateX(6px); }
      75% { transform: translateX(-4px); }
    }
  `;
  document.head.appendChild(styleSheet);

});
