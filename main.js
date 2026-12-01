// =============================================
// DEDONIC GADGETS — MAIN JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  updateCartCount();
  initScrollAnimations();
  initFeaturedProducts();
  initFilterTabs();
  initBackToTop();
  initCounterAnimation();
});

// ---- PRELOADER ----
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => preloader.remove(), 600);
    }, 1000);
  });
}

// ---- NAVBAR ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

function toggleMenu() {
  const links  = document.getElementById('navLinks');
  const burger = document.getElementById('hamburger');
  if (!links || !burger) return;
  links.classList.toggle('open');
  burger.classList.toggle('active');
}

function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  overlay.classList.toggle('active');
  if (overlay.classList.contains('active')) {
    setTimeout(() => document.getElementById('searchInput')?.focus(), 100);
  }
}

// ---- FEATURED PRODUCTS (HOME PAGE ONLY) ----
function initFeaturedProducts() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  // Show first 8 products by default
  const featured = PRODUCTS.slice(0, 8);
  grid.innerHTML = featured.map(buildProductCard).join('');
  animateCards(grid);
}

// ---- FILTER TABS (HOME PAGE) ----
function initFilterTabs() {
  const tabs = document.querySelectorAll('.filter-tab');
  const grid = document.getElementById('featuredGrid');
  if (!tabs.length || !grid) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      const filtered = filter === 'all'
        ? PRODUCTS.slice(0, 8)
        : PRODUCTS.filter(p => p.category === filter).slice(0, 8);

      grid.style.opacity = '0';
      setTimeout(() => {
        grid.innerHTML = filtered.map(buildProductCard).join('');
        grid.style.opacity = '1';
        animateCards(grid);
      }, 180);
    });
  });
}

function animateCards(grid) {
  const cards = grid.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 70);
  });
}

// ---- SCROLL ANIMATIONS ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(
    '.category-card, .why-card, .team-card, .mv-card, .contact-info-card, .faq-item, .testimonial-card, .showcase-item'
  ).forEach(el => {
    el.classList.add('fade-in-on-scroll');
    observer.observe(el);
  });
}

// ---- COUNTER ANIMATION (ABOUT PAGE) ----
function initCounterAnimation() {
  const statsSection = document.querySelector('.about-stats-section');
  if (!statsSection) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-num[data-count]').forEach(el => {
          const target = parseInt(el.dataset.count);
          if (!target) return;
          let count = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            count = Math.min(count + step, target);
            el.textContent = count.toLocaleString();
            if (count >= target) clearInterval(timer);
          }, 25);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

// ---- BACK TO TOP ----
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- TESTIMONIALS SCROLL ----
function scrollTestimonials(dir) {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;
  track.scrollBy({ left: dir * 320, behavior: 'smooth' });
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
  btn.style.background = '#22C55E';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
}
