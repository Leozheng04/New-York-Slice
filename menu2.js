const cartIcon = document.querySelector(".cart-icon");
const closeBtn = document.querySelector(".close");
const body = document.querySelector("body");
const listProductHtml = document.querySelector(".product-list");
const cartListHtml = document.querySelector(".cart-list");
const cartCounter = document.querySelector(".cart-icon span");
const totalPriceHtml = document.querySelector(".total-price");
const clearCartBtn = document.querySelector(".clear");
const sideBar = document.querySelector(".side-bar");
const showlinks = document.querySelector("#show-sidebar");
const hidlinks = document.querySelector("#hide-sidebar");

showlinks.addEventListener("click", showSideBar);
hidlinks.addEventListener("click", hideSideBar);
function showSideBar(){
    sideBar.style.display = "flex";
}
function hideSideBar(){
    sideBar.style.display = "none";
}

let ListProduct = [];
let cartList = JSON.parse(localStorage.getItem("cartList")) || [];


cartIcon.addEventListener("click", () =>{
    body.classList.toggle("showCart");
})
closeBtn.addEventListener("click",()=>{
    body.classList.remove("showCart");
})
clearCartBtn.addEventListener("click", () =>{
    cartList = [];
    addCartToHtml();
})
const initApp = () =>{
    fetch("products.json")
    .then(response => response.json())
    .then(data => {
        ListProduct = data;
        addDataToHtml();
        addCartToHtml();
    });
}
const addDataToHtml = ()=>{
    listProductHtml.innerHTML = "";
    if (ListProduct.length > 0){
        ListProduct.forEach(product => {
            let newElement = document.createElement("div");
            newElement.classList.add("item");
            newElement.dataset.id = product.id;
            newElement.innerHTML = `
                <img src="${product.image}">
                <h2>${product.name}</h2>
                <div class = "price">$${product.price.toFixed(2)}</div>
                <button class = "addCart">
                    Add To Cart
                </button>
                `;  
            listProductHtml.appendChild(newElement);
        })
    }
}
// Event listener for when the add cart button is clicked and call the addTocart function
listProductHtml.addEventListener("click", (e) =>{
    if (e.target.classList.contains("addCart")){
        addToCart(e.target.parentElement.dataset.id);
    }
})
const addToCart = (id) => {
    let position = cartList.findIndex(item => item.product_id == id);
    if (position == -1){
        cartList.push({
            product_id: id,
            quantity: 1
        })
    }
    else{
        cartList[position].quantity++;
    }
    addCartToHtml();
} 
const addCartToHtml = () =>{
    cartListHtml.innerHTML ="";
    let totalQuantity = 0;
    let totalPrice = 0;
    if (cartList.length > 0){
        cartList.forEach(item => {
            totalQuantity += item.quantity; 
            let newCartItem = document.createElement("div");
            let position = ListProduct.findIndex(value => value.id == item.product_id);
            let info = ListProduct[position];
            newCartItem.classList.add("cart-item");
            newCartItem.dataset.id = item.product_id;
            totalPrice += info.price * item.quantity;
            newCartItem.innerHTML = `
            <div class="image">
                    <img src="${info.image}" > 
                </div>
                <div class="name">
                    ${info.name}
                </div>
                <div class="totalPrice">
                    $${(info.price * item.quantity).toFixed(2)}
                </div>
                <div class="quantity">
                    <span class="minus">&lt;</span>
                    <span>${item.quantity}</span>
                    <span class="plus">&gt;</span>
                </div>
                `;
                cartListHtml.appendChild(newCartItem);
        })
    }
    cartCounter.innerHTML = totalQuantity;
    totalPriceHtml.innerHTML = 'Total: $' + totalPrice.toFixed(2);
    localStorage.setItem("cartList",JSON.stringify(cartList));
}

// For the left and right arrows
cartListHtml.addEventListener("click", (e) =>{
    if (e.target.classList.contains("minus") || e.target.classList.contains("plus")){
        let id = e.target.parentElement.parentElement.dataset.id;
        let position = cartList.findIndex(item => item.product_id == id);
        if (e.target.classList.contains("minus")){
            if (cartList[position].quantity > 1){
                cartList[position].quantity--;
            }
            else{
                cartList.splice(position,1);
            }
        }
        else{
            cartList[position].quantity++;
        }
        addCartToHtml();
    }
})


initApp();