// PRODUCTS

const products = [

{
id:1,
name:"Lakme Matte Lipstick",
category:"lipstick",
price:499,
image:"https://via.placeholder.com/300"},

{
id:2,
name:"Maybelline Foundation",
category:"foundation",
price:899,
image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000"
},

{
id:3,
name:"L'Oreal Shampoo",
category:"shampoo",
price:599,
image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000"
},

{
id:4,
name:"Huda Beauty Eyeshadow",
category:"eyeshadow",
price:1499,
image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1000"
},

{
id:5,
name:"Mamaearth Face Wash",
category:"facewash",
price:349,
image:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1000"
},

{
id:6,
name:"Nykaa Kajal",
category:"kajal",
price:299,
image:"https://images.unsplash.com/photo-1631214540553-ff044a3ff1d4?q=80&w=1000"
},

{
id:7,
name:"MAC Compact Powder",
category:"compact",
price:1299,
image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1000"
},

{
id:8,
name:"Nivea Lip Balm",
category:"lipbalm",
price:199,
image:"https://images.unsplash.com/photo-1619451334792-150fd785ee74?q=80&w=1000"
},

{
id:9,
name:"Minimalist Serum",
category:"serum",
price:699,
image:"https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?q=80&w=1000"
},

{
id:10,
name:"Biotique Moisturizer",
category:"moisturizer",
price:449,
image:"https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?q=80&w=1000"
},

{
id:11,
name:"Tresemme Conditioner",
category:"conditioner",
price:549,
image:"https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1000"
},

{
id:12,
name:"Dove Hair Oil",
category:"hairoil",
price:399,
image:"https://images.unsplash.com/photo-1601612628452-9e99ced43524?q=80&w=1000"
},

{
id:13,
name:"Lakme Primer",
category:"primer",
price:799,
image:"https://images.unsplash.com/photo-1590156208824-3d6c57c6f0c9?q=80&w=1000"
},

{
id:14,
name:"Colorbar Lip Gloss",
category:"lipgloss",
price:599,
image:"https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=1000"
},

{
id:15,
name:"Maybelline Mascara",
category:"mascara",
price:699,
image:"https://images.unsplash.com/photo-1631730359585-38a4935cbec4?q=80&w=1000"
}

];


// STORE PRODUCTS

localStorage.setItem(
"allProducts",
JSON.stringify(products)
);

// CART + WISHLIST

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

// RENDER PRODUCTS

function renderProducts(productsToShow = products) {

const productsContainer =
document.getElementById("productsContainer");

if (!productsContainer) return;

if (!productsToShow || productsToShow.length === 0) {
productsContainer.innerHTML = "<p>No products found</p>";
return;
}

productsContainer.innerHTML =
productsToShow.map(product => `

<div class="product-card"
onclick="openProductPage(${product.id})">

<img src="${product.image}" alt="${product.name}">
<h3>${product.name}</h3>

<h4 class="price">₹${product.price}</h4>

<div class="product-actions">

<button
class="cart-btn ${isInCart(product.id) ? 'added-btn' : ''}"
onclick="handleCart(event, ${product.id}, this)"
>
${isInCart(product.id) ? 'Added To Bag' : 'Add To Bag'}
</button>

<button
class="wishlist-btn ${isInWishlist(product.id) ? 'wishlist-active' : ''}"
onclick="handleWishlist(event, ${product.id}, this)"
>
${isInWishlist(product.id) ? '❤️' : '🤍'}
</button>

</div>

</div>

`).join('');
}// ADD TO CART

function addToCart(id, button){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const product =
products.find(p => p.id === id);

const exists =
cart.find(item => item.id === id);

if(exists){

return;

}

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

if(button){

button.innerText =
"Added To Bag";

button.classList.add("added-btn");

}

updateCounts();

showToast("Added To Bag");

}

// ADD TO WISHLIST

function addToWishlist(id, button){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const product =
products.find(p => p.id === id);

const exists =
wishlist.find(item => item.id === id);

if(exists){

return;

}

wishlist.push(product);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

if(button){

button.classList.add(
"wishlist-active"
);

}

updateCounts();

showToast("Added To Wishlist");

}
// UPDATE COUNTS

function updateCounts(){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const cartCount =
document.getElementById("cartCount");

const wishlistCount =
document.getElementById("wishlistCount");

if(cartCount){
cartCount.innerText = cart.length;
}

if(wishlistCount){
wishlistCount.innerText = wishlist.length;
}

}

// SEARCH


