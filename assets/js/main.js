/* ========================================
   D.E Portfolio - JavaScript
   ======================================== */

// --- Mobile Menu ---
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');

  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.toggle('open');
    nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when clicking a nav link
  const navLinks = nav.querySelectorAll('.nav__link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      btn.classList.remove('open');
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

// --- Header Scroll Effect ---
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  function update() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  });

  // Initial call
  update();
}

// --- Intersection Observer for Animations ---
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements that should animate
  const animateElements = document.querySelectorAll(
    '.section__title, .section__description, .skills-category, .service-card, ' +
    '.skills-list__item, .education-item, .contact-link, .project-card__title, ' +
    '.project-card__description, .project-card__feature, .project-screenshot, ' +
    '.about__content, .about__image-wrapper'
  );

  animateElements.forEach(el => observer.observe(el));
}

// --- Staggered Animation for Featured Skills ---
function initFeaturedSkillsAnimation() {
  const skillItems = document.querySelectorAll('.featured-skills__item');
  const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -100px 0px' };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  skillItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(item);
  });
}

// --- Smooth Scroll for Anchor Links ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

// --- Lightbox for Screenshots ---
function initLightbox() {
  const screenshots = document.querySelectorAll('.project-screenshot img');
  if (!screenshots.length) return;

  // Create lightbox HTML
  const lightboxHTML = `
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image Gallery">
      <button class="lightbox__close" id="lightbox-close" aria-label="Close gallery">&times;</button>
      <button class="lightbox__nav lightbox__nav--prev" id="lightbox-prev" aria-label="Previous image">&#10094;</button>
      <div class="lightbox__image-container">
        <img class="lightbox__image" id="lightbox-image" src="" alt="Screenshot">
      </div>
      <button class="lightbox__nav lightbox__nav--next" id="lightbox-next" aria-label="Next image">&#10095;</button>
      <div class="lightbox__counter" id="lightbox-counter">1 / 4</div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', lightboxHTML);

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  let currentIndex = 0;
  const total = screenshots.length;

  function openLightbox(index) {
    currentIndex = Math.max(0, Math.min(index, total - 1));
    const img = screenshots[currentIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || `Project screenshot ${currentIndex + 1}`;
    lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % total;
    const img = screenshots[currentIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || `Project screenshot ${currentIndex + 1}`;
    lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + total) % total;
    const img = screenshots[currentIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || `Project screenshot ${currentIndex + 1}`;
    lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
  }

  screenshots.forEach((screenshot, index) => {
    screenshot.addEventListener('click', () => openLightbox(index));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNext);
  lightboxPrev.addEventListener('click', showPrev);

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
}

// --- Video Play Button (visual enhancement) ---
function initVideoPlayButtons() {
  const playButtons = document.querySelectorAll('.project-card__play-btn');
  playButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const videoContainer = card.querySelector('.project-card__video');
      if (videoContainer) {
        // The video element could be enhanced here if actual video files were embedded
        // For now, show a gentle pulse effect
        btn.style.transform = 'translate(-50%, -50%) scale(0.95)';
        setTimeout(() => {
          btn.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 200);
      }
    });
  });
}

// --- Contact Link Tracking ---
function initContactLinks() {
  const contactLinks = document.querySelectorAll('.contact-link');
  contactLinks.forEach(link => {
    link.addEventListener('click', () => {
      const href = link.querySelector('[href]').getAttribute('href');
      // The link will open normally; this is just for potential analytics
      console.log('Contact link clicked:', href);
    });
  });
}

// --- Initialize Everything ---
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initScrollAnimations();
  initFeaturedSkillsAnimation();
  initSmoothScroll();
  initLightbox();
  initVideoPlayButtons();
  initContactLinks();
});

// Export for module usage (if needed)
window.DEPortfolio = {
  initMobileMenu,
  initHeaderScroll,
  initScrollAnimations,
  initFeaturedSkillsAnimation,
  initSmoothScroll,
  initLightbox,
  initVideoPlayButtons,
  initContactLinks
};
