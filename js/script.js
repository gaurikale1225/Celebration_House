/**
 * Celebration House — Interactive Frontend Script
 * Brand Concept: "Make Every Celebration Special!"
 */

(function () {
  'use strict';

  /* ==========================================================================
     CONFIGURATION (Edit your official WhatsApp number & business info here)
     ========================================================================== */
  const CONFIG = {
    businessName: 'Celebration House',
    // Digits only with country code (+91 9004855596)
    whatsappNumber: '919004855596'
  };

  /**
   * Build a properly encoded WhatsApp click-to-chat URL.
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /* ==========================================================================
     INITIALIZE ON DOM READY
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    setFooterYear();
    initNavbarScrollAndAutoClose();
    initAOS();
    initSwipers();
    initConfetti();
    initAmbientFestiveLayers();
    initCelebrationBurst();
    initGalleryFilterAndLightbox();
    initServiceExploreModal();
    initProductWhatsAppButtons();
    initDirectWhatsAppLinks();
    initBookingForm();
    initBackToTop();
  });

  function setFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  /* ==========================================================================
     STICKY NAVBAR & MOBILE COLLAPSE AUTO-CLOSE
     ========================================================================== */
  function initNavbarScrollAndAutoClose() {
    const navbar = document.getElementById('mainNavbar');
    const navCollapse = document.getElementById('navbarContent');

    const toggleScrolledClass = () => {
      if (!navbar) return;
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    };

    toggleScrolledClass();
    window.addEventListener('scroll', toggleScrolledClass, { passive: true });

    if (navCollapse) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });
      navCollapse.querySelectorAll('a.nav-link, a.ch-btn-cta').forEach((link) => {
        link.addEventListener('click', () => {
          if (window.innerWidth < 1200 && navCollapse.classList.contains('show')) {
            bsCollapse.hide();
          }
        });
      });
    }
  }

  /* ==========================================================================
     AOS (ANIMATE ON SCROLL) + INSTANT SECTION REVEAL ON ANCHOR JUMP
     ========================================================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 320,
        easing: 'ease-out',
        once: true,
        offset: 10,
        throttleDelay: 30,
        debounceDelay: 20,
        disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }

    // When clicking any internal #section link, immediately reveal elements in that section
    // so the section never looks blank or slow while smooth-scrolling into view
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        const href = anchor.getAttribute('href');
        if (!href || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        target.querySelectorAll('[data-aos]').forEach((el) => {
          el.classList.add('aos-animate');
        });
      });
    });
  }

  /* ==========================================================================
     SWIPER.JS SLIDERS (DECORATIONS SHOWCASE & TESTIMONIALS)
     ========================================================================== */
  function initSwipers() {
    if (typeof Swiper === 'undefined') return;

    new Swiper('.decorationSwiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 3800,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.decorationSwiper .swiper-pagination',
        clickable: true
      },
      navigation: {
        prevEl: '.ch-dec-prev',
        nextEl: '.ch-dec-next'
      },
      breakpoints: {
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }
    });

    new Swiper('.testimonialSwiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.testimonialSwiper .swiper-pagination',
        clickable: true
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
  }

  /* ==========================================================================
     LIGHTWEIGHT HERO CONFETTI & CURLING RIBBON CANVAS
     ========================================================================== */
  function initConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = ['#FFC928', '#E51B23', '#FF8A00', '#FFFFFF', '#FFF0F5', '#5BA4FF'];
    let particles = [];
    let animationId = null;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticle(startAtTop = false) {
      const roll = Math.random();
      const kind = roll < 0.28 ? 'ribbon' : roll < 0.45 ? 'star' : roll < 0.65 ? 'circle' : 'rect';
      return {
        kind,
        x: Math.random() * canvas.width,
        y: startAtTop ? -24 : Math.random() * canvas.height,
        w: kind === 'ribbon' ? 3.5 : 6 + Math.random() * 6,
        h: kind === 'ribbon' ? 18 + Math.random() * 14 : 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: kind === 'ribbon' ? 0.65 + Math.random() * 1.1 : 0.75 + Math.random() * 1.4,
        speedX: (Math.random() - 0.5) * 0.85,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.06,
        waveOffset: Math.random() * Math.PI * 2,
        opacity: 0.48 + Math.random() * 0.42
      };
    }

    function seedParticles() {
      const count = window.innerWidth < 768 ? 34 : 64;
      particles = Array.from({ length: count }, () => createParticle(false));
    }

    function drawStar(c, r) {
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        c.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.4), Math.sin(a + Math.PI / 4) * (r * 0.4));
      }
      c.closePath();
      c.fill();
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = performance.now() * 0.002;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(t + p.waveOffset) * 0.35;
        p.angle += p.spin;

        if (p.y > canvas.height + 24) {
          particles[i] = createParticle(true);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (p.kind === 'ribbon') {
          ctx.lineWidth = p.w;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -p.h / 2);
          ctx.bezierCurveTo(7, -p.h / 6, -7, p.h / 6, 0, p.h / 2);
          ctx.stroke();
        } else if (p.kind === 'star') {
          drawStar(ctx, p.w * 0.72);
        } else if (p.kind === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      animationId = requestAnimationFrame(draw);
    }

    resize();
    seedParticles();
    draw();

    window.addEventListener('resize', () => {
      resize();
      seedParticles();
    });

    // Pause confetti when hero scrolls offscreen to keep performance smooth
    const heroSection = document.getElementById('home');
    if ('IntersectionObserver' in window && heroSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animationId) {
            draw();
          } else if (!entry.isIntersecting && animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(heroSection);
    }
  }

  /* ==========================================================================
     AMBIENT BALLOON, CURLING RIBBON & SPARKLE BACKGROUND LAYERS PER SECTION
     ========================================================================== */
  function initAmbientFestiveLayers() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = document.querySelectorAll('.ch-section');
    if (!sections.length) return;

    const balloonGradients = [
      'radial-gradient(circle at 30% 30%, #ff858a, #E51B23)',
      'radial-gradient(circle at 30% 30%, #ffe885, #FFC928)',
      'radial-gradient(circle at 30% 30%, #66a6ff, #0646A5)',
      'radial-gradient(circle at 30% 30%, #ffb766, #FF8A00)',
      'radial-gradient(circle at 30% 30%, #ffd6e6, #ff7aa8)'
    ];

    const ribbonColors = ['#0646A5', '#E51B23', '#FFC928', '#FF8A00'];

    const ribbonSvg = (color, variant) => {
      if (variant % 2 === 0) {
        return `<svg viewBox="0 0 90 120" width="68" height="90" fill="none">
          <path d="M22,8 C58,24 12,48 48,68 C78,84 26,102 58,114" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 110 80" width="84" height="62" fill="none">
        <path d="M8,52 Q36,8 56,42 T102,22" stroke="${color}" stroke-width="5.5" stroke-linecap="round"/>
      </svg>`;
    };

    const sparkleSvg = (color) =>
      `<svg viewBox="0 0 32 32" width="22" height="22" fill="${color}">
        <path d="M16 1 L19.5 12.5 L31 16 L19.5 19.5 L16 31 L12.5 19.5 L1 16 L12.5 12.5 Z"/>
      </svg>`;

    const isMobile = window.innerWidth < 768;

    sections.forEach((section, sIdx) => {
      const layer = document.createElement('div');
      layer.className = 'ch-bg-fx';
      layer.setAttribute('aria-hidden', 'true');

      // 1. Subtle floating balloons along outer gutters & background
      const balloonPositions = isMobile ? [4, 88] : [3, 91];
      balloonPositions.forEach((leftPct, bIdx) => {
        const b = document.createElement('span');
        b.className = 'ch-amb-balloon';
        const w = 36 + ((sIdx + bIdx) % 3) * 7;
        const h = Math.round(w * 1.24);
        b.style.width = `${w}px`;
        b.style.height = `${h}px`;
        b.style.left = `${leftPct}%`;
        b.style.background = balloonGradients[(sIdx + bIdx) % balloonGradients.length];
        b.style.setProperty('--dur', `${15 + ((sIdx + bIdx) % 4) * 2.5}s`);
        b.style.setProperty('--delay', `${(bIdx * 2.8 + sIdx * 0.8) % 9}s`);
        b.style.setProperty('--max-op', isMobile ? '0.22' : '0.32');
        layer.appendChild(b);
      });

      // 2. Flowing curling ribbons
      const ribbonCoords = isMobile
        ? [
            { left: '4%', top: '14%', rot: '-18deg' },
            { left: '80%', top: '68%', rot: '22deg' }
          ]
        : [
            { left: '2%', top: '18%', rot: '-16deg' },
            { left: '90%', top: '28%', rot: '20deg' },
            { left: '88%', top: '76%', rot: '-24deg' }
          ];

      ribbonCoords.forEach((pos, rIdx) => {
        const r = document.createElement('div');
        r.className = 'ch-amb-ribbon';
        r.style.left = pos.left;
        r.style.top = pos.top;
        r.style.setProperty('--rot', pos.rot);
        r.style.setProperty('--dur', `${7 + (rIdx % 4) * 2}s`);
        r.style.setProperty('--delay', `${rIdx * 0.9}s`);
        r.innerHTML = ribbonSvg(ribbonColors[(sIdx + rIdx) % ribbonColors.length], sIdx + rIdx);
        layer.appendChild(r);
      });

      // 3. Twinkling festive sparkles
      const sparkleCoords = [
        { left: '7%', top: '46%' },
        { left: '92%', top: '52%' }
      ];
      sparkleCoords.slice(0, isMobile ? 1 : 2).forEach((pos, spIdx) => {
        const sp = document.createElement('div');
        sp.className = 'ch-amb-sparkle';
        sp.style.left = pos.left;
        sp.style.top = pos.top;
        sp.style.setProperty('--dur', `${3.2 + (spIdx % 3) * 0.8}s`);
        sp.style.setProperty('--delay', `${spIdx * 0.8}s`);
        sp.innerHTML = sparkleSvg(ribbonColors[(sIdx + spIdx + 2) % ribbonColors.length]);
        layer.appendChild(sp);
      });

      layer.classList.add('is-paused');
      section.insertBefore(layer, section.firstChild);
    });

    // Only animate ambient balloons/ribbons for sections currently near the viewport
    if ('IntersectionObserver' in window) {
      const fxObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const fx = entry.target.querySelector(':scope > .ch-bg-fx');
            if (fx) {
              fx.classList.toggle('is-paused', !entry.isIntersecting);
            }
          });
        },
        { rootMargin: '120px 0px' }
      );
      sections.forEach((sec) => fxObserver.observe(sec));
    } else {
      document.querySelectorAll('.ch-bg-fx').forEach((fx) => fx.classList.remove('is-paused'));
    }
  }

  /* ==========================================================================
     INTERACTIVE RIBBON & CONFETTI BURST ON CTA CLICKS
     ========================================================================== */
  function initCelebrationBurst() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'ch-burst-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = ['#0646A5', '#E51B23', '#FFC928', '#FF8A00', '#FF6B9D', '#FFFFFF'];
    let particles = [];
    let rafId = null;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function spawnBurst(originX, originY, count = 28) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 3.2 + Math.random() * 5.2;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 5 + Math.random() * 5,
          isRibbon: i % 3 === 0,
          color: colors[i % colors.length],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          life: 1
        });
      }
      if (!rafId) tick();
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.life > 0.02);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16; // gentle gravity
        p.vx *= 0.98;
        p.rot += p.vRot;
        p.life -= 0.02;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (p.isRibbon) {
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(6, 0, 0, p.size);
          ctx.stroke();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafId = null;
      }
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.ch-btn-cta, .ch-btn-gold, .ch-btn-red, .ch-hero-badge, .service-explore-btn');
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      spawnBurst(x, y, 26);
    });
  }

  /* ==========================================================================
     GALLERY CATEGORY FILTERING & LIGHTBOX POPUP
     ========================================================================== */
  function initGalleryFilterAndLightbox() {
    const filterButtons = document.querySelectorAll('.ch-filter-btn');
    const galleryItems = Array.from(document.querySelectorAll('.ch-gallery-item'));
    const modalEl = document.getElementById('galleryLightboxModal');
    if (!modalEl || galleryItems.length === 0) return;

    const modal = new bootstrap.Modal(modalEl);
    const lbImg = document.getElementById('lightboxImage');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbCat = document.getElementById('lightboxCategory');
    const lbCaption = document.getElementById('lightboxCaption');
    const lbCounter = document.getElementById('lightboxCounter');
    const lbBookBtn = document.getElementById('lightboxBookBtn');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    let activeCategory = 'all';
    let currentIndex = 0;

    function getVisibleCards() {
      return galleryItems
        .filter((item) => !item.classList.contains('is-hidden'))
        .map((item) => item.querySelector('.ch-gallery-card'));
    }

    function openLightboxAt(index) {
      const cards = getVisibleCards();
      if (cards.length === 0) return;
      currentIndex = (index + cards.length) % cards.length;
      const card = cards[currentIndex];

      lbImg.src = card.dataset.img || '';
      lbImg.alt = card.dataset.title || 'Celebration Setup';
      lbTitle.textContent = card.dataset.title || 'Decoration Setup';
      lbCat.textContent = card.dataset.categoryLabel || '';
      lbCaption.textContent = card.dataset.caption || '';
      lbCounter.textContent = `${currentIndex + 1} of ${cards.length}`;

      if (lbBookBtn) {
        lbBookBtn.onclick = () => {
          modal.hide();
          prefillBooking(card.dataset.categoryLabel, `Similar to "${card.dataset.title}"`);
        };
      }

      modal.show();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        galleryItems.forEach((item) => {
          const match = activeCategory === 'all' || item.dataset.category === activeCategory;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });

    galleryItems.forEach((item) => {
      const card = item.querySelector('.ch-gallery-card');
      if (!card) return;
      card.addEventListener('click', () => {
        const visibleCards = getVisibleCards();
        const idx = visibleCards.indexOf(card);
        openLightboxAt(idx >= 0 ? idx : 0);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => openLightboxAt(currentIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => openLightboxAt(currentIndex + 1));
    }

    document.addEventListener('keydown', (e) => {
      if (!modalEl.classList.contains('show')) return;
      if (e.key === 'ArrowLeft') openLightboxAt(currentIndex - 1);
      if (e.key === 'ArrowRight') openLightboxAt(currentIndex + 1);
    });
  }

  /* ==========================================================================
     SERVICE "EXPLORE MORE" DETAIL MODAL
     ========================================================================== */
  function initServiceExploreModal() {
    const modalEl = document.getElementById('serviceDetailModal');
    if (!modalEl) return;

    const modal = new bootstrap.Modal(modalEl);
    const titleEl = document.getElementById('serviceModalTitle');
    const descEl = document.getElementById('serviceModalDesc');
    const imgEl = document.getElementById('serviceModalImg');
    const bookBtn = document.getElementById('serviceModalBookBtn');
    const waBtn = document.getElementById('serviceModalWaBtn');

    document.querySelectorAll('.service-explore-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const serviceName = btn.dataset.service || 'Birthday Party Decoration';
        const serviceImg = btn.dataset.img || '';
        const serviceDesc = btn.dataset.desc || '';

        titleEl.textContent = serviceName;
        descEl.textContent = serviceDesc;
        imgEl.src = serviceImg;
        imgEl.alt = serviceName;

        waBtn.href = buildWhatsAppUrl(
          `Hello ${CONFIG.businessName}! I would like to enquire about "${serviceName}". Please share available ideas and details.`
        );

        bookBtn.onclick = () => {
          modal.hide();
          prefillBooking(serviceName, `${serviceName} arrangement`);
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        };

        modal.show();
      });
    });
  }

  /**
   * Helper to pre-fill booking form fields when a user clicks from a service or gallery modal.
   */
  function prefillBooking(celebrationTypeValue, requirementText) {
    const typeSelect = document.getElementById('celebrationType');
    const reqInput = document.getElementById('decorationReq');

    if (typeSelect && celebrationTypeValue) {
      const normalized = celebrationTypeValue.toLowerCase();
      for (const option of typeSelect.options) {
        if (option.value.toLowerCase() === normalized || option.value.toLowerCase().includes(normalized.split(' ')[0])) {
          typeSelect.value = option.value;
          break;
        }
      }
    }

    if (reqInput && requirementText) {
      reqInput.value = requirementText;
    }
  }

  /* ==========================================================================
     CELEBRATION ITEMS — DIRECT WHATSAPP ENQUIRY BUTTONS
     ========================================================================== */
  function initProductWhatsAppButtons() {
    document.querySelectorAll('.product-enquire-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const itemName = btn.dataset.item || 'Celebration Item';
        const msg = `Hello ${CONFIG.businessName}! I would like to enquire about "${itemName}" for an upcoming celebration. Please share availability and options.`;
        window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      });
    });
  }

  /* ==========================================================================
     CONTACT & FLOATING WHATSAPP LINKS
     ========================================================================== */
  function initDirectWhatsAppLinks() {
    const generalMsg = `Hello ${CONFIG.businessName}! I'm planning a celebration and would like to know more about your birthday decorations and celebration items.`;
    const url = buildWhatsAppUrl(generalMsg);

    ['floatingWhatsappBtn', 'contactWhatsappBtn', 'directWhatsappTextLink', 'footerWhatsappLink', 'footerWhatsappIcon'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
  }

  /* ==========================================================================
     CONTACT & BOOKING FORM VALIDATION + WHATSAPP REDIRECT
     ========================================================================== */
  function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const dateInput = document.getElementById('preferredDate');
    const noticeEl = document.getElementById('whatsappRedirectNotice');
    const manualLink = document.getElementById('manualWhatsappLink');
    if (!form) return;

    // Prevent selecting past dates
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      // Custom phone digits check (minimum 10 digits)
      const mobileInput = document.getElementById('mobileNumber');
      if (mobileInput) {
        const digits = mobileInput.value.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 15) {
          mobileInput.setCustomValidity('Please enter a valid 10-digit mobile number.');
        } else {
          mobileInput.setCustomValidity('');
        }
      }

      form.classList.add('was-validated');
      if (!form.checkValidity()) {
        return;
      }

      const fullName = document.getElementById('fullName').value.trim();
      const mobile = document.getElementById('mobileNumber').value.trim();
      const email = document.getElementById('emailAddress').value.trim();
      const celebrationType = document.getElementById('celebrationType').value;
      const preferredDate = document.getElementById('preferredDate').value;
      const requirements = document.getElementById('decorationReq').value.trim();
      const message = document.getElementById('message').value.trim();

      const whatsappMessage = [
        `*New Celebration Enquiry — ${CONFIG.businessName}*`,
        `--------------------------------`,
        `*Name:* ${fullName}`,
        `*Mobile:* ${mobile}`,
        `*Email:* ${email}`,
        `*Celebration Type:* ${celebrationType}`,
        `*Preferred Date:* ${preferredDate}`,
        `*Decoration Requirements:* ${requirements}`,
        message ? `*Additional Message:* ${message}` : null,
        `--------------------------------`,
        `Please help us make this celebration special!`
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = buildWhatsAppUrl(whatsappMessage);

      // Show honest notice with direct fallback link instead of claiming fake submission
      if (manualLink && noticeEl) {
        manualLink.href = waUrl;
        noticeEl.classList.remove('d-none');
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ==========================================================================
     BACK TO TOP BUTTON
     ========================================================================== */
  function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    const toggleVisibility = () => {
      btn.classList.toggle('show', window.scrollY > 420);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
