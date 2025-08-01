// Agomony - Durga Puja Platform JavaScript

// Sample Data
const sampleData = {
  committees: [
    {
      id: "1",
      name: "বাগবাজার সার্বজনীন",
      slug: "bagbazar-sarbojanin",
      location: "Bagbazar",
      year: "2024",
      tags: ["traditional", "heritage", "cultural"],
      likes: 245,
      images: {
        exterior: [
          "https://pplx-res.cloudinary.com/image/upload/v1753892843/pplx_project_search_images/9b5488f48250428c80fc1f9f4fb63eb2b5d0fc4b.jpg",
          "https://picsum.photos/800/600?random=2"
        ],
        interior: [
          "https://pplx-res.cloudinary.com/image/upload/v1752850588/pplx_project_search_images/b4219ad7a91f7a4aaba7c5545f409be90d40219a.jpg",
          "https://picsum.photos/800/600?random=4"
        ],
        idols: [
          "https://pplx-res.cloudinary.com/image/upload/v1754080745/pplx_project_search_images/ee9c633c2ad73907026dd79218d861cc8525930e.jpg",
          "https://pplx-res.cloudinary.com/image/upload/v1754080744/pplx_project_search_images/a98057bff41c14a21e338dcbbef1d26e333f9e02.jpg"
        ]
      },
      description: "One of Kolkata's oldest and most traditional Durga Puja celebrations"
    },
    {
      id: "2",
      name: "সিমলা পার্ক",
      slug: "simla-park",
      location: "Simla Park",
      year: "2024",
      tags: ["modern", "innovative", "artistic"],
      likes: 189,
      images: {
        exterior: [
          "https://picsum.photos/800/600?random=7",
          "https://picsum.photos/800/600?random=8"
        ],
        interior: [
          "https://picsum.photos/800/600?random=9",
          "https://picsum.photos/800/600?random=10"
        ],
        idols: [
          "https://picsum.photos/800/600?random=11",
          "https://picsum.photos/800/600?random=12"
        ]
      },
      description: "Known for innovative themes and modern artistic interpretations"
    },
    {
      id: "3",
      name: "কেশব চন্দ্র সেন স্ট্রিট",
      slug: "keshab-chandra-sen-street",
      location: "Keshab Chandra Sen Street",
      year: "2024",
      tags: ["eco-friendly", "sustainable", "green"],
      likes: 312,
      images: {
        exterior: [
          "https://picsum.photos/800/600?random=13",
          "https://picsum.photos/800/600?random=14"
        ],
        interior: [
          "https://picsum.photos/800/600?random=15",
          "https://picsum.photos/800/600?random=16"
        ],
        idols: [
          "https://picsum.photos/800/600?random=17",
          "https://picsum.photos/800/600?random=18"
        ]
      },
      description: "Pioneer in eco-friendly Durga Puja celebrations"
    },
    {
      id: "4",
      name: "দক্ষিণেশ্বর রামকৃষ্ণ সংঘ",
      slug: "dakshineswar-ramkrishna-sangha",
      location: "Dakshineswar",
      year: "2024",
      tags: ["spiritual", "peaceful", "traditional"],
      likes: 198,
      images: {
        exterior: [
          "https://picsum.photos/800/600?random=19",
          "https://picsum.photos/800/600?random=20"
        ],
        interior: [
          "https://picsum.photos/800/600?random=21",
          "https://picsum.photos/800/600?random=22"
        ],
        idols: [
          "https://picsum.photos/800/600?random=23",
          "https://picsum.photos/800/600?random=24"
        ]
      },
      description: "Spiritual and serene celebration near the famous Dakshineswar Temple"
    },
    {
      id: "5",
      name: "শোভাবাজার রাজবাড়ি",
      slug: "shobhabazar-rajbari",
      location: "Shobhabazar",
      year: "2024",
      tags: ["royal", "heritage", "aristocratic"],
      likes: 267,
      images: {
        exterior: [
          "https://picsum.photos/800/600?random=25",
          "https://picsum.photos/800/600?random=26"
        ],
        interior: [
          "https://picsum.photos/800/600?random=27",
          "https://picsum.photos/800/600?random=28"
        ],
        idols: [
          "https://picsum.photos/800/600?random=29",
          "https://picsum.photos/800/600?random=30"
        ]
      },
      description: "Royal heritage Durga Puja with aristocratic traditions"
    }
  ],
  users: [
    {
      id: "1",
      name: "Rajesh Kumar",
      email: "rajesh@example.com",
      role: "user",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      likedCommittees: ["1", "3"]
    },
    {
      id: "2",
      name: "Priya Chatterjee",
      email: "priya@example.com",
      role: "committee",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      assignedCommittee: "2"
    },
    {
      id: "3",
      name: "Admin User",
      email: "admin@agomony.com",
      role: "admin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    }
  ]
};

// Global State
let currentUser = null;
let currentPage = 'landing';
let currentCommittee = null;
let currentSlide = 0;
let currentGalleryImages = [];
let currentImageIndex = 0;
let authMode = 'login';
let filteredCommittees = [...sampleData.committees];
let slideInterval = null;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  console.log('App initializing...');
  initializeAuth();
  initializeNavigation();
  initializeHeroSlideshow();
  renderLandingPage();
  setupEventListeners();
  
  // Ensure global functions are available
  setupGlobalFunctions();
});

