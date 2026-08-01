/* ==========================================================================
   ROYAL WINGS POULTRY — MASTER COMMERCIAL SCRIPT.JS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Page Loader ---------- */
  const loader = document.querySelector('.loader');
  if (loader) {
    const hideLoader = () => loader.classList.add('hidden');
    if (document.readyState === 'complete') {
      setTimeout(hideLoader, 400);
    } else {
      window.addEventListener('load', () => setTimeout(hideLoader, 400));
      setTimeout(hideLoader, 2000);
    }
  }

  /* ---------- Sticky Header & Scroll Progress ---------- */
  const header = document.querySelector('.site-header');
  const scrollProgress = document.querySelector('.scroll-progress');
  const fabTop = document.querySelector('.fab-top');

  function handleScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 30);
    if (fabTop) fabTop.classList.toggle('show', y > 350);

    if (scrollProgress) {
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      scrollProgress.style.width = h > 0 ? (y / h) * 100 + '%' : '0%';
    }
  }
  document.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- Back to Top ---------- */
  if (fabTop) {
    fabTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Mobile Hamburger Nav ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  /* ---------- Scroll Reveal (Intersection Observer) ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 80 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Animated Stats Counter ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countUp = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString() + suffix;
      }
      requestAnimationFrame(tick);
    };

    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  }

  /* ---------- Gallery Filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;

        galleryItems.forEach(item => {
          const match = cat === 'all' || item.dataset.category === cat;
          item.style.display = match ? 'block' : 'none';
        });
      });
    });
  }

  /* ---------- Lightbox Modal ---------- */
  const lightbox = document.querySelector('.lightbox');
  if (lightbox && galleryItems.length) {
    const lbImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let visibleList = [];
    let currentIndex = 0;

    const updateVisibleList = () => {
      visibleList = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    };

    const updateLightbox = () => {
      if (!visibleList[currentIndex] || !lbImg) return;
      const img = visibleList[currentIndex].querySelector('img');
      if (img) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || 'Gallery Image';
      }
    };

    const openLightbox = (index) => {
      updateVisibleList();
      currentIndex = index;
      updateLightbox();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    galleryItems.forEach((item, idx) => {
      item.addEventListener('click', () => openLightbox(idx));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateVisibleList();
        if (!visibleList.length) return;
        currentIndex = (currentIndex - 1 + visibleList.length) % visibleList.length;
        updateLightbox();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateVisibleList();
        if (!visibleList.length) return;
        currentIndex = (currentIndex + 1) % visibleList.length;
        updateLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });
  }

  /* ---------- Testimonial Slider ---------- */
  const track = document.querySelector('.testimonial-track');
  if (track) {
    const cards = track.querySelectorAll('.testimonial-card');
    let active = 0;
    let timer = null;

    const show = (idx) => {
      if (!cards.length) return;
      active = (idx + cards.length) % cards.length;
      track.style.transform = `translateX(-${active * 100}%)`;
    };

    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => show(active + 1), 4500);
    };

    show(0);
    startAuto();
  }

  /* ---------- Hero Cursor Spotlight ---------- */
  const heroEl = document.querySelector('.hero');
  if (heroEl && window.matchMedia('(hover: hover)').matches) {
    heroEl.addEventListener('mousemove', (e) => {
      const r = heroEl.getBoundingClientRect();
      heroEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      heroEl.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  }

  /* ---------- Magnetic Tilt on Cards ---------- */
  const tiltEls = document.querySelectorAll('.wing-card, .breed-card');
  if (window.matchMedia('(hover: hover)').matches) {
    tiltEls.forEach(card => {
      let raf = null;
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-6px)`;
        });
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Ticker Marquee (auto-duplicate for seamless loop) ---------- */
  document.querySelectorAll('.ticker-track').forEach(track => {
    if (track.dataset.cloned) return;
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = 'true';
  });

  /* ---------- Hero Feather Particles (generated, not hand-authored) ---------- */
  const particleWrap = document.querySelector('.hero-particles');
  if (particleWrap) {
    const featherSVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-1 4-6 7-6 13a6 6 0 0012 0c0-6-5-9-6-13zm0 4c1.2 2 3 4 3 8.6A3 3 0 0112 18a3 3 0 01-3-3.4C9 10 10.8 8 12 6z"/></svg>';
    const count = window.innerWidth < 700 ? 6 : 12;
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.innerHTML = featherSVG;
      const size = 10 + Math.random() * 14;
      span.style.left = Math.random() * 100 + '%';
      span.style.width = size + 'px';
      span.style.height = size + 'px';
      span.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
      span.style.animationDuration = (10 + Math.random() * 10) + 's';
      span.style.animationDelay = (Math.random() * 12) + 's';
      particleWrap.appendChild(span);
    }
  }

  /* ---------- Contact & Newsletter Forms ---------- */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let alertBox = contactForm.querySelector('.form-alert');
      if (!alertBox) {
        alertBox = document.createElement('div');
        alertBox.className = 'form-alert';
        alertBox.style.padding = '14px 18px';
        alertBox.style.borderRadius = '8px';
        alertBox.style.marginTop = '16px';
        alertBox.style.fontWeight = '600';
        alertBox.style.fontSize = '0.92rem';
        contactForm.appendChild(alertBox);
      }
      alertBox.style.background = 'rgba(198, 40, 40, 0.1)';
      alertBox.style.color = '#C62828';
      alertBox.style.border = '1px solid #C62828';
      alertBox.textContent = '✓ உங்கள் தகவல் பெறப்பட்டது! எங்கள் பண்ணைக் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.';
      contactForm.reset();
    });
  }

  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input) {
        input.value = '';
        input.placeholder = 'இணைக்கப்பட்டுவிட்டது ✓';
      }
    });
  }
});
