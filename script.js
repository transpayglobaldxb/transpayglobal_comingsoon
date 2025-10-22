// TransPay Global - Coming Soon Page JavaScript

// ===================================
// Countdown Timer Configuration
// ===================================

// Set your launch date here (Year, Month (0-11), Day, Hour, Minute, Second)
// Example: new Date(2025, 11, 31, 23, 59, 59) for December 31, 2025 at 11:59:59 PM
const launchDate = new Date(2025, 11, 31, 23, 59, 59).getTime();

// Update countdown every second
const countdownInterval = setInterval(() => {
  const now = new Date().getTime();
  const distance = launchDate - now;

  // Calculate time units
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Display the countdown
  document.getElementById("days").textContent = formatNumber(days);
  document.getElementById("hours").textContent = formatNumber(hours);
  document.getElementById("minutes").textContent = formatNumber(minutes);
  document.getElementById("seconds").textContent = formatNumber(seconds);

  // If countdown is finished
  if (distance < 0) {
    clearInterval(countdownInterval);
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    // You can add a redirect or show a message when countdown ends
    // window.location.href = '/';
    // Or show a message
    // alert('We are now live!');
  }
}, 1000);

// Format number to always show 2 digits
function formatNumber(num) {
  return num < 10 ? "0" + num : num.toString();
}

// ===================================
// Email Notification Form
// ===================================

function handleSubmit(event) {
  event.preventDefault();

  const emailInput = document.getElementById("emailInput");
  const formMessage = document.getElementById("formMessage");
  const email = emailInput.value.trim();

  // Clear previous messages
  formMessage.textContent = "";
  formMessage.className = "form-message";

  // Validate email
  if (!email) {
    showMessage("Please enter your email address.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  // Here you would typically send the email to your backend
  // For now, we'll just show a success message

  // Simulate API call with setTimeout
  const submitBtn = document.querySelector(".submit-btn");
  submitBtn.disabled = true;
  submitBtn.style.opacity = "0.6";
  submitBtn.innerHTML = "<span>Processing...</span>";

  setTimeout(() => {
    // Success
    showMessage("🎉 Thank you! We'll notify you when we launch.", "success");
    emailInput.value = "";

    // Reset button
    submitBtn.disabled = false;
    submitBtn.style.opacity = "1";
    submitBtn.innerHTML = `
            <span>Notify Me</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
        `;

    // Store email in localStorage (optional)
    storeEmail(email);
  }, 1500);
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show message function
function showMessage(message, type) {
  const formMessage = document.getElementById("formMessage");
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

// Store email in localStorage (optional)
function storeEmail(email) {
  try {
    let emails = JSON.parse(localStorage.getItem("comingSoonEmails") || "[]");
    if (!emails.includes(email)) {
      emails.push(email);
      localStorage.setItem("comingSoonEmails", JSON.stringify(emails));
    }
  } catch (error) {
    console.error("Error storing email:", error);
  }
}

// ===================================
// Animated Particles Generation
// ===================================

function createParticles() {
  const particlesContainer = document.getElementById("particles");
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    // Random animation delay and duration
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particle.style.animationDuration = `${15 + Math.random() * 10}s`;

    particlesContainer.appendChild(particle);
  }
}

// ===================================
// Keyboard Navigation Support
// ===================================

// Allow Enter key to submit form
document.getElementById("emailInput")?.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    handleSubmit(event);
  }
});

// ===================================
// Page Load Animations
// ===================================

window.addEventListener("DOMContentLoaded", () => {
  // Create particles
  createParticles();

  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = "smooth";

  // Initialize countdown immediately
  const now = new Date().getTime();
  const distance = launchDate - now;

  if (distance > 0) {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = formatNumber(days);
    document.getElementById("hours").textContent = formatNumber(hours);
    document.getElementById("minutes").textContent = formatNumber(minutes);
    document.getElementById("seconds").textContent = formatNumber(seconds);
  }
});

// ===================================
// Social Media Links (Update these)
// ===================================

// Update the href attributes in HTML with your actual social media links
// Or handle them programmatically if needed

// ===================================
// Analytics & Tracking (Optional)
// ===================================

// Add your analytics code here if needed
// Example: Google Analytics, Facebook Pixel, etc.

// Track email submissions
function trackEmailSubmission(email) {
  // Add your tracking code here
  // Example: gtag('event', 'email_submit', { email_hash: hashEmail(email) });
  console.log("Email submitted:", email);
}

// ===================================
// Performance Optimization
// ===================================

// Reduce animations on low-end devices
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("*").forEach((element) => {
    element.style.animation = "none";
    element.style.transition = "none";
  });
}

// ===================================
// Utility Functions
// ===================================

// Hash email for privacy in analytics (optional)
function hashEmail(email) {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    const char = email.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

// Console greeting (optional)
console.log(
  "%c✨ TransPay Global ✨",
  "color: #C4A962; font-size: 24px; font-weight: bold;"
);
console.log(
  "%cWe're launching something amazing! Stay tuned.",
  "color: #2C4A6E; font-size: 14px;"
);
