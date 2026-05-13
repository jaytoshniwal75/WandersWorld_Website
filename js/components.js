/* ============================================================
   WanderWorld Travels - Components (Navbar, Footer, Loading)
   Injected into every page via DOMContentLoaded
   ============================================================ */

const WW_NAV_HTML = `
<!-- Loading Screen -->
<div id="loading-screen">
  <div class="loader-logo">Wander<span>World</span></div>
  <div class="loader-bar"></div>
</div>

<!-- Navbar -->
<nav class="navbar">
  <a href="index.html" class="nav-logo">Wander<span>World</span></a>
  <ul class="nav-links">
    <li><a href="index.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="destinations.html">Destinations</a></li>
    <li><a href="packages.html">Packages</a></li>
    <li><a href="gallery.html">Gallery</a></li>
    <li><a href="blog.html">Blog</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
  <div class="nav-actions">
    <button class="dark-toggle" title="Toggle dark mode">🌙</button>
    <a href="booking.html" class="btn-book-nav">Book Now</a>
    <a href="login.html" class="btn-book-nav" style="background:transparent;border:1.5px solid rgba(255,255,255,0.4)">Login</a>
    <button class="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<!-- Mobile Nav -->
<div class="mobile-nav">
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="destinations.html">Destinations</a>
  <a href="packages.html">Packages</a>
  <a href="gallery.html">Gallery</a>
  <a href="blog.html">Blog</a>
  <a href="contact.html">Contact</a>
  <a href="booking.html" class="btn-primary">Book Now</a>
  <a href="login.html" class="btn-secondary">Login</a>
</div>
`;

const WW_FOOTER_HTML = `
<!-- Newsletter -->
<section class="newsletter-section">
  <div class="container">
    <div class="section-tag" style="justify-content:center;margin:0 auto 1rem;">✉️ Stay Updated</div>
    <h2>Get the Best Travel Deals</h2>
    <p>Subscribe for exclusive offers, travel inspiration, and early bird discounts.</p>
    <form class="newsletter-form" onsubmit="return false;">
      <input type="email" placeholder="Enter your email address..." required />
      <button type="submit" class="btn-primary">Subscribe</button>
    </form>
  </div>
</section>

<!-- Footer -->
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="nav-logo">Wander<span>World</span></div>
        <p>Your trusted travel partner for over 15 years. We create unforgettable journeys across the globe with personalized service and unbeatable value.</p>
        <div class="social-links">
          <a href="#" class="social-link" title="Facebook">f</a>
          <a href="#" class="social-link" title="Instagram">in</a>
          <a href="#" class="social-link" title="Twitter">tw</a>
          <a href="#" class="social-link" title="YouTube">▶</a>
          <a href="#" class="social-link" title="WhatsApp">w</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="destinations.html">Destinations</a></li>
          <li><a href="packages.html">Tour Packages</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="blog.html">Travel Blog</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Our Services</h4>
        <ul>
          <li><a href="#">Flight Booking</a></li>
          <li><a href="#">Hotel Reservations</a></li>
          <li><a href="#">Visa Assistance</a></li>
          <li><a href="#">Travel Insurance</a></li>
          <li><a href="#">Honeymoon Packages</a></li>
          <li><a href="#">Group Tours</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact Us</h4>
        <ul>
          <li><a href="#">📍 123 Travel Street, Mumbai 400001</a></li>
          <li><a href="tel:+919876543210">📞 +91 98765 43210</a></li>
          <li><a href="mailto:hello@wanderworld.com">✉️ hello@wanderworld.com</a></li>
          <li><a href="#">🕐 Mon–Sat: 9am – 7pm</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 WanderWorld Travels. All rights reserved.</p>
      <div style="display:flex;gap:1.5rem;">
        <a href="#" style="color:rgba(255,255,255,.35);font-size:.82rem;">Privacy Policy</a>
        <a href="#" style="color:rgba(255,255,255,.35);font-size:.82rem;">Terms of Service</a>
        <a href="#" style="color:rgba(255,255,255,.35);font-size:.82rem;">Sitemap</a>
      </div>
    </div>
  </div>
</footer>

<!-- Back to Top -->
<button id="back-to-top" title="Back to top">↑</button>

<!-- AI Chatbot -->
<button id="chatbot-toggle" title="Travel Assistant">💬</button>
<div id="chatbot-panel">
  <div class="chatbot-header">
    <div class="chatbot-avatar">✈</div>
    <div class="chatbot-header-info">
      <h4>WanderBot</h4>
      <p>Your AI Travel Assistant</p>
    </div>
    <div class="chatbot-online"></div>
  </div>
  <div class="chatbot-messages">
    <div class="chat-msg bot">👋 Hello! I'm WanderBot, your personal travel assistant. How can I help you plan your dream trip today?</div>
    <div class="chat-msg bot">You can ask me about destinations, packages, visa requirements, and more!</div>
  </div>
  <div class="chatbot-input">
    <input type="text" placeholder="Ask me anything..." />
    <button>➤</button>
  </div>
</div>
`;

// Inject into DOM
document.addEventListener('DOMContentLoaded', () => {
  // Prepend nav
  const navContainer = document.createElement('div');
  navContainer.innerHTML = WW_NAV_HTML;
  document.body.prepend(navContainer);

  // Append footer
  const footerContainer = document.createElement('div');
  footerContainer.innerHTML = WW_FOOTER_HTML;
  document.body.appendChild(footerContainer);
});
