/**
 * ============================================================================
 * PIXEL GALLERY - JAVASCRIPT CONTROLLER
 * CodeAlpha Frontend Development Internship - Task 1
 * Technologies: Pure Vanilla JavaScript (ES6+) - Zero External Libraries
 * ============================================================================
 */

'use strict';

/* ----------------------------------------------------------------------------
   1. Curated Image Dataset (16 High-Resolution Categorized Photos)
   ---------------------------------------------------------------------------- */
const galleryData = [
  // --- NATURE (4 Photos) ---
  {
    id: 1,
    title: 'Misty Alpine Lake',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    description: 'Serene reflection of snow-capped mountains upon emerald alpine waters in Yosemite Valley.',
    tags: ['Mountains', 'Lake', 'Yosemite', 'Emerald'],
    author: 'Bailey Zindel'
  },
  {
    id: 2,
    title: 'Emerald Forest Sunbeam',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    description: 'Golden morning sunlight piercing through the dense canopy of a lush temperate rainforest.',
    tags: ['Forest', 'Sunlight', 'Trees', 'Canopy'],
    author: 'Sebastian Unrau'
  },
  {
    id: 3,
    title: 'Aurora Borealis Night',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=600&q=80',
    description: 'Electrifying ribbons of the Northern Lights illuminating the Arctic sky over Norway.',
    tags: ['Aurora', 'Arctic', 'Night Sky', 'Norway'],
    author: 'Vincent Guthrie'
  },
  {
    id: 4,
    title: 'Desert Dune Sunset',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    description: 'Golden sunset casting deep geometric shadows across endless wind-swept sand dunes.',
    tags: ['Desert', 'Dunes', 'Sunset', 'Sahara'],
    author: 'Jeremy Bishop'
  },

  // --- TECHNOLOGY (4 Photos) ---
  {
    id: 5,
    title: 'Quantum Processor Unit',
    category: 'technology',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'Intricate macro view of a high-performance silicon microchip with gold-plated conductive tracks.',
    tags: ['Hardware', 'Chip', 'Microcircuit', 'Cyber'],
    author: 'Alexandre Debiève'
  },
  {
    id: 6,
    title: 'Cyberpunk Neon Workspace',
    category: 'technology',
    url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    description: 'Retro-futuristic gaming station illuminated with vibrant violet and cyan neon backlighting.',
    tags: ['Workspace', 'Neon', 'Gaming', 'Setup'],
    author: 'Lorenzo Herrera'
  },
  {
    id: 7,
    title: 'Data Center Mainframe',
    category: 'technology',
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
    description: 'High-speed cloud computing server racks blinking with real-time network optical telemetry.',
    tags: ['Server', 'Cloud', 'Data Center', 'Network'],
    author: 'Lars Kienle'
  },
  {
    id: 8,
    title: 'AI Neural Network Code',
    category: 'technology',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    description: 'Matrix of encrypted algorithms and machine learning data streams glowing on an OLED monitor.',
    tags: ['Coding', 'Matrix', 'Security', 'Algorithm'],
    author: 'Markus Spiske'
  },

  // --- TRAVEL (4 Photos) ---
  {
    id: 9,
    title: 'Santorini Cliffside Coast',
    category: 'travel',
    url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
    description: 'Iconic whitewashed villas and cobalt blue domes overlooking the Aegean Sea in Greece.',
    tags: ['Santorini', 'Greece', 'Aegean', 'Architecture'],
    author: 'Jonathan Gallegos'
  },
  {
    id: 10,
    title: 'Tokyo Rain & Neon Lights',
    category: 'travel',
    url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
    description: 'Shinjuku crossing illuminated by towering neon billboards and reflective rain-soaked asphalt.',
    tags: ['Tokyo', 'Japan', 'Neon', 'Street'],
    author: 'Pawel Nolbert'
  },
  {
    id: 11,
    title: 'Venice Grand Canal Gondola',
    category: 'travel',
    url: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=600&q=80',
    description: 'Classic wooden gondola moored along historical Venetian palazzos at twilight.',
    tags: ['Venice', 'Italy', 'Canal', 'Gondola'],
    author: 'Damiano Lingaur'
  },
  {
    id: 12,
    title: 'Hot Air Balloons of Cappadocia',
    category: 'travel',
    url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=600&q=80',
    description: 'Hundreds of colorful hot air balloons rising over the fairy chimney rock valleys at dawn.',
    tags: ['Cappadocia', 'Turkey', 'Balloons', 'Sunrise'],
    author: 'Daniil Silantev'
  },

  // --- ANIMALS (4 Photos) ---
  {
    id: 13,
    title: 'Majestic Siberian Tiger',
    category: 'animals',
    url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=600&q=80',
    description: 'Fierce gaze of an apex predator stalking quietly through autumn brush.',
    tags: ['Tiger', 'Wildlife', 'Predator', 'Safari'],
    author: 'Frida Lannerström'
  },
  {
    id: 14,
    title: 'Arctic Snowy Owl',
    category: 'animals',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    description: 'Piercing golden-yellow eyes of a majestic snowy owl perched in sub-zero tundras.',
    tags: ['Owl', 'Bird', 'Arctic', 'Eyes'],
    author: 'Ray Hennessy'
  },
  {
    id: 15,
    title: 'Red Fox in Snowfall',
    category: 'animals',
    url: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=600&q=80',
    description: 'Vibrant orange coat of a wild red fox standing contrast against fresh powdered winter snow.',
    tags: ['Fox', 'Snow', 'Wildlife', 'Winter'],
    author: 'Ray Hennessy'
  },
  {
    id: 16,
    title: 'African Elephant Gathering',
    category: 'animals',
    url: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1800&q=85',
    thumb: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80',
    description: 'Gentle giants navigating the sun-drenched savannah plains of the Serengeti national park.',
    tags: ['Elephant', 'Africa', 'Savannah', 'Serengeti'],
    author: 'Alistair Dent'
  }
];

