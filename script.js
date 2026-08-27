const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartToggleButton = document.querySelector(".cart-toggle");
const shoppingCart = document.querySelector("#shopping-cart");
const cartItems = document.querySelector(".cart-items");
const emptyCartMessage = document.querySelector(".empty-cart-message");
const cart = {};

function showCart() {
    shoppingCart.classList.remove("is-hidden");
    shoppingCart.setAttribute("aria-hidden", "false");
    cartToggleButton.setAttribute("aria-expanded", "true");
    cartToggleButton.textContent = "Stäng varukorg";
}

function hideCart() {
    shoppingCart.classList.add("is-hidden");
    shoppingCart.setAttribute("aria-hidden", "true");
    cartToggleButton.setAttribute("aria-expanded", "false");
    cartToggleButton.textContent = "Visa varukorg";
}

function toggleCart() {
    if (shoppingCart.classList.contains("is-hidden")) {
        showCart();
    } else {
        hideCart();
    }
}

function updateCart() {
    cartItems.textContent = "";

    const productNames = Object.keys(cart);
    emptyCartMessage.classList.toggle("is-hidden", productNames.length > 0);

    productNames.forEach(function (productName) {
        const cartItem = document.createElement("li");
        cartItem.textContent = `${productName}: ${cart[productName]} st`;
        cartItems.appendChild(cartItem);
    });
}

addToCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const productName = button.dataset.name;
        const productCard = button.closest("article");
        const quantityInput = productCard.querySelector(".product-quantity");
        const quantity = Number(quantityInput.value);

        if (quantity < 1) {
            return;
        }

        cart[productName] = (cart[productName] || 0) + quantity;
        updateCart();
        alert(`Vara lagd i varukorg: ${productName}`);
    });
});

cartToggleButton.addEventListener("click", toggleCart);
