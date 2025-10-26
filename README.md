# TransPay Global - Coming Soon Page

A beautiful, luxury-styled Coming Soon page for TransPay Global, built with pure HTML, CSS, and JavaScript.

## 🎨 Design System

This Coming Soon page follows the exact design system from the **transpayglobal2** project:

### Color Palette

- **Primary (Deep Ocean Blue)**: `#2C4A6E`
- **Secondary (Luxe Gold)**: `#C4A962`
- **Gradients**: Sophisticated blue-to-gold transitions
- **Background**: Dark blue gradient with ambient effects

### Typography

- **Font Family**: Inter (Google Fonts)
- **Heading**: Bold, large-scale typography with luxury spacing
- **Body**: Clean, readable text with proper line height

### Visual Effects

- Radial glow effects with animated floating
- Mesh gradient overlays
- Animated particles (30 floating particles)
- Ambient light beams
- Glassmorphism UI elements (backdrop blur)
- Smooth hover transitions and animations

## 🚀 Features

### 1. **Live Countdown Timer**

- Counts down to a specific launch date
- Displays Days, Hours, Minutes, and Seconds
- Automatically updates every second
- Configurable launch date in `script.js`

### 2. **Email Notification Form**

- Email validation
- Success/Error messaging
- Stores emails in localStorage (optional)
- Smooth form interactions
- Responsive design

### 3. **Feature Highlights**

- AI Trading Platform
- Global Opportunities (50+ countries)
- Premium Credit Card ($1,000 - $50,000 limit)
- Interactive hover effects

### 4. **Social Media Links**

- Facebook, Twitter, Instagram, LinkedIn
- Animated hover effects
- Easy to customize

### 5. **Fully Responsive**

- Mobile-first design
- Adapts to all screen sizes
- Optimized for tablets and desktops

### 6. **Performance Optimized**

- Lightweight (no frameworks)
- Smooth animations
- Respects `prefers-reduced-motion`
- Fast loading times

## 📁 File Structure

```
transpay_comingSoon/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Countdown timer, form handling, particles
├── logo.png            # TransPay Global logo
└── README.md           # This file
```

## ⚙️ Configuration

### Setting the Launch Date

Open `script.js` and modify the launch date (line 9):

```javascript
// Set your launch date here (Year, Month (0-11), Day, Hour, Minute, Second)
const launchDate = new Date(2025, 11, 31, 23, 59, 59).getTime();
```

**Note**: Months are 0-indexed (0 = January, 11 = December)

Examples:

- January 1, 2026 at midnight: `new Date(2026, 0, 1, 0, 0, 0)`
- December 31, 2025 at 11:59 PM: `new Date(2025, 11, 31, 23, 59, 59)`

### Updating Social Media Links

In `index.html`, update the `href` attributes in the social links section (around line 220):

```html
<a
  href="https://facebook.com/yourpage"
  class="social-link"
  aria-label="Facebook"
>
  <a
    href="https://twitter.com/yourhandle"
    class="social-link"
    aria-label="Twitter"
  >
    <a
      href="https://instagram.com/yourhandle"
      class="social-link"
      aria-label="Instagram"
    >
      <a
        href="https://linkedin.com/company/yourcompany"
        class="social-link"
        aria-label="LinkedIn"
      ></a></a></a
></a>
```

### Connecting to a Backend

To save emails to a database, modify the `handleSubmit()` function in `script.js`:

```javascript
// Replace the setTimeout simulation with a real API call
fetch("/api/subscribe", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ email: email }),
})
  .then((response) => response.json())
  .then((data) => {
    showMessage("🎉 Thank you! We'll notify you when we launch.", "success");
    emailInput.value = "";
  })
  .catch((error) => {
    showMessage("Something went wrong. Please try again.", "error");
  });
```

## 🌐 Deployment

### Option 1: Simple Web Server

Open the folder in a terminal and run:

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (with npx)
npx serve
```

Then visit `http://localhost:8000`

### Option 2: Static Hosting

Upload the entire folder to:

- **Netlify**: Drag & drop the folder
- **Vercel**: `vercel --prod`
- **GitHub Pages**: Push to a repository and enable Pages
- **AWS S3**: Upload to an S3 bucket with static hosting
- **Firebase Hosting**: `firebase deploy`

### Option 3: Traditional Web Hosting

Upload all files via FTP to your web hosting provider:

- index.html
- styles.css
- script.js
- logo.png

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎭 Customization Guide

### Changing Colors

In `styles.css`, update the CSS variables (lines 15-35):

```css
:root {
  --primary-500: #2c4a6e; /* Main blue color */
  --secondary-500: #c4a962; /* Main gold color */
  /* Add more custom colors */
}
```

### Adjusting Animations

All animations are defined at the bottom of `styles.css`:

- `float`: Floating animation for particles and glows
- `pulse`: Pulsing opacity for light beams
- `slideUp`: Entrance animation for content
- `fadeIn`: Fade in animation for elements
- `scaleIn`: Scale and fade in for logo
- `glow`: Glowing effect for icons
- `gradient`: Animated gradient background

### Changing Particle Count

In `script.js`, modify the particle count (line 100):

```javascript
const particleCount = 30; // Increase or decrease
```

### Modifying Features

In `index.html`, update the feature cards section (around line 152):

```html
<div class="feature-card">
  <div class="feature-icon">
    <!-- Add your SVG icon -->
  </div>
  <div class="feature-content">
    <h3 class="feature-title">Your Feature</h3>
    <p class="feature-description">Your description</p>
  </div>
</div>
```

## 🐛 Troubleshooting

### Countdown not working

- Check that the launch date is set correctly in `script.js`
- Ensure JavaScript is enabled in the browser
- Check browser console for errors

### Images not loading

- Verify `logo.png` exists in the same folder
- Check file path is correct
- Ensure file permissions are correct

### Email form not working

- Check browser console for errors
- Verify the `handleSubmit()` function is being called
- Make sure to connect to a backend API for production

## 📄 License

This Coming Soon page is part of the TransPay Global project.

## 👨‍💻 Development

Created with love using:

- Pure HTML5
- Modern CSS3 (Flexbox, Grid, Custom Properties)
- Vanilla JavaScript (ES6+)
- No dependencies or frameworks

## 🙏 Credits

Design inspired by the **transpayglobal2** project's luxury aesthetic and branding.

---

**TransPay Global** - Your Gateway to Financial Opportunities

For questions or support, please contact the TransPay Global team.
# transpayglobal_comingsoon