/* Fallback SVG Data URL in case of network disconnect */
const fallbackImageSvg = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="%231e293b"><rect width="800" height="600" fill="%230f172a"/><path d="M400 240l80 120H320l80-120z" fill="%236366f1"/><circle cx="340" cy="220" r="30" fill="%2306b6d4"/><text x="400" y="420" font-family="sans-serif" font-size="24" fill="%2394a3b8" text-anchor="middle">Pixel Gallery High-Res Image</text></svg>';

/* ----------------------------------------------------------------------------
   2. State Management
   ---------------------------------------------------------------------------- */
const state = {
  currentCategory: 'all',
  searchQuery: '',
  showFavoritesOnly: false,
  likedIds: new Set(JSON.parse(localStorage.getItem('pixel_gallery_likes') || '[]')),
  currentLightboxIndex: 0,
  filteredList: [...galleryData],
  isGridViewWide: false,
  touchStartX: 0,
  touchEndX: 0
};

/* ----------------------------------------------------------------------------
   3. DOM Elements Cache
   ---------------------------------------------------------------------------- */
const elements = {
  preloader: document.getElementById('preloader'),
  siteHeader: document.getElementById('siteHeader'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  favoritesFilterBtn: document.getElementById('favoritesFilterBtn'),
  favoritesCount: document.getElementById('favoritesCount'),
  totalImagesStat: document.getElementById('totalImagesStat'),
  filterButtons: document.querySelectorAll('.filter-btn'),
  resultsCount: document.getElementById('resultsCount'),
  gridDenseBtn: document.getElementById('gridDenseBtn'),
  gridWideBtn: document.getElementById('gridWideBtn'),
  galleryGrid: document.getElementById('galleryGrid'),
  emptyState: document.getElementById('emptyState'),
  emptyMessage: document.getElementById('emptyMessage'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),
  scrollTopBtn: document.getElementById('scrollTopBtn'),
  scrollProgressCircle: document.getElementById('scrollProgressCircle'),

  // Lightbox elements
  lightboxModal: document.getElementById('lightboxModal'),
  lightboxBackdrop: document.getElementById('lightboxBackdrop'),
  lightboxCounter: document.getElementById('lightboxCounter'),
  lightboxTitle: document.getElementById('lightboxTitle'),
  lightboxCategory: document.getElementById('lightboxCategory'),
  lightboxImage: document.getElementById('lightboxImage'),
  lightboxDesc: document.getElementById('lightboxDesc'),
  lightboxTags: document.getElementById('lightboxTags'),
  lightboxThumbs: document.getElementById('lightboxThumbs'),
  lbSpinner: document.getElementById('lbSpinner'),
  lbCloseBtn: document.getElementById('lbCloseBtn'),
  lbPrevBtn: document.getElementById('lbPrevBtn'),
  lbNextBtn: document.getElementById('lbNextBtn'),
  lbFavoriteBtn: document.getElementById('lbFavoriteBtn'),
  lbDownloadBtn: document.getElementById('lbDownloadBtn'),
  lbFullscreenBtn: document.getElementById('lbFullscreenBtn'),

  // Badge counters
  badgeAll: document.getElementById('badgeAll'),
  badgeNature: document.getElementById('badgeNature'),
  badgeTechnology: document.getElementById('badgeTechnology'),
  badgeTravel: document.getElementById('badgeTravel'),
  badgeAnimals: document.getElementById('badgeAnimals')
};

/* ----------------------------------------------------------------------------
   4. Application Initialization
   ---------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCategoryBadges();
  updateFavoritesUI();
  applyFilters();
  setupEventListeners();
  initPreloader();
});

/* ----------------------------------------------------------------------------
   5. Preloader Logic
   ---------------------------------------------------------------------------- */
function initPreloader() {
  const dismiss = () => {
    if (elements.preloader) {
      elements.preloader.classList.add('fade-out');
      setTimeout(() => {
        elements.preloader.style.display = 'none';
      }, 600);
    }
  };

  // Dismiss either when all window resources load, or after a maximum 1.2s timeout
  window.addEventListener('load', dismiss);
  setTimeout(dismiss, 1200);
}

/* ----------------------------------------------------------------------------
   6. Theme (Dark / Light) Management
   ---------------------------------------------------------------------------- */
function initTheme() {
  const savedTheme = localStorage.getItem('pixel_gallery_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'dark'); // Default to sleek dark

  document.documentElement.setAttribute('data-theme', initialTheme);

  elements.themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('pixel_gallery_theme', newTheme);
  });
}

