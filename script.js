const products = [
  { id: 1, name: "Laptop", price: 999, category: "electronics" },
  { id: 2, name: "Headphones", price: 199, category: "electronics" },
  { id: 3, name: "T-Shirt", price: 25, category: "clothing" },
  { id: 4, name: "Jeans", price: 60, category: "clothing" },
  { id: 5, name: "JavaScript Book", price: 40, category: "books" },
  { id: 6, name: "HTML & CSS Book", price: 35, category: "books" }
];

let cart = [];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");

function displayProducts(productArray) {
  productList.innerHTML = "";

  productArray.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";

    productDiv.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: $${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    `;

    productList.appendChild(productDiv);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  updateCartCount();
}

function updateCartCount() {
  cartCount.textContent = cart.length;
}

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText);
    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Initial load
displayProducts(products);