// Setup global functions to ensure they're accessible from HTML onclick handlers
function setupGlobalFunctions() {
  // Authentication functions
  window.showAuthModal = function(mode = 'login') {
    console.log('showAuthModal called with mode:', mode);
    authMode = mode;
    const modal = document.getElementById('authModal');
    const title = document.getElementById('modalTitle');
    const nameField = document.getElementById('nameField');
    const submitText = document.getElementById('authSubmitText');
    const toggleText = document.getElementById('authToggleText');
    const toggleBtn = document.getElementById('authToggleBtn');
    
    if (mode === 'login') {
      title.textContent = 'Login';
      nameField.classList.add('hidden');
      submitText.textContent = 'Login';
      toggleText.textContent = "Don't have an account?";
      toggleBtn.textContent = 'Sign up';
    } else {
      title.textContent = 'Sign Up';
      nameField.classList.remove('hidden');
      submitText.textContent = 'Sign Up';
      toggleText.textContent = 'Already have an account?';
      toggleBtn.textContent = 'Login';
    }
    
    modal.classList.remove('hidden');
    modal.classList.add('active');
  };

  window.hideAuthModal = function() {
    const modal = document.getElementById('authModal');
    modal.classList.remove('active');
    modal.classList.add('hidden');
    document.getElementById('authForm').reset();
  };

  window.toggleAuthMode = function() {
    authMode = authMode === 'login' ? 'signup' : 'login';
    window.showAuthModal(authMode);
  };

  window.googleAuth = function() {
    // Simulate Google authentication
    const user = {
      id: Date.now().toString(),
      name: 'Google User',
      email: 'user@gmail.com',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      likedCommittees: []
    };
    
    loginUser(user);
  };

  window.logout = function() {
    currentUser = null;
    localStorage.removeItem('agomony_user');
    updateAuthUI();
    window.navigateTo('landing');
    showNotification('Successfully logged out!', 'info');
  };

  // Navigation functions
  window.navigateTo = function(page, data = null, pushState = true) {
    console.log('Navigating to:', page, data);
    
    // Check authentication
    if ((page === 'profile' || page === 'upload' || page === 'admin') && !currentUser) {
      window.showAuthModal('login');
      return;
    }
    
    // Check role permissions
    if (page === 'upload' && currentUser && currentUser.role === 'user') {
      showNotification('Access denied. Committee or Admin role required.', 'error');
      return;
    }
    
    if (page === 'admin' && currentUser && currentUser.role !== 'admin') {
      showNotification('Access denied. Admin role required.', 'error');
      return;
    }
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(page);
    if (targetPage) {
      targetPage.classList.add('active');
      currentPage = page;
      
      // Push state for browser navigation
      if (pushState) {
        history.pushState({ page, data }, '', `#${page}`);
      }
      
      // Render page content
      switch (page) {
        case 'landing':
          renderLandingPage();
          break;
        case 'committee':
          renderCommitteePage(data);
          break;
        case 'profile':
          renderProfilePage();
          break;
        case 'upload':
          renderUploadPage();
          break;
        case 'admin':
          renderAdminPage();
          break;
      }
      
      // Scroll to top
      window.scrollTo(0, 0);
    }
  };

  // Hero slideshow functions
  window.nextSlide = function() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  };

  window.prevSlide = function() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    slides[currentSlide].classList.add('active');
  };

  // Committee functions
  window.toggleLike = function() {
    if (!currentUser) {
      window.showAuthModal('login');
      return;
    }
    
    if (!currentCommittee) return;
    
    const committeeId = currentCommittee.id;
    const isLiked = currentUser.likedCommittees.includes(committeeId);
    
    if (isLiked) {
      // Unlike
      currentUser.likedCommittees = currentUser.likedCommittees.filter(id => id !== committeeId);
      currentCommittee.likes--;
    } else {
      // Like
      currentUser.likedCommittees.push(committeeId);
      currentCommittee.likes++;
    }
    
    // Update storage
    localStorage.setItem('agomony_user', JSON.stringify(currentUser));
    
    // Update UI
    updateLikeButton(committeeId);
    const likeCountEl = document.getElementById('likeCount');
    if (likeCountEl) likeCountEl.textContent = currentCommittee.likes;
    
    showNotification(isLiked ? 'Removed from favorites' : 'Added to favorites', 'success');
  };

  // Lightbox functions
  window.closeLightbox = function() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
      lightbox.classList.remove('active');
      lightbox.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  window.nextImage = function() {
    if (currentGalleryImages.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % currentGalleryImages.length;
    const lightboxImage = document.getElementById('lightboxImage');
    if (lightboxImage) {
      lightboxImage.src = currentGalleryImages[currentImageIndex];
    }
  };

  window.prevImage = function() {
    if (currentGalleryImages.length === 0) return;
    currentImageIndex = currentImageIndex === 0 ? currentGalleryImages.length - 1 : currentImageIndex - 1;
    const lightboxImage = document.getElementById('lightboxImage');
    if (lightboxImage) {
      lightboxImage.src = currentGalleryImages[currentImageIndex];
    }
  };

  // Profile functions
  window.unlikeCommittee = function(committeeId) {
    if (!currentUser) return;
    
    currentUser.likedCommittees = currentUser.likedCommittees.filter(id => id !== committeeId);
    localStorage.setItem('agomony_user', JSON.stringify(currentUser));
    renderLikedCommittees();
    showNotification('Removed from favorites', 'info');
  };

  // Upload functions
  window.removePreviewItem = function(btn) {
    if (btn && btn.parentElement) {
      btn.parentElement.remove();
    }
  };

  window.uploadMedia = function() {
    const preview = document.getElementById('uploadPreview');
    
    if (!preview || preview.children.length === 0) {
      showNotification('Please select images to upload', 'error');
      return;
    }
    
    // Simulate upload process
    showNotification('Uploading media...', 'info');
    
    setTimeout(() => {
      showNotification('Media uploaded successfully!', 'success');
      
      // Clear form
      const descriptionEl = document.getElementById('uploadDescription');
      const tagsEl = document.getElementById('uploadTags');
      if (descriptionEl) descriptionEl.value = '';
      if (tagsEl) tagsEl.value = '';
      if (preview) preview.innerHTML = '';
    }, 2000);
  };

  // Admin functions
  window.updateUserRole = function(userId, newRole) {
    const user = sampleData.users.find(u => u.id === userId);
    if (user) {
      user.role = newRole;
      showNotification(`User role updated to ${newRole}`, 'success');
    }
  };

  window.deleteUser = function(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
      const index = sampleData.users.findIndex(u => u.id === userId);
      if (index !== -1) {
        sampleData.users.splice(index, 1);
        renderUsersTab();
        showNotification('User deleted successfully', 'info');
      }
    }
  };

  window.deleteContent = function(contentUrl) {
    if (confirm('Are you sure you want to delete this content?')) {
      showNotification('Content deleted successfully', 'info');
      renderContentTab();
    }
  };
}

