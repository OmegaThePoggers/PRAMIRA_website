document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  if (typeof allProducts !== "undefined") {
    localStorage.setItem("allProducts", JSON.stringify(allProducts));
  }

  if (!localStorage.getItem("cart")) {
    localStorage.setItem("cart", JSON.stringify([]));
  }

  if (!localStorage.getItem("favorites")) {
    localStorage.setItem("favorites", JSON.stringify([]));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  if (window.location.pathname.endsWith("cart.html")) {
    renderCart();
  }

  if (window.location.pathname.endsWith("favourites.html")) {
    renderFavorites();
  }

  if (window.location.pathname.endsWith("product-detail.html")) {
    renderProductDetail();
  }

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const query = searchInput.value;
        window.location.href = `search.html?q=${query}`;
      }
    });
  }

  if (window.location.pathname.endsWith("search.html")) {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get("q");
    if (query) {
      renderSearchResults(query);
    }
  }
});

function filterProducts(category, gender = "") {
  let products = [...allProducts];

  if (gender) {
    products = products.filter((product) => product.gender === gender);
  }

  if (category) {
    products = products.filter((product) => product.category === category);
  }

  return products;
}

function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  menu.classList.toggle("hidden");
}

function addToCart(productId, quantity = 1) {
  const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    console.error("Product not found:", productId);
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = count;
    element.classList.toggle("hidden", count === 0);
  });
}

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");
  const totalContainer = document.getElementById("cart-total");
  const subtotalContainer = document.getElementById("cart-subtotal");

  if (!container) return;

  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="4" class="text-center py-8">
          <h2 class="text-2xl font-light">Your cart is empty</h2>
          <a href="new-arrivals.html" class="text-lime-600 hover:underline mt-4 inline-block">Continue Shopping</a>
        </td>
      </tr>
    `;
    totalContainer.textContent = "Rs. 0";
    subtotalContainer.textContent = "Rs. 0";
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("tr");
    row.className = "border-b border-gray-700";
    row.innerHTML = `
      <td class="py-4 px-2 flex items-center">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md mr-4">
        <div>
          <p class="font-semibold">${item.name}</p>
          <button class="text-red-500 text-sm hover:underline" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </td>
      <td class="py-4 px-2 text-center">Rs. ${item.price.toLocaleString()}</td>
      <td class="py-4 px-2 text-center">
        <input type="number" value="${item.quantity}" min="1" class="w-16 bg-gray-800 text-white text-center rounded-md" onchange="updateQuantity(${item.id}, this.value)">
      </td>
      <td class="py-4 px-2 text-center">Rs. ${(item.price * item.quantity).toLocaleString()}</td>
    `;
    container.appendChild(row);
    total += item.price * item.quantity;
  });

  subtotalContainer.textContent = `Rs. ${total.toLocaleString()}`;
  totalContainer.textContent = `Rs. ${total.toLocaleString()}`;
}

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function updateQuantity(productId, quantity) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity = parseInt(quantity, 10);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function addToFavorites(productId) {
  const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    console.error("Product not found:", productId);
    return;
  }

  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const existingItem = favorites.find((item) => item.id === productId);

  if (existingItem) {
    alert(`${product.name} is already in your favorites!`);
  } else {
    favorites.push(product);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert(`${product.name} added to favorites!`);
  }
}

function renderFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const container = document.getElementById("favorite-products");

  if (!container) return;

  container.innerHTML = "";

  if (favorites.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-8">
        <h2 class="text-2xl font-light">You have no favorite items yet</h2>
        <a href="new-arrivals.html" class="text-lime-600 hover:underline mt-4 inline-block">Explore Products</a>
      </div>
    `;
    return;
  }

  favorites.forEach((product) => {
    const card = document.createElement("div");
    card.className =
      "product-card bg-white text-black rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all";
    card.innerHTML = `
      <a href="product-detail.html?id=${product.id}">
        <div class="p-4">
          <div class="aspect-square bg-gray-100 mb-3 rounded-md overflow-hidden">
            <img src="${product.image}" alt="${
      product.name
    }" class="w-full h-full object-cover hover:scale-105 transition-transform">
          </div>
          <h3 class="font-light text-lg mb-1">${product.name}</h3>
          <div class="flex justify-between items-center">
            <span class="text-black">Rs. ${product.price.toLocaleString()}</span>
            <button class="text-lime-600 hover:text-lime-800" onclick="event.preventDefault(); addToCart(${product.id})">
              <i data-feather="shopping-bag"></i>
            </button>
          </div>
        </div>
      </a>
    `;
    container.appendChild(card);
  });

  feather.replace();
}

