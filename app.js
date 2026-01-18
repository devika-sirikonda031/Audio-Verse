// /* ================================
//    PRODUCT DATA
// ================================ */
// const products = [
//   {
//     id: 1,
//     name: "JBL LIVE 660NC",
//     price: 9999,
//     oldPrice: 14999,
//     category: "Headphones",
//     img: "https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/241462_0_fogfbg.png",
//     page: "Extra_Files/Product_JBL live 660NC.html"
//   },
//   {
//     id: 2,
//     name: "boAt Rockerz 518",
//     price: 1299,
//     oldPrice: 3990,
//     category: "Headphones",
//     img: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/rockerz-518-red_1875x.png?v=1613457279",
//     page: "Extra_Files/Product_BoatRockerz 518.html"
//   },
//   {
//     id: 3,
//     name: "boAt Airdopes 131",
//     price: 1099,
//     oldPrice: 2990,
//     category: "Earbuds",
//     img: "https://www.boat-lifestyle.com/cdn/shop/products/c2386af9-4349-432f-8ba5-2b6aa06025c8.png?v=1744005712",
//     page: "Extra_Files/Product_BoatAirpodes131.html"
//   },
//   {
//     id: 4,
//     name: "boAt BassHeads 110",
//     price: 449,
//     oldPrice: 999,
//     category: "Earphones",
//     img: "https://www.boat-lifestyle.com/cdn/shop/products/bassheads-110-black.png?v=1613742985",
//     page: "Extra_Files/Product_boAt BassHeads 110 .html"
//   },
//   {
//     id: 5,
//     name: "boAt Rockerz 410",
//     price: 1599,
//     oldPrice: 2990,
//     category: "Headphones",
//     img: "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/r400-2.png?v=1615232994",
//     page: "Extra_Files/product_rockerz410.html"
//   },
//   {
//     id: 6,
//     name: "JBL Live 200BT",
//     price: 3699,
//     oldPrice: 5299,
//     category: "Neckbands",
//     img: "https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwddca542b/Live200_Alt_Blue-1605x1605px.png",
//     page: "Extra_Files/product_JBL Live 200BT.html"
//   },
//   {
//     id: 7,
//     name: "Sony WH-XB91ON",
//     price: 2999,
//     oldPrice: 6999,
//     category: "Earbuds",
//     img: "https://cdn1.smartprix.com/rx-iQeePGU1a-w1200-h1200/QeePGU1a.webp",
//     page: "Extra_Files/product_sony_xb910n.html"
//   },
//   {
//     id: 8,
//     name: "JBL Tune 760NC",
//     price: 19990,
//     oldPrice: 24990,
//     category: "Headphones",
//     img: "./Source/JBL_TUNE _760NC.jpeg",
//     page: "Extra_Files/product_jbl_tune760nc.html"
//   },
//   {
//     id: 9,
//     name: "boAt Rockerz 255",
//     price: 899,
//     oldPrice: 1299,
//     category: "Neckbands",
//     img: "https://www.boat-lifestyle.com/cdn/shop/products/255red-PhotoRoom.png-PhotoRoom.png?v=1685699388",
//     page: "Extra_Files/Product_boAt Rockerz 225.html"
//   },
//   {
//     id: 10,
//     name: "JBL Wave 100",
//     price: 1299,
//     oldPrice: 3990,
//     category: "Headphones",
//     img: "https://id.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwdcfd097d/1.JBL_Wave_VIBE_100TWS_Product%20Images_Hero_Blue.png",
//     page: "Extra_Files/product_jbl_wave100.html"
//   },
//   {
//     id: 11,
//     name: "Sony WF-1000XM4",
//     price: 19990,
//     oldPrice: 24990,
//     category: "Earbuds",
//     img: "https://www.myg.in/images/thumbnails/300/300/detailed/80/1_-wf-1000xm4-sony-original-imagcxgjhpasuhn6-removebg-preview.png.png",
//     page: "Extra_Files/product_sony_wf1000xm4.html"
//   }
// ];


