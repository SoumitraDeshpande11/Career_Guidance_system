/**
 * Career Guidance Landing Page JavaScript
 * Features: Smooth scrolling, Firebase integration, dynamic career loading
 * Dependencies: None (vanilla JS only)
 */

// Fallback career data - used when Firebase is not available
const FALLBACK_CAREERS = [
  {
    id: 'software-engineer',
    careerName: 'Software Engineer',
    description: 'Designs, builds, tests, and maintains software applications across platforms.',
    skillsRequired: ['Programming', 'Software Design', 'Algorithms', 'Data Structures', 'Testing'],
    educationPath: "Bachelor's in Computer Science or related field",
    futureDemand: 'High'
  },
  {
    id: 'data-scientist',
    careerName: 'Data Scientist',
    description: 'Analyzes complex data to derive insights and build predictive models.',
    skillsRequired: ['Python', 'Statistics', 'Machine Learning', 'Data Analysis', 'SQL'],
    educationPath: "Master's in Data Science/Statistics or related",
    futureDemand: 'High'
  },
  {
    id: 'ux-ui-designer',
    careerName: 'UX/UI Designer',
    description: 'Creates intuitive user experiences and interfaces for digital products.',
    skillsRequired: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Interaction Design'],
    educationPath: "Bachelor's in Design/HCI or related",
    futureDemand: 'High'
  }
];

// State management
let careersLoaded = false;
let firebaseAvailable = false;

/**
 * Initialize the application when DOM is ready
 */
function initializeApp() {
  console.log('🚀 Career Guidance Landing Page initialized');
  
  // Set up smooth scrolling for internal anchors
  setupSmoothScrolling();
  
  // Set up CTA click tracking
  setupCTATracking();
  
  // Check Firebase availability and load dynamic content
  checkFirebaseAndLoadCareers();
  
  // Add fade-in animations
  setupAnimations();
}

/**
 * Set up smooth scrolling for internal anchor links
 */
function setupSmoothScrolling() {
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  
  internalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        // Smooth scroll to target
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Focus the target for accessibility
        setTimeout(() => {
          targetElement.focus();
        }, 500);
        
        console.log('📍 Smooth scrolled to:', targetId);
      }
    });
  });
}

/**
 * Set up click tracking for CTA buttons
 * This is where you can hook in analytics like Firebase Analytics, Google Analytics, etc.
 */
function setupCTATracking() {
  const takeTestBtn = document.getElementById('take-test-btn');
  const secondaryCTAs = document.querySelectorAll('.btn-secondary');
  
  // Primary CTA tracking
  if (takeTestBtn) {
    takeTestBtn.addEventListener('click', () => {
      console.log('🎯 Primary CTA clicked: Take Test');
      
      // HOOK: Add your analytics tracking here
      // Example: gtag('event', 'cta_click', { button_name: 'take_test_hero' });
      // Example: if (window.db) logEvent('landing_cta_click', { location: 'hero' });
      
      logEvent('landing_cta_click', {
        button_name: 'take_test_hero',
        location: 'hero',
        timestamp: Date.now()
      });
    });
  }
  
  // Secondary CTA tracking
  secondaryCTAs.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      console.log('🎯 Secondary CTA clicked:', btn.textContent);
      
      logEvent('landing_secondary_cta', {
        button_text: btn.textContent,
        index: index,
        timestamp: Date.now()
      });
    });
  });
  
  // Track all other CTA buttons on the page
  const allCTAs = document.querySelectorAll('.btn-primary');
  allCTAs.forEach(btn => {
    if (btn.id !== 'take-test-btn') { // Skip the main one we already track
      btn.addEventListener('click', () => {
        logEvent('landing_cta_click', {
          button_text: btn.textContent,
          location: btn.closest('section')?.className || 'unknown',
          timestamp: Date.now()
        });
      });
    }
  });
}

/**
 * Analytics event logging function
 * HOOK: Replace this with your actual analytics implementation
 * @param {string} eventName - Name of the event
 * @param {object} eventData - Event data
 */
function logEvent(eventName, eventData) {
  // Firebase Analytics example (uncomment if Firebase is configured)
  // if (window.firebase && window.firebase.analytics) {
  //   firebase.analytics().logEvent(eventName, eventData);
  // }
  
  // Google Analytics example (uncomment if GA is configured)  
  // if (window.gtag) {
  //   gtag('event', eventName, eventData);
  // }
  
  // Console logging for development
  console.log('📊 Analytics Event:', eventName, eventData);
  
  // HOOK: Add your analytics service here
  // Examples:
  // - Firebase Analytics
  // - Google Analytics 4
  // - Mixpanel
  // - Amplitude
  // - Custom analytics endpoint
}

/**
 * Check if Firebase is available and attempt to load dynamic career data
 * This function gracefully handles cases where Firebase is not configured
 */
async function checkFirebaseAndLoadCareers() {
  try {
    // Check if Firebase config exists
    // HOOK: This tries to import the firebase config - modify path if needed
    const firebaseConfig = await checkFirebaseConfig();
    
    if (firebaseConfig) {
      console.log('🔥 Firebase config detected, attempting to load dynamic careers...');
      await loadDynamicCareers();
    } else {
      console.log('⚠️  Firebase not configured, using fallback career data');
      loadFallbackCareers();
    }
  } catch (error) {
    console.log('⚠️  Firebase unavailable, using fallback career data:', error.message);
    loadFallbackCareers();
  }
}

/**
 * Check if Firebase configuration is available
 * HOOK: Modify this function to match your Firebase setup
 */