const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", function(){

   console.log(this.value);

    const value =
    this.value.trim().toLowerCase();

    if(!document.getElementById("productsContainer")){
        return;
    }

    const filtered =
    products.filter(product =>

        product.name.toLowerCase().includes(value)

        ||

        product.category.toLowerCase().includes(value)

    );

    renderProducts(filtered);

});

}
// =========================
// AUTH MODAL
// =========================

// OPEN MODAL

function openModal(){

document.getElementById("authModal")
.style.display = "flex";

}

// CLOSE MODAL

function closeModal(){

document.getElementById("authModal")
.style.display = "none";

}

// SHOW SIGNUP

function showSignup(){

document.getElementById("loginForm")
.style.display = "none";

document.getElementById("signupForm")
.style.display = "block";

}

// SHOW LOGIN

function showLogin(){

document.getElementById("signupForm")
.style.display = "none";

document.getElementById("loginForm")
.style.display = "block";

}

// SIGNUP

function signupUser(){

let name =
document.getElementById("signupName").value;

let email =
document.getElementById("signupEmail").value;

let password =
document.getElementById("signupPassword").value;

if(name === "" || email === "" || password === ""){

alert("Please fill all fields");

return;

}

const user = {

name:name,
email:email,
password:password

};

localStorage.setItem(
email,
JSON.stringify(user)
);

alert("Signup Successful");

showLogin();

}

// LOGIN

function loginUser(){

let email =
document.getElementById("loginEmail").value;

let password =
document.getElementById("loginPassword").value;

let user =
JSON.parse(localStorage.getItem(email));

if(user == null){

alert("User Not Found");

return;

}

if(user.password === password){

localStorage.setItem(
"loggedInUser",
user.name
);

alert("Login Successful");

closeModal();

updateNavbar();

}else{

alert("Wrong Password");

}

}

// UPDATE NAVBAR

function updateNavbar(){

const user =
localStorage.getItem("loggedInUser");

const btn =
document.querySelector(".signin-btn");

if(user){

btn.innerHTML =
`Hi, ${user}`;

btn.onclick = function(){

window.location.href =
"profile.html";

};

}

}

function openProduct(id){

window.location.href =
`product.html?id=${id}`;

}

function showToast(message){

const toast =
document.createElement("div");

toast.classList.add("toast");

toast.innerText = message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},2000);

}


function isInCart(id){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

return cart.some(item => item.id === id);

}

function isInWishlist(id){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

return wishlist.some(item => item.id === id);

}

// REMOVE FROM WISHLIST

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

updateCounts();

}



// MOVE TO BAG

function moveToBag(id){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const product =
wishlist.find(item => item.id === id);

const alreadyInCart =
cart.find(item => item.id === id);

if(!alreadyInCart){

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

updateCounts();

renderProducts();

}





// RENDER WISHLIST

function renderWishlist(){

const wishlistContainer =
document.getElementById("wishlistContainer");

if(!wishlistContainer) return;

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

wishlistContainer.innerHTML =
wishlist.map(product => `

<div class="product-card">

<img src="${product.image}">

<h3>${product.name}</h3>

<h4>₹${product.price}</h4>

</div>

`).join('');

} // IMPORTANT FIX



function handleCart(event, id, button){

event.stopPropagation();

event.preventDefault();

addToCart(id, button);

}



function handleWishlist(event, id, button){

event.stopPropagation();

event.preventDefault();

addToWishlist(id, button);

}

// INITIAL LOAD

renderProducts(products);

updateCounts();

updateNavbar();

function openCategoryPage(category){

window.location.href =
`category.html?category=${category}`;

}

function openProductPage(id){

const selectedProduct =
products.find(product => product.id === id);

localStorage.setItem(
"selectedProduct",
JSON.stringify(selectedProduct)
);

window.location.href =
"product.html";

}

function toggleSection(id){

const section =
document.getElementById(id);

section.classList.toggle("show");

}

function filterPrice(min,max){

const filtered =
products.filter(product =>
product.price >= min &&
product.price <= max
);

renderProducts(filtered);

}

function sortProducts(type){

let sorted = [...products];

if(type==="priceLow"){

sorted.sort((a,b)=>
a.price-b.price);

}

if(type==="priceHigh"){

sorted.sort((a,b)=>
b.price-a.price);

}

if(type==="name"){

sorted.sort((a,b)=>
a.name.localeCompare(b.name));

}

renderProducts(sorted);

}

function toggleDropdown(id){

    const section =
    document.getElementById(id);

    if(section.style.display === "block"){

        section.style.display = "none";

    }else{

        section.style.display = "block";

    }

}