// Authentication Functions
function initializeAuth() {
  const savedUser = localStorage.getItem('agomony_user');
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
      updateAuthUI();
    } catch (e) {
      console.error('Error parsing saved user:', e);
      localStorage.removeItem('agomony_user');
    }
  }
}

function loginUser(user) {
  currentUser = user;
  localStorage.setItem('agomony_user', JSON.stringify(user));
  updateAuthUI();
  window.hideAuthModal();
  showNotification('Successfully logged in!', 'success');
}

function updateAuthUI() {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const userAvatar = document.getElementById('userAvatar');
  const userName = document.getElementById('userName');
  const userRole = document.getElementById('userRole');
  const uploadBtn = document.getElementById('uploadBtn');
  const adminBtn = document.getElementById('adminBtn');
  
  if (currentUser) {
    authButtons.classList.add('hidden');
    userMenu.classList.remove('hidden');
    userAvatar.src = currentUser.avatar;
    userName.textContent = currentUser.name;
    userRole.textContent = currentUser.role.toUpperCase();
    
    // Show role-specific buttons
    if (currentUser.role === 'committee' || currentUser.role === 'admin') {
      uploadBtn.classList.remove('hidden');
    } else {
      uploadBtn.classList.add('hidden');
    }
    
    if (currentUser.role === 'admin') {
      adminBtn.classList.remove('hidden');
    } else {
      adminBtn.classList.add('hidden');
    }
  } else {
    authButtons.classList.remove('hidden');
    userMenu.classList.add('hidden');
    uploadBtn.classList.add('hidden');
    adminBtn.classList.add('hidden');
  }
}

