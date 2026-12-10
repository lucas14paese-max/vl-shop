const products = [
 {id:1,name:"Calça Baggy Denim",category:"calças",description:"Azul • modelagem ampla",price:189.90,tag:"BEST SELLER",kind:"pants",bg:"#c4d2e6",garment:"#244b7d",print:"#dce8f7"},
 {id:2,name:"Cargo Utility",category:"calças",description:"Preta • bolsos laterais",price:219.90,tag:"DROP 001",kind:"pants",bg:"#cbd0d8",garment:"#171e29",print:"#8eafff"},
 {id:3,name:"Tee No Limits",category:"camisetas",description:"Off-white • oversized",price:99.90,tag:"OVERSIZED",kind:"tee",bg:"#d7d9d8",garment:"#f3efe6",print:"#172642",art:"NO<br>LIMITS"},
 {id:4,name:"Reta Workwear",category:"calças",description:"Grafite • corte reto",price:199.90,tag:"ESSENTIAL",kind:"pants",bg:"#cbd0d8",garment:"#454e5d",print:"#dce8f7"},
 {id:5,name:"Cap VL Classic",category:"acessórios",description:"Preto • aba curva",price:79.90,tag:"ACCESSORY",kind:"cap",bg:"#d9dfe9",garment:"#151e2d",print:"#8eafff",art:"VL."},
 {id:6,name:"Tee After Hours",category:"camisetas",description:"Azul • oversized",price:109.90,tag:"OVERSIZED",kind:"tee",bg:"#b7c9e4",garment:"#29466f",print:"#ffffff",art:"AFTER<br>HOURS"}
];
const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
let cart = JSON.parse(localStorage.getItem("vlshop-cart") || "[]");
let activeFilter = "todos";
const grid = document.getElementById("productGrid");
function saveCart(){localStorage.setItem("vlshop-cart",JSON.stringify(cart));renderCart();}
function renderProducts(){
 let list = products.filter(p=>activeFilter==="todos"||p.category===activeFilter);
 const sort = document.getElementById("sortProducts").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML = list.map(p=>`
  <article class="product-card">
   <div class="product-art ${p.kind==="tee"?"tee-art":p.kind==="cap"?"cap-art":""}" style="--bg:${p.bg};--garment:${p.garment};--print:${p.print}">
    <span class="product-chip">${p.tag}</span><span class="art-word">${p.art||"VL"}</span>
   </div>
   <div class="product-meta"><div><h3>${p.name}</h3><p>${p.description}</p></div><strong class="product-price">${money(p.price)}</strong></div>
   <div class="product-actions"><button data-add="${p.id}">ADICIONAR À SACOLA</button><span>＋</span></div>
  </article>`).join("") || '<p class="empty-state">Nenhum produto nesta categoria.</p>';
}
function renderCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0), total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 document.getElementById("cartCount").textContent=count;
 document.getElementById("subtotal").textContent=money(total);
 const list=document.getElementById("cartList");
 if(!cart.length){list.innerHTML='<p class="empty">Sua sacola ainda está vazia.</p>';return;}
 list.innerHTML=cart.map(item=>`<div class="cart-row">
  <div><strong>${item.name}</strong><small>${money(item.price)} cada</small>
   <div class="qty"><button data-qty="-1" data-id="${item.id}" aria-label="Diminuir">−</button><span>${item.qty}</span><button data-qty="1" data-id="${item.id}" aria-label="Aumentar">＋</button></div>
  </div><div><strong>${money(item.price*item.qty)}</strong><br><button data-remove="${item.id}">REMOVER</button></div>
 </div>`).join("");
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");document.getElementById("scrim").classList.add("show");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");document.getElementById("scrim").classList.remove("show");}
grid.addEventListener("click",e=>{
 const id=Number(e.target.dataset.add);if(!id)return;
 const p=products.find(x=>x.id===id), found=cart.find(x=>x.id===id);
 if(found)found.qty++;else cart.push({...p,qty:1});
 saveCart();openCart();
});
document.getElementById("cartList").addEventListener("click",e=>{
 const remove=Number(e.target.dataset.remove), delta=Number(e.target.dataset.qty), id=Number(e.target.dataset.id);
 if(remove){cart=cart.filter(x=>x.id!==remove);saveCart();}
 if(delta&&id){const item=cart.find(x=>x.id===id);if(item){item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}}
});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter;renderProducts();
}));
document.getElementById("sortProducts").addEventListener("change",renderProducts);
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("scrim").addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
document.getElementById("menuToggle").addEventListener("click",()=>{
 const nav=document.getElementById("mainNav"),open=nav.classList.toggle("open");
 document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
function validWhatsapp(){return /^\d{12,13}$/.test(window.STORE_CONFIG.whatsapp)&&!window.STORE_CONFIG.whatsapp.endsWith("999999");}
document.getElementById("whatsappCheckout").addEventListener("click",()=>{
 if(!cart.length){alert("Sua sacola está vazia. Adicione um produto primeiro.");return;}
 if(!validWhatsapp()){alert("A loja ainda não configurou o WhatsApp. Atualize o número em js/config.js antes de receber pedidos.");return;}
 const lines=cart.map(i=>`• ${i.name} — ${i.qty} x ${money(i.price)} = ${money(i.qty*i.price)}`).join("\n");
 const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const message=`Olá! Quero fazer um pedido na ${window.STORE_CONFIG.name}:\n\n${lines}\n\nSubtotal estimado: ${money(total)}\n\nPodem confirmar tamanhos disponíveis, frete e formas de pagamento?`;
 window.open(`https://wa.me/${window.STORE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
const instagram=window.STORE_CONFIG.instagram;
["instagramLink","footerInstagram"].forEach(id=>{const a=document.getElementById(id);a.href=instagram;});
document.getElementById("footerWhatsapp").href=validWhatsapp()?`https://wa.me/${window.STORE_CONFIG.whatsapp}`:"#";
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();