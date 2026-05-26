/* ===== elf.beauty — main.js ===== */

/* ---------- MOBILE NAV ---------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}
if (mobileClose) {
  mobileClose.addEventListener('click', closeMobileMenu);
}
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('.mobile-menu a').forEach(a => {
  a.addEventListener('click', closeMobileMenu);
});

/* ---------- ACTIVE NAV LINK ---------- */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

/* ---------- SCROLL REVEAL ---------- */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObserver.observe(el));

/* ---------- BACK TO TOP BUTTON ---------- */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backTop.classList.add('visible');
  else backTop.classList.remove('visible');
});
if (backTop) {
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- TOAST NOTIFICATION ---------- */
const toast = document.getElementById('toast');
function showToast(msg) {
  if (!toast) return;
  toast.textContent = '✦ ' + msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ---------- CART COUNTER ---------- */
let cartCount = 0;
const cartCountEl = document.querySelector('.cart-count');
function updateCart() {
  cartCount++;
  if (cartCountEl) cartCountEl.textContent = cartCount;
}

/* ---------- ADD TO CART BUTTONS ---------- */
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', function () {
    const name = this.closest('.product-card')?.querySelector('.product-name')?.textContent || 'Item';
    updateCart();
    showToast(name + ' added to cart!');
    this.textContent = '✓ Added';
    this.style.background = 'var(--teal)';
    setTimeout(() => {
      this.textContent = 'Add to Cart';
      this.style.background = '';
    }, 2000);
  });
});

/* ---------- WISHLIST TOGGLE ---------- */
document.querySelectorAll('.product-wishlist').forEach(btn => {
  btn.addEventListener('click', function () {
    this.classList.toggle('liked');
    this.textContent = this.classList.contains('liked') ? '♥' : '♡';
    if (this.classList.contains('liked')) {
      const name = this.closest('.product-card')?.querySelector('.product-name')?.textContent || 'Item';
      showToast(name + ' saved to wishlist!');
    }
  });
});

/* ---------- LIGHTBOX ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lbCaption = document.getElementById('lb-caption');
const galleryItems = document.querySelectorAll('.gallery-item');
let currentLbIndex = 0;

/* يقرأ الصورة مباشرة من كل gallery-item
   لما تضيف صورك الحقيقية: حط data-product-src على الـ img
   مثال: <img src="images/collection1.svg" data-product-src="images/myproduct1.jpg" />
   إذا ما في data-product-src يستخدم نفس صورة الغاليري */
function getGalleryData() {
  return Array.from(galleryItems).map(item => {
    const img = item.querySelector('.gallery-img');
    if (!img) return { src: '', caption: '' };
    const lightboxSrc = img.getAttribute('data-product-src') || img.getAttribute('src');
    return {
      src:     lightboxSrc,
      caption: img.getAttribute('alt') || ''
    };
  });
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

function openLightbox(index) {
  if (!lightbox) return;
  currentLbIndex = index;
  const galleryData = getGalleryData();
  const data = galleryData[index];
  lightboxImg.src = data.src;
  lightboxImg.alt = data.caption;
  if (lbCaption) lbCaption.textContent = data.caption;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

document.getElementById('lb-next')?.addEventListener('click', () => {
  const total = getGalleryData().length;
  currentLbIndex = (currentLbIndex + 1) % total;
  openLightbox(currentLbIndex);
});
document.getElementById('lb-prev')?.addEventListener('click', () => {
  const total = getGalleryData().length;
  currentLbIndex = (currentLbIndex - 1 + total) % total;
  openLightbox(currentLbIndex);
});

document.addEventListener('keydown', (e) => {
  if (!lightbox?.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') document.getElementById('lb-next')?.click();
  if (e.key === 'ArrowLeft')  document.getElementById('lb-prev')?.click();
});

/* ---------- REAL AUDIO PLAYER ---------- */

const audio = document.getElementById('real-audio');
const playBtn = document.getElementById('audio-play');
const progressBar = document.getElementById('audio-progress-bar');
const timeDisplay = document.getElementById('audio-time');
const progressWrap = document.getElementById('audio-progress-wrap');

if (audio && playBtn) {

  playBtn.addEventListener('click', () => {

    if (audio.paused) {

      audio.play();

      playBtn.innerHTML = `
        <svg viewBox="0 0 24 24">
          <rect x="6" y="5" width="4" height="14"/>
          <rect x="14" y="5" width="4" height="14"/>
        </svg>
      `;

    } else {

      audio.pause();

      playBtn.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      `;
    }
  });

  audio.addEventListener('timeupdate', () => {

    const current = audio.currentTime;
    const duration = audio.duration || 0;

    const percent = (current / duration) * 100;

    if (progressBar) {
      progressBar.style.width = percent + '%';
    }

    if (timeDisplay) {
      timeDisplay.textContent =
        `${formatTime(current)} / ${formatTime(duration)}`;
    }
  });

  progressWrap?.addEventListener('click', (e) => {

    const rect = progressWrap.getBoundingClientRect();

    const clickX = e.clientX - rect.left;

    const width = rect.width;

    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
  });

  audio.addEventListener('ended', () => {

    playBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z"/>
      </svg>
    `;
  });
}

function formatTime(time) {

  if (isNaN(time)) return '0:00';

  const minutes = Math.floor(time / 60);

  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/* ---------- JS FEATURE 2: ACCORDION (FAQ) ---------- */
document.querySelectorAll('.accordion-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item.open').forEach(el => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ---------- JS FEATURE 3: SHOP FILTER ---------- */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      if (filter === 'all' || card.dataset.category.split(' ').includes(filter)) {
        card.style.display = 'block';
        card.style.animation = 'fade-up 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ---------- NEWSLETTER FORM ---------- */
const nlForm = document.getElementById('nl-form');
if (nlForm) {
  nlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thank you for subscribing!');
    nlForm.reset();
  });
}

/* ---------- CONTACT FORM ---------- */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent! We\'ll be in touch soon.');
    contactForm.reset();
  });
}

/* ---------- SALE RIBBON (Disappearing element toggle) ---------- */
const saleRibbon = document.getElementById('sale-ribbon');
if (saleRibbon) {
  // Show it after 2s
  setTimeout(() => {
    saleRibbon.style.display = 'block';
  }, 2000);
  // Hide on click
  saleRibbon.addEventListener('click', () => {
    saleRibbon.style.display = 'none';
  });
}

/* ---------- NAV CART ICON ---------- */
document.querySelector('.nav-cart')?.addEventListener('click', () => {
  showToast(`You have ${cartCount} item${cartCount !== 1 ? 's' : ''} in your cart`);
});
