function renderCart(){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer =
document.getElementById("cartContainer");

const cartItemCount =
document.getElementById("cartItemCount");

const grandTotal =
document.getElementById("grandTotal");

if(cart.length === 0){

cartContainer.innerHTML = `
<h1>Your Bag Is Empty</h1>
`;

cartItemCount.innerText = "(0 items)";

grandTotal.innerText = "0";

return;

}

let total = 0;

cartContainer.innerHTML =
cart.map(product => {

total += product.price;

return `

<div class="cart-card">

<i class="fa-regular fa-trash-can remove-cart"
onclick="removeCart(${product.id})"></i>

<img src="${product.image || product.img}">

<div class="cart-details">

<h3>${product.name}</h3>

<p>In Stock</p>

<div class="quantity">

Quantity : 1

</div>

<div class="cart-price">

₹${product.price}

</div>

</div>

</div>

`;

}).join('');

cartItemCount.innerText =
`(${cart.length} items)`;

grandTotal.innerText = total;

}

function removeCart(id){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

cart =
cart.filter(item => item.id !== id);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

renderCart();

}

renderCart();