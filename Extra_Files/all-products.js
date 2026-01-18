/* ================================
   ALL PRODUCTS DATA
================================ */

const allProducts = [
  {
    id: 1,
    name: "JBL LIVE 660NC",
    price: 9999,
    oldPrice: 14999,
    img: "https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/241462_0_fogfbg.png",
    page: "product-jbl-660.html"
  },
  {
    id: 2,
    name: "boAt Rockerz 518",
    price: 1299,
    oldPrice: 3990,
    img: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/rockerz-518-red_1875x.png?v=1613457279",
    page: "product-rockerz-518.html"
  },
  {
    id: 3,
    name: "boAt Airdopes 131",
    price: 1099,
    oldPrice: 2990,
    img: "https://www.boat-lifestyle.com/cdn/shop/products/c2386af9-4349-432f-8ba5-2b6aa06025c8.png?v=1744005712",
    page: "product-airpodes-131.html"
  },
  {
    id: 4,
    name: "boAt BassHeads 110",
    price: 449,
    oldPrice: 999,
    img: "https://www.boat-lifestyle.com/cdn/shop/products/bassheads-110-black.png?v=1613742985",
    page: "product-bassheads-110.html"
  },
  {
    id: 5,
    name: "JBL Live 200BT",
    price: 3699,
    oldPrice: 5299,
    img: "https://global.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwddca542b/Live200_Alt_Blue-1605x1605px.png",
    page: "product-jbl-200bt.html"
  },
  {
    id: 6,
    name: "Sony WF-1000XM4",
    price: 19990,
    oldPrice: 24990,
    img: "https://www.myg.in/images/thumbnails/300/300/detailed/80/1_-wf-1000xm4-sony-original-imagcxgjhpasuhn6-removebg-preview.png.png",
    page: "product-sonywf-1000.html"
  },
  {
    id: 7,
    name: "Sony WH-XB910N",
    price: 9999,
    oldPrice: 14999,
    img: "https://cdn1.smartprix.com/rx-iQeePGU1a-w1200-h1200/QeePGU1a.webp",
    page: "product-sonyxb-910n.html"
  },
  {
    id: 8,
    name: "JBL Tune 760NC",
    price: 5999,
    oldPrice: 7999,
    img: "http://127.0.0.1:5500/Source/JBL_TUNE%20_760NC.jpeg",
    page: "product-jbltune-760nc.html"
  },
  {
    id: 9,
    name: "boAt Rockerz 255",
    price: 899,
    oldPrice: 1299,
    img: "https://www.boat-lifestyle.com/cdn/shop/products/255red-PhotoRoom.png-PhotoRoom.png?v=1685699388",
    page: "product-rockerz-225.html"
  },
  {
    id: 10,
    name: "JBL Wave 100",
    price: 2999,
    oldPrice: 6999,
    img: "https://id.jbl.com/dw/image/v2/AAUJ_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwdcfd097d/1.JBL_Wave_VIBE_100TWS_Product%20Images_Hero_Blue.png?sw=537&sfrm=png",
    page: "product-jblwave-100.html"
  },
  {
    id: 11,
    name: "boAt Rockerz 410",
    price: 1599,
    oldPrice: 2999,
    img: "https://www.boat-lifestyle.com/cdn/shop/products/rockerz-410-red_600x.png?v=1613457276",
    page: "product-rockerz-410.html"
  }

];


/* LOAD ALL PRODUCTS */
function loadAllProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  allProducts.forEach(p => {
    grid.innerHTML += `
      <div class="product-card" onclick="openProduct('${p.page}')">
        <img src="${p.img}">
        <div class="stars">★★★★★</div>
        <h4>${p.name}</h4>
        <p class="p-price">₹${p.price} <span>₹${p.oldPrice}</span></p>

        <button class="btn-red"
          onclick="addToCart(event, ${p.id})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

/* OPEN PRODUCT PAGE */
function openProduct(page) {
  window.location.href = page;
}

/* CART */
function addToCart(event, id) {
  event.stopPropagation();

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(product.name + " added to cart");
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = document.getElementById("cartCount");
  if (count) count.innerText = cart.length;
}