// /* ================================
//    LOAD PRODUCTS (HOME PAGE)
// ================================ */
// function loadProducts() {
//   const grid = document.getElementById("productGrid");
//   if (!grid) return;

//   grid.innerHTML = "";

//   products.slice(0, 11).forEach(p => {
//     grid.innerHTML += `
//       <div class="product-card" onclick="openProduct('${p.page}')">
//         <img src="${p.img}">
//         <div class="stars">★★★★★</div>
//         <h4>${p.name}</h4>
//         <p class="p-price">₹${p.price} <span>₹${p.oldPrice}</span></p>
//         <button class="btn-red small"
//           onclick="addToCart(event, ${p.id})">
//           Add to Cart
//         </button>
//       </div>
//     `;
//   });

//   grid.innerHTML += `
//     <div class="product-card browse-card"
//          onclick="location.href='all-products.html'">
//       <h3>Browse All Products →</h3>
//     </div>
//   `;
// }


// /* ================================
//    FILTER BY CATEGORY
// ================================ */
// function filterCategory(category) {
//   const grid = document.getElementById("productGrid");
//   if (!grid) return;

//   grid.innerHTML = "";

//   const list =
//     category === "All"
//       ? products.slice(0, 11)
//       : products.filter(p => p.category === category);

//   list.forEach(p => {
//     grid.innerHTML += `
//       <div class="product-card" onclick="openProduct('${p.page}')">
//         <img src="${p.img}">
//         <div class="stars">★★★★★</div>
//         <h4>${p.name}</h4>
//         <p class="p-price">₹${p.price} <span>₹${p.oldPrice}</span></p>
//         <button class="btn-red small"
//           onclick="addToCart(event, ${p.id})">
//           Add to Cart
//         </button>
//       </div>
//     `;
//   });

//   grid.innerHTML += `
//     <div class="product-card browse-card">
//       <h3>Browse All Products →</h3>
//     </div>
//   `;
// }


// /* ================================
//    OPEN PRODUCT PAGE
// ================================ */
// function openProduct(page) {
//   window.location.href = page;
// }


// /* ================================
//    ADD TO CART
// ================================ */
// function addToCart(event, id) {
//   event.stopPropagation();

//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const product = products.find(p => p.id === id);

//   cart.push(product);
//   localStorage.setItem("cart", JSON.stringify(cart));

//   alert(product.name + " added to cart");
// }


// /* ================================
//    LOGIN
// ================================ */
// function loginUser() {
//   const email = document.getElementById("loginEmail").value;
//   const password = document.getElementById("loginPassword").value;

//   if (email === "" || password === "") {
//     alert("Please fill all fields");
//     return;
//   }

//   localStorage.setItem("isLoggedIn", "true");
//   localStorage.setItem("userEmail", email);

//   window.location.href = "../index.html";
// }


// /* ================================
//    SIGNUP
// ================================ */
// function signupUser() {
//   const name = document.getElementById("signupName").value;
//   const email = document.getElementById("signupEmail").value;
//   const password = document.getElementById("signupPassword").value;
//   const confirm = document.getElementById("signupConfirm").value;

//   if (name === "" || email === "" || password === "" || confirm === "") {
//     alert("Please fill all fields");
//     return;
//   }

//   if (password !== confirm) {
//     alert("Passwords do not match");
//     return;
//   }

//   localStorage.setItem("userName", name);
//   localStorage.setItem("userEmail", email);
//   localStorage.setItem("isLoggedIn", "true");

//   window.location.href = "../index.html";
// }

// /* =========================
//    CART FUNCTIONS
// ========================= */

// // Update cart count badge
// function updateCartCount() {
//   const cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const countEl = document.getElementById("cartCount");
//   if (countEl) countEl.innerText = cart.length;
// }

// // Add to cart
// function addToCart(event, id) {
//   event.stopPropagation();

