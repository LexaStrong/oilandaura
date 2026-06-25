// ============================================================
// OIL & AURA — App Logic
// ============================================================

'use strict';

// ── Product Data (exact from oilandaura.bareconnect.com) ──

const PRODUCTS = [
  {
    "id": "e032b944",
    "name": "Perfume oils",
    "price": 35,
    "variants": {
      "size": [
        "6ml"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/e9e8c8d8-5daf-414e-b442-536ddb7bcf55/0812x0yM40mLM2HStx9RkSKEHsY30dhf4p9beZcw.jpeg",
    "category": "Perfumes",
    "categoryTag": "All"
  },
  {
    "id": "2f5ecd74",
    "name": "Ur way",
    "price": 160,
    "variants": {
      "size": [
        "100ml"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/db8925da-11ec-4bb1-a564-4cf33b98efb5/otahkXx17ejFv9RbvRXEz1LHxXwqiHRycgA5agv8.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "8aeef1ac",
    "name": "Elysia",
    "price": 160,
    "variants": {
      "size": [
        "100ml"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/6d31ae7c-6daf-494a-8e5c-60e164e5d116/8ln2X0o3gEGc2I8J6ZjsLDVkgQVI6OhSGNiT7Ogk.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "7130e3aa",
    "name": "Barakkat",
    "price": 160,
    "variants": {
      "size": [
        "100ml"
      ],
      "color": [
        "White",
        "black",
        "red"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/2f71f2bf-5fe0-4512-b148-a2f9a32d801c/Dqggl5NlTn2FWKebj0sIY7QWHihf0d2FBlXqd3rn.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "a378a47f",
    "name": "Body splash",
    "price": 0,
    "variants": {
      "size": [
        "50ml"
      ],
      "color": [
        "pink",
        "Red",
        "yellow",
        "blue",
        "purple"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/852624da-0092-4768-88fb-bcab0987f5e8/bg0HF6MMFLKUZ4vznrFVNuxsh3zmzZTTAjVQ1umM.jpeg",
    "category": "Body splashes",
    "categoryTag": "Body splashes"
  },
  {
    "id": "5eb97cca",
    "name": "Chilly",
    "price": 85,
    "variants": {
      "color": [
        "white&purple",
        "Green",
        "Blue",
        "White&Blue",
        "purple"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/bbe0321e-c85b-41d6-8323-473412375b1e/Yl2ybqInqdzwUJgY8cEU4yxKpFrFEnbv6pJ7SK8v.jpeg",
    "category": "Fem wash",
    "categoryTag": "Fem wash"
  },
  {
    "id": "6eeabec3",
    "name": "Tomford Noir",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/9e2e6838-bf55-4b77-90f3-02e2596ce104/Y2nDmNgvbn35bEoZMsh20S3EQx7bTmcqU2fcu5Xo.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "863825c9",
    "name": "Black Opium",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/2aea3d03-9f8b-49e4-be24-27acfef96882/8iyAIHxc0yfxJHeILfzBmsOlZnlT1VkqkkTXHyFp.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "6d675366",
    "name": "Chloe",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/e5948240-33e0-4fb1-a616-441f57842319/PGRk89843QUStaY9DijXl6hFYo1DxCwiayaWCThz.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "007aec91",
    "name": "Lancome paris",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/8e4b5abf-b141-4da8-a155-0c4abcc0d775/DkdvwaTFDjEdoOnyFnQHBDjMHU6GMku94uEtNGci.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "d10eab01",
    "name": "Versace Eros",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/b4a5b0d0-0e45-4b55-9465-ed3dfeae982e/VS5iZJX55mpmY6PYYUIFq1A2lxbDXRjgShWp0Gpz.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "eed639cb",
    "name": "One Million",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/73722ea5-3b0a-4ae3-9876-d92fc1ab6610/SPP216Yl71JmhuE0JCdWwgv2KYyIuT55GcmAM5wX.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "943c7f81",
    "name": "Creed aventus",
    "price": 85,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/133a7ae8-d0b0-4dc0-aa0d-3312caab48ed/UTI4gOjBIUJSF0xWDVrAAqIn5J0kKsjLyWB6dOXq.jpeg",
    "category": "Designer perfume testers-45ml",
    "categoryTag": "Testers 45ml"
  },
  {
    "id": "7b68ec36",
    "name": "Ophelia",
    "price": 160,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/13d95725-206d-4bf4-a813-463fb5019709/ohsVG2KfAE63UwMJ3joEhvWwbkdhbBxzqRouoM34.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "3d1dde96",
    "name": "Elysia vanilla",
    "price": 170,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/25b59c66-ef10-46da-a675-2e677d348ebf/8KWoDtK0ltxF87RUgYqTAvdLQNnW904oFkwYwhz9.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "ef0473e8",
    "name": "After effect (suBlume 50ml)",
    "price": 90,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/7a443617-67eb-4b8e-a4be-7f8b411ab183/MpgJBsmvIPuQxuuxLaJl92flygVZ7XA2qgCGPfbQ.jpeg",
    "category": "Mini perfumes",
    "categoryTag": "Mini perfumes"
  },
  {
    "id": "8f24bf44",
    "name": "Mousuf",
    "price": 180,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/e100a6e4-2cc3-4005-ab8f-46d9f109f70e/1bSGXK8SALAAZRITKIBsvFusQmQtkPTiG6wnMkTg.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "3ebc8f09",
    "name": "Yara",
    "price": 310,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/4286f0c7-e25b-4bfb-8164-ac51b3d5316c/lffW8F24fZB6O368hQO9eZiQdMB3BTgTbzV0C181.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "236c7e6e",
    "name": "Rococo",
    "price": 140,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/ab21eb94-af81-4c41-a3be-f90c0041833d/9T1V4qdv7c5g2BpK12x1B4RnPDEh9SAPN5tbyRqj.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "a10c042a",
    "name": "Sublime- Lataffa",
    "price": 310,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/9afdcca4-174f-45af-8d26-8da5a18b7e45/tal1eONfJI8Pw6Laav0y4jwRSILjnlDAHOEcXVn8.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "7313a4e6",
    "name": "9pm - Afnan",
    "price": 480,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/bbbe1a0f-a722-4fa2-a7d5-c9bdc7bc2149/ZBD8Xn0TdtTNnTnhCBuWQY6A6i2L1DXI8GGE0iDn.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "14742c34",
    "name": "Eclaire Empire-50ml",
    "price": 80,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/24828fd5-23cf-4a21-9604-79a0b6388a9a/0bYngBh4bpB0tiTv8WwmWhrDNLZ7HmoAhNDMAhXy.jpeg",
    "category": "Mini perfumes",
    "categoryTag": "Mini perfumes"
  },
  {
    "id": "b48ef603",
    "name": "D&G",
    "price": 80,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/32c57ec9-a9c2-47ca-a951-0b7f18fea708/JevSdq5202yqDbGknW4j2OX28PWaJvbZ9zCZ2Nvy.jpeg",
    "category": "Boxers and singlets",
    "categoryTag": "Apparel",
    "variants": {
      "size": [
        "large",
        "medium",
        "XXL",
        "Small",
        "XL"
      ]
    }
  },
  {
    "id": "b3cd449f",
    "name": "Calvin Klein",
    "price": 80,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/9ae19329-e070-40f2-9fc5-40058accf14b/N9jnhTkhkxb3SmchrxDfIjJPsbMfhJSZYV8NC8NK.jpeg",
    "category": "Boxers and singlets",
    "categoryTag": "Apparel",
    "variants": {
      "size": [
        "Small",
        "medium",
        "large"
      ]
    }
  },
  {
    "id": "438a9402",
    "name": "Tommy Hilfiger",
    "price": 80,
    "variants": {
      "size": [
        "XL",
        "XXL",
        "S",
        "M",
        "L",
        "XXXL"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/df05fff8-856d-4129-8089-44895e8b9e08/08002RDvabWkCZ4k7QKZN9vaGqGLweoVcILsf7zd.jpeg",
    "category": "Boxers and singlets",
    "categoryTag": "Apparel"
  },
  {
    "id": "5f400889",
    "name": "50ml- Eclaire pink",
    "price": 80,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/3b144a77-b32f-4526-8681-c75df2348465/PsXzLrtV4xEf3kUG2hbfelAgAxhAuu9GqUTp59OT.jpeg",
    "category": "Mini perfumes",
    "categoryTag": "Mini perfumes"
  },
  {
    "id": "b38893e1",
    "name": "Romper",
    "price": 120,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/eab23b66-3b90-4338-a3a9-297046833665/DwbuvnlMXVCZjNC7irsGT7MscQlqnSEHIZgMTESt.jpeg",
    "category": "Rompers",
    "categoryTag": "Apparel"
  },
  {
    "id": "28adafe0",
    "name": "Romper",
    "price": 130,
    "variants": {
      "size": [
        "large",
        "Small",
        "extra large",
        "medium"
      ],
      "color": [
        "brown",
        "cream",
        "Green",
        "black",
        "blue",
        "pink"
      ]
    },
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/8133826c-98c5-4927-a7fd-009306d0916d/BXViTaEBRuKX5sY7RQohlxHrWUeA5PfQOzyi1IjJ.jpeg",
    "category": "Rompers",
    "categoryTag": "Apparel"
  },
  {
    "id": "0ea1927d",
    "name": "Barries weekend pink",
    "price": 160,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/695e047b-9298-4f7c-86f6-5294c36904a2/ZvCAhMDnFSZj9HuvsyvdObAKZHlvtO4wCjCS8XuO.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "de179740",
    "name": "Lataffa Khamrah",
    "price": 390,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/0bcf55c1-ee5c-4061-b272-b25a10937780/or6wKwJDx12eCcyWrIcFe40FjvO5WIc41H1Inzt7.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "862fed0d",
    "name": "Matelot",
    "price": 170,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/d5cd07f4-9fc6-41e5-9082-0f4f4d3a5f52/ku3MCB6lRjFk90yk4JVxV53YoIgNZnxv38bsmNAb.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "fcb7d23e",
    "name": "Club de nuit intense man",
    "price": 470,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/9f98b7e2-79e4-4400-bfe3-9eeffd635350/W2XgFZDm9qHAsRrNFo0BxXqws4FjwQuwaDPxs2hj.jpeg",
    "category": "100ml Perfumes",
    "categoryTag": "100ml Perfumes"
  },
  {
    "id": "e7e18320",
    "name": "Eclaire 50ml",
    "price": 80,
    "image": "https://bareconnect.s3.us-east-2.amazonaws.com/21dcff69-8b20-4971-aece-62247f586712/5b2H1vUsaNizAxNcSUOgR2ay1DPTQKYIEGFsuWYv.png",
    "category": "Mini perfumes",
    "categoryTag": "Mini perfumes"
  }
];

// ── Categories ──
const CATEGORIES = [
  { label: "All", count: PRODUCTS.length },
  { label: "100ml Perfumes", count: PRODUCTS.filter(p => p.categoryTag === "100ml Perfumes").length },
  { label: "Testers 45ml", count: PRODUCTS.filter(p => p.categoryTag === "Testers 45ml").length },
  { label: "Mini perfumes", count: PRODUCTS.filter(p => p.categoryTag === "Mini perfumes").length },
  { label: "Body splashes", count: PRODUCTS.filter(p => p.categoryTag === "Body splashes").length },
  { label: "Fem wash", count: PRODUCTS.filter(p => p.categoryTag === "Fem wash").length },
  { label: "Apparel", count: PRODUCTS.filter(p => p.categoryTag === "Apparel").length }
];

// ── State ──
const state = {
  activeCategory: "All",
  sortOption: "default",
  cart: [],
  visibleCount: 12,
  modalProduct: null,
  modalQty: 1,
  selectedVariants: {}
};

// ── Helpers ──
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function formatPrice(n) {
  if (n === 0) return "Contact for price";
  return "GH₵" + n.toFixed(2);
}

function showToast(msg) {
  const toast = $("#toast");
  const toastMsg = $("#toast-msg");
  toastMsg.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("visible"), 2400);
}

// ── Cart (localStorage) ──
function loadCart() {
  try {
    const raw = localStorage.getItem("oa_cart");
    if (raw) state.cart = JSON.parse(raw);
  } catch { /* ignore */ }
}

function saveCart() {
  localStorage.setItem("oa_cart", JSON.stringify(state.cart));
  updateCartBadge();
}

// ── Cart Logic ──
function getCartId(product, variants) {
  if (!variants || Object.keys(variants).length === 0) return product.id;
  const vStr = Object.entries(variants).sort().map(([k, v]) => `${k}:${v}`).join('|');
  return `${product.id}-${vStr}`;
}

function getVariantDescription(variants) {
  if (!variants || Object.keys(variants).length === 0) return "";
  return Object.values(variants).join(" / ");
}

function addToCart(product, qty) {
  const cartId = getCartId(product, state.selectedVariants);
  const existing = state.cart.find(item => item.cartId === cartId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ ...product, cartId, qty, selectedVariants: { ...state.selectedVariants } });
  }
  saveCart();
  renderCart();
  updateCartBadge();
  showToast(`${qty} item(s) added to cart`);
}

function removeFromCart(cartId) {
  state.cart = state.cart.filter(c => c.cartId !== cartId);
  saveCart();
  renderCart();
  updateCartBadge();
  if(state.cart.length === 0 && $("#view-checkout").classList.contains("active")) {
      switchView("shop");
      showToast("Cart is empty");
  }
}

function updateCartItemQty(cartId, delta) {
  const item = state.cart.find(c => c.cartId === cartId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  const count = getCartCount();
  const badge = $("#cart-badge");
  const bottomBadge = $("#bottom-nav-badge");
  const mobileNavBadge = $("#mobile-nav-cart-badge");
  
  if(badge) {
    badge.textContent = count;
    badge.classList.toggle("visible", count > 0);
  }
  if(bottomBadge) {
    bottomBadge.textContent = count;
    bottomBadge.classList.toggle("visible", count > 0);
  }
  if(mobileNavBadge) {
    mobileNavBadge.textContent = count;
    mobileNavBadge.style.display = count > 0 ? "inline-block" : "none";
  }
}

// ── Render: Categories ──
function renderCategories() {
  const container = $("#categories-scroll");
  if(!container) return;
  container.innerHTML = CATEGORIES.map(cat => `
    <button class="category-chip ${cat.label === state.activeCategory ? 'active' : ''}"
            data-category="${cat.label}"
            aria-pressed="${cat.label === state.activeCategory}">
      ${cat.label}
    </button>
  `).join("");

  container.querySelectorAll(".category-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.category;
      state.visibleCount = 12;
      renderCategories();
      renderProducts();
      // Scroll to shop section
      document.getElementById("shop").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ── Render: Slideshows (Home) ──
function renderSlideshow() {
  const track = $("#slideshow-track");
  const dotsContainer = $("#slideshow-dots");
  if (!track || !dotsContainer) return;
  
  // Pick some trending products
  const featuredIds = ["3ebc8f09", "fcb7d23e", "7313a4e6", "de179740", "7b68ec36", "7130e3aa"];
  const featured = PRODUCTS.filter(p => featuredIds.includes(p.id));
  
  track.innerHTML = featured.map((product, i) => `
    <div class="slideshow-slide" data-index="${i}">
        <article class="product-card" data-product-id="${product.id}" role="button" tabindex="0" aria-label="View ${product.name}">
          <div class="product-card-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <button class="product-card-add" aria-label="Add ${product.name} to cart" data-add-id="${product.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
          <div class="product-card-info">
            <p class="product-card-category">${product.category}</p>
            <h3 class="product-card-name">${product.name}</h3>
            <p class="product-card-price">${formatPrice(product.price)}</p>
          </div>
        </article>
    </div>
  `).join("");

  dotsContainer.innerHTML = featured.map((_, i) => `
    <button class="slideshow-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>
  `).join("");

  let currentSlide = 0;
  
  function updateSlideshow() {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dotsContainer.querySelectorAll(".slideshow-dot").forEach((dot, idx) => {
          dot.classList.toggle("active", idx === currentSlide);
      });
  }

  dotsContainer.querySelectorAll(".slideshow-dot").forEach(dot => {
      dot.addEventListener("click", () => {
          currentSlide = parseInt(dot.dataset.index);
          updateSlideshow();
      });
  });

  // Simple auto-advance
  setInterval(() => {
      currentSlide = (currentSlide + 1) % featured.length;
      updateSlideshow();
  }, 4000);

  // Add listeners for quick add to cart and modal
  track.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".product-card-add")) return;
      const product = PRODUCTS.find(p => p.id === card.dataset.productId);
      if (product) openProductModal(product);
    });
  });

  track.querySelectorAll(".product-card-add").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const p = PRODUCTS.find(x => x.id === btn.dataset.addId);
      if (p) {
        if (p.price === 0) {
          showToast("Contact for pricing");
          return;
        }
        if (p.variants) {
           openProductModal(p);
        } else {
           state.selectedVariants = {};
           addToCart(p, 1);
        }
        btn.style.transform = "scale(1.2)";
        setTimeout(() => btn.style.transform = "", 200);
      }
    });
  });
}

function renderTestimonialsSlideshow() {
  const track = $("#testimonials-track");
  const dotsContainer = $("#testimonials-dots");
  if (!track || !dotsContainer) return;

  const slides = track.querySelectorAll(".slideshow-slide");
  
  dotsContainer.innerHTML = Array.from(slides).map((_, i) => `
    <button class="slideshow-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to testimonial ${i + 1}"></button>
  `).join("");

  let currentSlide = 0;
  
  function updateSlideshow() {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dotsContainer.querySelectorAll(".slideshow-dot").forEach((dot, idx) => {
          dot.classList.toggle("active", idx === currentSlide);
      });
  }

  dotsContainer.querySelectorAll(".slideshow-dot").forEach(dot => {
      dot.addEventListener("click", () => {
          currentSlide = parseInt(dot.dataset.index);
          updateSlideshow();
      });
  });

  setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlideshow();
  }, 5000);
}

// ── Render: Products Grid ──
function getFilteredProducts() {
  let filtered = [...PRODUCTS];

  // Category filter
  if (state.activeCategory !== "All") {
    filtered = filtered.filter(p => p.categoryTag === state.activeCategory);
  }

  // Sort
  switch (state.sortOption) {
    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      filtered.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const visible = filtered.slice(0, state.visibleCount);
  const grid = $("#products-grid");
  const countEl = $("#product-count");
  const loadMoreBtn = $("#load-more-btn");

  if(!grid) return;

  countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

  grid.innerHTML = visible.map((product, i) => `
    <article class="product-card" data-product-id="${product.id}" 
             style="animation-delay: ${i * 0.05}s"
             role="button" tabindex="0" aria-label="View ${product.name}">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="product-card-add" aria-label="Add ${product.name} to cart" data-add-id="${product.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
      <div class="product-card-info">
        <p class="product-card-category">${product.category}</p>
        <h3 class="product-card-name">${product.name}</h3>
        <p class="product-card-price">${formatPrice(product.price)}</p>
      </div>
    </article>
  `).join("");

  // Toggle load more
  if (state.visibleCount >= filtered.length) {
    loadMoreBtn.classList.add("hidden");
  } else {
    loadMoreBtn.classList.remove("hidden");
  }

  // Event listeners
  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      // Don't open modal if they clicked the quick-add button
      if (e.target.closest(".product-card-add")) return;
      const product = PRODUCTS.find(p => p.id === card.dataset.productId);
      if (product) openProductModal(product);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const product = PRODUCTS.find(p => p.id === card.dataset.productId);
        if (product) openProductModal(product);
      }
    });
  });

  // Quick Add
  grid.querySelectorAll(".product-card-add").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const p = PRODUCTS.find(x => x.id === btn.dataset.addId);
      if (p) {
        if (p.price === 0) {
          showToast("Contact for pricing");
          return;
        }
        if (p.variants) {
           openProductModal(p); // force modal if variants exist
        } else {
           // No variants, add directly
           state.selectedVariants = {};
           addToCart(p, 1);
        }
        // Button animation
        btn.style.transform = "scale(1.2)";
        setTimeout(() => btn.style.transform = "", 200);
      }
    });
  });
}

