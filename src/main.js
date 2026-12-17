import './style.css';

const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

// Product finish selector
const swatches = document.querySelectorAll('.swatch');
const selectedColor = document.querySelector('#selectedColor');
let chosenColor = 'Midnight';
swatches.forEach((swatch) => swatch.addEventListener('click', () => {
  swatches.forEach((item) => item.classList.remove('active'));
  swatch.classList.add('active');
  chosenColor = swatch.dataset.color;
  selectedColor.textContent = `${chosenColor} selected`;
}));

// Working specification accordion: each row opens and closes independently.
document.querySelectorAll('.spec-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    const content = toggle.nextElementSibling;
    toggle.setAttribute('aria-expanded', String(!expanded));
    content.hidden = expanded;
    toggle.querySelector('.spec-icon').textContent = expanded ? '＋' : '−';
  });
});

// Front-end shopping bag. This is a demo cart; it does not place a real order.
const PRODUCT_PRICE = 4999;
const cart = new Map();
const getBagQuantity = () => [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
const addButton = document.querySelector('#addToBag');
const bagMessage = document.querySelector('#bagMessage');
const bagCount = document.querySelector('#bagCount');
const drawerBagCount = document.querySelector('#drawerBagCount');
const bagDrawer = document.querySelector('#bagDrawer');
const bagBackdrop = document.querySelector('#bagBackdrop');
const bagItems = document.querySelector('#bagItems');
const bagSubtotal = document.querySelector('#bagSubtotal');
const checkoutButton = document.querySelector('#checkoutButton');
const checkoutNote = document.querySelector('#checkoutNote');
const bagView = document.querySelector('#bagView');
const checkoutView = document.querySelector('#checkoutView');
const checkoutForm = document.querySelector('#checkoutForm');
const checkoutTotal = document.querySelector('#checkoutTotal');
const orderConfirmation = document.querySelector('#orderConfirmation');
const formatPrice = (amount) => `₹${amount.toLocaleString('en-IN')}`;

function renderBag() {
  const totalQuantity = getBagQuantity();
  bagCount.textContent = totalQuantity;
  drawerBagCount.textContent = `(${totalQuantity})`;
  bagSubtotal.textContent = formatPrice(PRODUCT_PRICE * totalQuantity);
  checkoutTotal.textContent = formatPrice(PRODUCT_PRICE * totalQuantity);
  checkoutButton.disabled = totalQuantity === 0;
  if (totalQuantity === 0) {
    bagItems.innerHTML = '<p class="bag-empty">Your bag is currently empty.</p>';
    return;
  }
  bagItems.innerHTML = [...cart.entries()].map(([color, item]) => `
    <article class="bag-item">
      <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=240&auto=format&fit=crop&q=80" alt="NOVA One headphones">
      <div class="bag-item-info"><h3>NOVA One</h3><p>${color} finish</p><strong>${formatPrice(PRODUCT_PRICE)}</strong>
        <div class="quantity-control"><button type="button" data-quantity="decrease" data-color="${color}" aria-label="Decrease ${color} quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="increase" data-color="${color}" aria-label="Increase ${color} quantity">＋</button></div>
      </div>
      <button class="remove-item" type="button" data-remove-color="${color}" aria-label="Remove ${color} NOVA One from bag">Remove</button>
    </article>`).join('');
}
function openBag() {
  renderBag();
  bagBackdrop.hidden = false;
  bagDrawer.classList.add('is-open');
  bagDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('bag-open');
  document.querySelector('#closeBag').focus();
}
function closeBag() {
  bagDrawer.classList.remove('is-open');
  bagDrawer.setAttribute('aria-hidden', 'true');
  bagBackdrop.hidden = true;
  document.body.classList.remove('bag-open');
}
document.querySelector('#openBag').addEventListener('click', openBag);
document.querySelector('#closeBag').addEventListener('click', closeBag);
bagBackdrop.addEventListener('click', closeBag);
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && bagDrawer.classList.contains('is-open')) closeBag(); });

addButton.addEventListener('click', () => {
  const currentItem = cart.get(chosenColor) || { quantity: 0 };
  cart.set(chosenColor, { quantity: currentItem.quantity + 1 });
  renderBag();
  bagMessage.textContent = `NOVA One (${chosenColor}) added to your bag. Quantity: ${getBagQuantity()}.`;
  addButton.innerHTML = 'Added to bag ✓';
  window.setTimeout(() => { addButton.innerHTML = 'Add to bag <span>↗</span>'; }, 1400);
  openBag();
});
bagItems.addEventListener('click', (event) => {
  const quantityButton = event.target.closest('[data-quantity]');
  const color = quantityButton?.dataset.color;
  const action = quantityButton?.dataset.quantity;
  if (color && cart.has(color)) {
    const nextQuantity = cart.get(color).quantity + (action === 'increase' ? 1 : -1);
    if (nextQuantity <= 0) cart.delete(color);
    else cart.set(color, { quantity: nextQuantity });
  }
  const removeButton = event.target.closest('[data-remove-color]');
  if (removeButton) cart.delete(removeButton.dataset.removeColor);
  renderBag();
});
checkoutButton.addEventListener('click', () => {
  if (getBagQuantity() === 0) return;
  checkoutTotal.textContent = formatPrice(PRODUCT_PRICE * getBagQuantity());
  bagView.hidden = true;
  checkoutView.hidden = false;
  orderConfirmation.hidden = true;
  document.querySelector('#customerName').focus();
});
document.querySelector('#backToBag').addEventListener('click', () => {
  checkoutView.hidden = true;
  bagView.hidden = false;
});
checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!checkoutForm.reportValidity()) return;
  const formData = new FormData(checkoutForm);
  const customerName = String(formData.get('customerName')).trim();
  const orderTotal = PRODUCT_PRICE * getBagQuantity();
  orderConfirmation.innerHTML = `<h3>Thank you, ${customerName.replace(/[&<>\"']/g, '')}!</h3><p>Your demo order has been placed successfully.</p><strong>Order total: ${formatPrice(orderTotal)}</strong><p class="checkout-disclaimer">This is a frontend demonstration only. No payment was collected and no real order was created.</p><button class="button button-dark" id="finishDemoOrder" type="button">Continue browsing</button>`;
  orderConfirmation.hidden = false;
  checkoutForm.hidden = true;
  cart.clear();
  renderBag();
  document.querySelector('#finishDemoOrder').addEventListener('click', () => {
    closeBag();
    checkoutView.hidden = true;
    bagView.hidden = false;
    checkoutForm.reset();
    checkoutForm.hidden = false;
    orderConfirmation.hidden = true;
  });
});

// Newsletter form: validates input and shows a demo-only confirmation.
const newsletterForm = document.querySelector('#newsletterForm');
const newsletterMessage = document.querySelector('#newsletterMessage');
newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = document.querySelector('#email');
  if (!emailInput.checkValidity()) { emailInput.reportValidity(); return; }
  newsletterMessage.textContent = `Thanks — ${emailInput.value.trim()} has been added to this demo signup.`;
  newsletterForm.reset();
});
document.querySelector('#year').textContent = new Date().getFullYear();
renderBag();
