<script>
// --- Carrito en localStorage ---
const CART_KEY = 'kiosk_cart_v1';
const $  = (s)=>document.querySelector(s);
const $$ = (s)=>document.querySelectorAll(s);

function getCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)) || [] }catch{ return [] } }
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCount(); }

function updateCount(){
  const n = getCart().reduce((s,i)=>s+i.qty,0);
  // soporta [data-cart-count] y .cart-count
  [...$$('[data-cart-count]'), ...$$('.cart-count')].forEach(el=> el.textContent = n);
}
document.addEventListener('DOMContentLoaded', updateCount);

// --- Operaciones ---
function addToCart(id, name, price){
  const c = getCart();
  const i = c.findIndex(p=>p.id===id);
  if(i>=0) c[i].qty += 1; else c.push({id, name, price, qty:1});
  saveCart(c);
  // Feedback básico
  try { toast('Agregado al carrito'); } catch { /* opcional */ }
}

function changeQty(id, delta){
  const c = getCart();
  const i = c.findIndex(p=>p.id===id);
  if(i>=0){
    c[i].qty += delta;
    if(c[i].qty <= 0) c.splice(i,1);
    saveCart(c);
    renderCart();
  }
}

function removeItem(id){
  const c = getCart().filter(p=>p.id!==id);
  saveCart(c);
  renderCart();
}

function clearCart(){
  localStorage.removeItem(CART_KEY);
  updateCount();
}

// --- Render del carrito (carrito.html) ---
function renderCart(){
  const list = $('#cart-list');
  const totals = $('#cart-totals');
  if(!list || !totals) return;

  const c = getCart();
  list.innerHTML = '';

  c.forEach(p=>{
    list.insertAdjacentHTML('beforeend', `
      <div class="item">
        <div class="meta">
          <strong>${p.name}</strong>
          <span class="kb">x${p.qty} · ${cop(p.price)}</span>
        </div>
        <div class="actions">
          <button class="btn" onclick="changeQty('${p.id}',-1)">–</button>
          <button class="btn" onclick="changeQty('${p.id}', 1)">+</button>
          <button class="btn" onclick="removeItem('${p.id}')">Eliminar</button>
        </div>
      </div>
    `);
  });

  const t = totalsOf(c);
  totals.innerHTML = `
    <p>Subtotal: <strong>${cop(t.subtotal)}</strong></p>
    <p>Envío: <strong>${cop(t.shipping)}</strong></p>
    <p>Total: <strong>${cop(t.total)}</strong></p>
  `;
}

// Utilidades
function totalsOf(c){
  const subtotal = c.reduce((s,p)=>s + p.price*p.qty, 0);
  const shipping = subtotal > 0 ? 3000 : 0;
  return { subtotal, shipping, total: subtotal + shipping };
}

function cop(n){ return new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP'}).format(n); }

// --- Checkout: confirmación ---
function initCheckout(){
  const form = document.querySelector('#checkout-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const t = totalsOf(getCart());
    if(confirm(`¿Confirmar compra por ${cop(t.total)}?`)){
      clearCart();
      alert('¡Gracias! Tu pedido fue confirmado.');
      location.href = 'index.html';
    }
  });
}
document.addEventListener('DOMContentLoaded', initCheckout);
</script>