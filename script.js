document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. HERO FADE SLIDER (5000ms autoplay, arrows, dots, swipe)
     ======================================================================== */
  const slider = document.getElementById('heroSlider');
  const slides = Array.from(slider.querySelectorAll('.bnslider-slide'));
  const dots = Array.from(document.querySelectorAll('#heroDots li'));
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const autoplaySpeed = Number(slider.dataset.speed) || 5000;

  let currentIndex = 0;
  let autoplayTimer = null;

  function goToSlide(index) {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === currentIndex) return;

    slides[currentIndex].classList.remove('is-active');
    dots[currentIndex].classList.remove('slick-active');

    currentIndex = nextIndex;

    slides[currentIndex].classList.add('is-active');
    dots[currentIndex].classList.add('slick-active');
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, autoplaySpeed);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  prevBtn.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
    startAutoplay();
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
    startAutoplay();
  });

  dots.forEach((dotItem, idx) => {
    dotItem.querySelector('button').addEventListener('click', () => {
      goToSlide(idx);
      startAutoplay();
    });
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 45) {
      goToSlide(delta < 0 ? currentIndex + 1 : currentIndex - 1);
      startAutoplay();
    }
  }, { passive: true });

  startAutoplay();

  /* ========================================================================
     2. STICKY HEADER ON SCROLL
     ======================================================================== */
  const stickyHeader = document.getElementById('stickyHeader');
  window.addEventListener('scroll', () => {
    const shouldStick = window.scrollY > 180;
    document.body.classList.toggle('has-sticky', shouldStick);
    stickyHeader.setAttribute('aria-hidden', String(!shouldStick));
  }, { passive: true });

  /* ========================================================================
     3. CURRENCY DROPDOWN
     ======================================================================== */
  const currencyWrap = document.querySelector('.hdr-currency');
  const currencyToggle = document.getElementById('currencyToggle');
  const currencyLabel = document.getElementById('currencyLabel');
  const cartTotalLabel = document.getElementById('cartTotalLabel');

  currencyToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = currencyWrap.classList.toggle('is-open');
    currencyToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('#currencyDropdown button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#currencyDropdown button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currencyLabel.textContent = btn.dataset.label;
      cartTotalLabel.textContent = `${btn.dataset.currency} 0`;
      currencyWrap.classList.remove('is-open');
      currencyToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', () => {
    currencyWrap.classList.remove('is-open');
    currencyToggle.setAttribute('aria-expanded', 'false');
  });

  /* ========================================================================
     4. SEARCH OVERLAY, DRAWERS & MODALS
     ======================================================================== */
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = searchOverlay.querySelector('.search-input');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const cartDrawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const infoModal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  function closeAllOverlays() {
    searchOverlay.classList.remove('is-open');
    mobileDrawer.classList.remove('is-open');
    cartDrawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    infoModal.classList.remove('is-open');
  }

  document.querySelectorAll('#searchToggle, .js-search-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllOverlays();
      searchOverlay.classList.add('is-open');
      setTimeout(() => searchInput.focus(), 120);
    });
  });
  document.getElementById('searchClose').addEventListener('click', closeAllOverlays);

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    closeAllOverlays();
    mobileDrawer.classList.add('is-open');
    backdrop.classList.add('is-open');
  });
  document.getElementById('mobileMenuClose').addEventListener('click', closeAllOverlays);

  document.querySelectorAll('#cartToggle, .js-cart-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllOverlays();
      cartDrawer.classList.add('is-open');
      backdrop.classList.add('is-open');
    });
  });
  document.getElementById('cartClose').addEventListener('click', closeAllOverlays);
  document.getElementById('cartExploreBtn').addEventListener('click', closeAllOverlays);
  backdrop.addEventListener('click', closeAllOverlays);

  const modalCopy = {
    newsletterModal: {
      title: 'The Build My Bike VIP List',
      desc: 'Subscribe for custom build drops, e-bike launches, and exclusive member offers.'
    },
    registerModal: {
      title: 'Register Your Bike',
      desc: 'Enter your email to register your Build My Bike serial number for warranty coverage.'
    },
    accountModal: {
      title: 'My Account',
      desc: 'Sign in or create an account to track your custom bike orders and saved builds.'
    }
  };

  document.querySelectorAll('.js-open-modal').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      closeAllOverlays();
      const key = trigger.dataset.modal;
      if (modalCopy[key]) {
        modalTitle.textContent = modalCopy[key].title;
        modalDesc.textContent = modalCopy[key].desc;
      }
      infoModal.classList.add('is-open');
    });
  });

  document.getElementById('modalClose').addEventListener('click', closeAllOverlays);
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) closeAllOverlays();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });
});
