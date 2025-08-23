// --- Demo Data ---
const PRODUCTS = [
  {id:1, title:"Runner Sneaker", desc:"Breathable mesh, everyday comfort.", price:79, old:109, tag:"-25%", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop", category:"Shoes"},
  {id:2, title:"Studio Headphones", desc:"Over‑ear, active noise cancelling.", price:149, old:199, tag:"Hot", img:"https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1200&auto=format&fit=crop", category:"Audio"},
  {id:4, title:"Classic Tee", desc:"100% cotton, relaxed fit.", price:19, old:29, tag:"Deal", img:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop", category:"Apparel"},
  {id:9, title:"Trail Sneakers", desc:"Grip outsole, rugged build.", price:92, old:129, tag:"-30%", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop", category:"Shoes"},
  {id:10, title:"Bluetooth Speaker", desc:"Portable, deep bass.", price:54, old:79, tag:"Deal", img:"https://images.unsplash.com/photo-1490376840453-5f616fbebe5b?q=80&w=1200&auto=format&fit=crop", category:"Audio"},
  {id:12, title:"Sunglasses", desc:"UV400, polarized.", price:39, old:59, tag:"Hot", img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop", category:"Accessories"},
];

// --- State ---
const state = { cart: {}, filter: 'All', search: '' };

// --- Elements ---
const gridEl = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const yearSpan = document.getElementById('year');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cart');
const closeCartBtn = document.getElementById('closeCart');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const cartCountEl = document.getElementById('cartCount');

// --- Utils ---
const fmt = n => `$${n.toFixed(2)}`;
const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p=>p.category)))];

// --- Render Filters ---
function renderFilters(){
  filtersEl.innerHTML = '';
  categories.forEach(cat=>{
    const btn = document.createElement('button');
    btn.className = 'chip' + (state.filter===cat ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = ()=>{ state.filter = cat; renderProducts(); highlightActive(btn); };
    filtersEl.appendChild(btn);
  });
}
function highlightActive(active){
  [...filtersEl.children].forEach(c=>c.classList.remove('active'));
  active.classList.add('active');
}

// --- Render Products ---
function renderProducts(){
  const query = state.search.toLowerCase();
  const list = PRODUCTS.filter(p =>
    (state.filter==='All' || p.category===state.filter) &&
    (p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query))
  );

  gridEl.innerHTML = list.map(p=>`
    <article class="card" aria-label="${p.title}">
      <div class="thumb">
        <img src="${p.img}" alt="${p.title}">
        <span class="badge">${p.tag}</span>
      </div>
      <div class="content">
        <h3 class="title">${p.title}</h3>
        <p class="desc">${p.desc}</p>
        <div class="price">
          <span class="now">${fmt(p.price)}</span>
          <span class="old">${fmt(p.old)}</span>
        </div>
        <div class="actions">
          <button class="btn" onclick="view(${p.id})">View</button>
          <button class="btn primary" onclick="add(${p.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');
}

// --- Cart ---
function openCart(){ cartDrawer.setAttribute('aria-hidden','false'); }
function closeCart(){ cartDrawer.setAttribute('aria-hidden','true'); }

function add(id){
  state.cart[id] = (state.cart[id]||0)+1;
  updateCart();
}
function remove(id){
  delete state.cart[id];
  updateCart();
}
function changeQty(id,delta){
  const next = (state.cart[id]||0)+delta;
  if(next<=0) delete state.cart[id]; else state.cart[id]=next;
  updateCart();
}

function updateCart(){
  const items = Object.entries(state.cart).map(([id,qty])=>({ qty, ...PRODUCTS.find(p=>p.id==id) }));
  cartItemsEl.innerHTML = items.length? items.map(it=>`
    <div class="cart-item">
      <img src="${it.img}" alt="${it.title}">
      <div>
        <h4>${it.title}</h4>
        <div class="meta">${fmt(it.price)} • ${it.category}</div>
        <div class="qty">
          <button onclick="changeQty(${it.id},-1)">−</button>
          <span>${it.qty}</span>
          <button onclick="changeQty(${it.id},1)">+</button>
          <button class="remove" onclick="remove(${it.id})">Remove</button>
        </div>
      </div>
      <strong>${fmt(it.price*it.qty)}</strong>
    </div>
  `).join('') : '<div style="padding:16px; color:#98a2b3">Your cart is empty.</div>';

  const subtotal = items.reduce((s,it)=>s+it.price*it.qty,0);
  subtotalEl.textContent = fmt(subtotal);
  const count = items.reduce((s,it)=>s+it.qty,0);
  cartCountEl.textContent = count;
}

// --- Product View (demo) ---
function view(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  alert(`${p.title}\n\n${p.desc}\n\nPrice: ${fmt(p.price)}`);
}

// --- Events ---
searchInput.addEventListener('input', e=>{ state.search = e.target.value; renderProducts(); });
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);
document.getElementById('checkout').addEventListener('click', ()=>{
  alert('This is a demo. Implement real checkout here.');
});

// --- Init ---
yearSpan.textContent = new Date().getFullYear();
renderFilters();
renderProducts();
updateCart();

// Expose for inline onclick
window.add = add; window.view = view; window.changeQty = changeQty; window.remove = remove;