//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const product = products.find(p => p.id === id);
//   if (!product) return;

//   cart.push(product);
//   localStorage.setItem("cart", JSON.stringify(cart));

//   updateCartCount();
//   alert(product.name + " added to cart");
// }

// // Load cart page
// function loadCart() {
//   const container = document.getElementById("cartContainer");
//   const totalEl = document.getElementById("totalPrice");
//   if (!container) return;

//   let cart = JSON.parse(localStorage.getItem("cart")) || [];

//   if (cart.length === 0) {
//     container.innerHTML = "<p style='text-align:center'>Your cart is empty</p>";
//     totalEl.innerText = "";
//     return;
//   }

//   let total = 0;
//   container.innerHTML = "";

//   cart.forEach((item, index) => {
//     total += item.price;

//     container.innerHTML += `
//       <div class="cart-item">
//         <img src="${item.img}">
//         <div class="cart-info">
//           <h4>${item.name}</h4>
//           <p class="cart-price">₹${item.price}</p>
//         </div>
//         <button class="remove-btn" onclick="removeFromCart(${index})">
//           Remove
//         </button>
//       </div>
//     `;
//   });

//   totalEl.innerText = "Total: ₹" + total;
// }

// // Remove item
// function removeFromCart(index) {
//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   cart.splice(index, 1);
//   localStorage.setItem("cart", JSON.stringify(cart));
//   loadCart();
//   updateCartCount();
// }

// // Run cart count on every page
// updateCartCount();






/* ================================
   PRODUCT DATA
================================ */
const products = [
  {
    id: 1,
    name: "JBL LIVE 660NC",
    price: 9999,
    oldPrice: 14999,
    category: "Headphones",
    img: "https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/241462_0_fogfbg.png",
    page: "Extra_Files/product-jbl-660.html"
  },
  {
    id: 2,
    name: "boAt Rockerz 518",
    price: 1299,
    oldPrice: 3990,
    category: "Headphones",
    img: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/rockerz-518-red_1875x.png?v=1613457279",
    page: "Extra_Files/product-rockerz-518.html"
  },
  {
    id: 3,
    name: "boAt Airdopes 131",
    price: 1099,
    oldPrice: 2990,
    category: "Earbuds",
    img: "https://www.boat-lifestyle.com/cdn/shop/products/c2386af9-4349-432f-8ba5-2b6aa06025c8.png?v=1744005712",
    page: "Extra_Files/product-airpodes-131.html"
  },
  {
    id: 4,
    name: "boAt BassHeads 110",
    price: 449,
    oldPrice: 999,
    category: "Earphones",
    img: "https://www.boat-lifestyle.com/cdn/shop/products/bassheads-110-black.png?v=1613742985",
    page: "Extra_Files/product-bassheads-110.html"
  },
  {
    id: 5,
    name: "boAt Rockerz 410",
    price: 1599,
    oldPrice: 2990,
    category: "Headphones",
    img: "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/r400-2.png?v=1615232994",
    page: "Extra_Files/product-rockerz-410.html"
  },
  {
    id: 6,
    name: "JBL Live 200BT",
    price: 3699,
    oldPrice: 5299,
    category: "Neckbands",
    img: "https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwddca542b/Live200_Alt_Blue-1605x1605px.png",
    page: "Extra_Files/product-jbl-200bt.html"
  },
  {
    id: 7,
    name: "Sony WH-XB91ON",
    price: 2999,
    oldPrice: 6999,
    category: "Earbuds",
    img: "https://cdn1.smartprix.com/rx-iQeePGU1a-w1200-h1200/QeePGU1a.webp",
    page: "Extra_Files/product-sonyxb-910n.html"
  },
  {
    id: 8,
    name: "JBL Tune 760NC",
    price: 19990,
    oldPrice: 24990,
    category: "Headphones",
    img: "./Source/JBL_TUNE _760NC.jpeg",
    page: "Extra_Files/product-jbltune-760nc.html"
  },
  {
    id: 9,
    name: "boAt Rockerz 255",
    price: 899,
    oldPrice: 1299,
    category: "Neckbands",
    img: "https://www.boat-lifestyle.com/cdn/shop/products/255red-PhotoRoom.png-PhotoRoom.png?v=1685699388",
    page: "Extra_Files/product-rockerz-225.html"
  },
  {
    id: 10,
    name: "JBL Wave 100",
    price: 1299,
    oldPrice: 3990,
    category: "Headphones",
    img: "https://id.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwdcfd097d/1.JBL_Wave_VIBE_100TWS_Product%20Images_Hero_Blue.png",
    page: "Extra_Files/product-jblwave-100.html"
  },
  {
    id: 11,
    name: "Sony WF-1000XM4",
    price: 19990,
    oldPrice: 24990,
    category: "Earbuds",
    img: "https://www.myg.in/images/thumbnails/300/300/detailed/80/1_-wf-1000xm4-sony-original-imagcxgjhpasuhn6-removebg-preview.png.png",
    page: "Extra_Files/product-sonywf-1000.html"
  }
];

