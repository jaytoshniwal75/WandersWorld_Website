/* ============================================================
   WanderWorld Travels - Main JavaScript
   Handles: Navbar, Loading, Scroll Reveal, Dark Mode,
            Chatbot, Back-to-Top, Counters, Carousel
   ============================================================ */

/* ---------- Loading Screen ---------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const screen = document.getElementById('loading-screen');
    if (screen) screen.classList.add('hidden');
  }, 2200);
});

/* ---------- Navbar Scroll Effect ---------- */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  // Back-to-top
  const btn = document.getElementById('back-to-top');
  if (btn) btn.classList.toggle('visible', window.scrollY > 300);
});

/* ---------- Hamburger Menu ---------- */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- Active Nav Link ---------- */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

/* ---------- Dark Mode Toggle ---------- */
const darkToggle = document.querySelector('.dark-toggle');
const savedMode = localStorage.getItem('ww-dark-mode');
if (savedMode === 'true') document.body.classList.add('dark-mode');
if (darkToggle) {
  darkToggle.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('ww-dark-mode', isDark);
    darkToggle.innerHTML = isDark ? '☀️' : '🌙';
  });
}

/* ---------- Back to Top ---------- */
const backTop = document.getElementById('back-to-top');
if (backTop) {
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Scroll Reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ---------- Animated Counters ---------- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stats-section, .counters-section').forEach(el => {
  counterObserver.observe(el);
});

/* ---------- Testimonial Slider ---------- */
class Slider {
  constructor(wrapper, options = {}) {
    this.wrapper = typeof wrapper === 'string' ? document.querySelector(wrapper) : wrapper;
    if (!this.wrapper) return;
    this.slides = this.wrapper.querySelectorAll('.slide');
    this.current = 0;
    this.autoplayInterval = options.autoplay || 5000;
    this.init();
  }
  init() {
    this.show(0);
    this.setupDots();
    this.setupArrows();
    this.startAutoplay();
  }
  show(index) {
    this.slides.forEach((s, i) => s.classList.toggle('active', i === index));
    this.current = index;
    this.updateDots();
  }
  next() { this.show((this.current + 1) % this.slides.length); }
  prev() { this.show((this.current - 1 + this.slides.length) % this.slides.length); }
  setupDots() {
    const dotsWrap = this.wrapper.parentElement?.querySelector('.slider-dots');
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    this.dots = [];
    this.slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot';
      dot.addEventListener('click', () => this.show(i));
      dotsWrap.appendChild(dot);
      this.dots.push(dot);
    });
    this.updateDots();
  }
  updateDots() {
    if (!this.dots) return;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
  }
  setupArrows() {
    const parent = this.wrapper.parentElement;
    parent?.querySelector('.slider-prev')?.addEventListener('click', () => this.prev());
    parent?.querySelector('.slider-next')?.addEventListener('click', () => this.next());
  }
  startAutoplay() {
    this.timer = setInterval(() => this.next(), this.autoplayInterval);
    this.wrapper.addEventListener('mouseenter', () => clearInterval(this.timer));
    this.wrapper.addEventListener('mouseleave', () => {
      this.timer = setInterval(() => this.next(), this.autoplayInterval);
    });
  }
}

// Init any sliders on page
document.querySelectorAll('.slider-track').forEach(el => new Slider(el));

/* ---------- Wishlist / Favorites ---------- */
let wishlist = JSON.parse(localStorage.getItem('ww-wishlist') || '[]');

function toggleWishlist(btn) {
  const id = btn.getAttribute('data-id');
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.innerHTML = '♡';
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    btn.innerHTML = '♥';
    showToast('Added to wishlist! ❤️');
  }
  localStorage.setItem('ww-wishlist', JSON.stringify(wishlist));
}

function initWishlistBtns() {
  document.querySelectorAll('.dest-card-wishlist').forEach(btn => {
    const id = btn.getAttribute('data-id');
    if (wishlist.includes(id)) { btn.classList.add('active'); btn.innerHTML = '♥'; }
    btn.addEventListener('click', (e) => { e.stopPropagation(); toggleWishlist(btn); });
  });
}
initWishlistBtns();