/* ----------------------------------------------------------------------------
   7. Badge Counters Calculation
   ---------------------------------------------------------------------------- */
function updateCategoryBadges() {
  const counts = {
    all: galleryData.length,
    nature: galleryData.filter(i => i.category === 'nature').length,
    technology: galleryData.filter(i => i.category === 'technology').length,
    travel: galleryData.filter(i => i.category === 'travel').length,
    animals: galleryData.filter(i => i.category === 'animals').length
  };

  if (elements.badgeAll) elements.badgeAll.textContent = counts.all;
  if (elements.badgeNature) elements.badgeNature.textContent = counts.nature;
  if (elements.badgeTechnology) elements.badgeTechnology.textContent = counts.technology;
  if (elements.badgeTravel) elements.badgeTravel.textContent = counts.travel;
  if (elements.badgeAnimals) elements.badgeAnimals.textContent = counts.animals;
  if (elements.totalImagesStat) elements.totalImagesStat.textContent = counts.all;
}

/* ----------------------------------------------------------------------------
   8. Favorites / Likes System
   ---------------------------------------------------------------------------- */
function toggleLike(photoId, event) {
  if (event) event.stopPropagation();

  if (state.likedIds.has(photoId)) {
    state.likedIds.delete(photoId);
  } else {
    state.likedIds.add(photoId);
  }

  localStorage.setItem('pixel_gallery_likes', JSON.stringify([...state.likedIds]));
  updateFavoritesUI();

  // If currently filtering by favorites, re-run filter
  if (state.showFavoritesOnly) {
    applyFilters();
  } else {
    // Update individual card and lightbox buttons without re-rendering everything
    updateCardLikeState(photoId);
    updateLightboxLikeState();
  }
}

