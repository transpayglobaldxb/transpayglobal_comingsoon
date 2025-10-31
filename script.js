// TransPay Global - Coming Soon Page JavaScript

// ===================================
// Countdown Timer Configuration
// ===================================

// Set launch date to 15 days from now
const currentTime = new Date();
const launchDate = new Date(
  currentTime.getTime() + 15 * 24 * 60 * 60 * 1000
).getTime();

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
// Analytics & Tracking (Optional)
// ===================================

// Add your analytics code here if needed
// Example: Google Analytics, Facebook Pixel, etc.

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

// Console greeting (optional)
console.log(
  "%c✨ TransPay Global ✨",
  "color: #C4A962; font-size: 24px; font-weight: bold;"
);
console.log(
  "%cWe're launching something amazing! Stay tuned.",
  "color: #2C4A6E; font-size: 14px;"
);