/* ================================
   LOAD PRODUCTS (HOME / ALL)
================================ */
function loadProducts(list = products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  list.forEach(p => {
    grid.innerHTML += `
      <div class="product-card" onclick="openProduct('${p.page}')">
        <img src="${p.img}">
        <div class="stars">★★★★★</div>
        <h4>${p.name}</h4>
        <p class="p-price">₹${p.price} <span>₹${p.oldPrice}</span></p>

        <button class="btn-red small"
          onclick="addToCart(event, ${p.id})">
          Add to Cart
        </button>
      </div>
    `;
  });

  // Browse All only on home page
  if (location.pathname.endsWith("index.html")) {
    grid.innerHTML += `
      <div class="product-card browse-card"
        onclick="location.href='Extra_Files/all-products.html'">
        <h3>Browse All Products →</h3>
      </div>
    `;
  }
}


/* ================================
   FILTER CATEGORY
================================ */
function filterCategory(category) {
  if (category === "All") {
    loadProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    loadProducts(filtered);
  }
}


/* ================================
   OPEN PRODUCT PAGE
================================ */
function openProduct(page) {
  window.location.href = page;
}


/* ================================
   CART FUNCTIONS
================================ */
function addToCart(event, id) {
  event.stopPropagation(); // prevent card click

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  if (!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
  alert(product.name + " added to cart");
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const el = document.getElementById("cartCount");
  if (el) el.innerText = cart.length;
}


/* ================================
   CART PAGE
================================ */
function loadCart() {
  const container = document.getElementById("cartContainer");
  const totalEl = document.getElementById("totalPrice");
  if (!container) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p style='text-align:center'>Your cart is empty</p>";
    totalEl.innerText = "Total: ₹0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p class="cart-price">₹${item.price}</p>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${index})">
          Remove
        </button>
      </div>
    `;
  });

  totalEl.innerText = "Total: ₹" + total;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}


/* ================================
   AUTO RUN
================================ */
updateCartCount();


/* ===============================
   SEARCH FUNCTIONS
=============================== */

function toggleSearch() {
  const box = document.getElementById("searchBox");
  box.style.display = box.style.display === "block" ? "none" : "block";
}

function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const results = document.getElementById("searchResults");

  results.innerHTML = "";

  if (input === "") return;

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(input)
  );

  if (filtered.length === 0) {
    results.innerHTML = `<div class="search-item">No products found</div>`;
    return;
  }

  filtered.forEach(p => {
    results.innerHTML += `
      <div class="search-item"
           onclick="location.href='${p.page}'">
        ${p.name}
      </div>
    `;
  });
}

// nav
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


/* ================= CART FUNCTIONS ================= */

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(product.name + " added to cart");
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = document.getElementById("cartCount");
  if (count) count.innerText = cart.length;
}

