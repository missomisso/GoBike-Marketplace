// app/assets/app.js
const API_BASE = "https://bikeyourflight.onrender.com";

// tiny helpers
const $ = (sel) => document.querySelector(sel);
const money = (n) => "$" + Number(n || 0).toFixed(2);
const fallbackImg = (e, w = 640, h = 480) => (e.target.src = `https://picsum.photos/seed/fallback/${w}/${h}`);

// ---------------- PRODUCTS (listing) ----------------
async function initListing() {
  const grid = $("#products-grid");
  if (!grid) return; // not this page

  grid.innerHTML = Array.from({ length: 8 })
    .map(() => `<div class="animate-pulse rounded-lg border bg-white p-4 h-64"></div>`)
    .join("");

  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (!res.ok) throw new Error(await res.text());
    const payload = await res.json();
    const items = Array.isArray(payload) ? payload : (payload.data || []);

    grid.innerHTML = items.map(p => `
      <a href="product.html?id=${encodeURIComponent(p._id)}"
         class="group rounded-lg border bg-white overflow-hidden hover:shadow-md transition block">
        <img src="${p.imageUrl || 'https://picsum.photos/seed/noimg/640/480'}"
             alt="${p.title || ''}"
             class="h-48 w-full object-cover group-hover:scale-[1.02] transition"
             onerror="(${fallbackImg})(event,640,480)">
        <div class="p-4">
          <div class="font-medium line-clamp-2">${p.title || 'Untitled'}</div>
          <div class="mt-2 text-sm text-gray-600 line-clamp-2">${p.shortDesc || ''}</div>
          <div class="mt-3 flex items-center justify-between">
            <div class="font-semibold">${money(p.price)}</div>
            <div class="text-yellow-500">★★★★★</div>
          </div>
        </div>
      </a>
    `).join("");
  } catch (err) {
    console.error(err);
    grid.innerHTML = `<div class="text-red-600">Failed to load products.</div>`;
  }
}

// ---------------- PRODUCT (details) ----------------
async function initProduct() {
  const titleEl = $("#title");
  if (!titleEl) return; // not this page

  const q = new URLSearchParams(location.search);
  const id = q.get("id");
  if (!id) { titleEl.textContent = "Product not found"; return; }

  const mainImg   = $("#mainImg");
  const thumbs    = $("#thumbs");
  const rating    = $("#rating");
  const price     = $("#price");
  const shortDesc = $("#shortDesc");
  const longDesc  = $("#longDesc");
  const qty       = $("#qty");
  const btnCart   = $("#btnCart");

  try {
    const res = await fetch(`${API_BASE}/api/products/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(await res.text());
    const payload = await res.json();
    const p = payload.data || payload;

    titleEl.textContent     = p.title || "Untitled";
    rating.innerHTML        = "★★★★★";
    price.textContent       = money(p.price);
    shortDesc.textContent   = p.shortDesc || "";
    longDesc.innerHTML      = (p.longDesc || "").replace(/\n/g, "<br>");

    mainImg.src = p.imageUrl || "https://picsum.photos/seed/noimg/960/720";
    mainImg.alt = p.title || "";
    mainImg.onerror = (e) => fallbackImg(e, 960, 720);

    const t = (p.thumbs?.length ? p.thumbs : [p.imageUrl]).filter(Boolean).slice(0,4);
    thumbs.innerHTML = t.map(u => `
      <img src="${u}" class="rounded border w-full h-24 object-cover cursor-pointer"
           onclick="document.getElementById('mainImg').src='${u}'"
           onerror="(${fallbackImg})(event,160,120)" alt="">
    `).join("");

    btnCart?.addEventListener("click", () => {
      const qtyVal = Math.max(1, parseInt(qty.value || "1", 10));
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const existing = cart.find(i => i._id === p._id);
      if (existing) existing.qty += qtyVal;
      else cart.push({_id:p._id, title:p.title, price:p.price, imageUrl:p.imageUrl, qty:qtyVal});
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Added to cart");
    });
  } catch (err) {
    console.error(err);
    titleEl.textContent = "Product not found";
  }
}

// ---------------- CART ----------------
function initCart() {
  const list = document.querySelector("section.lg\\:col-span-2");
  const totalEl = document.querySelector("aside .font-semibold:last-child span");
  if (!list || !totalEl) return; // not this page

  const render = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    if (!cart.length) {
      list.innerHTML = `<div class="text-gray-600">Your cart is empty.</div>`;
      totalEl.textContent = money(0);
      return;
    }

    list.innerHTML = cart.map(item => `
      <div class="rounded-lg border bg-white p-4 flex gap-4">
        <img src="${item.imageUrl || 'https://picsum.photos/seed/noimg/160/120'}"
             class="w-28 h-20 object-cover rounded border"
             onerror="(${fallbackImg})(event,160,120)" alt="">
        <div class="flex-1">
          <div class="font-medium">${item.title}</div>
          <div class="mt-2 flex items-center gap-2">
            <input type="number" value="${item.qty}" min="1"
                   class="w-20 rounded-md border px-3 py-2"
                   onchange="updateQty('${item._id}', this.value)">
            <button class="px-3 py-2 rounded-md border hover:bg-black/5"
                    onclick="removeItem('${item._id}')">Remove</button>
          </div>
        </div>
        <div class="font-semibold">${money(item.price)}</div>
      </div>
    `).join("");

    const total = cart.reduce((s,i)=> s + (i.price||0)*i.qty, 0);
    totalEl.textContent = money(total);
  };

  window.updateQty = (id, val) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const item = cart.find(i => i._id === id);
    if (item) item.qty = Math.max(1, parseInt(val || "1", 10));
    localStorage.setItem("cart", JSON.stringify(cart));
    render();
  };

  window.removeItem = (id) => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart = cart.filter(i => i._id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    render();
  };

  render();
}

// ---------------- BOOT ----------------
document.addEventListener("DOMContentLoaded", () => {
  initListing();
  initProduct();
  initCart();
});
