# Career Guidance System - Landing Page

A modern, accessible, and responsive landing page for the Career Guidance System built with vanilla HTML, CSS, and JavaScript.

## 📁 File Structure

```
frontend/landing_page/
├── index.html          # Main HTML file with semantic structure
├── styles.css          # Complete styling with existing color palette
├── main.js             # JavaScript functionality and Firebase integration
├── assets/
│   ├── logo.svg        # Site logo
│   ├── favicon.svg     # Browser favicon
│   └── hero-illustration.svg  # Hero section illustration
└── README.md           # This documentation
```

## 🚀 Quick Start

### Method 1: Firebase Hosting (Recommended)

```bash
# Navigate to project root
cd /Users/soumitra11/Desktop/CG2.0

# Start Firebase emulators
firebase emulators:start --only hosting,functions

# Open browser
open http://localhost:5002
```

### Method 2: Direct File Access

```bash
# Navigate to landing page directory
cd /Users/soumitra11/Desktop/CG2.0/frontend/landing_page

# Open directly in browser (limited functionality)
open index.html
```

### Method 3: Simple HTTP Server

```bash
# Navigate to frontend directory
cd /Users/soumitra11/Desktop/CG2.0/frontend

# Python 3
python -m http.server 8000

# Node.js (if npx available)
npx serve .

# Open browser
open http://localhost:8000/landing_page/
```

## 🔧 Configuration & Integration

### Firebase Configuration

The landing page dynamically checks for Firebase configuration and loads career data accordingly.

#### Enable Dynamic Career Loading:

