/* ============================================================
   WanderWorld Travels - Data Module
   All dummy data: destinations, packages, blogs, team
   ============================================================ */

const WW_DATA = {

  /* ---------- Destinations ---------- */
  destinations: [
    { id: 'd1', name: 'Bali, Indonesia', category: 'beaches', price: '₹45,000', rating: 4.9, reviews: 1280, desc: 'Tropical paradise with lush rice terraces, ancient temples, and pristine beaches.', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop', tag: 'Beaches' },
    { id: 'd2', name: 'Swiss Alps', category: 'mountains', price: '₹1,20,000', rating: 4.8, reviews: 980, desc: 'Breathtaking alpine scenery, luxury chalets, and world-class skiing.', img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&auto=format&fit=crop', tag: 'Mountains' },
    { id: 'd3', name: 'Paris, France', category: 'historical', price: '₹95,000', rating: 4.7, reviews: 2100, desc: 'The city of love featuring the Eiffel Tower, world-class cuisine, and timeless art.', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop', tag: 'Historical' },
    { id: 'd4', name: 'Maldives', category: 'beaches', price: '₹1,85,000', rating: 5.0, reviews: 760, desc: 'Crystal-clear waters, overwater bungalows, and vibrant marine life.', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop', tag: 'Luxury' },
    { id: 'd5', name: 'Machu Picchu', category: 'adventure', price: '₹75,000', rating: 4.9, reviews: 1450, desc: 'Ancient Inca citadel nestled high in the Andes, a wonder of the world.', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&auto=format&fit=crop', tag: 'Adventure' },
    { id: 'd6', name: 'Santorini, Greece', category: 'beaches', price: '₹1,10,000', rating: 4.8, reviews: 1890, desc: 'Iconic white-washed architecture, dramatic cliffs, and stunning sunsets.', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&auto=format&fit=crop', tag: 'Beaches' },
    { id: 'd7', name: 'Kyoto, Japan', category: 'historical', price: '₹88,000', rating: 4.9, reviews: 2240, desc: 'Ancient temples, geisha districts, and serene bamboo groves.', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop', tag: 'Historical' },
    { id: 'd8', name: 'Amazon Rainforest', category: 'adventure', price: '₹65,000', rating: 4.7, reviews: 560, desc: 'Immerse in the world\'s largest tropical rainforest, rich in biodiversity.', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop', tag: 'Adventure' },
    { id: 'd9', name: 'Dubai, UAE', category: 'luxury', price: '₹95,000', rating: 4.8, reviews: 3200, desc: 'Futuristic skyline, desert safaris, and unparalleled luxury experiences.', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop', tag: 'Luxury' },
    { id: 'd10', name: 'Goa, India', category: 'beaches', price: '₹18,000', rating: 4.6, reviews: 4500, desc: 'India\'s party capital with golden beaches, Portuguese heritage, and vibrant nightlife.', img: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&auto=format&fit=crop', tag: 'Beaches' },
    { id: 'd11', name: 'Patagonia, Argentina', category: 'adventure', price: '₹1,40,000', rating: 4.9, reviews: 420, desc: 'Dramatic landscapes of glaciers, mountains, and pristine wilderness.', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&auto=format&fit=crop', tag: 'Adventure' },
    { id: 'd12', name: 'Amalfi Coast, Italy', category: 'beaches', price: '₹1,30,000', rating: 4.8, reviews: 1670, desc: 'Dramatic cliffside villages, turquoise waters, and Italian gastronomy.', img: 'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=600&auto=format&fit=crop', tag: 'Beaches' }
  ],

  /* ---------- Tour Packages ---------- */
  packages: [
    {
      id: 'p1', name: 'Bali Bliss Package', duration: '7 Days / 6 Nights', price: '₹45,000',
      originalPrice: '₹58,000', discount: '22% OFF', type: 'international',
      rating: 4.9, reviews: 340, facilities: ['Flights', 'Hotel', 'Meals', 'Tours'],
      img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop',
      badge: 'Best Seller'
    },
    {
      id: 'p2', name: 'Himalayan Trek Adventure', duration: '10 Days / 9 Nights', price: '₹32,000',
      originalPrice: '₹40,000', discount: '20% OFF', type: 'domestic',
      rating: 4.8, reviews: 218, facilities: ['Transport', 'Camping', 'Guide', 'Meals'],
      img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop',
      badge: 'Adventure'
    },
    {
      id: 'p3', name: 'European Grand Tour', duration: '14 Days / 13 Nights', price: '₹1,80,000',
      originalPrice: '₹2,20,000', discount: '18% OFF', type: 'international',
      rating: 4.9, reviews: 512, facilities: ['Flights', '5-Star Hotels', 'All Meals', 'Tours', 'Insurance'],
      img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&auto=format&fit=crop',
      badge: 'Luxury'
    },
    {
      id: 'p4', name: 'Golden Triangle India', duration: '6 Days / 5 Nights', price: '₹22,000',
      originalPrice: '₹28,000', discount: '21% OFF', type: 'domestic',
      rating: 4.7, reviews: 890, facilities: ['Hotel', 'Breakfast', 'Transport', 'Guide'],
      img: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&auto=format&fit=crop',
      badge: 'Heritage'
    },
    {
      id: 'p5', name: 'Maldives Luxury Escape', duration: '5 Days / 4 Nights', price: '₹1,85,000',
      originalPrice: '₹2,10,000', discount: '12% OFF', type: 'international',
      rating: 5.0, reviews: 156, facilities: ['Seaplane', 'Overwater Villa', 'All Inclusive', 'Diving'],
      img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop',
      badge: 'Luxury'
    },
    {
      id: 'p6', name: 'Kerala Backwaters', duration: '5 Days / 4 Nights', price: '₹18,000',
      originalPrice: '₹24,000', discount: '25% OFF', type: 'domestic',
      rating: 4.8, reviews: 1240, facilities: ['Houseboat', 'Meals', 'Transport', 'Spa'],
      img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&auto=format&fit=crop',
      badge: 'Popular'
    }
  ],

  /* ---------- Team Members ---------- */
  team: [
    { name: 'Arjun Sharma', role: 'Founder & CEO', exp: '15 years', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop' },
    { name: 'Priya Mehta', role: 'Head of Operations', exp: '12 years', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop' },
    { name: 'Rahul Nair', role: 'Lead Travel Expert', exp: '10 years', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop' },
    { name: 'Sneha Patel', role: 'Customer Experience', exp: '8 years', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop' }
  ],

  /* ---------- Blog Posts ---------- */
  blogs: [
    {
      id: 'b1', title: '10 Hidden Gems of South East Asia', category: 'Travel Tips',
      date: 'March 15, 2025', readTime: '5 min read', author: 'Priya Mehta',
      img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop',
      excerpt: 'Beyond the usual tourist trail lies a treasure trove of stunning destinations that most travelers miss. We reveal our top 10 hidden gems...'
    },
    {
      id: 'b2', title: 'The Ultimate Budget Travel Guide to Europe', category: 'Budget Travel',
      date: 'February 28, 2025', readTime: '8 min read', author: 'Rahul Nair',
      img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&auto=format&fit=crop',
      excerpt: 'Exploring Europe doesn\'t have to break the bank. With the right planning and insider tips, you can experience the best of Europe on a budget...'
    },
    {
      id: 'b3', title: 'Solo Travel Safety: 15 Essential Tips', category: 'Safety',
      date: 'January 10, 2025', readTime: '6 min read', author: 'Sneha Patel',
      img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&auto=format&fit=crop',
      excerpt: 'Solo travel is one of the most rewarding experiences, but it requires preparation. Here are our expert tips to stay safe while exploring solo...'
    },
    {
      id: 'b4', title: 'Best Monsoon Destinations in India', category: 'Seasonal',
      date: 'December 5, 2024', readTime: '4 min read', author: 'Arjun Sharma',
      img: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=600&auto=format&fit=crop',
      excerpt: 'Monsoon transforms India into a lush green paradise. Discover the most beautiful places to visit during the rainy season...'
    },
    {
      id: 'b5', title: 'Luxury vs Backpacking: Which Style is Right for You?', category: 'Lifestyle',
      date: 'November 20, 2024', readTime: '7 min read', author: 'Priya Mehta',
      img: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&auto=format&fit=crop',
      excerpt: 'Both luxury and backpacking travel have their own unique charm. We break down the pros and cons to help you decide your perfect travel style...'
    },
    {
      id: 'b6', title: 'Top 7 Adventure Sports Destinations Worldwide', category: 'Adventure',
      date: 'October 8, 2024', readTime: '5 min read', author: 'Rahul Nair',
      img: 'https://images.unsplash.com/photo-1430991560040-de0d5048c822?w=600&auto=format&fit=crop',
      excerpt: 'For thrill-seekers and adrenaline junkies, these destinations offer the most exhilarating adventure sports experiences on the planet...'
    }
  ],

  /* ---------- Testimonials ---------- */
  testimonials: [
    {
      text: 'WanderWorld made our honeymoon absolutely magical! The Bali package was perfectly curated with every detail taken care of. We couldn\'t have asked for a better experience.',
      name: 'Ananya & Vikram', location: 'Mumbai, India', rating: 5,
      img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop'
    },
    {
      text: 'The European Grand Tour exceeded all our expectations. From the hotel selections to the guided tours, everything was world-class. Will definitely book with WanderWorld again!',
      name: 'Rohan Kapoor', location: 'Delhi, India', rating: 5,
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop'
    },
    {
      text: 'Best travel agency I\'ve ever used! The Kerala Backwaters trip was so relaxing and well-organized. The team handled everything, I just had to show up and enjoy.',
      name: 'Deepika Sinha', location: 'Bangalore, India', rating: 5,
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop'
    }
  ],

  /* ---------- Gallery Images ---------- */
  gallery: [
    { img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop', cat: 'landscapes', title: 'Alpine Lake View' },
    { img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop', cat: 'beaches', title: 'Tropical Paradise' },
    { img: 'https://images.unsplash.com/photo-1549877452-9c387954fbc2?w=800&auto=format&fit=crop', cat: 'adventure', title: 'Mountain Adventure' },
    { img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&auto=format&fit=crop', cat: 'landscapes', title: 'Misty Mountains' },
    { img: 'https://images.unsplash.com/photo-1601581975053-7c199b2c6e45?w=800&auto=format&fit=crop', cat: 'culture', title: 'Ancient Temple' },
    { img: 'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=800&auto=format&fit=crop', cat: 'culture', title: 'Street Festival' },
    { img: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&auto=format&fit=crop', cat: 'adventure', title: 'Sailing Adventure' },
    { img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop', cat: 'beaches', title: 'Sunset Beach' },
    { img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop', cat: 'landscapes', title: 'Desert Dunes' },
    { img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&auto=format&fit=crop', cat: 'culture', title: 'Historic City' },
    { img: 'https://images.unsplash.com/photo-1551524163-2c7e4f9b8e0e?w=800&auto=format&fit=crop', cat: 'adventure', title: 'Paragliding' },
    { img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop', cat: 'beaches', title: 'Crystal Waters' }
  ],

  /* ---------- FAQ ---------- */
  faqs: [
    { q: 'How far in advance should I book a tour?', a: 'We recommend booking at least 2-3 months in advance for international tours and 2-4 weeks for domestic tours, especially during peak season. This ensures availability and better pricing.' },
    { q: 'What is your cancellation policy?', a: 'Cancellations made 30+ days before departure receive a full refund. 15-29 days prior: 50% refund. Less than 15 days: no refund. However, we offer free date changes with 30 days notice.' },
    { q: 'Do you provide travel insurance?', a: 'Yes! We offer comprehensive travel insurance covering trip cancellation, medical emergencies, lost luggage, and flight delays. We strongly recommend adding insurance to all bookings.' },
    { q: 'Are your tour guides experienced and certified?', a: 'Absolutely! All our guides are certified professionals with extensive knowledge of local history, culture, and geography. Many are native to the destinations they guide in.' },
    { q: 'Can I customize a tour package?', a: 'Yes! We specialize in customized itineraries tailored to your preferences, budget, and travel style. Contact our travel experts for a personalized package.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, net banking, and EMI options. International bookings also accept PayPal and wire transfers.' }
  ]
};

// Export for use in pages
if (typeof module !== 'undefined') module.exports = WW_DATA;
