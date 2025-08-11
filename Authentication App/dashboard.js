let loggedInUser = localStorage.getItem("loggedInUser");

if (!loggedInUser) {
  window.location.href = "index.html";
}

document.getElementById("welcomeMessage").innerText = `Welcome, ${loggedInUser}!`;

let products = [
  { name: "Apple 🍎", type: "Fruit" },
  { name: "Banana 🍌", type: "Fruit" },
  { name: "Carrot 🥕", type: "Vegetable" },
  { name: "Broccoli 🥦", type: "Vegetable" },
  { name: "Strawberry 🍓", type: "Fruit" },
  { name: "Potato 🥔", type: "Vegetable" },
  { name: "Orange 🍊", type: "Fruit" },
  { name: "Lettuce 🥬", type: "Vegetable" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts() {
  let search = document.getElementById("searchBox").value.toLowerCase();
  let category = document.getElementById("categoryFilter").value;
  
  let filtered = products.filter(p => {
    let matchesSearch = p.name.toLowerCase().includes(search);
    let matchesCategory = category === "all" || p.type === category;
    return matchesSearch && matchesCategory;
  });

  let productList = document.getElementById("productList");
  productList.innerHTML = "";

  filtered.forEach(product => {
    let card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.type}</p>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(productName) {
  cart.push(productName);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// Initial render
updateCartCount();
renderProducts();