// ── Render: Cart ──
function renderCart() {
  const list = $("#cart-items");
  if(!list) return;
  if (state.cart.length === 0) {
    list.innerHTML = '';
    $("#cart-empty").style.display = 'flex';
    $("#cart-total").textContent = formatPrice(0);
    return;
  }

  $("#cart-empty").style.display = 'none';

  let total = 0;
  list.innerHTML = state.cart.map(item => {
    total += item.price * item.qty;
    const variantStr = getVariantDescription(item.selectedVariants);
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          ${variantStr ? `<p class="cart-item-variant" style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px;">${variantStr}</p>` : ''}
          <p class="cart-item-price">${formatPrice(item.price)}</p>
          <div class="cart-item-actions">
            <div class="cart-item-qty">
              <button class="qty-btn" data-cart-qty="-1" data-id="${item.cartId}">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-cart-qty="1" data-id="${item.cartId}">+</button>
            </div>
            <button class="cart-item-remove" data-remove-id="${item.cartId}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  $("#cart-total").textContent = formatPrice(total);

  list.querySelectorAll("[data-cart-qty]").forEach(btn => {
    btn.addEventListener("click", () => {
      updateCartItemQty(btn.dataset.id, parseInt(btn.dataset.cartQty));
    });
  });

  list.querySelectorAll("[data-remove-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.dataset.removeId);
    });
  });
}

