/* ============================================================
   FreshMart – script.js
   Mini Supermarket | No Login Required
   Uses: filter(), find(), reduce()
   ============================================================ */

// ============================================================
// 1. PRODUCT DATA — Array of Objects
//    Real product images from Unsplash (no API key needed)
// ============================================================

const products = [
  // ================= DRINKS =================
  {
    id: 1,
    name: "Orange Juice",
    category: "Drinks",
    price: 45,
    unit: "1 Liter Bottle",
    description: "Fresh-squeezed orange juice.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80"
  },
  {
    id: 2,
    name: "Green Tea",
    category: "Drinks",
    price: 30,
    unit: "500 ml Bottle",
    description: "Refreshing green tea.",
    image: "https://tuyabeauty.com/cdn/shop/articles/Benefits_of_Green_Tea_For_Skin.jpg?v=1734516840&width=2048"
  },
  {
    id: 11,
    name: "Cola Soda",
    category: "Drinks",
    price: 20,
    unit: "330 ml Can",
    description: "Classic fizzy cola drink.",
    image: "https://images.pexels.com/photos/8880727/pexels-photo-8880727.jpeg"
  },
  {
    id: 12,
    name: "Strawberry Smoothie",
    category: "Drinks",
    price: 65,
    unit: "1 Cup",
    description: "Fresh strawberry smoothie.",
    image: "https://www.theflavorbender.com/wp-content/uploads/2018/01/Almond-Strawberry-Smoothie-The-Flavor-Bender-Featured-Image-SQ-6.jpg"
  },

  // ================= FRUITS =================
  {
    id: 3,
    name: "Red Apple",
    category: "Fruits",
    price: 25,
    unit: "Per Piece",
    description: "Sweet apple.",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&q=80"
  },
  {
    id: 4,
    name: "Banana",
    category: "Fruits",
    price: 20,
    unit: "Per Bunch",
    description: "Fresh bananas.",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80"
  },
  {
    id: 13,
    name: "Watermelon",
    category: "Fruits",
    price: 60,
    unit: "Whole",
    description: "Juicy watermelon.",
    image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=500&q=80"
  },
  {
    id: 14,
    name: "Pineapple",
    category: "Fruits",
    price: 50,
    unit: "Per Piece",
    description: "Sweet pineapple.",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=500&q=80"
  },

  // ================= VEGETABLES =================
  {
    id: 5,
    name: "Broccoli",
    category: "Vegetables",
    price: 35,
    unit: "Per Head",
    description: "Fresh broccoli.",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&q=80"
  },
  {
    id: 6,
    name: "Carrots",
    category: "Vegetables",
    price: 18,
    unit: "500g",
    description: "Organic carrots.",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500&q=80"
  },
  {
    id: 15,
    name: "Tomatoes",
    category: "Vegetables",
    price: 22,
    unit: "500g",
    description: "Fresh tomatoes.",
    image: "https://www.lovefoodhatewaste.com/sites/default/files/styles/twitter_card_image/public/2022-08/Tomatoes-sh769524253.jpg.webp?itok=QYFYzSFr"
  },
  {
    id: 16,
    name: "Cucumber",
    category: "Vegetables",
    price: 15,
    unit: "Per Piece",
    description: "Crunchy cucumber.",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500&q=80"
  },

  // ================= DAIRY =================
  {
    id: 7,
    name: "Fresh Milk",
    category: "Dairy",
    price: 55,
    unit: "1 Liter",
    description: "Fresh milk.",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80"
  },
  {
    id: 8,
    name: "Cheddar Cheese",
    category: "Dairy",
    price: 120,
    unit: "200g",
    description: "Cheddar cheese.",
    image: "https://cdn.castellocheese.com/498cf1/globalassets/world-of-cheese/cheese-type-images/square/cheese-type-cheddar.jpg?width=375&height=530&mode=crop&format=webp"
  },
  {
    id: 17,
    name: "Yogurt",
    category: "Dairy",
    price: 35,
    unit: "1 Cup",
    description: "Healthy yogurt.",
    image: "https://maureenabood.com/wp-content/uploads/2022/02/Yogurt-with-fruit-on-top.jpg"
  },
  {
    id: 18,
    name: "Butter",
    category: "Dairy",
    price: 80,
    unit: "200g",
    description: "Creamy butter.",
    image: "https://t3.ftcdn.net/jpg/02/40/14/70/360_F_240147049_1DKgPqORVBXfHdqh7YZvCgDbQl7LVptM.jpg"
  },

  // ================= SAUCES =================
  {
    id: 9,
    name: "Tomato Ketchup",
    category: "Sauces",
    price: 65,
    unit: "400g",
    description: "Classic ketchup.",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&q=80"
  },
  {
    id: 10,
    name: "Soy Sauce",
    category: "Sauces",
    price: 40,
    unit: "300ml",
    description: "Soy sauce.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/63/Soy_sauce_2.jpg"
  },
  {
    id: 19,
    name: "Chili Sauce",
    category: "Sauces",
    price: 45,
    unit: "250ml",
    description: "Spicy chili sauce.",
    image: "https://www.vindulge.com/wp-content/uploads/2022/07/Enchilada-Sauce-FI.jpg"
  },
  {
    id: 20,
    name: "Mayonnaise",
    category: "Sauces",
    price: 55,
    unit: "300g",
    description: "Creamy mayo.",
    image: "https://chefsmandala.com/wp-content/uploads/2018/03/Mayonnaise.jpg"
  }
];
// ============================================================
// 2. STATE VARIABLES
// ============================================================