/* ---------- Toast Notification ---------- */
function showToast(msg, type = 'info') {
  let toast = document.getElementById('ww-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ww-toast';
    toast.style.cssText = `position:fixed;bottom:5rem;right:2rem;background:var(--navy);color:var(--white);
      padding:.75rem 1.5rem;border-radius:99px;font-size:.85rem;z-index:9998;
      transform:translateY(10px);opacity:0;transition:all 0.3s;box-shadow:0 8px 24px rgba(0,0,0,.3)`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 2800);
}

/* ---------- AI Chatbot ---------- */
const chatToggle = document.getElementById('chatbot-toggle');
const chatPanel = document.getElementById('chatbot-panel');
const chatInput = document.querySelector('.chatbot-input input');
const chatSend = document.querySelector('.chatbot-input button');
const chatMessages = document.querySelector('.chatbot-messages');

const botReplies = {
  default: ["That's a great question! Our travel experts can help you plan the perfect trip. Would you like to browse our packages?",
            "I'd love to help! You can explore our destinations page or contact our team for personalized advice.",
            "Sounds exciting! WanderWorld Travels offers premium packages worldwide. Check out our Tours page!"],
  hello: "Hello! Welcome to WanderWorld Travels! ✈️ How can I help you plan your dream trip today?",
  hi: "Hi there! Ready to explore the world? 🌍 I'm your travel assistant!",
  price: "Our packages start from ₹15,000 per person. Visit our Packages page for detailed pricing and offers!",
  booking: "You can book through our Booking page! We accept all major payment methods. Need help?",
  visa: "We provide complete visa assistance for all international destinations. Contact our team for details!",
  beach: "We have amazing beach destinations - Maldives, Goa, Bali, and more! Check our Destinations page 🏖️",
  mountain: "Love the mountains? We have packages for Himalayas, Alps, Andes, and Rockies! ⛰️",
  bye: "Thank you for choosing WanderWorld Travels! Have a wonderful day! ✈️🌟",
  thanks: "You're welcome! Happy travels! 🌍"
};

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  for (const key of Object.keys(botReplies)) {
    if (key !== 'default' && lower.includes(key)) return botReplies[key];
  }
  return botReplies.default[Math.floor(Math.random() * botReplies.default.length)];
}

function addChatMsg(text, type) {
  if (!chatMessages) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatToggle && chatPanel) {
  chatToggle.addEventListener('click', () => chatPanel.classList.toggle('open'));
}

function sendChatMessage() {
  if (!chatInput) return;
  const msg = chatInput.value.trim();
  if (!msg) return;
  addChatMsg(msg, 'user');
  chatInput.value = '';
  setTimeout(() => addChatMsg(getBotReply(msg), 'bot'), 800);
}

if (chatSend) chatSend.addEventListener('click', sendChatMessage);
if (chatInput) chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendChatMessage(); });

/* ---------- Newsletter Form ---------- */
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input && input.value.includes('@')) {
      showToast('🎉 Subscribed successfully!');
      input.value = '';
    } else {
      showToast('Please enter a valid email address');
    }
  });
});

/* ---------- FAQ Accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  if (!question || !answer) return;
  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq-answer').style.maxHeight = '0';
    });
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ---------- Search/Filter ---------- */
function initFilter(inputSelector, cardSelector) {
  const input = document.querySelector(inputSelector);
  if (!input) return;
  input.addEventListener('input', () => {
    const query = input.value.toLowerCase();
    document.querySelectorAll(cardSelector).forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

/* ---------- Currency Converter Widget ---------- */
const currencies = { USD: 1, EUR: 0.93, GBP: 0.79, INR: 83.5, AED: 3.67, JPY: 149, AUD: 1.53, CAD: 1.36 };
const converter = document.querySelector('.currency-converter');
if (converter) {
  const fromSel = converter.querySelector('.from-currency');
  const toSel = converter.querySelector('.to-currency');
  const amountIn = converter.querySelector('.amount-input');
  const result = converter.querySelector('.conversion-result');
  function convert() {
    if (!fromSel || !toSel || !amountIn || !result) return;
    const amt = parseFloat(amountIn.value) || 0;
    const from = fromSel.value;
    const to = toSel.value;
    const converted = (amt / currencies[from]) * currencies[to];
    result.textContent = `${converted.toFixed(2)} ${to}`;
  }
  [fromSel, toSel, amountIn].forEach(el => el?.addEventListener('input', convert));
}

/* ---------- Staggered Card Animation ---------- */
document.querySelectorAll('.stagger-parent').forEach(parent => {
  parent.querySelectorAll('.stagger-child').forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.1}s`;
  });
});