// ── Product Modal ──
function openProductModal(product) {
  state.modalProduct = product;
  state.modalQty = 1;
  state.selectedVariants = {};

  $("#modal-product-image").src = product.image;
  $("#modal-product-image").alt = product.name;
  $("#modal-product-name").textContent = product.name;
  $("#modal-product-category").textContent = product.categoryTag;
  $("#qty-value").textContent = state.modalQty;

  const variantsContainer = $("#modal-variants");
  if (product.variants) {
    let html = "";
    for (const [type, options] of Object.entries(product.variants)) {
      state.selectedVariants[type] = options[0]; // default to first
      html += `
        <div class="variant-group">
          <span class="variant-label">${type}</span>
          <div class="variant-options">
            ${options.map(opt => `
              <button class="variant-btn ${opt === options[0] ? 'active' : ''}" data-type="${type}" data-value="${opt}">
                ${opt}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }
    variantsContainer.innerHTML = html;
    
    // Add listeners
    variantsContainer.querySelectorAll(".variant-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        const value = btn.dataset.value;
        state.selectedVariants[type] = value;
        // update UI
        const siblings = btn.closest(".variant-options").querySelectorAll(".variant-btn");
        siblings.forEach(s => s.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  } else {
    variantsContainer.innerHTML = "";
  }

  updateModalPrice();
  
  const modal = $("#product-modal-overlay");
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const overlay = $("#product-modal-overlay");
  if(overlay) overlay.classList.remove("active");
  document.body.style.overflow = "";
  state.modalProduct = null;
}

function updateModalPrice() {
  if (!state.modalProduct) return;
  const total = state.modalProduct.price * state.modalQty;
  $("#modal-price").textContent = formatPrice(total);
}

// ── Checkout Logic ──
function updateCheckoutTotal() {
  const deliveryCost = 35.00;
  let subtotal = 0;
  state.cart.forEach(item => {
    subtotal += item.price * item.qty;
  });
  const total = subtotal + deliveryCost;
  const totalEl = $("#checkout-final-total");
  if (totalEl) totalEl.textContent = formatPrice(total);
  return { subtotal, deliveryCost, total };
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (state.cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  
  const email = $("#checkout-email").value;
  const firstName = $("#checkout-firstname").value;
  const lastName = $("#checkout-lastname").value;
  const address = $("#checkout-address").value;
  const city = $("#checkout-city").value;
  const region = $("#checkout-region").value;
  const phone = $("#checkout-phone").value;
  
  // Build Invoice
  const { total } = updateCheckoutTotal();
  
  let invoice = `*New Order - Oil & Aura*%0A`;
  invoice += `-----------------------%0A`;
  invoice += `*Customer:* ${firstName} ${lastName}%0A`;
  invoice += `*Email:* ${email}%0A`;
  invoice += `*Phone:* ${phone}%0A`;
  invoice += `*Address:* ${address}, ${city}, ${region}%0A`;
  invoice += `-----------------------%0A`;
  
  state.cart.forEach(item => {
    const vStr = getVariantDescription(item.selectedVariants);
    invoice += `*${item.qty}x ${item.name}* ${vStr ? `(${vStr})` : ''} - ${formatPrice(item.price * item.qty)}%0A`;
    if (item.image) invoice += `Image: ${item.image}%0A`;
    invoice += `%0A`;
  });
  
  invoice += `-----------------------%0A`;
  invoice += `*Delivery:* GH₵ 35.00%0A`;
  invoice += `*Total:* ${formatPrice(total)}%0A`;
  
  const whatsappUrl = `https://wa.me/233547613524?text=${invoice}`;
  window.open(whatsappUrl, '_blank');
}

// ── Mobile Nav ──
function openMobileNav() {
  $("#mobile-nav").classList.add("active");
  $("#mobile-nav-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeMobileNav() {
  $("#mobile-nav").classList.remove("active");
  $("#mobile-nav-overlay").classList.remove("active");
  document.body.style.overflow = "";
}

function renderMobileNav() {
  const container = $("#mobile-nav-links");
  if(!container) return;
  
  let html = `
    <button class="mobile-nav-link" data-nav="home">
      <span>Home</span>
    </button>
    <button class="mobile-nav-link" data-nav="shop">
      <span>Shop</span>
    </button>
    <button class="mobile-nav-link" data-nav="cart">
      <span>Cart</span>
      <span class="count" id="mobile-nav-cart-badge" style="display:none;">0</span>
    </button>
    <div style="height:1px; background:var(--border); margin: 16px 24px;"></div>
    <div style="padding: 0 24px 8px; font-size: 0.75rem; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Categories</div>
  `;

  html += CATEGORIES.map(cat => `
    <button class="mobile-nav-link ${cat.label === state.activeCategory ? 'active' : ''}"
            data-category="${cat.label}">
      <span>${cat.label}</span>
      <span class="count">${cat.count}</span>
    </button>
  `).join("");
  
  container.innerHTML = html;

  // Add listeners
  container.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (link.dataset.nav) {
          const nav = link.dataset.nav;
          closeMobileNav();
          if (nav === "cart") {
              setTimeout(openCartDrawer, 300);
          } else {
              switchView(nav);
          }
      } else if (link.dataset.category) {
          state.activeCategory = link.dataset.category;
          state.visibleCount = 12;
          renderCategories();
          renderProducts();
          renderMobileNav();
          closeMobileNav();
          switchView("shop");
      }
    });
  });
  
  // Call updateCartBadge to ensure the cart badge in mobile nav is correct on render
  updateCartBadge();
}

