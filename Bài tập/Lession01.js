const products = [
  { id: 1, name: "Khô gà đè tem", price: 36000 },
  { id: 2, name: "Lợn chết gác bếp", price: 600000 },
  { id: 3, name: "Chân gà tàu khựa", price: 18000 }
];

let cart = [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    cart = [];
    localStorage.removeItem("cart");
  }
}

function formatMoney(n) {
  return n.toLocaleString("vi-VN") + " VNĐ";
}

function renderProducts() {
  let grid = document.getElementById("products-grid");
  let html = "";

  for (let i = 0; i < products.length; i++) {
    html += `
      <div class="card">
        <h3>${products[i].name}</h3>
        <p>${formatMoney(products[i].price)}</p>
        <button onclick="addToCart(${products[i].id})">Thêm</button>
      </div>
    `;
  }

  grid.innerHTML = html;
  document.getElementById("product-count-badge").innerText = products.length + " sản phẩm";
}

function addToCart(id) {
  let index = cart.findIndex(item => item.productId === id);

  if (index === -1) {
    let p = products.find(x => x.id === id);
    cart.push({
      productId: p.id,
      name: p.name,
      price: p.price,
      quantity: 1
    });
  } else {
    cart[index].quantity++;
  }

  saveCart();
  renderCart();
}

function updateQuantity(id, delta) {
  let index = cart.findIndex(item => item.productId === id);

  if (index !== -1) {
    cart[index].quantity += delta;

    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  let ok = confirm("Xóa sản phẩm?");
  if (!ok) return;

  cart = cart.filter(item => item.productId !== id);
  saveCart();
  renderCart();
}

function clearCart() {
  let ok = confirm("Xóa toàn bộ giỏ?");
  if (!ok) return;

  cart = [];
  saveCart();
  renderCart();
}

function renderCart() {
  let tbody = document.getElementById("cart-tbody");
  let html = "";

  let totalQty = 0;
  let totalMoney = 0;

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let lineTotal = item.price * item.quantity;

    totalQty += item.quantity;
    totalMoney += lineTotal;

    html += `
      <tr>
        <td>${item.name}</td>
        <td class="right">${formatMoney(item.price)}</td>
        <td class="center">
          <button onclick="updateQuantity(${item.productId}, -1)">-</button>
          ${item.quantity}
          <button onclick="updateQuantity(${item.productId}, 1)">+</button>
        </td>
        <td class="right">${formatMoney(lineTotal)}</td>
        <td class="center">
          <button onclick="removeFromCart(${item.productId})">Xóa</button>
        </td>
      </tr>
    `;
  }

  tbody.innerHTML = html;

  document.getElementById("cart-lines-badge").innerText = cart.length + " dòng";
  document.getElementById("cart-qty-badge").innerText = totalQty + " món";

  document.getElementById("stat-lines").innerText = cart.length;
  document.getElementById("stat-qty").innerText = totalQty;
  document.getElementById("stat-total").innerText = formatMoney(totalMoney);

  document.getElementById("cart-empty").style.display = cart.length === 0 ? "block" : "none";
}

document.getElementById("clear-cart-btn").onclick = clearCart;

loadCart();
renderProducts();
renderCart();