function getSimilarProducts(productId, allProducts) {
  // Sort products by how close their IDs are to the current product
  const sortedProducts = [...allProducts]
    .filter(p => p.id !== productId) // Exclude current product
    .sort((a, b) => Math.abs(a.id - productId) - Math.abs(b.id - productId))
    .slice(0, 5); // Get top 5 closest products

  return sortedProducts;
}

function renderProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));
  const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
  const product = allProducts.find((p) => p.id === productId);

  const container = document.getElementById("product-detail-container");
  const similarContainer = document.getElementById("similar-products");

  if (product) {
    container.innerHTML = `
      <div class="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" />
      </div>

      <div class="text-white">
        <h1 class="text-4xl font-light mb-4">${product.name}</h1>
        <p class="text-gray-300 mb-4">${product.description || ''}</p>
        <p class="text-2xl mb-6">Rs. ${product.price.toLocaleString()}</p>
        <div class="flex items-center gap-4">
          <button class="btn" onclick="addToCart(${product.id})">
            <i data-feather='shopping-bag' class='inline-block mr-2'></i> Add to Cart
          </button>
          <button class="btn" onclick="addToFavorites(${product.id})">
            <i data-feather='heart' class='inline-block mr-2'></i> Add to Favorites
          </button>
        </div>
      </div>
    `;

    // Render similar products
    const similarProducts = getSimilarProducts(productId, allProducts);
    similarContainer.innerHTML = "";
    
    similarProducts.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card bg-white text-black rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all";
      card.innerHTML = `
        <a href="product-detail.html?id=${product.id}">
          <div class="p-4">
            <div class="aspect-square bg-gray-100 mb-3 rounded-md overflow-hidden">
              <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover hover:scale-105 transition-transform">
            </div>
            <h3 class="font-light text-lg mb-1">${product.name}</h3>
            <div class="flex justify-between items-center">
              <span class="text-black">Rs. ${product.price.toLocaleString()}</span>
              <button class="text-lime-600 hover:text-lime-800" onclick="event.preventDefault(); addToCart(${product.id})">
                <i data-feather="shopping-bag"></i>
              </button>
            </div>
          </div>
        </a>
      `;
      similarContainer.appendChild(card);
    });
    
    feather.replace();
  } else {
    container.innerHTML = `<p class="text-center text-gray-400 text-lg">Product not found.</p>`;
    similarContainer.innerHTML = "";
  }
}

function renderSearchResults(query) {
  const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
  const results = allProducts.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const container = document.getElementById("search-results");

  if (!container) return;

  container.innerHTML = "";

  if (results.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-8">
        <h2 class="text-2xl font-light">No results found for "${query}"</h2>
        <a href="new-arrivals.html" class="text-lime-600 hover:underline mt-4 inline-block">Continue Shopping</a>
      </div>
    `;
    return;
  }

  results.forEach((product) => {
    const card = document.createElement("div");
    card.className =
      "product-card bg-white text-black rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all";
    card.innerHTML = `
      <a href="product-detail.html?id=${product.id}">
        <div class="p-4">
          <div class="aspect-square bg-gray-100 mb-3 rounded-md overflow-hidden">
            <img src="${product.image}" alt="${
      product.name
    }" class="w-full h-full object-cover hover:scale-105 transition-transform">
          </div>
          <h3 class="font-light text-lg mb-1">${product.name}</h3>
          <div class="flex justify-between items-center">
            <span class="text-black">Rs. ${product.price.toLocaleString()}</span>
            <button class="text-lime-600 hover:text-lime-800" onclick="event.preventDefault(); addToCart(${product.id})">
              <i data-feather="shopping-bag"></i>
            </button>
          </div>
        </div>
      </a>
    `;
    container.appendChild(card);
  });

  feather.replace();
}