async function checkFirebaseConfig() {
  try {
    // Try to import Firebase config
    // This path should match your firebase-config.js location
    const configModule = await import('../firebase-config.js');
    
    // Check if Firebase libraries are loaded
    if (window.firebase && window.firebase.apps && window.firebase.apps.length > 0) {
      firebaseAvailable = true;
      return configModule.firebaseConfig;
    }
    
    return null;
  } catch (error) {
    console.log('Firebase config not found or not loaded:', error.message);
    return null;
  }
}

/**
 * Load career data from Firebase Firestore
 * HOOK: Modify this function based on your Firestore structure
 */
async function loadDynamicCareers() {
  try {
    const db = firebase.firestore();
    
    // Query top 3 careers - modify query as needed
    const snapshot = await db.collection('careers')
      .limit(3)
      .get();
    
    if (!snapshot.empty) {
      const careers = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      console.log('✅ Loaded dynamic careers from Firebase:', careers.length);
      renderCareers(careers);
      careersLoaded = true;
      
      // Log successful load
      logEvent('careers_loaded', {
        source: 'firebase',
        count: careers.length,
        timestamp: Date.now()
      });
    } else {
      throw new Error('No careers found in Firestore');
    }
  } catch (error) {
    console.error('❌ Failed to load dynamic careers:', error);
    loadFallbackCareers();
  }
}

/**
 * Load fallback career data when Firebase is not available
 */
function loadFallbackCareers() {
  console.log('📋 Loading fallback career data...');
  renderCareers(FALLBACK_CAREERS);
  careersLoaded = true;
  
  // Log fallback load
  logEvent('careers_loaded', {
    source: 'fallback',
    count: FALLBACK_CAREERS.length,
    timestamp: Date.now()
  });
}

/**
 * Render career cards in the DOM
 * @param {Array} careers - Array of career objects
 */
function renderCareers(careers) {
  const container = document.getElementById('careers-container');
  
  if (!container) {
    console.error('❌ Careers container not found');
    return;
  }
  
  // Clear loading message
  container.innerHTML = '';
  container.setAttribute('aria-live', 'polite');
  
  // Create career cards
  careers.forEach(career => {
    const card = createCareerCard(career);
    container.appendChild(card);
  });
  
  // Add fade-in animation
  setTimeout(() => {
    container.querySelectorAll('.career-card').forEach(card => {
      card.classList.add('fade-in');
    });
  }, 100);
}

/**
 * Create a career card element
 * @param {Object} career - Career data object
 * @returns {HTMLElement} Career card element
 */
function createCareerCard(career) {
  const card = document.createElement('div');
  card.className = 'career-card';
  card.setAttribute('role', 'article');
  card.setAttribute('aria-labelledby', `career-title-${career.id}`);
  
  // Ensure skills is an array
  const skills = Array.isArray(career.skillsRequired) ? career.skillsRequired : [];
  
  card.innerHTML = `
    <h3 id="career-title-${career.id}" class="career-title">${career.careerName}</h3>
    <p class="career-description">${career.description || 'No description available.'}</p>
    <div class="career-skills" aria-label="Required skills">
      ${skills.slice(0, 3).map(skill => 
        `<span class="skill-tag">${skill}</span>`
      ).join('')}
      ${skills.length > 3 ? `<span class="skill-tag">+${skills.length - 3} more</span>` : ''}
    </div>
  `;
  
  return card;
}

/**
 * Set up fade-in animations for page elements
 */
function setupAnimations() {
  // Feature cards animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  // Only use IntersectionObserver if supported
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe feature cards and step cards
    const animatedElements = document.querySelectorAll('.feature-card, .step-card');
    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    const animatedElements = document.querySelectorAll('.feature-card, .step-card');
    animatedElements.forEach(el => el.classList.add('fade-in'));
  }
}

/**
 * Error handling for uncaught errors
 */
function setupErrorHandling() {
  window.addEventListener('error', (event) => {
    console.error('❌ JavaScript Error:', event.error);
    
    // Log error event (optional)
    logEvent('javascript_error', {
      message: event.error?.message || 'Unknown error',
      filename: event.filename || 'unknown',
      lineno: event.lineno || 0,
      timestamp: Date.now()
    });
  });
  
  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    console.error('❌ Unhandled Promise Rejection:', event.reason);
    
    logEvent('promise_rejection', {
      reason: event.reason?.toString() || 'Unknown rejection',
      timestamp: Date.now()
    });
  });
}

/**
 * Feature detection and progressive enhancement
 */
function checkBrowserSupport() {
  const features = {
    fetch: 'fetch' in window,
    intersectionObserver: 'IntersectionObserver' in window,
    customElements: 'customElements' in window,
    serviceWorker: 'serviceWorker' in navigator
  };
  
  console.log('🔧 Browser Support:', features);
  
  // Warn about missing fetch (needed for Firebase)
  if (!features.fetch) {
    console.warn('⚠️  Fetch API not supported, Firebase calls may fail');
  }
  
  return features;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setupErrorHandling();
    checkBrowserSupport();
    initializeApp();
  });
} else {
  // DOM is already loaded
  setupErrorHandling();
  checkBrowserSupport();
  initializeApp();
}

// Export for testing (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeApp,
    logEvent,
    renderCareers,
    createCareerCard
  };
}

// Development helpers
if (process?.env?.NODE_ENV === 'development') {
  // Add debug functions to window for testing
  window.debugCareerGuidance = {
    loadFallbackCareers,
    logEvent,
    renderCareers,
    firebaseAvailable: () => firebaseAvailable,
    careersLoaded: () => careersLoaded
  };
}