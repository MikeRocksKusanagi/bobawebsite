const drinks = [
  { 
    name: 'Signature Milk Tea', 
    description: 'Black tea with milk.', 
    price: 5.70, 
    image: 'bubble_tea_recipe_062817.png' },
  { 
    name: 'Jasmine Milk Tea', 
    description: 'Jasmine Tea with milk.', 
    price: 5.70,
    image: '306513bc-9827-4d58-97c3-25907c47b073.avif' },
  { 
    name: 'Oolong Milk Tea', 
    description: 'Oolong Tea with milk.', 
    price: 5.70,
    image: 'Oolong-Milk-Tea-96.jpg', size: '70%' },
  { 
    name: 'Thai Tea', 
    description: 'Thai Tea Leaves.', 
    price: 5.70,
    image: 'Thai-Iced-Tea-Boba-6.png' },
  { 
    name: 'Green Thai Tea', 
    description: 'Thai tea but green.', 
    price: 6.10,
    image: 'item-900000005583625644_1733999387.jpg' },
  { 
    name: 'Matcha Latte', 
    description: 'Traditionally handwisked, made with Matcha from Uji, Japan', 
    price: 6.50,
    image: 'v1615479345_how-to-make-a-matcha-latte_hu6qkn.png' },
  { 
    name: 'Strawberry Matcha Latte', 
    description: 'Traditionally handwisked, made with Matcha from Uji, Japan but strawberry', 
    price: 6.75,
    image: 'Iced_Strawberry_Matcha_Latte_Recipe.jpg' },
  { 
    name: 'Double Matcha', 
    description: 'Traditionally handwisked, made with Matcha from Uji, Japan but 2x', 
    price: 6.75,
    image: 'IMG_9130.png' },
  { 
    name: 'Strawberry Yakult', 
    description: 'Yakult made with real strawberry juice.', 
    price: 5.95,
    image: 'STRAWBERRY-FRUIT-YAKULT.jpg' },
  { 
    name: 'Butterfly Pea Milk Tea', 
    description: 'Made with real blue buttefly piss, topped with milk tea.', 
    price: 6.00,
    image: 'butterfly.jpeg' },
  { 
    name: 'Taro Milk Tea', 
    description: 'Creamy taro root with milk and chewy boba.', 
    price: 6.00,
    image: 'taro-milk-tea-recipe-1-735x735.png' },
     
];

const cart = loadCart();
const drinkGrid = document.getElementById('drinkGrid');
const cartGrid = document.getElementById('cartGrid');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const orderBtn = document.getElementById('orderBtn');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('sugargrove-cart')) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem('sugargrove-cart', JSON.stringify(cart));
}


function renderMenu() {
  if (!drinkGrid) return;

  drinkGrid.innerHTML = drinks.map(drink => `
    <article class="card">
      ${drink.image ? `<img src="${drink.image}" alt="${drink.name}" class="card-image">` : ''}
      <h3>${drink.name}</h3>
      <p>${drink.description}</p>
      <div class="price">$${drink.price.toFixed(2)}</div>
      <button type="button" class="btn btn-primary" aria-label="Add ${drink.name} to cart" onclick="addToOrder('${drink.name}')">Add to Order</button>
    </article>
  `).join('');
}

function renderCart() {
  if (!cartGrid) return;
  if (!cart.length) {
    cartGrid.innerHTML = '<p class="text-muted">Your cart is empty. Add a boba from the menu.</p>';
    cartTotal.textContent = '';
    return;
  }

  cartGrid.innerHTML = cart.map(item => `
    <article class="card">
      ${item.image ? `<img src="${item.image}" alt="${item.name}" class="card-image">` : ''}
      <h3>${item.name}</h3>
      <p>Qty: ${item.quantity}</p>
      <p class="price">$${(item.price * item.quantity).toFixed(2)}</p>
      <div class="cart-actions">
        <button type="button" class="btn btn-ghost" onclick="updateQuantity('${item.name}', -1)">-</button>
        <button type="button" class="btn btn-ghost" onclick="updateQuantity('${item.name}', 1)">+</button>
        <button type="button" class="btn btn-ghost" onclick="removeFromCart('${item.name}')">Remove</button>
      </div>
    </article>
  `).join('');

  const totalValue = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `Total: $${totalValue.toFixed(2)}`;
}

function addToOrder(name) {
  const item = drinks.find(d => d.name === name);
  if (!item) return;

  const existing = cart.find(c => c.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart();
  alert(`✅ ${name} added to your cart!`);

  if (window.location.pathname.endsWith('/cart.html') || window.location.pathname.endsWith('cart.html')) {
    renderCart();
  }
}

function removeFromCart(name) {
  const index = cart.findIndex(item => item.name === name);
  if (index > -1) {
    cart.splice(index, 1);
    renderCart();
  }
}

function updateQuantity(name, change) {
  const item = cart.find(c => c.name === name);
  if (!item) return;
  item.quantity += change;
  if (item.quantity < 1) {
    removeFromCart(name);
    return;
  }
  saveCart();
  renderCart();
}

function checkout() {
  if (!cart.length) {
    alert('Your cart is empty. Add something tasty first!');
    return;
  }

  alert(`Thank you for your order! Total: $${cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}`);
  cart.length = 0;
  saveCart();
  renderCart();
}

function contactSubmit(event) {
  event.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please complete every field before sending.';
    formFeedback.style.color = '#b52b2b';
    return;
  }

  formFeedback.textContent = 'Thanks for reaching out! We’ll get back to you shortly.';
  formFeedback.style.color = '#2a7a52';
  contactForm.reset();
}

document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  renderCart();

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkout);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', contactSubmit);
  }

  if (orderBtn && orderBtn.tagName === 'BUTTON') {
    orderBtn.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});