// ── Cart Drawer ──
function openCartDrawer() {
  $("#cart-drawer").classList.add("active");
  $("#cart-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  $("#cart-drawer").classList.remove("active");
  $("#cart-overlay").classList.remove("active");
  document.body.style.overflow = "";
}

// ── Search ──
function openSearch() {
  const overlay = $("#search-overlay");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#search-input").focus(), 100);
}

function closeSearch() {
  const overlay = $("#search-overlay");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
  $("#search-input").value = "";
  $("#search-results").innerHTML = "";
}

function handleSearch(query) {
  const resultsEl = $("#search-results");
  if (!query.trim()) {
    resultsEl.innerHTML = "";
    return;
  }

  const q = query.toLowerCase();
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.categoryTag.toLowerCase().includes(q)
  );

  if (results.length === 0) {
    resultsEl.innerHTML = `<p style="text-align:center;color:var(--text-tertiary);padding:40px 0;font-size:0.9rem;">No products found for "${query}"</p>`;
    return;
  }

  resultsEl.innerHTML = results.map(product => `
    <div class="search-result-item" data-product-id="${product.id}">
      <img class="search-result-img" src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="search-result-info">
        <p class="search-result-name">${product.name}</p>
        <p class="search-result-price">${formatPrice(product.price)}</p>
      </div>
    </div>
  `).join("");

  resultsEl.querySelectorAll(".search-result-item").forEach(item => {
    item.addEventListener("click", () => {
      const product = PRODUCTS.find(p => p.id === item.dataset.productId);
      if (product) {
        closeSearch();
        setTimeout(() => openProductModal(product), 200);
      }
    });
  });
}

