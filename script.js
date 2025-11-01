const productsContainer = document.getElementById("products");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("search");
const toggleTheme = document.getElementById("toggleTheme");
const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItemsDiv = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

let allProducts = [];
let cart = [];

//  Fetch Products
async function loadProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  allProducts = await res.json();

  displayProducts(allProducts);
  loadCategories();
}

//  Display Products
function displayProducts(products) {
  productsContainer.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.image}" />
      <h3>${p.title}</h3>
      <p class="price">$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;

    productsContainer.appendChild(card);
  });
}

//  Load Categories
function loadCategories() {
  const categories = [...new Set(allProducts.map(p => p.category))];
  categoryFilter.innerHTML = `<option value="all">All</option>`;

  categories.forEach(cat => {
    categoryFilter.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

//  Filter by Category
categoryFilter.addEventListener("change", () => {
  const value = categoryFilter.value;

  if (value === "all") displayProducts(allProducts);
  else displayProducts(allProducts.filter(p => p.category === value));
});

//  Search Filter
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  displayProducts(allProducts.filter(p => p.title.toLowerCase().includes(term)));
});

//  Add to Cart
function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

//  Update Cart
function updateCart() {
  cartItemsDiv.innerHTML = "";

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <p>${item.title}</p>
        <p>$${item.price}</p>
        <button onclick="removeItem(${index})">X</button>
      </div>
    `;
  });

  cartTotal.innerText = total.toFixed(2);
  cartCount.innerText = cart.length;
}

//  Remove item
function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

//  Open Cart Panel
cartBtn.addEventListener("click", () => {
  cartPanel.classList.add("show");
});

//  Close Cart Panel
closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("show");
});

//  Dark Mode
let dark = false;

toggleTheme.addEventListener("click", () => {
  dark = !dark;
  document.body.classList.toggle("dark");
});

loadProducts();