function updateFavoritesUI() {
  const count = state.likedIds.size;
  if (elements.favoritesCount) {
    elements.favoritesCount.textContent = count;
  }
  if (elements.favoritesFilterBtn) {
    if (state.showFavoritesOnly) {
      elements.favoritesFilterBtn.classList.add('active');
    } else {
      elements.favoritesFilterBtn.classList.remove('active');
    }
  }
}

function updateCardLikeState(photoId) {
  const card = document.querySelector(`.gallery-card[data-id="${photoId}"]`);
  if (!card) return;
  const favBtn = card.querySelector('.favorite-btn');
  if (favBtn) {
    if (state.likedIds.has(photoId)) {
      favBtn.classList.add('liked');
      favBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      favBtn.setAttribute('title', 'Unlike photo');
    } else {
      favBtn.classList.remove('liked');
      favBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
      favBtn.setAttribute('title', 'Like photo');
    }
  }
}

function updateLightboxLikeState() {
  if (!elements.lightboxModal.classList.contains('active')) return;
  const currentPhoto = state.filteredList[state.currentLightboxIndex];
  if (!currentPhoto) return;

  const isLiked = state.likedIds.has(currentPhoto.id);
  if (isLiked) {
    elements.lbFavoriteBtn.classList.add('liked');
    elements.lbFavoriteBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    elements.lbFavoriteBtn.setAttribute('title', 'Unlike photo');
  } else {
    elements.lbFavoriteBtn.classList.remove('liked');
    elements.lbFavoriteBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    elements.lbFavoriteBtn.setAttribute('title', 'Like photo');
  }
}

/* ----------------------------------------------------------------------------
   9. Filtering & Search Engine
   ---------------------------------------------------------------------------- */
function applyFilters() {
  const query = state.searchQuery.trim().toLowerCase();

  state.filteredList = galleryData.filter(item => {
    // 1. Category check
    const matchesCategory = state.currentCategory === 'all' || item.category === state.currentCategory;

    // 2. Favorites check
    const matchesFavorites = !state.showFavoritesOnly || state.likedIds.has(item.id);

    // 3. Search text query check (title, tags, category, author)
    let matchesSearch = true;
    if (query !== '') {
      const titleMatch = item.title.toLowerCase().includes(query);
      const catMatch = item.category.toLowerCase().includes(query);
      const descMatch = item.description.toLowerCase().includes(query);
      const tagMatch = item.tags.some(tag => tag.toLowerCase().includes(query));
      const authorMatch = item.author.toLowerCase().includes(query);
      matchesSearch = titleMatch || catMatch || descMatch || tagMatch || authorMatch;
    }

    return matchesCategory && matchesFavorites && matchesSearch;
  });

  renderGalleryGrid();
  updateResultsCount();
}

function updateResultsCount() {
  const total = state.filteredList.length;
  if (elements.resultsCount) {
    if (state.showFavoritesOnly) {
      elements.resultsCount.textContent = `Showing ${total} liked photo${total === 1 ? '' : 's'}`;
    } else if (state.searchQuery.trim()) {
      elements.resultsCount.textContent = `Found ${total} photo${total === 1 ? '' : 's'} for "${state.searchQuery}"`;
    } else {
      elements.resultsCount.textContent = `Showing ${total} photo${total === 1 ? '' : 's'}`;
    }
  }
}

/* ----------------------------------------------------------------------------
   10. Gallery Grid Rendering
   ---------------------------------------------------------------------------- */