let currentCategory = "All"; // Currently selected category
let cart = [];                // Array of cart item objects
let selectedProduct = null;  // Product shown in the detail modal
let modalQty = 1;             // Quantity chosen in the modal

const VAT_RATE = 0.07;        // 7% VAT

// ============================================================
// 3. SECTION NAVIGATION
// ============================================================

function showSection(sectionId) {
  // Hide all sections, then show only the target one
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(sectionId).classList.add("active");

  // Refresh cart when user opens it
  if (sectionId === "section-cart") renderCart();

  // Scroll to top on section change
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================
// 4. RENDER PRODUCTS
//    Uses filter() to show only the right products
// ============================================================

function renderProducts() {
  const grid       = document.getElementById("product-grid");
  const noProducts = document.getElementById("no-products");
  const searchTerm = document.getElementById("nav-search-input").value.toLowerCase().trim();
  const sortVal    = document.getElementById("sort-select").value;

  // --- filter() ---
  // Creates a new array with only items that pass BOTH tests:
  // (1) Category matches the selected filter
  // (2) Product name or category includes the search text
  let filtered = products.filter(function(product) {
    const categoryMatch = (currentCategory === "All") || (product.category === currentCategory);
    const searchMatch   = product.name.toLowerCase().includes(searchTerm)
                       || product.category.toLowerCase().includes(searchTerm);
    return categoryMatch && searchMatch;
  });

  // Sort the filtered results based on user selection
  if (sortVal === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortVal === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortVal === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Update count text
  const countEl = document.getElementById("shop-count");
  countEl.textContent = filtered.length + " product" + (filtered.length !== 1 ? "s" : "") + " found";

  // Update title
  const titleEl = document.getElementById("shop-title");
  titleEl.textContent = currentCategory === "All" ? "All Products" : currentCategory;

  // Clear grid
  grid.innerHTML = "";

  if (filtered.length === 0) {
    noProducts.style.display = "block";
    return;
  }

  noProducts.style.display = "none";

  // Build a card for each product using filtered results
  filtered.forEach(function(product, index) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = (index * 0.05) + "s";

    card.innerHTML = `
      <div class="product-img-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80&auto=format&fit=crop'"
        />
        <span class="product-cat-tag">${product.category}</span>
      </div>
      <div class="product-body">
        <p class="product-name">${product.name}</p>
        <p class="product-unit-text">${product.unit}</p>
        <div class="product-footer">
          <span class="product-price">฿${product.price.toFixed(2)}</span>
          <button class="btn-add" onclick="openModal(${product.id}); event.stopPropagation();" title="Add to cart">+</button>
        </div>
      </div>
    `;

    // Clicking the card body (not the button) also opens modal
    card.addEventListener("click", function() { openModal(product.id); });

    grid.appendChild(card);
  });
}

// ============================================================
// 5. CATEGORY + SEARCH FILTER
// ============================================================

function setCategory(category, btn) {
  currentCategory = category;
  document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
}

function filterProducts() {
  renderProducts();
}

// ============================================================
// 6. PRODUCT DETAIL MODAL
//    Uses find() to get the right product
// ============================================================

function openModal(productId) {
  // --- find() ---
  // Returns the FIRST product whose id matches productId.
  // find() stops searching as soon as it finds a match.
  selectedProduct = products.find(p => p.id === productId);
  if (!selectedProduct) return;

  modalQty = 1; // Reset quantity

  // Fill modal with product data
  document.getElementById("modal-image").src        = selectedProduct.image;
  document.getElementById("modal-image").alt        = selectedProduct.name;
  document.getElementById("modal-category").textContent = selectedProduct.category;
  document.getElementById("modal-name").textContent = selectedProduct.name;
  document.getElementById("modal-unit").textContent = selectedProduct.unit;
  document.getElementById("modal-desc").textContent = selectedProduct.description;
  document.getElementById("modal-price").textContent = "฿" + selectedProduct.price.toFixed(2);
  document.getElementById("modal-per").textContent  = "/ " + selectedProduct.unit;
  document.getElementById("modal-qty").textContent  = modalQty;

  updateModalSubtotal();

  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
  selectedProduct = null;
}

function changeModalQty(change) {
  modalQty += change;
  if (modalQty < 1) modalQty = 1;
  document.getElementById("modal-qty").textContent = modalQty;
  updateModalSubtotal();
}

function updateModalSubtotal() {
  if (!selectedProduct) return;
  const subtotal = selectedProduct.price * modalQty;
  document.getElementById("modal-subtotal").textContent = "฿" + subtotal.toFixed(2);
}

// ============================================================
// 7. CART FUNCTIONS
// ============================================================

function addToCartFromModal() {
  if (!selectedProduct) return;
  addToCart(selectedProduct, modalQty);
  closeModal();

  // Show brief "added" feedback via badge animation
  flashBadge();
}

function addToCart(product, quantity) {
  // Check if this product is already in the cart
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += quantity; // Just increase the quantity
  } else {
    // Push a new item object into the cart array
    cart.push({
      id:       product.id,
      name:     product.name,
      price:    product.price,
      image:    product.image,
      unit:     product.unit,
      category: product.category,
      quantity: quantity
    });
  }

  saveCart();
  updateCartBadge();
}

