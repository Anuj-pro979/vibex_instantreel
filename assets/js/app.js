/**
 * VibeX Unified Application
 * Complete booking and profile management system
 */

// ===== SHARED UTILITIES =====
const utils = {
  // DOM utilities
  $: (id) => document.getElementById(id),
  createElement: (tag, className, content = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content) el.innerHTML = content;
    return el;
  },

  // Distance calculation
  haversine: (lat1, lon1, lat2, lon2) => {
    if ([lat1, lon1, lat2, lon2].some(v => v == null)) return null;
    const toRad = v => v * Math.PI / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  },

  // Time utilities
  timeToMinutes: (timeStr) => {
    if (!timeStr) return null;
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + (minutes || 0);
  },

  formatDate: (date) => {
    return new Intl.DateTimeFormat('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    }).format(new Date(date));
  },

  // Storage utilities
  getFromStorage: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  saveToStorage: (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage not available:', e);
    }
  },

  // URL utilities
  getUrlParams: () => {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    for (const [key, value] of params) {
      result[key] = value;
    }
    return result;
  },

  navigateToProfile: (makerId) => {
    window.location.href = `profile.html?id=${makerId}`;
  },

  navigateToBooking: () => {
    window.location.href = 'booking.html';
  }
};

// ===== SHARED DATA SERVICE =====
const dataService = {
  // Sample data - replace with API calls
  makers: [
    {
      id: 'm1',
      name: 'Derrick B. Bendel',
      avatar: 'https://i.pravatar.cc/150?img=32',
      style: 'Cinematic • Lifestyle',
      rating: 4.6,
      lat: 28.6139,
      lon: 77.2090,
      price: 2500,
      followers: 2318,
      projects: 127,
      availability: [
        { 
          fromDate: '2024-12-01', 
          toDate: '2024-12-15', 
          slots: ['09:00-12:00','14:00-18:00'] 
        },
        { 
          fromDate: '2024-12-20', 
          toDate: '2024-12-31', 
          slots: ['10:00-16:00'] 
        }
      ],
      reels: [
        { id: 'r1', thumb: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=300', src: 'sample.mp4', title: 'Cinematic Cut 01' },
        { id: 'r2', thumb: 'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?w=300', src: 'sample.mp4', title: 'Product Reel' }
      ],
      photos: [
        { id: 'p1', src: 'https://images.unsplash.com/photo-1520975915946-3f95d4b2b0c2?w=300' },
        { id: 'p2', src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300' }
      ],
      reviews: [
        { id: 'rv1', rating: 5, text: 'Absolutely amazing work! Professional and creative.', author: 'Sarah M.', date: '2024-11-15' },
        { id: 'rv2', rating: 4, text: 'Great experience, delivered on time.', author: 'John D.', date: '2024-11-10' }
      ]
    },
    {
      id: 'm2',
      name: 'Ronald Hodges',
      avatar: 'https://i.pravatar.cc/150?img=45',
      style: 'Night & moody • Storytelling',
      rating: 4.2,
      lat: 28.7041,
      lon: 77.1025,
      price: 3000,
      followers: 1892,
      projects: 89,
      availability: [
        { 
          fromDate: '2024-12-10', 
          toDate: '2024-12-25', 
          slots: ['18:00-22:30'] 
        }
      ],
      reels: [
        { id: 'r3', thumb: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=300', src: 'sample.mp4', title: 'Moody Night' }
      ],
      photos: [
        { id: 'p3', src: 'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?w=300' }
      ],
      reviews: [
        { id: 'rv3', rating: 4, text: 'Unique style and great attention to detail.', author: 'Mike R.', date: '2024-11-08' }
      ]
    },
    {
      id: 'm3',
      name: 'Charles Williams',
      avatar: 'https://i.pravatar.cc/150?img=65',
      style: 'Product • Quick cuts',
      rating: 3.9,
      lat: 28.5355,
      lon: 77.3910,
      price: 2000,
      followers: 945,
      projects: 156,
      availability: [
        { 
          fromDate: '2024-12-25', 
          toDate: '2025-01-20', 
          slots: ['10:00-13:00'] 
        }
      ],
      reels: [],
      photos: [],
      reviews: []
    },
    {
      id: 'm4',
      name: 'Asha Patel',
      avatar: 'https://i.pravatar.cc/150?img=68',
      style: 'Business reels • Promo',
      rating: 4.8,
      lat: 28.4595,
      lon: 77.0266,
      price: 3500,
      followers: 3241,
      projects: 203,
      availability: [
        { 
          fromDate: '2024-12-05', 
          toDate: '2024-12-30', 
          slots: ['09:00-17:00'] 
        }
      ],
      reels: [
        { id: 'r4', thumb: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300', src: 'sample.mp4', title: 'Business Promo' }
      ],
      photos: [
        { id: 'p4', src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300' }
      ],
      reviews: [
        { id: 'rv4', rating: 5, text: 'Perfect for business content. Highly recommend!', author: 'Lisa K.', date: '2024-11-12' }
      ]
    }
  ],

  // API simulation methods
  async getMakers() {
    await new Promise(resolve => setTimeout(resolve, 100));
    return [...this.makers];
  },

  async getMakerById(id) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return this.makers.find(m => m.id === id) || null;
  },

  // Check if maker is available for specific date/time
  isMakerAvailable(maker, dateIso, timeIso) {
    if (!dateIso) return true;
    const targetDate = new Date(dateIso);
    
    for (const block of (maker.availability || [])) {
      const fromDate = new Date(block.fromDate);
      const toDate = new Date(block.toDate);
      
      if (fromDate <= targetDate && targetDate <= toDate) {
        if (!timeIso) return true;
        
        const targetMinutes = utils.timeToMinutes(timeIso);
        for (const slot of (block.slots || [])) {
          const [start, end] = slot.split('-').map(utils.timeToMinutes);
          if (targetMinutes >= start && targetMinutes <= end) return true;
        }
      }
    }
    return false;
  }
};

// ===== SHARED STATE MANAGEMENT =====
const appState = {
  makers: [],
  userLocation: null,
  selectedTags: new Set(),
  currentSchedule: null,
  cart: utils.getFromStorage('cart') || [],
  currentMaker: null,

  // State update methods
  updateCart(cart) {
    this.cart = cart;
    utils.saveToStorage('cart', cart);
    this.updateCartUI();
  },

  addToCart(item) {
    const existing = this.cart.find(c => c.makerId === item.makerId);
    if (existing) {
      existing.date = item.date;
      existing.time = item.time;
    } else {
      this.cart.push(item);
    }
    this.updateCart(this.cart);
  },

  removeFromCart(index) {
    this.cart.splice(index, 1);
    this.updateCart(this.cart);
  },

  updateCartUI() {
    const counter = utils.$('cartCounter');
    if (counter) {
      if (this.cart.length > 0) {
        counter.textContent = this.cart.length;
        counter.classList.remove('d-none');
      } else {
        counter.classList.add('d-none');
      }
    }
  }
};

// ===== AUTHENTICATION SYSTEM =====
class AuthenticationFlow {
  constructor() {
    this.init();
  }

  init() {
    this.setupAuthGuards();
    this.bindFormEvents();
    this.handleRedirects();
  }

  // Setup authentication guards
  setupAuthGuards() {
    const protectedPages = ['index.html', 'dashboard.html', 'profile.html', 'booking.html', 'cart.html', 'checkout.html'];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const session = window.AuthSession ? window.AuthSession.get() : null;

    // Redirect to login if not authenticated
    if (!session && protectedPages.includes(currentPage)) {
      this.redirectToLogin();
      return;
    }

    // Redirect to dashboard if already authenticated and on login page
    if (session && (currentPage === 'login.html' || currentPage === '')) {
      this.redirectToDashboard();
      return;
    }

    // Update UI with user info
    if (session) {
      this.updateUIWithUserInfo(session);
    }
  }

  // Bind form events
  bindFormEvents() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', (e) => this.handleRegister(e));
    }

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }

    // Google authentication
    const googleBtn = document.querySelector('.google-btn');
    if (googleBtn) {
      googleBtn.addEventListener('click', () => this.handleGoogleAuth());
    }
  }

  // Handle login submission
  async handleLogin(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const email = formData.get('email') || document.getElementById('loginEmail')?.value;
    const password = formData.get('password') || document.getElementById('loginPassword')?.value;

    if (!this.validateLoginInput(email, password)) {
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    this.setButtonLoading(submitBtn, 'Signing In...');

    try {
      // Simulate authentication API call
      await this.simulateAuthAPI(1500);
      
      const userData = {
        uid: this.generateUID(),
        name: this.extractNameFromEmail(email),
        email: email,
        loginMethod: 'email'
      };

      if (window.AuthSession) {
        window.AuthSession.set(userData);
        this.setButtonSuccess(submitBtn, 'Welcome Back!');
        setTimeout(() => this.redirectToDashboard(), 1000);
      } else {
        throw new Error('AuthSession not available');
      }

    } catch (error) {
      console.error('Login failed:', error);
      this.setButtonError(submitBtn, 'Login Failed');
      this.showErrorMessage('Invalid credentials or server error');
      setTimeout(() => this.resetButton(submitBtn, 'Sign In'), 2000);
    }
  }

  // Handle registration submission
  async handleRegister(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const userData = {
      name: formData.get('name') || document.getElementById('registerName')?.value,
      email: formData.get('email') || document.getElementById('registerEmail')?.value,
      phone: formData.get('phone') || document.getElementById('registerPhone')?.value,
      password: formData.get('password') || document.getElementById('registerPassword')?.value,
      address: formData.get('address') || document.getElementById('userAddress')?.value
    };

    if (!this.validateRegisterInput(userData)) {
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    this.setButtonLoading(submitBtn, 'Creating Account...');

    try {
      // Simulate registration API call
      await this.simulateAuthAPI(2000);
      
      const sessionData = {
        uid: this.generateUID(),
        ...userData,
        registrationDate: new Date().toISOString(),
        loginMethod: 'email'
      };
      delete sessionData.password; // Don't store password

      if (window.AuthSession) {
        window.AuthSession.set(sessionData);
        this.setButtonSuccess(submitBtn, 'Account Created!');
        setTimeout(() => this.redirectToDashboard(), 1000);
      } else {
        throw new Error('AuthSession not available');
      }

    } catch (error) {
      console.error('Registration failed:', error);
      this.setButtonError(submitBtn, 'Registration Failed');
      this.showErrorMessage('Registration failed. Please try again.');
      setTimeout(() => this.resetButton(submitBtn, 'Create Account'), 2000);
    }
  }

  // Handle Google authentication
  async handleGoogleAuth() {
    const googleBtn = document.querySelector('.google-btn');
    const originalHTML = googleBtn.innerHTML;
    
    googleBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Connecting...';
    googleBtn.disabled = true;

    try {
      // Simulate Google OAuth flow
      await this.simulateAuthAPI(2500);
      
      const userData = {
        uid: this.generateUID(),
        name: 'Google User',
        email: 'user@gmail.com',
        avatar: 'https://via.placeholder.com/100x100?text=GU',
        loginMethod: 'google',
        provider: 'google'
      };

      if (window.AuthSession) {
        window.AuthSession.set(userData);
        googleBtn.innerHTML = '<i class="fas fa-check me-2"></i>Success!';
        googleBtn.style.background = '#28a745';
        setTimeout(() => this.redirectToDashboard(), 1000);
      } else {
        throw new Error('AuthSession not available');
      }

    } catch (error) {
      console.error('Google auth failed:', error);
      googleBtn.innerHTML = '<i class="fas fa-times me-2"></i>Connection Failed';
      googleBtn.style.background = '#dc3545';
      
      setTimeout(() => {
        googleBtn.innerHTML = originalHTML;
        googleBtn.style.background = '';
        googleBtn.disabled = false;
      }, 2500);
    }
  }

  // Handle logout
  handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
      if (window.AuthSession) {
        window.AuthSession.clear();
      }
      this.showSuccessMessage('Logged out successfully');
      setTimeout(() => this.redirectToLogin(), 1000);
    }
  }

  // Input validation
  validateLoginInput(email, password) {
    if (!email || !password) {
      this.showErrorMessage('Please fill in all fields');
      return false;
    }

    if (!this.isValidEmail(email)) {
      this.showErrorMessage('Please enter a valid email address');
      return false;
    }

    return true;
  }

  validateRegisterInput(data) {
    const { name, email, phone, password } = data;
    
    if (!name || !email || !phone || !password) {
      this.showErrorMessage('Please fill in all required fields');
      return false;
    }

    if (name.length < 2) {
      this.showErrorMessage('Name must be at least 2 characters long');
      return false;
    }

    if (!this.isValidEmail(email)) {
      this.showErrorMessage('Please enter a valid email address');
      return false;
    }

    if (!this.isValidPhone(phone)) {
      this.showErrorMessage('Please enter a valid phone number');
      return false;
    }

    if (password.length < 6) {
      this.showErrorMessage('Password must be at least 6 characters long');
      return false;
    }

    return true;
  }

  // Utility validation methods
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone) {
    const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  // Extract name from email
  extractNameFromEmail(email) {
    const name = email.split('@')[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  // Simulate API calls
  simulateAuthAPI(delay = 1500) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 90% success rate
        if (Math.random() > 0.1) {
          resolve();
        } else {
          reject(new Error('Simulated API error'));
        }
      }, delay);
    });
  }

  // UI Helper Methods
  setButtonLoading(button, text) {
    if (!button) return;
    button.classList.add('loading');
    button.innerHTML = `<i class="fas fa-spinner fa-spin me-2"></i>${text}`;
    button.disabled = true;
  }

  setButtonSuccess(button, text) {
    if (!button) return;
    button.classList.remove('loading');
    button.classList.add('success');
    button.innerHTML = `<i class="fas fa-check me-2"></i>${text}`;
  }

  setButtonError(button, text) {
    if (!button) return;
    button.classList.remove('loading');
    button.classList.add('error');
    button.innerHTML = `<i class="fas fa-times me-2"></i>${text}`;
  }

  resetButton(button, text) {
    if (!button) return;
    button.className = 'btn btn-primary';
    button.innerHTML = text;
    button.disabled = false;
  }

  // Navigation methods
  redirectToLogin() {
    window.location.href = 'login.html';
  }

  redirectToDashboard() {
    window.location.href = 'index.html';
  }

  handleRedirects() {
    // Handle any URL parameters for redirects
    const urlParams = new URLSearchParams(window.location.search);
    const redirect = urlParams.get('redirect');
    
    if (redirect && window.AuthSession && window.AuthSession.get()) {
      window.location.href = redirect;
    }
  }

  // Update UI with user information
  updateUIWithUserInfo(session) {
    // Update user name displays
    const userNameElements = document.querySelectorAll('#userName, .user-name, #miniUserName');
    userNameElements.forEach(element => {
      if (element) {
        element.textContent = session.name || 'User';
      }
    });

    // Update user UID displays
    const uidElements = document.querySelectorAll('#userUID');
    uidElements.forEach(element => {
      if (element) {
        element.textContent = session.uid;
      }
    });

    // Update avatar if present
    const avatarElements = document.querySelectorAll('.user-avatar');
    avatarElements.forEach(element => {
      if (element && session.avatar) {
        element.src = session.avatar;
      }
    });
  }

  // Message display methods
  showErrorMessage(message) {
    this.showToast(message, 'error');
  }

  showSuccessMessage(message) {
    this.showToast(message, 'success');
  }

  showToast(message, type = 'info') {
    // Simple alert for now - can be enhanced with proper toast notifications
    const icon = type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️';
    alert(`${icon} ${message}`);
  }

  generateUID() {
    return 'vx-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}

// ===== BOOKING SYSTEM =====
class BookingSystem {
  constructor() {
    this.init();
  }

  init() {
    this.bindBookingEvents();
    this.loadDraftBooking();
  }

  bindBookingEvents() {
    // Quick booking form
    const quickBookForm = document.getElementById('quickBookForm');
    if (quickBookForm) {
      quickBookForm.addEventListener('submit', (e) => this.handleQuickBooking(e));
    }

    // Book now buttons
    const bookNowBtns = document.querySelectorAll('.book-now-btn, [onclick*="redirectToBooking"]');
    bookNowBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.showBookingModal();
      });
    });

    // Auto-save draft while typing
    const bookingInputs = document.querySelectorAll('#quickBookForm input, #quickBookForm select, #quickBookForm textarea');
    bookingInputs.forEach(input => {
      input.addEventListener('input', () => this.saveDraftBooking());
    });
  }

  showBookingModal() {
    const modal = document.getElementById('bookNowModal');
    if (modal) {
      const bootstrapModal = new bootstrap.Modal(modal);
      bootstrapModal.show();
    } else {
      // Fallback: redirect to booking page
      window.location.href = 'booking.html';
    }
  }

  async handleQuickBooking(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const session = window.AuthSession ? window.AuthSession.get() : null;
    
    if (!session) {
      alert('Please login first to make a booking');
      return;
    }

    const bookingData = {
      userId: session.uid,
      name: formData.get('name') || form.querySelector('input[placeholder*="name"]')?.value,
      contact: formData.get('contact') || form.querySelector('input[placeholder*="phone"]')?.value,
      email: formData.get('email') || form.querySelector('input[placeholder*="email"]')?.value,
      eventType: formData.get('eventType') || form.querySelector('select')?.value,
      eventDate: formData.get('eventDate') || form.querySelector('input[type="date"]')?.value,
      bookingId: `VX-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    if (!this.validateBookingData(bookingData)) {
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    this.setButtonLoading(submitBtn, 'Processing Booking...');

    try {
      // Simulate booking API call
      await this.simulateBookingAPI(2000);
      
      // Save booking data
      this.saveBooking(bookingData);
      
      this.setButtonSuccess(submitBtn, 'Booking Confirmed!');
      
      setTimeout(() => {
        this.resetButton(submitBtn, 'Confirm Quick Booking');
        form.reset();
        this.clearDraftBooking();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookNowModal'));
        if (modal) modal.hide();
        
        // Show confirmation
        this.showBookingConfirmation(bookingData);
        
      }, 1500);

    } catch (error) {
      console.error('Booking failed:', error);
      this.setButtonError(submitBtn, 'Booking Failed');
      setTimeout(() => this.resetButton(submitBtn, 'Confirm Quick Booking'), 2000);
    }
  }

  validateBookingData(data) {
    const { name, contact, email, eventType, eventDate } = data;
    
    if (!name || !contact || !eventType || !eventDate) {
      alert('Please fill in all required fields');
      return false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address');
      return false;
    }

    const selectedDate = new Date(eventDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      alert('Event date cannot be in the past');
      return false;
    }

    return true;
  }

  saveBooking(bookingData) {
    try {
      const bookings = JSON.parse(localStorage.getItem('user_bookings') || '[]');
      bookings.push(bookingData);
      localStorage.setItem('user_bookings', JSON.stringify(bookings));
      return true;
    } catch (error) {
      console.error('Failed to save booking:', error);
      return false;
    }
  }

  saveDraftBooking() {
    const form = document.getElementById('quickBookForm');
    if (!form) return;
    
    const formData = new FormData(form);
    const draftData = Object.fromEntries(formData);
    draftData.savedAt = new Date().toISOString();
    
    try {
      localStorage.setItem('booking_draft', JSON.stringify(draftData));
    } catch (error) {
      console.error('Failed to save draft:', error);
    }
  }

  loadDraftBooking() {
    try {
      const draft = JSON.parse(localStorage.getItem('booking_draft') || '{}');
      if (!draft.savedAt) return;
      
      // Only load if draft is less than 1 hour old
      const draftAge = Date.now() - new Date(draft.savedAt).getTime();
      if (draftAge > 3600000) { // 1 hour
        this.clearDraftBooking();
        return;
      }
      
      // Fill form with draft data
      Object.keys(draft).forEach(key => {
        if (key === 'savedAt') return;
        const input = document.querySelector(`#quickBookForm [name="${key}"]`);
        if (input) input.value = draft[key];
      });
      
    } catch (error) {
      console.error('Failed to load draft:', error);
    }
  }

  clearDraftBooking() {
    localStorage.removeItem('booking_draft');
  }

  simulateBookingAPI(delay = 1500) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 95% success rate for bookings
        if (Math.random() > 0.05) {
          resolve();
        } else {
          reject(new Error('Booking service temporarily unavailable'));
        }
      }, delay);
    });
  }

  showBookingConfirmation(bookingData) {
    const message = `🎉 Booking Confirmed!
    
Booking ID: ${bookingData.bookingId}
Event: ${bookingData.eventType}
Date: ${new Date(bookingData.eventDate).toLocaleDateString()}

We will contact you shortly at ${bookingData.contact} to confirm the details.`;
    
    alert(message);
  }

  // Button state management (reused from auth)
  setButtonLoading(button, text) {
    if (!button) return;
    const icon = '<i class="fas fa-spinner fa-spin me-2"></i>';
    button.innerHTML = `${icon}${text}`;
    button.disabled = true;
    button.classList.add('loading');
  }

  setButtonSuccess(button, text) {
    if (!button) return;
    const icon = '<i class="fas fa-check me-2"></i>';
    button.innerHTML = `${icon}${text}`;
    button.classList.remove('loading');
    button.classList.add('success-animation');
  }

  setButtonError(button, text) {
    if (!button) return;
    const icon = '<i class="fas fa-times me-2"></i>';
    button.innerHTML = `${icon}${text}`;
    button.classList.remove('loading');
  }

  resetButton(button, text) {
    if (!button) return;
    const icon = '<i class="fas fa-check me-2"></i>';
    button.innerHTML = `${icon}${text}`;
    button.disabled = false;
    button.className = 'btn book-now-btn w-100';
  }
}

