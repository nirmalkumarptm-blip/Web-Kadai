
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

// PRICE FORMAT
function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

// ==================================
// HEADER - MOBILE NAVIGATION
// ==================================

function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuButton = document.querySelector(".menu-toggle");

  if (!navLinks || !menuButton) return;

  const isOpen = !navLinks.classList.contains("active");

  navLinks.classList.toggle("active", isOpen);

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  menuButton.textContent = isOpen ? "✕" : "☰";
}

function closeMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuButton = document.querySelector(".menu-toggle");

  if (!navLinks || !menuButton) return;

  navLinks.classList.remove("active");

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  menuButton.textContent = "☰";
}

// ==================================
// HEADER - ACTIVE NAVIGATION
// ==================================

function updateActiveNavigation() {
  const navLinks = document.querySelectorAll(".nav-links a");

  if (!navLinks.length) return;

  const header = document.querySelector(".header");
  const headerHeight = header ? header.offsetHeight : 0;

  const activationPoint =
    window.scrollY + headerHeight + 120;

  let currentSection = "home";
  let closestSectionPosition = -Infinity;

  navLinks.forEach(link => {
    const targetId = link.getAttribute("href");

    if (!targetId || !targetId.startsWith("#")) return;

    const section = document.querySelector(targetId);

    if (!section) return;

    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY;

    if (
      sectionPosition <= activationPoint &&
      sectionPosition > closestSectionPosition
    ) {
      closestSectionPosition = sectionPosition;
      currentSection = targetId.substring(1);
    }
  });

  navLinks.forEach(link => {
    const isActive =
      link.getAttribute("href") === "#" + currentSection;

    if (isActive) {
      link.setAttribute("aria-current", "page");
      link.style.color = "#2563eb";
      link.style.fontWeight = "800";
      link.style.textDecoration = "underline";
      link.style.textDecorationColor = "#2563eb";
      link.style.textUnderlineOffset = "6px";
    } else {
      link.removeAttribute("aria-current");
      link.style.color = "";
      link.style.fontWeight = "";
      link.style.textDecoration = "";
      link.style.textDecorationColor = "";
      link.style.textUnderlineOffset = "";
    }
  });
}

// Navigation link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    closeMenu();

    window.setTimeout(updateActiveNavigation, 150);
  });
});

// Close menu when clicking outside header
document.addEventListener("click", event => {
  const navContainer = document.querySelector(".nav-container");

  if (
    navContainer &&
    !navContainer.contains(event.target)
  ) {
    closeMenu();
  }
});

// Close menu and overlays with Escape key
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  closeMenu();
  closeCart();

  document.querySelectorAll(".modal.active").forEach(modal => {
    modal.classList.remove("active");
  });
});

// Active navigation on scroll
let navigationUpdateRequested = false;

window.addEventListener("scroll", () => {
  if (navigationUpdateRequested) return;

  navigationUpdateRequested = true;

  window.requestAnimationFrame(() => {
    updateActiveNavigation();
    navigationUpdateRequested = false;
  });
}, { passive: true });

window.addEventListener("resize", updateActiveNavigation);

// ==================================
// PRODUCTS
// ==================================

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  if (!grid || !searchInput || !sortSelect) return;

  const search = searchInput.value.toLowerCase().trim();
  const sort = sortSelect.value;

  let filtered = products.filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "new") {
    filtered.sort((a, b) => b.id - a.id);
  }

  if (!showAll) {
    filtered = filtered.slice(0, 6);
  }

  if (!filtered.length) {
    grid.innerHTML =
      '<div class="empty-state">No matching websites found.</div>';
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
          <button class="small-button" onclick="showDetails(${product.id})">
            View Details
          </button>

          <button class="small-button buy" onclick="addToCart(${product.id})">
            Add to Cart
          </button>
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
  const searchInput = document.getElementById("searchInput");

  if (!searchInput) return;

  searchInput.value = category;
  showAll = true;

  renderProducts();

  document.getElementById("explore").scrollIntoView({
    behavior: "smooth"
  });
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

    <button class="primary-button" onclick="addToCart(${product.id});closeModal('productModal')">
      Add to Cart
    </button>

    <button class="secondary-button" onclick="contactBeforePurchase('${product.name.replace(/'/g, "\\'")}')">
      Contact Before Purchase
    </button>
  `;

  openModal("productModal");
}

// ==================================
// CART
// ==================================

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
  const cartCount = document.getElementById("cartCount");
  const items = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartCount || !items || !cartTotal) return;

  cartCount.textContent = cart.length;

  if (!cart.length) {
    items.innerHTML =
      '<div class="empty-state">Your cart is empty.</div>';
  } else {
    items.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br>
          ${formatPrice(item.price)}
        </div>

        <button onclick="removeFromCart(${item.id})">
          Remove
        </button>
      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  cartTotal.textContent = formatPrice(total);
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");

  if (!drawer || !overlay) return;

  const isOpen = !drawer.classList.contains("active");

  drawer.classList.toggle("active", isOpen);
  overlay.classList.toggle("active", isOpen);

  drawer.setAttribute("aria-hidden", String(!isOpen));
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");

  if (!drawer || !overlay) return;

  drawer.classList.remove("active");
  overlay.classList.remove("active");

  drawer.setAttribute("aria-hidden", "true");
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

  alert(
    "Checkout is not connected yet. Firebase and secure payment integration are required."
  );
}

function contactBeforePurchase(productName) {
  const subject = encodeURIComponent("Enquiry about " + productName);

  const body = encodeURIComponent(
    "Hello WEB KADAI team,\nI would like to know more about " + productName + "."
  );

  window.location.href =
    "mailto:support@webkadai.com?subject=" + subject + "&body=" + body;
}

// ==================================
// MODALS
// ==================================

function openModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.add("active");
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.remove("active");
  }
}

function openAuth(mode) {
  const signup = mode === "signup";

  const authTitle = document.getElementById("authTitle");
  const authName = document.getElementById("authName");
  const authSubmit = document.getElementById("authSubmit");
  const authSwitch = document.getElementById("authSwitch");
  const authMessage = document.getElementById("authMessage");

  if (
    !authTitle ||
    !authName ||
    !authSubmit ||
    !authSwitch ||
    !authMessage
  ) return;

  authTitle.textContent =
    signup ? "Create Account" : "Welcome Back";

  authName.hidden = !signup;
  authName.required = signup;

  authSubmit.textContent =
    signup ? "Create Account" : "Login";

  authSwitch.innerHTML = signup
    ? 'Already have an account? <a href="#" onclick="openAuth(\'login\');return false;">Login</a>'
    : 'Don\'t have an account? <a href="#" onclick="openAuth(\'signup\');return false;">Sign Up</a>';

  authMessage.textContent = "";

  openModal("authModal");
}

const authForm = document.getElementById("authForm");

if (authForm) {
  authForm.addEventListener("submit", event => {
    event.preventDefault();

    const authMessage = document.getElementById("authMessage");

    if (authMessage) {
      authMessage.textContent =
        "Authentication is not connected yet. Firebase integration is the next step.";
    }
  });
}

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

// ==================================
// PURCHASES
// ==================================

function renderPurchases() {
  const purchaseList = document.getElementById("purchaseList");

  if (!purchaseList) return;

  purchaseList.textContent = currentUser
    ? "No completed purchases yet."
    : "Please log in to view your purchases.";
}

// ==================================
// INITIALIZE
// ==================================

function initializeWebsite() {
  const menuButton = document.querySelector(".menu-toggle");

  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  }

  updateCart();
  renderProducts();
  renderPurchases();
  updateActiveNavigation();
}

initializeWebsite();
