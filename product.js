const product =
JSON.parse(localStorage.getItem("selectedProduct"));

const container =
document.getElementById("productPage");

if(product){

container.innerHTML = `

<div class="product-details-layout">

<div class="product-image-section">

<img
src="${product.image}"
alt="${product.name}"
class="product-main-image">

</div>

<div class="product-info-section">

<h1>${product.name}</h1>

<div class="rating-box">

${product.rating}

<span>
( ${product.reviews} Reviews )
</span>

</div>

<div class="price-section">

<span class="new-price">
₹${product.price}
</span>

<span class="old-price">
₹${product.oldPrice}
</span>

<span class="discount-text">
${product.discount}
</span>

</div>

<p class="product-description">

Experience premium beauty care with
${product.name}.

Specially designed for glowing skin,
smooth texture and long lasting results.

</p>

<div class="product-buttons">

<button class="bag-btn">

Add To Bag

</button>

<button class="wishlist-btn">

♡

</button>

</div>

</div>

</div>

`;

}