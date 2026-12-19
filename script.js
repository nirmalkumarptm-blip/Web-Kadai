
const products = [
  {
    id: 1, name: "Modern Portfolio Website",
    category: "Portfolio", price: 999,
    description: "A clean and modern portfolio website for showcasing your skills and projects.",
    color: "#e9efff", preview: "MY PORTFOLIO",
    features: ["Responsive design", "Project showcase", "Contact section"],
    technology: "HTML, CSS, JavaScript"
  },
  {
    id: 2, name: "Business Landing Website",
    category: "Business", price: 1499,
    description: "Professional website design for small and growing businesses.",
    color: "#e8f5ef", preview: "BUSINESS",
    features: ["Business introduction", "Services section", "Contact form UI"],
    technology: "HTML, CSS, JavaScript"
  },
  {
    id: 3, name: "E-commerce Website",
    category: "E-commerce", price: 2499,
    description: "A modern online store layout for showcasing products.",
    color: "#fff0e5", preview: "ONLINE STORE",
    features: ["Product listing", "Shopping cart UI", "Responsive layout"],
    technology: "HTML, CSS, JavaScript"
  },
  {
    id: 4, name: "Restaurant Website",
    category: "Restaurant", price: 1299,
    description: "An attractive restaurant website with menu presentation.",
    color: "#f9e9ec", preview: "RESTAURANT",
    features: ["Food menu", "About restaurant", "Contact section"],
    technology: "HTML, CSS, JavaScript"
  },
  {
    id: 5, name: "Education Website",
    category: "Education", price: 1799,
    description: "A website concept for schools, institutes and learning centres.",
    color: "#e9f1f8", preview: "EDUCATION",
    features: ["Course information", "About institute", "Contact section"],
    technology: "HTML, CSS, JavaScript"
  },
  {
    id: 6, name: "Real Estate Website",
    category: "Real Estate", price: 1999,
    description: "A property showcase website for real estate businesses.",
    color: "#f0ebff", preview: "REAL ESTATE",
    features: ["Property showcase", "Property details", "Contact section"],
    technology: "HTML, CSS, JavaScript"
  },
  {
    id: 7, name: "Modern Clinic Website",
    category: "Clinic", price: 1599,
    description: "A professional healthcare website for clinics, dental centres and medical practices.",
    color: "#e5f5f7", preview: "HEALTHCARE",
    features: [
      "Doctor and clinic introduction",
      "Medical services section",
      "Appointment booking UI",
      "Contact and location section",
      "Responsive design"
    ],
    technology: "HTML, CSS, JavaScript"
  }
];

let cart = [];
let currentUser = null;
let showAll = false;

function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

// MOBILE MENU
function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuButton = document.querySelector(".menu-toggle");

  if (!navLinks || !menuButton) return;

  const isOpen = navLinks.classList.toggle("active");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
}

function closeMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuButton = document.querySelector(".menu-toggle");

  if (!navLinks || !menuButton) return;

  navLinks.classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}

// Close menu after clicking navigation links
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// Close menu when clicking outside navigation
document.addEventListener("click", function(event) {
  const navContainer = document.querySelector(".nav-container");

  if (
    navContainer &&
    !navContainer.contains(event.target)
  ) {
    closeMenu();
  }
});

// Close menu with Escape key
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// PRODUCTS
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const sort = document.getElementById("sortSelect").value;

  let filtered = products.filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "new") filtered.sort((a, b) => b.id - a.id);

  if (!showAll) filtered = filtered.slice(0, 6);

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">No matching websites found.</div>';
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image" style="background:${product.color}">
        <span>${product.preview}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <span class="product-category">Ready-made</span>
        </div>
        <div class="product-actions">
          <button class="small-button" onclick="showDetails(${product.id})">View Details</button>
          <button class="small-button buy" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function showAllProducts() {
  showAll = true;
  renderProducts();
}

function filterCategory(category) {
  document.getElementById("searchInput").value = category;
  showAll = true;
  renderProducts();
  document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
}

function showDetails(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  document.getElementById("productDetails").innerHTML = `
    <div class="product-image" style="background:${product.color};height:220px">
      <span>${product.preview}</span>
    </div>
    <span class="product-category">${product.category}</span>
    <h2 style="margin:12px 0">${product.name}</h2>
    <p>${product.description}</p>
    <h3 style="margin-top:20px">Features</h3>
    <ul style="padding:15px 20px">
      ${product.features.map(feature => `<li>${feature}</li>`).join("")}
    </ul>
    <p><strong>Technologies:</strong> ${product.technology}</p>
    <p><strong>Licence:</strong> Single Customer Use. No redistribution or resale.</p>
    <h2 style="margin:18px 0">${formatPrice(product.price)}</h2>
    <p style="font-size:12px;color:#64748b;margin-bottom:15px">
      Demo listing only. Actual preview and downloadable files will be added by the administrator.
    </p>
    <button class="primary-button" onclick="addToCart(${product.id});closeModal('productModal')">Add to Cart</button>
    <button class="secondary-button" onclick="contactBeforePurchase('${product.name.replace(/'/g, "\\'")}')">Contact Before Purchase</button>
  `;

  openModal("productModal");
}

// CART
function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    alert("This website is already in your cart.");
    return;
  }

  cart.push({ ...product });
  updateCart();
  alert("Website added to your cart.");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;

  const items = document.getElementById("cartItems");

  if (!cart.length) {
    items.innerHTML = '<div class="empty-state">Your cart is empty.</div>';
  } else {
    items.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div><strong>${item.name}</strong><br>${formatPrice(item.price)}</div>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cartTotal").textContent = formatPrice(total);
}

function toggleCart() {
  document.getElementById("cartDrawer").classList.toggle("active");
  document.getElementById("cartOverlay").classList.toggle("active");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("active");
  document.getElementById("cartOverlay").classList.remove("active");
}

function checkout() {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  if (!currentUser) {
    closeCart();
    openAuth("login");
    alert("Please login before checkout.");
    return;
  }

  alert("Checkout is not connected yet. Firebase and secure payment integration are required.");
}

function contactBeforePurchase(productName) {
  const subject = encodeURIComponent("Enquiry about " + productName);
  const body = encodeURIComponent("Hello WEB KADAI team,\nI would like to know more about " + productName + ".");
  window.location.href = "mailto:support@webkadai.com?subject=" + subject + "&body=" + body;
}

// MODALS
function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function openAuth(mode) {
  const signup = mode === "signup";

  document.getElementById("authTitle").textContent = signup ? "Create Account" : "Welcome Back";
  document.getElementById("authName").hidden = !signup;
  document.getElementById("authName").required = signup;
  document.getElementById("authSubmit").textContent = signup ? "Create Account" : "Login";

  document.getElementById("authSwitch").innerHTML = signup
    ? 'Already have an account? <a href="#" onclick="openAuth(\'login\')">Login</a>'
    : 'Don\'t have an account? <a href="#" onclick="openAuth(\'signup\')">Sign Up</a>';

  document.getElementById("authMessage").textContent = "";
  openModal("authModal");
}

document.getElementById("authForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("authMessage").textContent =
    "Authentication is not connected yet. Firebase integration is the next step.";
});

function forgotPassword(event) {
  event.preventDefault();
  alert("Password reset will be enabled after Firebase integration.");
}

// Close modal when clicking outside
document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });
});

// PURCHASES
function renderPurchases() {
  const purchaseList = document.getElementById("purchaseList");

  purchaseList.textContent = currentUser
    ? "No completed purchases yet."
    : "Please log in to view your purchases.";
}

// INITIALIZE
updateCart();
renderProducts();
renderPurchases();
