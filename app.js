const results = document.getElementById("results");
const form = document.getElementById("search-form");
let hotels = [];

async function loadHotels() {
  try {
    const res = await fetch("data/hotels.json");
    hotels = await res.json();
    render(hotels);
  } catch (err) {
    results.textContent = "Could not load hotels.";
    console.error(err);
  }
}

function render(list) {
  if (list.length === 0) {
    results.textContent = "No hotels found.";
    return;
  }
  results.innerHTML = list.map(h => `
    <div class="card">
      <h3>${h.name}</h3>
      <p>${h.area} · Rating ${h.rating}</p>
      <p class="price">R${h.price} per night</p>
      <p>${h.available ? "Available" : "Fully booked"}</p>
    </div>
  `).join("");
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = document.getElementById("search-input").value.toLowerCase();
  const max = Number(document.getElementById("max-price").value) || Infinity;
  const filtered = hotels.filter(h =>
    (h.name.toLowerCase().includes(text) || h.area.toLowerCase().includes(text)) &&
    h.price <= max
  );
  render(filtered);
});

loadHotels();