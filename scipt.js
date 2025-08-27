let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - Rp ${item.price.toLocaleString()}`;
    cartItems.appendChild(li);
    total += item.price;
  });
  document.getElementById("total").textContent = "Total: Rp " + total.toLocaleString();

  const waText = encodeURIComponent(
    `Halo, saya ingin pesan:\n${cart.map(c => "- " + c.name).join("\n")}\nTotal: Rp ${total.toLocaleString()}`
  );
  document.getElementById("checkoutBtn").href = `https://wa.me/6281234567890?text=${waText}`;
}

// Modal
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("cartModal").classList.remove("hidden");
});

document.getElementById("closeCart").addEventListener("click", () => {
  document.getElementById("cartModal").classList.add("hidden");
});

// Pencarian produk
document.getElementById("searchInput").addEventListener("input", e => {
  const keyword = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(keyword) ? "block" : "none";
  });
});
let cart = [];
let total = 0;

function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  total += price;

  // update tampilan
  document.getElementById("cart-count").textContent = cart.length;
  document.getElementById("cart-total").textContent = total;

  // update list keranjang
  const cartList = document.getElementById("cart-list");
  const li = document.createElement("li");
  li.textContent = productName + " - Rp " + price;
  cartList.appendChild(li);
}