// Navigation Functions
function initializeNavigation() {
  // Handle browser back/forward
  window.addEventListener('popstate', function(e) {
    if (e.state && e.state.page) {
      window.navigateTo(e.state.page, e.state.data, false);
    }
  });
}

// Hero Slideshow Functions
function initializeHeroSlideshow() {
  slideInterval = setInterval(() => {
    window.nextSlide();
  }, 5000);
}

// Landing Page Functions
function renderLandingPage() {
  renderFeaturedCommittees();
  renderMostLikedCommittees();
  setupFilterTags();
}

function renderFeaturedCommittees() {
  const container = document.getElementById('featuredCommittees');
  if (!container) return;
  
  const featured = filteredCommittees.slice(0, 3);
  
  container.innerHTML = featured.map(committee => `
    <div class="committee-card fade-in" data-committee-id="${committee.id}" style="cursor: pointer;">
      <img src="${committee.images.exterior[0]}" alt="${committee.name}" class="committee-card-image" loading="lazy">
      <div class="committee-card-content">
        <h3 class="committee-card-title">${committee.name}</h3>
        <div class="committee-card-meta">
          <span>${committee.location}</span>
          <span>${committee.year}</span>
        </div>
        <div class="committee-card-tags">
          ${committee.tags.map(tag => `<span class="committee-tag">${tag}</span>`).join('')}
        </div>
        <div class="committee-likes">
          <span class="heart">♡</span>
          <span>${committee.likes} likes</span>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add click listeners to committee cards
  container.querySelectorAll('.committee-card').forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const committeeId = this.dataset.committeeId;
      navigateToCommittee(committeeId);
    });
  });
}

function renderMostLikedCommittees() {
  const container = document.getElementById('mostLikedCommittees');
  if (!container) return;
  
  const mostLiked = [...filteredCommittees].sort((a, b) => b.likes - a.likes).slice(0, 4);
  
  container.innerHTML = mostLiked.map(committee => `
    <div class="committee-card fade-in" data-committee-id="${committee.id}" style="cursor: pointer;">
      <img src="${committee.images.interior[0]}" alt="${committee.name}" class="committee-card-image" loading="lazy">
      <div class="committee-card-content">
        <h3 class="committee-card-title">${committee.name}</h3>
        <div class="committee-card-meta">
          <span>${committee.location}</span>
          <span>${committee.year}</span>
        </div>
        <div class="committee-card-tags">
          ${committee.tags.map(tag => `<span class="committee-tag">${tag}</span>`).join('')}
        </div>
        <div class="committee-likes">
          <span class="heart">♡</span>
          <span>${committee.likes} likes</span>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add click listeners to committee cards
  container.querySelectorAll('.committee-card').forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const committeeId = this.dataset.committeeId;
      navigateToCommittee(committeeId);
    });
  });
}