function renderGalleryGrid() {
  elements.galleryGrid.innerHTML = '';

  if (state.filteredList.length === 0) {
    elements.emptyState.style.display = 'block';
    if (state.showFavoritesOnly) {
      elements.emptyMessage.textContent = "You haven't added any favorite photos yet. Click the heart icon on any photo to save it here!";
    } else if (state.searchQuery) {
      elements.emptyMessage.textContent = `No images found matching "${state.searchQuery}". Try a different keyword or reset filters.`;
    } else {
      elements.emptyMessage.textContent = "No images found in this category.";
    }
    return;
  }

  elements.emptyState.style.display = 'none';

  const fragment = document.createDocumentFragment();

  state.filteredList.forEach((item, index) => {
    const isLiked = state.likedIds.has(item.id);
    const card = document.createElement('article');
    card.className = 'gallery-card';
    card.setAttribute('data-id', item.id);
    card.setAttribute('data-index', index);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View ${item.title}`);
    card.style.animationDelay = `${(index % 8) * 0.06}s`;

    // Category icon mapping
    const catIcons = {
      nature: 'fa-mountain-sun',
      technology: 'fa-microchip',
      travel: 'fa-plane-departure',
      animals: 'fa-paw'
    };

    const iconClass = catIcons[item.category] || 'fa-image';

    card.innerHTML = `
      <div class="card-image-wrap">
        <span class="card-badge ${item.category}">
          <i class="fa-solid ${iconClass}"></i> ${item.category}
        </span>
        
        <div class="card-quick-actions">
          <button class="card-action-btn favorite-btn ${isLiked ? 'liked' : ''}" 
                  title="${isLiked ? 'Unlike photo' : 'Like photo'}" 
                  aria-label="Like photo">
            <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>

        <img 
          src="${item.thumb}" 
          alt="${item.title}" 
          class="card-img" 
          loading="lazy"
          onerror="this.onerror=null; this.src='${fallbackImageSvg}';"
        >

        <div class="card-overlay">
          <div class="card-details">
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.description}</p>
            <div class="card-footer-bar">
              <div class="card-tags">
                ${item.tags.slice(0, 2).map(tag => `<span class="card-tag">#${tag}</span>`).join('')}
              </div>
              <span class="view-photo-cta">
                Inspect <i class="fa-solid fa-arrow-right"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Open lightbox when clicking the card
    card.addEventListener('click', (e) => {
      // Ignore if clicking like button inside card
      if (e.target.closest('.favorite-btn')) {
        toggleLike(item.id, e);
        return;
      }
      openLightbox(index);
    });

    // Keyboard accessibility for card activation
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });

    fragment.appendChild(card);
  });

  elements.galleryGrid.appendChild(fragment);
}

/* ----------------------------------------------------------------------------
   11. Lightbox Controller
   ---------------------------------------------------------------------------- */
function openLightbox(index) {
  if (index < 0 || index >= state.filteredList.length) return;
  state.currentLightboxIndex = index;
  
  elements.lightboxModal.classList.add('active');
  elements.lightboxModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling

  renderLightboxThumbs();
  updateLightboxContent();
}