function removeFromCart(productId) {
  // --- filter() used again here ---
  // Keeps every item EXCEPT the one being removed
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

function changeCartQty(productId, change) {
  // --- find() used again here ---
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  renderCart();
}

// ============================================================
// 8. RENDER CART PAGE
//    Uses reduce() to calculate totals
// ============================================================

function renderCart() {
  const cartItemsEl = document.getElementById("cart-items");
  const cartContent = document.getElementById("cart-content");
  const cartEmpty   = document.getElementById("cart-empty");

  if (cart.length === 0) {
    cartEmpty.style.display   = "flex";
    cartContent.style.display = "none";
    return;
  }

  cartEmpty.style.display   = "none";
  cartContent.style.display = "grid";

  // Build cart item cards
  cartItemsEl.innerHTML = "";

  cart.forEach(function(item) {
    const itemTotal = item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-img">
        <img
          src="${item.image}"
          alt="${item.name}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&q=70&auto=format&fit=crop'"
        />
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-unit">฿${item.price.toFixed(2)} × ${item.quantity}</p>
      </div>
      <div class="cart-item-controls">
        <div class="cart-qty-ctrl">
          <button class="cart-qty-btn" onclick="changeCartQty(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button class="cart-qty-btn" onclick="changeCartQty(${item.id}, +1)">+</button>
        </div>
        <span class="cart-item-total">฿${itemTotal.toFixed(2)}</span>
        <button class="btn-remove" onclick="removeFromCart(${item.id})" title="Remove">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
          </svg>
        </button>
      </div>
    `;

    cartItemsEl.appendChild(div);
  });

  // --- reduce() ---
  // Adds all item totals together into one number (the subtotal)
  // Starting value is 0; for each item we add price × quantity
  const subtotal = cart.reduce(function(total, item) {
    return total + (item.price * item.quantity);
  }, 0);

  const vat        = subtotal * VAT_RATE;    // 7% VAT
  const grandTotal = subtotal + vat;         // Final total

  document.getElementById("subtotal").textContent    = "฿" + subtotal.toFixed(2);
  document.getElementById("vat-amount").textContent  = "฿" + vat.toFixed(2);
  document.getElementById("grand-total").textContent = "฿" + grandTotal.toFixed(2);
}

// ============================================================
// 9. CHECKOUT
// ============================================================

function handleCheckout() {
  if (cart.length === 0) return;

  // Calculate final totals
  const subtotal   = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const vat        = subtotal * VAT_RATE;
  const grandTotal = subtotal + vat;

  // Build receipt HTML for the success page
  let receiptHTML = `<strong style="display:block;margin-bottom:8px;color:#166534;">Receipt</strong>`;

  cart.forEach(item => {
    receiptHTML += `
      <div style="display:flex;justify-content:space-between;padding:4px 0;">
        <span>${item.name} × ${item.quantity}</span>
        <span>฿${(item.price * item.quantity).toFixed(2)}</span>
      </div>`;
  });

  receiptHTML += `
    <hr style="border:none;border-top:1px solid #bbf7d0;margin:12px 0;">
    <div style="display:flex;justify-content:space-between;color:#6b7c6f;">
      <span>Subtotal</span><span>฿${subtotal.toFixed(2)}</span>
    </div>
    <div style="display:flex;justify-content:space-between;color:#6b7c6f;">
      <span>VAT 7%</span><span>฿${vat.toFixed(2)}</span>
    </div>
    <div style="display:flex;justify-content:space-between;font-weight:900;font-size:1.05rem;margin-top:8px;color:#166534;">
      <span>Total Paid</span><span>฿${grandTotal.toFixed(2)}</span>
    </div>`;

  document.getElementById("success-receipt").innerHTML = receiptHTML;

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();

  showSection("section-success");
}

function goHome() {
  showSection("section-home");
  renderProducts();
}

// ============================================================
// 10. LOCALSTORAGE — Save & Load Cart
// ============================================================

function saveCart() {
  localStorage.setItem("fm_cart", JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem("fm_cart");
  cart = saved ? JSON.parse(saved) : [];
}

function updateCartBadge() {
  // --- reduce() again: count total items across all cart entries ---
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = total;
}

function flashBadge() {
  const badge = document.getElementById("cart-count");
  badge.classList.add("pop");
  setTimeout(() => badge.classList.remove("pop"), 300);
}

// ============================================================
// 11. INIT — Run on page load
// ============================================================

function init() {
  loadCart();           // Restore any saved cart
  updateCartBadge();    // Show correct count in navbar
  renderProducts();     // Display all products on the home page
}

window.onload = init;