function setupFilterTags() {
  const tagButtons = document.querySelectorAll('.tag-btn');
  tagButtons.forEach(btn => {
    // Remove any existing event listeners by cloning the button
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
  });
  
  // Re-query after replacing
  const newTagButtons = document.querySelectorAll('.tag-btn');
  newTagButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      console.log('Filter tag clicked:', this.dataset.tag);
      
      // Update active state
      newTagButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Filter committees
      const tag = this.dataset.tag;
      if (tag === 'all') {
        filteredCommittees = [...sampleData.committees];
      } else {
        filteredCommittees = sampleData.committees.filter(c => c.tags.includes(tag));
      }
      
      console.log('Filtered committees:', filteredCommittees.length);
      
      // Re-render
      renderFeaturedCommittees();
      renderMostLikedCommittees();
    });
  });
}

function navigateToCommittee(committeeId) {
  const committee = sampleData.committees.find(c => c.id === committeeId);
  if (committee) {
    window.navigateTo('committee', committee);
  }
}

// Committee Page Functions
function renderCommitteePage(committee) {
  if (!committee) return;
  
  currentCommittee = committee;
  
  // Update committee info
  const titleEl = document.getElementById('committeeTitle');
  const locationEl = document.getElementById('committeeLocation');
  const yearEl = document.getElementById('committeeYear');
  const descEl = document.getElementById('committeeDescription');
  const likeCountEl = document.getElementById('likeCount');
  
  if (titleEl) titleEl.textContent = committee.name;
  if (locationEl) locationEl.textContent = committee.location;
  if (yearEl) yearEl.textContent = committee.year;
  if (descEl) descEl.textContent = committee.description;
  if (likeCountEl) likeCountEl.textContent = committee.likes;
  
  // Update tags
  const tagsContainer = document.getElementById('committeeTags');
  if (tagsContainer) {
    tagsContainer.innerHTML = committee.tags.map(tag => `
      <span class="committee-tag">${tag}</span>
    `).join('');
  }
  
  // Update like button
  updateLikeButton(committee.id);
  
  // Render gallery
  renderGallery('all');
  
  // Setup gallery tabs
  setupGalleryTabs();
}

function updateLikeButton(committeeId) {
  const likeBtn = document.getElementById('likeBtn');
  if (!likeBtn) return;
  
  const heart = likeBtn.querySelector('.heart');
  
  if (currentUser && currentUser.likedCommittees.includes(committeeId)) {
    likeBtn.classList.add('liked');
    if (heart) heart.textContent = '♥';
  } else {
    likeBtn.classList.remove('liked');
    if (heart) heart.textContent = '♡';
  }
}

function setupGalleryTabs() {
  const tabButtons = document.querySelectorAll('.gallery-tabs .tab-btn');
  tabButtons.forEach(btn => {
    // Remove existing listeners by cloning
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
  });
  
  // Re-query after cloning
  const newTabButtons = document.querySelectorAll('.gallery-tabs .tab-btn');
  newTabButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      // Update active state
      newTabButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Render gallery for category
      const category = this.dataset.category;
      renderGallery(category);
    });
  });
}

function renderGallery(category) {
  if (!currentCommittee) return;
  
  const container = document.getElementById('galleryGrid');
  if (!container) return;
  
  let images = [];
  
  if (category === 'all') {
    images = [
      ...currentCommittee.images.exterior,
      ...currentCommittee.images.interior,
      ...currentCommittee.images.idols
    ];
  } else {
    images = currentCommittee.images[category] || [];
  }
  
  currentGalleryImages = images;
  
  container.innerHTML = images.map((img, index) => `
    <div class="gallery-item fade-in" data-image-index="${index}" style="animation-delay: ${index * 0.1}s; cursor: pointer;">
      <img src="${img}" alt="Gallery Image" loading="lazy">
    </div>
  `).join('');
  
  // Add click listeners to gallery items
  container.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const imageIndex = parseInt(this.dataset.imageIndex);
      openLightbox(imageIndex);
    });
  });
}

// Lightbox Functions
function openLightbox(imageIndex) {
  currentImageIndex = imageIndex;
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  
  if (lightbox && lightboxImage) {
    lightboxImage.src = currentGalleryImages[currentImageIndex];
    lightbox.classList.remove('hidden');
    lightbox.classList.add('active');
    
    // Disable body scroll
    document.body.style.overflow = 'hidden';
  }
}

