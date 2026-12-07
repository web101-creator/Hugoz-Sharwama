[
  {"id":"classic-chicken","name":"Classic Chicken Shawarma","category":"shawarma","description":"Tender chicken, crunchy slaw, creamy sauce, all tucked into a warm wrap.","price":3500,"image":"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=75","alt":"Chicken shawarma wrap"},
  {"id":"beef-shawarma","name":"Beefy Goodness","category":"shawarma","description":"Savoury beef, fresh crunch and our signature Hugoz sauce.","price":4000,"image":"https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=700&q=75","alt":"Grilled beef wrap with fresh greens"},
  {"id":"double-delight","name":"Double Delight","category":"shawarma","description":"Double the filling for the extra-hungry shawarma lover.","price":5500,"image":"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=75","alt":"Hearty meal with fresh ingredients"},
  {"id":"hugoz-combo","name":"Hugoz Combo","category":"combos","description":"Your favourite shawarma with a chilled drink on the side.","price":5000,"image":"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=75","alt":"A satisfying meal with sides"},
  {"id":"party-for-two","name":"Share the Love","category":"combos","description":"Two classic wraps and two drinks. Good things are better shared.","price":8500,"image":"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75","alt":"A colourful meal to share"},
  {"id":"soft-drink","name":"Soft Drink","category":"drinks","description":"A cold can to go with your wrap. Ask us what is available today.","price":700,"image":"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=700&q=75","alt":"Chilled refreshing drink"},
  {"id":"water","name":"Bottled Water","category":"drinks","description":"Cool, refreshing and always a good idea.","price":500,"image":"https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=700&q=75","alt":"Bottle of fresh water"},
  {"id":"extra-cheese","name":"Extra Cheese","category":"extras","description":"A little more melty goodness in your wrap.","price":500,"image":"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=75","alt":"Fresh cheese slices"},
  {"id":"extra-sauce","name":"Extra Hugoz Sauce","category":"extras","description":"Our creamy signature sauce, on the side or inside.","price":300,"image":"https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=700&q=75","alt":"Fresh sauce and herbs"}
]

/* Hugoz Shawarma Spot: small, dependency-free menu, cart and WhatsApp flows. */
const BRANCHES = { apo: { name: 'HSS Apo', phone: '2348067299445' }, karu: { name: 'HSS Karu', phone: '2348130392266' } };
const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
const cart = new Map();
let menu = [];
const menuGrid = document.querySelector('#menu-grid');

function renderMenu(category = 'all') {
  const visible = menu.filter(item => category === 'all' || item.category === category);
  menuGrid.innerHTML = visible.map(item => `<article class="product-card"><div class="product-image"><img loading="lazy" src="${item.image}" alt="${escapeHTML(item.alt)}"><span>${categoryLabel(item.category)}</span></div><div class="product-info"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><div class="product-bottom"><strong>${naira.format(item.price)}</strong><button type="button" class="add-button" data-add="${escapeHTML(item.id)}">Add to order <span aria-hidden="true">+</span></button></div></div></article>`).join('') || '<p class="empty-cart">No items in this category yet.</p>';
}
function categoryLabel(category) { return ({ shawarma: 'Shawarma', combos: 'Combo', drinks: 'Drinks', extras: 'Extras' })[category] || category; }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]); }
function renderCart() {
  const entries = [...cart.values()];
  const itemCount = entries.reduce((sum, row) => sum + row.quantity, 0);
  document.querySelector('#cart-count').textContent = `(${itemCount})`;
  document.querySelector('#cart-items').innerHTML = entries.length ? entries.map(({ item, quantity }) => `<div class="cart-row"><div><strong>${escapeHTML(item.name)}</strong><small>${naira.format(item.price)} each</small></div><div class="quantity"><button type="button" aria-label="Remove one ${escapeHTML(item.name)}" data-qty="${item.id}" data-change="-1">−</button><span>${quantity}</span><button type="button" aria-label="Add one ${escapeHTML(item.name)}" data-qty="${item.id}" data-change="1">+</button></div><strong>${naira.format(item.price * quantity)}</strong></div>`).join('') : '<p class="empty-cart">Your bag is looking hungry. Add something from the menu!</p>';
  document.querySelector('#cart-total').textContent = naira.format(entries.reduce((sum, row) => sum + row.item.price * row.quantity, 0));
}
function adjustCart(id, change) {
  const item = menu.find(row => row.id === id); if (!item) return;
  const next = (cart.get(id)?.quantity || 0) + change;
  if (next <= 0) cart.delete(id); else cart.set(id, { item, quantity: next });
  renderCart();
}
function validNigeriaPhone(raw) { return /^(?:\+?234|0)(?:70|80|81|90|91)\d{8}$/.test(raw.replace(/[\s()-]/g, '')); }
function e164Nigeria(raw) { const phone = raw.replace(/[^\d+]/g, '').replace(/^\+/, ''); return phone.startsWith('234') ? phone : `234${phone.slice(1)}`; }
function openWhatsApp(phone, text) { window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer'); }

fetch('js/menu.json').then(response => { if (!response.ok) throw new Error('Menu unavailable'); return response.json(); }).then(data => { menu = data; renderMenu(); }).catch(() => { menuGrid.innerHTML = '<p class="empty-cart">The menu could not load. Please refresh or message your branch for today’s menu.</p>'; });

document.querySelector('.menu-tabs').addEventListener('click', event => {
  const tab = event.target.closest('[data-category]'); if (!tab) return;
  document.querySelectorAll('.tab').forEach(button => { const active = button === tab; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); });
  renderMenu(tab.dataset.category);
});
menuGrid.addEventListener('click', event => { const button = event.target.closest('[data-add]'); if (button) adjustCart(button.dataset.add, 1); });
document.querySelector('#cart-items').addEventListener('click', event => { const button = event.target.closest('[data-qty]'); if (button) adjustCart(button.dataset.qty, Number(button.dataset.change)); });
document.querySelector('#clear-cart').addEventListener('click', () => { cart.clear(); renderCart(); });

