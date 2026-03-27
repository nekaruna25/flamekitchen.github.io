// ── SHARED UTILITIES ──────────────────────────────────────────────

// Theme
const themeToggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', saved);
if (themeToggle) {
  themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙';
  themeToggle.addEventListener('click', () => {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
    themeToggle.textContent = t === 'dark' ? '☀️' : '🌙';
  });
}

// Loader
window.addEventListener('load', () => {
  setTimeout(() => {
    const l = document.getElementById('loader');
    if (l) l.classList.add('hide');
  }, 1200);
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
}

// Cart count
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => b.textContent = total);
}
updateCartBadge();

// Add to cart
function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const idx = cart.findIndex(c => c.id === item.id);
  if (idx > -1) cart[idx].qty += (item.qty || 1);
  else cart.push({ ...item, qty: item.qty || 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  showToast('🛒 Added to cart!');
}

// Toast
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// Scroll fade-in
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));

// Active nav link
const path = location.pathname.split('/').pop();
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === path || (path === '' && a.getAttribute('href') === 'index.html')) {
    a.classList.add('active');
  }
});

// ── FOOD DATA ─────────────────────────────────────────────────────
const FOODS = [
  { id: 1, name: 'Spicy Inferno Burger', price: 12.99, category: 'burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', rating: 4.8, desc: 'A towering masterpiece of flame-grilled beef, ghost pepper sauce, crispy onions, and aged cheddar.', ingredients: ['Wagyu Beef Patty','Ghost Pepper Sauce','Aged Cheddar','Crispy Onions','Brioche Bun','Pickles'], badge: 'Best Seller' },
  { id: 2, name: 'Margherita Royal', price: 14.99, category: 'pizza', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', rating: 4.7, desc: 'Wood-fired crust with San Marzano tomatoes, fresh buffalo mozzarella, and fragrant basil.', ingredients: ['San Marzano Tomatoes','Buffalo Mozzarella','Fresh Basil','Olive Oil','Wood-fired Dough'], badge: '30% OFF' },
  { id: 3, name: 'Truffle Fries', price: 7.99, category: 'sides', img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80', rating: 4.6, desc: 'Hand-cut golden fries tossed in truffle oil, parmesan, and fresh herbs.', ingredients: ['Russet Potatoes','Truffle Oil','Parmesan','Rosemary','Sea Salt'], badge: 'New' },
  { id: 4, name: 'Dragon Roll Sushi', price: 18.99, category: 'special', img: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80', rating: 4.9, desc: 'Premium dragon roll with avocado, spicy tuna, and sriracha drizzle.', ingredients: ['Sushi Rice','Spicy Tuna','Avocado','Nori','Sriracha','Sesame Seeds'], badge: 'Chef Pick' },
  { id: 5, name: 'BBQ Chicken Pizza', price: 15.99, category: 'pizza', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', rating: 4.5, desc: 'Smoky BBQ base with grilled chicken, red onion, and three-cheese blend.', ingredients: ['BBQ Sauce','Grilled Chicken','Red Onion','Mozzarella','Cheddar'], badge: '' },
  { id: 6, name: 'Caramel Cheesecake', price: 8.99, category: 'desserts', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80', rating: 4.8, desc: 'New York style cheesecake with salted caramel drizzle and crushed graham cracker crust.', ingredients: ['Cream Cheese','Caramel Sauce','Graham Cracker','Butter','Eggs'], badge: 'New' },
  { id: 7, name: 'Mango Lassi', price: 5.99, category: 'drinks', img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80', rating: 4.7, desc: 'Chilled blend of ripe Alphonso mangoes, full-fat yogurt, and a pinch of cardamom.', ingredients: ['Alphonso Mango','Full-fat Yogurt','Cardamom','Honey','Ice'], badge: '' },
  { id: 8, name: 'Double Smash Burger', price: 16.99, category: 'burger', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', rating: 4.9, desc: 'Two smashed patties, special sauce, caramelized onions, and American cheese.', ingredients: ['2x Beef Patty','Special Sauce','American Cheese','Caramelized Onions','Sesame Bun'], badge: '20% OFF' },
  { id: 9, name: 'Chocolate Lava Cake', price: 9.99, category: 'desserts', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80', rating: 4.8, desc: 'Warm chocolate cake with a molten center, vanilla ice cream, and raspberry coulis.', ingredients: ['Dark Chocolate','Butter','Eggs','Sugar','Vanilla Ice Cream'], badge: 'Popular' },
  { id: 10, name: 'Pepperoni Feast', price: 17.99, category: 'pizza', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80', rating: 4.6, desc: 'Loaded with double pepperoni, extra mozzarella, and oregano on rich tomato sauce.', ingredients: ['Double Pepperoni','Mozzarella','Tomato Sauce','Oregano','Thick Crust'], badge: '' },
  { id: 11, name: 'Cold Brew Coffee', price: 4.99, category: 'drinks', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80', rating: 4.5, desc: 'Slow-steeped 18-hour cold brew, served over ice with cream on request.', ingredients: ['Arabica Beans','Filtered Water','Ice','Optional Cream'], badge: '' },
  { id: 12, name: 'Veggie Supreme Wrap', price: 11.99, category: 'special', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80', rating: 4.4, desc: 'Grilled vegetables, hummus, feta, and mixed greens in a toasted spinach wrap.', ingredients: ['Spinach Wrap','Grilled Veggies','Hummus','Feta','Mixed Greens'], badge: 'Vegan' },
];