// Profile Page Functions
function renderProfilePage() {
  if (!currentUser) return;
  
  const avatarEl = document.getElementById('profileAvatar');
  const nameEl = document.getElementById('profileName');
  const emailEl = document.getElementById('profileEmail');
  const roleEl = document.getElementById('profileRole');
  
  if (avatarEl) avatarEl.src = currentUser.avatar;
  if (nameEl) nameEl.textContent = currentUser.name;
  if (emailEl) emailEl.textContent = currentUser.email;
  if (roleEl) roleEl.textContent = currentUser.role.toUpperCase();
  
  renderLikedCommittees();
}

function renderLikedCommittees() {
  const container = document.getElementById('likedCommittees');
  if (!container) return;
  
  const likedCommittees = sampleData.committees.filter(c => 
    currentUser.likedCommittees.includes(c.id)
  );
  
  if (likedCommittees.length === 0) {
    container.innerHTML = '<p>No liked committees yet. Start exploring!</p>';
    return;
  }
  
  container.innerHTML = likedCommittees.map(committee => `
    <div class="liked-committee-item">
      <img src="${committee.images.exterior[0]}" alt="${committee.name}" class="liked-committee-image">
      <div class="liked-committee-info">
        <h4>${committee.name}</h4>
        <p>${committee.location} • ${committee.year}</p>
      </div>
      <button class="unlike-btn" onclick="unlikeCommittee('${committee.id}')">Unlike</button>
    </div>
  `).join('');
}

// Upload Page Functions
function renderUploadPage() {
  setupUploadDropzone();
}

function setupUploadDropzone() {
  const dropzone = document.getElementById('uploadDropzone');
  const fileInput = document.getElementById('fileInput');
  
  if (!dropzone || !fileInput) return;
  
  // Remove existing listeners by cloning
  const newDropzone = dropzone.cloneNode(true);
  dropzone.parentNode.replaceChild(newDropzone, dropzone);
  
  const newFileInput = document.getElementById('fileInput');
  
  newDropzone.addEventListener('click', () => newFileInput.click());
  
  newDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    newDropzone.classList.add('dragover');
  });
  
  newDropzone.addEventListener('dragleave', () => {
    newDropzone.classList.remove('dragover');
  });
  
  newDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    newDropzone.classList.remove('dragover');
    handleFileUpload(e.dataTransfer.files);
  });
  
  newFileInput.addEventListener('change', (e) => {
    handleFileUpload(e.target.files);
  });
}

function handleFileUpload(files) {
  const preview = document.getElementById('uploadPreview');
  if (!preview) return;
  
  preview.innerHTML = '';
  
  Array.from(files).forEach((file, index) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item fade-in';
        previewItem.style.animationDelay = `${index * 0.1}s`;
        previewItem.innerHTML = `
          <img src="${e.target.result}" alt="Preview">
          <button class="preview-remove" onclick="removePreviewItem(this)">×</button>
        `;
        preview.appendChild(previewItem);
      };
      reader.readAsDataURL(file);
    }
  });
}

// Admin Page Functions
function renderAdminPage() {
  setupAdminTabs();
  renderUsersTab();
  renderAnalytics();
}

function setupAdminTabs() {
  const tabButtons = document.querySelectorAll('.admin-tabs .tab-btn');
  tabButtons.forEach(btn => {
    // Remove existing listeners by cloning
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
  });
  
  // Re-query after cloning
  const newTabButtons = document.querySelectorAll('.admin-tabs .tab-btn');
  newTabButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      // Update active state
      newTabButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Show corresponding tab
      document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
      const targetTab = document.getElementById(this.dataset.tab + 'Tab');
      if (targetTab) targetTab.classList.add('active');
      
      // Render tab content
      const tab = this.dataset.tab;
      if (tab === 'content') {
        renderContentTab();
      }
    });
  });
}