document.querySelector('#order-form').addEventListener('submit', event => {
  event.preventDefault(); const form = event.currentTarget; const data = new FormData(form); const message = document.querySelector('#order-message');
  if (!cart.size) { message.textContent = 'Add at least one item from the menu first.'; return; }
  if (!validNigeriaPhone(data.get('phone'))) { message.textContent = 'Please enter a valid Nigerian mobile number, such as 08012345678.'; form.elements.phone.focus(); return; }
  const branch = BRANCHES[data.get('branch')]; const rows = [...cart.values()].map(row => `• ${row.quantity} × ${row.item.name} — ${naira.format(row.item.price * row.quantity)}`);
  const total = [...cart.values()].reduce((sum, row) => sum + row.item.price * row.quantity, 0);
  const text = [`Hello ${branch.name}! I’d like to place an order:`, '', ...rows, '', `Subtotal: ${naira.format(total)}`, `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`, `Fulfilment: ${data.get('fulfilment')}`, `Address: ${data.get('address') || 'Pickup / to be confirmed'}`, `Notes: ${data.get('notes') || 'None'}`].join('\n');
  openWhatsApp(branch.phone, text); message.textContent = 'Your order is ready in WhatsApp. Please review and send it to the branch.';
});

const bookingDialog = document.querySelector('#booking-dialog');
document.querySelector('#open-booking').addEventListener('click', () => bookingDialog.showModal());
document.querySelector('#booking-form').addEventListener('submit', event => {
  event.preventDefault(); const form = event.currentTarget; const data = new FormData(form); const message = document.querySelector('#booking-message');
  if (!validNigeriaPhone(data.get('phone'))) { message.textContent = 'Please enter a valid Nigerian mobile number, such as 08012345678.'; form.elements.phone.focus(); return; }
  const branch = BRANCHES[data.get('branch')];
  const text = [`Hello ${branch.name}! I’d like to book outdoor service.`, '', `Event: ${data.get('event')}`, `Date: ${data.get('date')}`, `Guests: ${data.get('guests')}`, `Location: ${data.get('location')}`, `Phone: ${data.get('phone')}`].join('\n');
  openWhatsApp(branch.phone, text); message.textContent = 'Your booking request is ready in WhatsApp. Please review and send it.';
});
bookingDialog.addEventListener('click', event => { if (event.target === bookingDialog) bookingDialog.close(); });

const reviews = [
  ['“That first bite had me planning my next order already!”', '— Hugoz food lover'],
  ['“The perfect party treat. Everyone came back for seconds.”', '— Happy event guest'],
  ['“Warm, tasty, and delivered right when I needed it.”', '— Local shawarma fan']
];
let reviewIndex = 0;
function showReview(index) { reviewIndex = (index + reviews.length) % reviews.length; document.querySelector('#review-quote').textContent = reviews[reviewIndex][0]; document.querySelector('#review-name').textContent = reviews[reviewIndex][1]; document.querySelector('#review-dots').textContent = reviews.map((_, i) => i === reviewIndex ? '●' : '○').join(' '); document.querySelector('#review-dots').setAttribute('aria-label', `Review ${reviewIndex + 1} of ${reviews.length}`); }
document.querySelector('#review-prev').addEventListener('click', () => showReview(reviewIndex - 1));
document.querySelector('#review-next').addEventListener('click', () => showReview(reviewIndex + 1));

const lightbox = document.querySelector('#lightbox');
document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => { const image = button.querySelector('img'); lightbox.querySelector('img').src = image.src; lightbox.querySelector('img').alt = image.alt; lightbox.querySelector('p').textContent = button.dataset.lightbox; lightbox.showModal(); }));
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => { const expanded = menuToggle.getAttribute('aria-expanded') === 'true'; menuToggle.setAttribute('aria-expanded', String(!expanded)); menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation'); document.querySelector('#site-nav').classList.toggle('nav-open', !expanded); });
document.querySelectorAll('#site-nav a').forEach(link => link.addEventListener('click', () => { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation'); document.querySelector('#site-nav').classList.remove('nav-open'); }));

// Respect reduced-motion settings; reveal content as it enters the viewport.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
document.querySelector('#year').textContent = new Date().getFullYear();
