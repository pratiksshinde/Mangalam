const galleryImages = [
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
  'https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?w=900&q=80',
  'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=900&q=80',
  'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=900&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
];

let activeIndex = 0;

const mainImg  = document.getElementById('mainImg');
const thumbsEl = document.getElementById('thumbs');

function goToSlide(index) {
  activeIndex = (index + galleryImages.length) % galleryImages.length;
  mainImg.style.opacity = '0';
  setTimeout(() => {
    mainImg.src = galleryImages[activeIndex];
    mainImg.style.opacity = '1';
  }, 250);
  document.querySelectorAll('.thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === activeIndex);
  });
}

galleryImages.forEach((src, i) => {
  const thumb = document.createElement('div');
  thumb.className = 'thumb' + (i === 0 ? ' active' : '');
  thumb.innerHTML = `<img src="${src}" alt="Product view ${i + 1}" loading="lazy" />`;
  thumb.addEventListener('click', () => goToSlide(i));
  thumbsEl.appendChild(thumb);
});

document.getElementById('prevBtn').addEventListener('click', () => goToSlide(activeIndex - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(activeIndex + 1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft')  goToSlide(activeIndex - 1);
  if (e.key === 'ArrowRight') goToSlide(activeIndex + 1);
});

const partnerNames = ['EUROFLEX', 'TechPipe', 'AquaFlow', 'BuildCore', 'InfraMax', 'PolyTech'];
const logosTrack   = document.getElementById('logosTrack');

[...partnerNames, ...partnerNames].forEach((name) => {
  const item = document.createElement('div');
  item.className = 'logo-item';
  item.innerHTML = `
    <svg viewBox="0 0 170 42" xmlns="http://www.w3.org/2000/svg">
      <text x="4" y="30" font-family="Inter, sans-serif" font-size="23" font-weight="800" fill="#1a2b5e">${name.slice(0, 4)}<tspan font-weight="400">${name.slice(4)}</tspan></text>
      <text x="4" y="41" font-family="Inter, sans-serif" font-size="9" font-weight="500" letter-spacing="2" fill="#6b7280">WE CREATE SOLUTIONS</text>
    </svg>`;
  logosTrack.appendChild(item);
});

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
  });
});

const appsTrack = document.getElementById('appsTrack');
let appsOffset  = 0;

function getAppsCardWidth() {
  return appsTrack.querySelector('.app-card').offsetWidth + 20;
}

function getAppsMaxOffset() {
  return appsTrack.scrollWidth - appsTrack.parentElement.offsetWidth;
}

document.getElementById('appsnext').addEventListener('click', () => {
  appsOffset = Math.min(appsOffset + getAppsCardWidth(), getAppsMaxOffset());
  appsTrack.style.transform = `translateX(-${appsOffset}px)`;
});

document.getElementById('appsprev').addEventListener('click', () => {
  appsOffset = Math.max(appsOffset - getAppsCardWidth(), 0);
  appsTrack.style.transform = `translateX(-${appsOffset}px)`;
});

const procTabs   = document.querySelectorAll('.proc-tab');
const procPanels = document.querySelectorAll('.proc-panel');

const procImages = [
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  'https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?w=600&q=80',
  'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&q=80',
  'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
];

const panelImgIndex = Array(procPanels.length).fill(0);

function activateTab(index) {
  procTabs.forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
    tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
  procPanels.forEach((panel, i) => {
    panel.classList.toggle('active', i === index);
  });
}

procTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => activateTab(i));
});

procPanels.forEach((panel, panelIdx) => {
  const img  = panel.querySelector('img');
  const prev = panel.querySelector('.proc-img-prev');
  const next = panel.querySelector('.proc-img-next');

  function updatePanelImg() {
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = procImages[panelImgIndex[panelIdx]];
      img.style.opacity = '1';
    }, 200);
  }

  prev && prev.addEventListener('click', () => {
    panelImgIndex[panelIdx] = (panelImgIndex[panelIdx] - 1 + procImages.length) % procImages.length;
    updatePanelImg();
  });

  next && next.addEventListener('click', () => {
    panelImgIndex[panelIdx] = (panelImgIndex[panelIdx] + 1) % procImages.length;
    updatePanelImg();
  });
});

document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('open');
      el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

const catalogueModalOverlay = document.getElementById('catalogueModalOverlay');
const quoteModalOverlay     = document.getElementById('quoteModalOverlay');

function openModal(overlay) {
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(overlay) {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('openCatalogueModal').addEventListener('click', () => openModal(catalogueModalOverlay));
document.getElementById('closeCatalogueModal').addEventListener('click', () => closeModal(catalogueModalOverlay));

document.getElementById('openQuoteModal').addEventListener('click',  () => openModal(quoteModalOverlay));
document.getElementById('openQuoteModal2').addEventListener('click', () => openModal(quoteModalOverlay));
document.getElementById('openQuoteModal3').addEventListener('click', () => openModal(quoteModalOverlay));
document.getElementById('closeQuoteModal').addEventListener('click', () => closeModal(quoteModalOverlay));

catalogueModalOverlay.addEventListener('click', (e) => {
  if (e.target === catalogueModalOverlay) closeModal(catalogueModalOverlay);
});

quoteModalOverlay.addEventListener('click', (e) => {
  if (e.target === quoteModalOverlay) closeModal(quoteModalOverlay);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(catalogueModalOverlay);
    closeModal(quoteModalOverlay);
  }
});

const catalogueEmailInput = document.getElementById('catalogueEmail');
const catalogueSubmitBtn  = document.getElementById('catalogueSubmit');

catalogueEmailInput.addEventListener('input', () => {
  const hasValue = catalogueEmailInput.value.trim().length > 0;
  catalogueSubmitBtn.disabled = !hasValue;
});