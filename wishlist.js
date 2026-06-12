function renderWishlist(){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const container =
document.getElementById("wishlistContainer");

if(wishlist.length === 0){

container.innerHTML = `
<h1 class="empty-wishlist">
Your Wishlist Is Empty
</h1>
`;

return;

}

container.innerHTML =
wishlist.map(product => `

<div class="wishlist-product">

<div class="remove-icon"
onclick="removeWishlist(${product.id})">

&times;

</div>

<img src="${product.image || product.img}">

<h3>${product.name}</h3>

<div class="wishlist-price">

<span class="old-price">

&#8377;${product.price + 300}

</span>

&#8377;${product.price}

<span class="discount">
25% Off
</span>

</div>

<div class="wishlist-rating">

<i class="fa-solid fa-star"></i>
<i class="fa-solid fa-star"></i>
<i class="fa-solid fa-star"></i>
<i class="fa-solid fa-star"></i>
<i class="fa-regular fa-star"></i>

<span>(2394)</span>

</div>

<button
class="move-bag-btn"
onclick="moveToBag(${product.id})">

MOVE TO BAG

</button>

</div>

`).join('');

}

function removeWishlist(id){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

wishlist =
wishlist.filter(item => item.id !== id);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

renderWishlist();

}

function moveToBag(id){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const product =
wishlist.find(item => item.id === id);

const exists =
cart.find(item => item.id === id);

if(!exists){

cart.push(product);

}

wishlist =
wishlist.filter(item => item.id !== id);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

renderWishlist();

}

renderWishlist();