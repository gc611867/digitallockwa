/* ========================================
   Locksmith Ninja Perth - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {

  // =============================
  // Mobile Navigation Toggle
  // =============================
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      }
    });
  }

  // =============================
  // Highlight active nav link
  // =============================
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav a, .mobile-nav a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // =============================
  // FAQ Accordion
  // =============================
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', function () {
      const answer = this.nextElementSibling;
      const isOpen = this.classList.contains('open');

      // Close all
      faqQuestions.forEach(q => {
        q.classList.remove('open');
        if (q.nextElementSibling) {
          q.nextElementSibling.classList.remove('open');
        }
      });

      // Open current if was closed
      if (!isOpen) {
        this.classList.add('open');
        answer.classList.add('open');
      }
    });
  });

  // =============================
  // Contact Form Submission
  // =============================
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const successMsg = document.querySelector('.form-success');
      if (successMsg) {
        successMsg.style.display = 'block';
        this.reset();
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 5000);
      }
    });
  }

  // =============================
  // Scroll Animation
  // =============================
  const animateElements = document.querySelectorAll('.service-card, .value-card, .testimonial-card, .benefit-box, .why-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // =============================
  // Phone Number Click Tracking
  // =============================
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    link.addEventListener('click', function () {
      console.log('Phone click tracked');
    });
  });

  // =============================
  // Header Shadow on Scroll
  // =============================
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 25px rgba(0,0,0,0.15)';
      } else {
        header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
      }
    });
  }
});