function closeLightbox() {
  elements.lightboxModal.classList.remove('active');
  elements.lightboxModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function nextLightboxImage() {
  if (state.filteredList.length === 0) return;
  // Loop from last to first
  state.currentLightboxIndex = (state.currentLightboxIndex + 1) % state.filteredList.length;
  updateLightboxContent();
}

function prevLightboxImage() {
  if (state.filteredList.length === 0) return;
  // Loop from first to last
  state.currentLightboxIndex = (state.currentLightboxIndex - 1 + state.filteredList.length) % state.filteredList.length;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = state.filteredList[state.currentLightboxIndex];
  if (!item) return;

  // Update counter
  const currentIndexFormatted = String(state.currentLightboxIndex + 1).padStart(2, '0');
  const totalFormatted = String(state.filteredList.length).padStart(2, '0');
  elements.lightboxCounter.textContent = `${currentIndexFormatted} / ${totalFormatted}`;

  // Update Title, Category, Description, Tags
  elements.lightboxTitle.textContent = item.title;
  elements.lightboxCategory.textContent = item.category;
  elements.lightboxDesc.textContent = item.description;

  elements.lightboxTags.innerHTML = item.tags.map(t => `<span class="lb-tag">#${t}</span>`).join('');

  // Show spinner while loading high-res photo
  elements.lbSpinner.classList.add('active');
  elements.lightboxImage.style.opacity = '0';
  elements.lightboxImage.classList.remove('fade-in');

  const tempImg = new Image();
  tempImg.src = item.url;

  tempImg.onload = () => {
    elements.lightboxImage.src = item.url;
    elements.lightboxImage.alt = item.title;
    elements.lbSpinner.classList.remove('active');
    elements.lightboxImage.style.opacity = '1';
    elements.lightboxImage.classList.add('fade-in');
  };

  tempImg.onerror = () => {
    // Fallback if image link fails
    elements.lightboxImage.src = item.thumb || fallbackImageSvg;
    elements.lightboxImage.alt = item.title;
    elements.lbSpinner.classList.remove('active');
    elements.lightboxImage.style.opacity = '1';
  };

  // Update Like state in modal
  updateLightboxLikeState();

  // Update active thumbnail
  updateActiveThumbnail();
}

function renderLightboxThumbs() {
  elements.lightboxThumbs.innerHTML = '';
  const fragment = document.createDocumentFragment();

  state.filteredList.forEach((item, idx) => {
    const thumb = document.createElement('div');
    thumb.className = `lb-thumb ${idx === state.currentLightboxIndex ? 'active' : ''}`;
    thumb.setAttribute('data-thumb-index', idx);
    thumb.innerHTML = `
      <img src="${item.thumb}" alt="${item.title}" onerror="this.src='${fallbackImageSvg}';">
    `;

    thumb.addEventListener('click', () => {
      state.currentLightboxIndex = idx;
      updateLightboxContent();
    });

    fragment.appendChild(thumb);
  });

  elements.lightboxThumbs.appendChild(fragment);
}

function updateActiveThumbnail() {
  const thumbs = elements.lightboxThumbs.querySelectorAll('.lb-thumb');
  thumbs.forEach((thumb, idx) => {
    if (idx === state.currentLightboxIndex) {
      thumb.classList.add('active');
      thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      thumb.classList.remove('active');
    }
  });
}

function triggerDownloadCurrentPhoto() {
  const item = state.filteredList[state.currentLightboxIndex];
  if (!item) return;

  // Create a clean download link
  const link = document.createElement('a');
  link.href = item.url;
  link.download = `pixel-gallery-${item.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function toggleLightboxFullscreen() {
  const elem = elements.lightboxModal;
  if (!document.fullscreenElement) {
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

/* ----------------------------------------------------------------------------
   12. Event Listeners Setup
   ---------------------------------------------------------------------------- */
function setupEventListeners() {
  
  // Category Filter Buttons
  elements.filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      elements.filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      state.currentCategory = btn.getAttribute('data-filter');
      state.showFavoritesOnly = false;
      elements.favoritesFilterBtn.classList.remove('active');
      applyFilters();
    });
  });

  // Search Input (Real-time live search)
  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (state.searchQuery.length > 0) {
      elements.clearSearchBtn.classList.add('active');
    } else {
      elements.clearSearchBtn.classList.remove('active');
    }
    applyFilters();
  });

  // Clear Search Button
  elements.clearSearchBtn.addEventListener('click', () => {
    elements.searchInput.value = '';
    state.searchQuery = '';
    elements.clearSearchBtn.classList.remove('active');
    elements.searchInput.focus();
    applyFilters();
  });

  // Favorites Filter Button
  elements.favoritesFilterBtn.addEventListener('click', () => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    if (state.showFavoritesOnly) {
      // Deactivate specific category pill visual focus
      elements.filterButtons.forEach(b => b.classList.remove('active'));
    } else {
      // Restore active category pill
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${state.currentCategory}"]`);
      if (targetBtn) targetBtn.classList.add('active');
    }
    elements.favoritesFilterBtn.classList.toggle('active', state.showFavoritesOnly);
    applyFilters();
  });

  // Reset Filters Button in Empty State
  elements.resetFilterBtn.addEventListener('click', () => {
    state.currentCategory = 'all';
    state.searchQuery = '';
    state.showFavoritesOnly = false;
    elements.searchInput.value = '';
    elements.clearSearchBtn.classList.remove('active');
    elements.favoritesFilterBtn.classList.remove('active');

    elements.filterButtons.forEach(b => {
      if (b.getAttribute('data-filter') === 'all') {
        b.classList.add('active');
        b.setAttribute('aria-selected', 'true');
      } else {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      }
    });

    applyFilters();
  });

  // View Options (Dense vs Wide)
  elements.gridDenseBtn.addEventListener('click', () => {
    elements.gridDenseBtn.classList.add('active');
    elements.gridWideBtn.classList.remove('active');
    elements.galleryGrid.classList.remove('wide-view');
  });

  elements.gridWideBtn.addEventListener('click', () => {
    elements.gridWideBtn.classList.add('active');
    elements.gridDenseBtn.classList.remove('active');
    elements.galleryGrid.classList.add('wide-view');
  });

  // Lightbox Modal Controls
  elements.lbCloseBtn.addEventListener('click', closeLightbox);
  elements.lightboxBackdrop.addEventListener('click', closeLightbox);
  elements.lbNextBtn.addEventListener('click', nextLightboxImage);
  elements.lbPrevBtn.addEventListener('click', prevLightboxImage);

  elements.lbFavoriteBtn.addEventListener('click', () => {
    const item = state.filteredList[state.currentLightboxIndex];
    if (item) toggleLike(item.id);
  });

  elements.lbDownloadBtn.addEventListener('click', triggerDownloadCurrentPhoto);
  elements.lbFullscreenBtn.addEventListener('click', toggleLightboxFullscreen);

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (!elements.lightboxModal.classList.contains('active')) {
      // If pressing '/' jump to search bar
      if (e.key === '/' && document.activeElement !== elements.searchInput) {
        e.preventDefault();
        elements.searchInput.focus();
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
      case 'l':
      case 'L':
        if (e.key === 'ArrowRight') nextLightboxImage();
        break;
      case 'ArrowLeft':
      case 'j':
      case 'J':
        if (e.key === 'ArrowLeft') prevLightboxImage();
        break;
      case 'f':
      case 'F':
        toggleLightboxFullscreen();
        break;
    }
  });

  // Touch Swipe Gestures for Mobile Lightbox Navigation
  elements.lightboxModal.addEventListener('touchstart', (e) => {
    state.touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  elements.lightboxModal.addEventListener('touchend', (e) => {
    state.touchEndX = e.changedTouches[0].screenX;
    handleTouchSwipe();
  }, { passive: true });

  // Scroll To Top Button & Progress Ring
  window.addEventListener('scroll', handleScrollEvents, { passive: true });
  elements.scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function handleTouchSwipe() {
  const threshold = 50; // min swipe distance in px
  const diff = state.touchEndX - state.touchStartX;

  if (Math.abs(diff) > threshold) {
    if (diff > 0) {
      // Swiped right -> Previous Image
      prevLightboxImage();
    } else {
      // Swiped left -> Next Image
      nextLightboxImage();
    }
  }
}

/* ----------------------------------------------------------------------------
   13. Scroll Events & Circular Progress
   ---------------------------------------------------------------------------- */
function handleScrollEvents() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  // Header sticky shadow
  if (scrollY > 20) {
    elements.siteHeader.classList.add('scrolled');
  } else {
    elements.siteHeader.classList.remove('scrolled');
  }

  // Scroll to Top visibility
  if (scrollY > 300) {
    elements.scrollTopBtn.classList.add('visible');
  } else {
    elements.scrollTopBtn.classList.remove('visible');
  }

  // Circular Scroll Progress calculation
  if (docHeight > 0 && elements.scrollProgressCircle) {
    const scrollPercentage = Math.min(scrollY / docHeight, 1);
    const circumference = 2 * Math.PI * 20; // r=20 -> ~125.66
    const offset = circumference - (scrollPercentage * circumference);
    elements.scrollProgressCircle.style.strokeDashoffset = offset;
  }
}
