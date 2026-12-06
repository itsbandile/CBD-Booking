const results = document.getElementById("results");
const form = document.getElementById("search-form");
const cartEl = document.getElementById("cart");
const hotels = HOTELS;

// Load the saved cart from the browser (or start empty)
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (err) {
  cart = [];
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function render(list) {
  if (list.length === 0) {
    results.textContent = "No hotels found.";
    return;
  }
  results.innerHTML = list.map(h => {
    const inCart = cart.some(item => item.id === h.id);
    return `
      <div class="card">
        <h3>${h.name}</h3>
        <p>${h.area} · Rating ${h.rating}</p>
        <p class="price">R${h.price} per night</p>
        <p>${h.available ? "Available" : "Fully booked"}</p>
        <button class="add-btn" data-id="${h.id}" ${!h.available || inCart ? "disabled" : ""}>
          ${inCart ? "In cart" : "Add to cart"}
        </button>
      </div>
    `;
  }).join("");
}

function renderCart() {
  if (cart.length === 0) {
    cartEl.textContent = "Your cart is empty.";
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span>${item.name} (${item.area}) - R${item.price}/night</span>
      <button class="remove-btn" data-id="${item.id}">Remove</button>
    </div>
  `).join("") + `<p class="price">Total per night: R${total}</p>`;
}

function currentFilter() {
  const text = document.getElementById("search-input").value.toLowerCase();
  const max = Number(document.getElementById("max-price").value) || Infinity;
  return hotels.filter(h =>
    (h.name.toLowerCase().includes(text) || h.area.toLowerCase().includes(text)) &&
    h.price <= max
  );
}

function refresh() {
  render(currentFilter());
  renderCart();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  refresh();
});

results.addEventListener("click", e => {
  if (!e.target.classList.contains("add-btn")) return;
  const hotel = hotels.find(h => h.id === Number(e.target.dataset.id));
  if (hotel && !cart.some(item => item.id === hotel.id)) {
    cart.push(hotel);
    saveCart();
    refresh();
  }
});

cartEl.addEventListener("click", e => {
  if (!e.target.classList.contains("remove-btn")) return;
  cart = cart.filter(item => item.id !== Number(e.target.dataset.id));
  saveCart();
  refresh();
});

refresh();