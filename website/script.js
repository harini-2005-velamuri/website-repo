let cart = [];
let cartCount = 0;

function addToCart(name, price) {
    cart.push({name, price});
    cartCount++;
    document.getElementById("cart-link").innerText = `Cart (${cartCount})`;
    alert(`${name} added to cart!`);
}