function renderUsersTab() {
  const tbody = document.getElementById('usersTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = sampleData.users.map(user => `
    <tr>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <select class="role-select" onchange="updateUserRole('${user.id}', this.value)">
          <option value="user" ${user.role === 'user' ? 'selected' : ''}>User</option>
          <option value="committee" ${user.role === 'committee' ? 'selected' : ''}>Committee</option>
          <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
        </select>
      </td>
      <td>
        <button class="delete-btn" onclick="deleteUser('${user.id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

function renderContentTab() {
  const container = document.getElementById('contentGrid');
  if (!container) return;
  
  const allImages = sampleData.committees.flatMap(committee => 
    Object.values(committee.images).flat().map(img => ({
      url: img,
      committee: committee.name
    }))
  );
  
  container.innerHTML = allImages.slice(0, 12).map((item, index) => `
    <div class="content-item fade-in" style="animation-delay: ${index * 0.05}s">
      <img src="${item.url}" alt="Content" loading="lazy">
      <div class="content-item-info">
        <small>${item.committee}</small>
      </div>
      <div class="content-item-actions">
        <button class="delete-btn" onclick="deleteContent('${item.url}')">Delete</button>
      </div>
    </div>
  `).join('');
}

function renderAnalytics() {
  const totalUsersEl = document.getElementById('totalUsers');
  const totalCommitteesEl = document.getElementById('totalCommittees');
  const totalLikesEl = document.getElementById('totalLikes');
  
  if (totalUsersEl) totalUsersEl.textContent = sampleData.users.length;
  if (totalCommitteesEl) totalCommitteesEl.textContent = sampleData.committees.length;
  if (totalLikesEl) totalLikesEl.textContent = sampleData.committees.reduce((sum, c) => sum + c.likes, 0);
}

// Event Listeners
function setupEventListeners() {
  // Auth form submission
  const authForm = document.getElementById('authForm');
  if (authForm) {
    authForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailEl = document.getElementById('authEmail');
      const passwordEl = document.getElementById('authPassword');
      const nameEl = document.getElementById('authName');
      
      if (!emailEl || !passwordEl) return;
      
      const email = emailEl.value;
      const password = passwordEl.value;
      const name = nameEl ? nameEl.value : '';
      
      if (authMode === 'signup') {
        // Simulate signup
        const user = {
          id: Date.now().toString(),
          name: name || 'New User',
          email: email,
          role: 'user',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
          likedCommittees: []
        };
        
        sampleData.users.push(user);
        loginUser(user);
      } else {
        // Simulate login - allow any email/password combination
        let user = sampleData.users.find(u => u.email === email);
        if (!user) {
          // Create a new user for demo purposes
          user = {
            id: Date.now().toString(),
            name: email.split('@')[0],
            email: email,
            role: 'user',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
            likedCommittees: []
          };
          sampleData.users.push(user);
        }
        loginUser(user);
      }
    });
  }
  
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
    
    // Also handle the search button click
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
      searchBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        // Focus on search input when search button is clicked
        searchInput.focus();
      });
    }
  }
  
  // Modal close on outside click
  const authModal = document.getElementById('authModal');
  if (authModal) {
    authModal.addEventListener('click', function(e) {
      if (e.target === this) {
        window.hideAuthModal();
      }
    });
  }
  
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.addEventListener('click', function(e) {
      if (e.target === this) {
        window.closeLightbox();
      }
    });
  }
  
  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    const lightboxEl = document.getElementById('lightbox');
    if (lightboxEl && lightboxEl.classList.contains('active')) {
      if (e.key === 'Escape') {
        window.closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        window.prevImage();
      } else if (e.key === 'ArrowRight') {
        window.nextImage();
      }
    }
    
    const authModalEl = document.getElementById('authModal');
    if (authModalEl && authModalEl.classList.contains('active') && e.key === 'Escape') {
      window.hideAuthModal();
    }
  });
}

// Search Function
function handleSearch(e) {
  const query = e.target.value.toLowerCase();
  console.log('Searching for:', query);
  
  if (query === '') {
    filteredCommittees = [...sampleData.committees];
  } else {
    filteredCommittees = sampleData.committees.filter(committee => 
      committee.name.toLowerCase().includes(query) ||
      committee.location.toLowerCase().includes(query) ||
      committee.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }
  
  console.log('Search results:', filteredCommittees.length);
  
  if (currentPage === 'landing') {
    renderFeaturedCommittees();
    renderMostLikedCommittees();
  }
}

// Utility Functions
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 2000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;
  
  switch (type) {
    case 'success':
      notification.style.background = '#10b981';
      break;
    case 'error':
      notification.style.background = '#ef4444';
      break;
    case 'info':
      notification.style.background = '#3b82f6';
      break;
  }
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 10);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}