1. **Ensure Firebase Config Exists**: The page looks for `../firebase-config.js`
2. **Enable Firestore**: Visit [Firebase Console](https://console.firebase.google.com/) and enable Firestore Database
3. **Seed Career Data**: Run the database seeding script:

```bash
cd /Users/soumitra11/Desktop/CG2.0/backend/cloud_functions
node seed.js
```

#### Firebase Integration Points:

- **Line 202** in `main.js`: Firebase config import path
- **Line 226** in `main.js`: Firestore query for careers
- **Line 149-168** in `main.js`: Analytics integration hooks

### Content Customization

#### Update Hero Content:
Edit `index.html` lines 59-64:
```html
<h1 id="hero-title">Your Custom Title Here</h1>
<p id="hero-sub">Your custom subtitle here.</p>
```

#### Modify Feature Cards:
Update the feature cards in `index.html` lines 102-141.

#### Change Color Palette:
Modify CSS variables in `styles.css` lines 2-23:
```css
:root {
  --blue-deep: #005A87;    /* Primary brand color */
  --blue-sky: #0096C7;     /* Secondary brand color */
  --yellow: #E9C46A;       /* CTA button color */
  /* ... other colors ... */
}
```

### Analytics Integration

The page includes hooks for analytics services. To enable:

#### Firebase Analytics:
Uncomment lines 150-152 in `main.js`:
```javascript
if (window.firebase && window.firebase.analytics) {
  firebase.analytics().logEvent(eventName, eventData);
}
```

#### Google Analytics 4:
Uncomment lines 155-157 in `main.js`:
```javascript
if (window.gtag) {
  gtag('event', eventName, eventData);
}
```

## 🎨 Design System

### Color Palette
- **Primary**: `#005A87` (Deep Blue)
- **Secondary**: `#0096C7` (Sky Blue)
- **Accent**: `#E9C46A` (Yellow)
- **Background**: `#F5F7F8` (Light Gray)
- **Text**: `#333333` (Dark Gray)

### Typography
- **Font Stack**: System fonts (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto`)
- **H1**: `clamp(1.8rem, 4vw, 3rem)`
- **H2**: `clamp(1.5rem, 3vw, 2.2rem)`
- **Body**: `16px` with `1.5` line height

### Breakpoints
- **Mobile**: `< 640px`
- **Tablet**: `640px - 1024px`
- **Desktop**: `> 1024px`

## ♿ Accessibility Features

### Implemented
- ✅ Skip to content link
- ✅ Semantic HTML structure
- ✅ ARIA labels and roles
- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ Color contrast compliance
- ✅ Screen reader compatibility
- ✅ Progressive enhancement

### Testing Accessibility
```bash
# Use built-in browser tools
# Chrome DevTools > Lighthouse > Accessibility audit

# Or test keyboard navigation:
# Tab through all interactive elements
# Ensure all have visible focus indicators
```

## 📱 Responsive Design

### Mobile-First Approach
The page is designed mobile-first with progressive enhancement:

- **Mobile**: Single column layout, stacked elements
- **Tablet**: Two-column grids, optimized spacing
- **Desktop**: Multi-column layouts, side-by-side hero

### Test Responsive Design
```bash
# Chrome DevTools
# Toggle device emulation
# Test breakpoints: 360px, 768px, 1024px, 1440px
```

## 🔄 Dynamic Content

### Career Data Loading
The page attempts to load career data in this order:
1. **Firebase Firestore** (if configured)
2. **Fallback data** (hardcoded in `main.js`)

### Customize Fallback Data
Edit `FALLBACK_CAREERS` array in `main.js` lines 8-33:
```javascript
const FALLBACK_CAREERS = [
  {
    id: 'your-career-id',
    careerName: 'Your Career Name',
    description: 'Career description...',
    skillsRequired: ['Skill 1', 'Skill 2'],
    // ...
  }
];
```

## 🚀 Performance

### Optimizations Included
- Inline critical CSS
- System font stack (no external fonts)
- Optimized SVGs
- Lazy loading for dynamic content
- Minimal JavaScript
- Efficient animations

### Performance Testing
```bash
# Chrome DevTools > Lighthouse > Performance audit
# Target scores: Performance > 90, Accessibility > 95
```

## 🔧 Development

### Local Development
```bash
# Watch for file changes (if using a build tool)
# For pure development, just refresh browser after changes

# Edit files in:
# - index.html (structure & content)
# - styles.css (styling)
# - main.js (functionality)
```

### Debugging JavaScript
```bash
# Open browser console
# Check for debug functions:
window.debugCareerGuidance.loadFallbackCareers()
window.debugCareerGuidance.firebaseAvailable()
```

## 🔗 Integration with Test Page

The landing page integrates seamlessly with the test page:

- **Primary CTA**: `<a href="/test">` routes to test page
- **Navigation**: Header includes test link
- **Firebase Hosting**: Routing handled by `firebase.json` rewrites

## 🐛 Troubleshooting

### Common Issues

#### 1. Styles Not Loading
```bash
# Check file paths in index.html
# Ensure styles.css path: /landing_page/styles.css
```

#### 2. Images Not Loading
```bash
# Check SVG file paths in index.html
# Ensure assets are in: /landing_page/assets/
```

#### 3. Firebase Not Working
```bash
# Check browser console for errors
# Ensure firebase-config.js exists
# Verify Firestore is enabled
```

#### 4. JavaScript Errors
```bash
# Open browser console
# Check for error messages
# Verify main.js is loaded
```

## 📊 Analytics Events

The page tracks these events by default:

- `landing_cta_click` - Primary CTA clicks
- `landing_secondary_cta` - Secondary button clicks
- `careers_loaded` - Dynamic content loading
- `javascript_error` - Error tracking

## 🔒 Security Considerations

- No external dependencies
- No inline scripts
- CSP-friendly code
- Safe DOM manipulation
- Input sanitization where needed

## 🚀 Deployment

### Firebase Hosting
```bash
# Deploy to Firebase Hosting
firebase deploy --only hosting

# Deploy functions too (for dynamic content)
firebase deploy --only hosting,functions
```

### Other Hosting Providers
The page works on any static hosting provider:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

## 📈 Future Enhancements

Consider adding:
- Service Worker for offline functionality
- Web Vitals tracking
- A/B testing hooks
- Advanced animations
- PWA features
- Internationalization

## 📞 Support

For issues or questions:
- Check browser console for error messages
- Verify Firebase configuration
- Test in incognito mode
- Check network requests in DevTools

---

**Built with ❤️ using vanilla web technologies**