// ── Scroll Effects ──
function initScrollEffects() {
  let lastScroll = 0;
  const header = $("#site-header");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 10);
    lastScroll = scrollY;
  }, { passive: true });

  // Reveal animation for sections
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// ── Navigation (SPA) ──
function switchView(viewName) {
  // Update views
  $$(".page-view").forEach(view => view.classList.remove("active"));
  const targetView = $(`#view-${viewName}`);
  if (targetView) targetView.classList.add("active");

  // Toggle body classes for bottom-nav visibility based on view
  document.body.classList.remove('is-home-view', 'is-shop-view', 'is-checkout-view');
  document.body.classList.add(`is-${viewName}-view`);

  // Update desktop nav buttons
  $$(".desktop-nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === viewName);
  });

  // Update bottom nav buttons
  $$(".bottom-nav-item").forEach(btn => {
    if (btn.dataset.nav === "home" || btn.dataset.nav === "shop") {
       btn.classList.toggle("active", btn.dataset.nav === viewName);
    }
  });
  
  if (viewName === "checkout") {
    updateCheckoutTotal();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Init ──
function init() {
  loadCart();
  renderCategories();
  renderProducts();
  renderMobileNav();
  renderCart();
  renderSlideshow();
  renderTestimonialsSlideshow();
  updateCartBadge();
  initScrollEffects();

  // ── Event Listeners ──

  // Navigation Links
  $$("[data-nav]").forEach(el => {
    el.addEventListener("click", () => {
      const nav = el.dataset.nav;
      if (nav === "home" || nav === "shop") {
        switchView(nav);
        if (el.closest(".mobile-nav")) closeMobileNav();
      } else if (nav === "search") {
        openSearch();
      } else if (nav === "cart") {
        openCartDrawer();
      }
    });
  });

  // Logo goes home
  $("#logo").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
  });

  // Menu
  $("#menu-toggle").addEventListener("click", openMobileNav);
  $("#nav-close").addEventListener("click", closeMobileNav);
  $("#mobile-nav-overlay").addEventListener("click", closeMobileNav);

  // Search
  $("#search-toggle").addEventListener("click", openSearch);
  $("#search-close").addEventListener("click", closeSearch);
  $("#search-input").addEventListener("input", (e) => handleSearch(e.target.value));

  // Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSearch();
      closeProductModal();
      closeCartDrawer();
      closeMobileNav();
    }
  });

  // Cart
  $("#cart-toggle").addEventListener("click", openCartDrawer);
  $("#cart-close").addEventListener("click", closeCartDrawer);
  $("#cart-overlay").addEventListener("click", closeCartDrawer);

  // Product modal
  $("#modal-back").addEventListener("click", closeProductModal);
  $("#modal-cart-icon").addEventListener("click", () => {
    closeProductModal();
    setTimeout(openCartDrawer, 200);
  });
  $("#product-modal-overlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeProductModal();
  });

  // Quantity controls
  $("#qty-minus").addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    $("#qty-value").textContent = state.modalQty;
    updateModalPrice();
  });

  $("#qty-plus").addEventListener("click", () => {
    state.modalQty++;
    $("#qty-value").textContent = state.modalQty;
    updateModalPrice();
  });

  // Add to basket
  $("#add-to-basket-btn").addEventListener("click", () => {
    if (state.modalProduct) {
      if (state.modalProduct.price === 0) {
        showToast("Contact for pricing");
        return;
      }
      addToCart(state.modalProduct, state.modalQty);
      closeProductModal();
    }
  });

  // Sort
  $("#sort-select").addEventListener("change", (e) => {
    state.sortOption = e.target.value;
    state.visibleCount = 12;
    renderProducts();
  });

  // Load more
  $("#load-more-btn").addEventListener("click", () => {
    state.visibleCount += 12;
    renderProducts();
  });

  // Checkout btn
  $("#checkout-btn").addEventListener("click", () => {
    if(state.cart.length === 0) {
        showToast("Cart is empty");
        return;
    }
    closeCartDrawer();
    switchView("checkout");
  });

  // Form listeners
  const checkoutForm = $("#checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);
  }

  // Set initial view
  switchView("home");
}

// ── Boot ──
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