// ===== APPLICATION INITIALIZATION =====
class VibeXApp {
  constructor() {
    this.authFlow = new AuthenticationFlow();
    this.bookingSystem = new BookingSystem();
    
    this.init();
  }

  init() {
    this.setupGlobalEventListeners();
    this.enhanceUserExperience();
    this.initializeComponents();
  }

  setupGlobalEventListeners() {
    // Form toggle events for login/register
    document.addEventListener('click', (e) => {
      if (e.target.id === 'showLogin' || e.target.getAttribute('href') === '#login') {
        e.preventDefault();
        this.showLoginForm();
      }
      
      if (e.target.id === 'showRegister' || e.target.getAttribute('href') === '#register') {
        e.preventDefault();
        this.showRegisterForm();
      }
    });

    // Global booking redirect function
    window.redirectToBooking = () => {
      this.bookingSystem.showBookingModal();
    };

    // Profile menu functionality
    window.showProfileMenu = () => {
      const session = window.AuthSession ? window.AuthSession.get() : null;
      if (session) {
        const options = [
          '👤 View Profile',
          '⚙️ Settings',
          '📋 My Bookings',
          '💰 Wallet',
          '🚪 Logout'
        ];
        
        const choice = prompt(`Profile Menu:\n\n${options.join('\n')}\n\nEnter option number (1-5):`);
        
        switch(choice) {
          case '5':
            this.authFlow.handleLogout();
            break;
          case '3':
            this.showUserBookings();
            break;
          default:
            alert('Feature coming soon!');
        }
      }
    };

    // Logout functionality
    document.addEventListener('click', (e) => {
      if (e.target.id === 'btnLogout' || e.target.id === 'miniLogout') {
        e.preventDefault();
        this.authFlow.handleLogout();
      }
    });
  }

  showLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm && registerForm) {
      registerForm.className = 'auth-form form-hidden';
      loginForm.className = 'auth-form form-visible';
    }
  }

  showRegisterForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm && registerForm) {
      loginForm.className = 'auth-form form-hidden';
      registerForm.className = 'auth-form form-visible';
    }
  }

  showUserBookings() {
    const bookings = JSON.parse(localStorage.getItem('user_bookings') || '[]');
    
    if (bookings.length === 0) {
      alert('📋 No bookings found. Make your first booking today!');
      return;
    }

    const bookingsList = bookings.map((booking, index) => {
      const date = new Date(booking.eventDate).toLocaleDateString();
      return `${index + 1}. ${booking.eventType} - ${date} (${booking.status})`;
    }).join('\n');

    alert(`📋 Your Bookings:\n\n${bookingsList}`);
  }

  enhanceUserExperience() {
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Add click effects to discover cards
    document.querySelectorAll('.discover-card').forEach(card => {
      card.addEventListener('click', function() {
        const title = this.querySelector('.discover-title, span')?.textContent || 'This experience';
        alert(`🎉 ${title} - Coming soon! Stay tuned for amazing packages and offers.`);
      });
    });
  }

  initializeComponents() {
    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
      const tooltipTriggerList = [].slice.call(document.querySelectorAll('[title]'));
      tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
      });
    }

    // Set minimum date for date inputs to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
      input.min = today;
    });

    // Auto-format phone numbers
    const phoneInputs = document.querySelectorAll('input[type="tel"], input[placeholder*="phone"]');
    phoneInputs.forEach(input => {
      input.addEventListener('input', this.formatPhoneNumber);
    });

    // Update cart counter
    this.updateCartCounter();
    
    // Listen for storage changes
    window.addEventListener('storage', (e) => {
      if (e.key === 'cart') {
        this.updateCartCounter();
      }
    });

    // Update user info if AuthSession is available
    if (window.AuthSession) {
      window.AuthSession.onChange((session) => {
        if (session) {
          this.authFlow.updateUIWithUserInfo(session);
        }
      });
    }
  }

  formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length >= 10) {
      if (value.startsWith('91')) {
        value = '+91 ' + value.slice(2, 7) + ' ' + value.slice(7, 12);
      } else {
        value = '+91 ' + value.slice(0, 5) + ' ' + value.slice(5, 10);
      }
    }
    
    e.target.value = value;
  }

  updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const counter = document.getElementById('cartCounter');
    if (counter) {
      if (cart.length > 0) {
        counter.textContent = cart.length;
        counter.classList.remove('d-none');
      } else {
        counter.classList.add('d-none');
      }
    }
  }
}

// ===== INITIALIZE APPLICATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize the main application
  window.vibeXApp = new VibeXApp();
  
  console.log('🚀 VibeX Unified Application Initialized');
  
  // Development helpers (remove in production)
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    window.devHelpers = {
      clearSession: () => window.AuthSession ? window.AuthSession.clear() : null,
      getSession: () => window.AuthSession ? window.AuthSession.get() : null,
      clearBookings: () => localStorage.removeItem('user_bookings'),
      getBookings: () => JSON.parse(localStorage.getItem('user_bookings') || '[]'),
      clearCart: () => localStorage.removeItem('cart'),
      getCart: () => JSON.parse(localStorage.getItem('cart') || '[]')
    };
    
    console.log('🔧 Dev helpers available: window.devHelpers');
  }
});

// ===== EXPOSE GLOBAL FUNCTIONS =====
window.utils = utils;
window.dataService = dataService;
window.appState = appState;
