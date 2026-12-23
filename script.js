const products=[
{id:1,name:"Classic Chai",category:"Tea",price:10,emoji:"🍵",desc:"Comforting, freshly brewed milk tea"},
{id:2,name:"Ginger Tea",category:"Tea",price:12,emoji:"🫖",desc:"A warming cup with fresh ginger"},
{id:3,name:"Masala Chai",category:"Tea",price:15,emoji:"☕",desc:"Aromatic spices in every sip"},
{id:4,name:"Filter Coffee",category:"Coffee",price:15,emoji:"🥤",desc:"Bold, smooth South Indian coffee"},
{id:5,name:"Strong Coffee",category:"Coffee",price:18,emoji:"☕",desc:"For those extra-long study days"},
{id:6,name:"Cold Coffee",category:"Coffee",price:25,emoji:"🧋",desc:"A chilled campus favourite"},
{id:7,name:"Butter Biscuit",category:"Snacks",price:5,emoji:"🍪",desc:"A little crunchy tea-time bite"},
{id:8,name:"Rusk (2 pcs)",category:"Snacks",price:10,emoji:"🥨",desc:"Crisp and perfect for dipping"}
];
let cart=JSON.parse(localStorage.getItem("samsCafeCart")||"{}");
const $=s=>document.querySelector(s);
const money=n=>"₹"+n;
function save(){localStorage.setItem("samsCafeCart",JSON.stringify(cart));renderCart()}
function renderMenu(category="All"){
 $("#menuGrid").innerHTML=products.filter(p=>category==="All"||p.category===category).map(p=>`<article class="product"><div class="product-art"><span>${p.category.toUpperCase()}</span>${p.emoji}</div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" aria-label="Add ${p.name}" onclick="addToCart(${p.id})">+</button></div></div></article>`).join("");
}
function addToCart(id){cart[id]=(cart[id]||0)+1;save();toast("Added to your cart")}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];save()}
function total(){return products.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0)}
function renderCart(){
 const count=Object.values(cart).reduce((a,b)=>a+b,0);$("#cartCount").textContent=count;
 const entries=products.filter(p=>cart[p.id]);
 $("#cartItems").innerHTML=entries.length?entries.map(p=>`<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)} each</small></div><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${cart[p.id]}</b><button onclick="changeQty(${p.id},1)">+</button></div></div>`).join(""):'<div class="empty">Your cart is empty.<br>Add a little happiness from the menu.</div>';
 $("#cartTotal").textContent=money(total());$("#checkoutTotal").textContent=money(total());
}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").classList.add("show")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show")}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.category)});
$("#cartOpen").onclick=openCart;$("#cartClose").onclick=closeCart;$("#overlay").onclick=closeCart;
$("#checkoutBtn").onclick=()=>{if(!total()){toast("Your cart is empty");return}closeCart();$("#checkoutModal").classList.add("show")};
$("#checkoutClose").onclick=()=>$("#checkoutModal").classList.remove("show");
$("#checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")$("#checkoutModal").classList.remove("show")});
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!total())return;
 const data=Object.fromEntries(new FormData(e.target).entries());
 const order={id:"SAM"+Date.now().toString().slice(-6),...data,items:products.filter(p=>cart[p.id]).map(p=>({name:p.name,qty:cart[p.id],price:p.price})),total:total(),createdAt:new Date().toLocaleString(),status:"New"};
 const orders=JSON.parse(localStorage.getItem("samsCafeOrders")||"[]");orders.unshift(order);localStorage.setItem("samsCafeOrders",JSON.stringify(orders));
 cart={};save();e.target.reset();$("#checkoutModal").classList.remove("show");toast("Order placed! Show your order ID at the counter: "+order.id);
});
$("#year").textContent=new Date().getFullYear();renderMenu();renderCart();