const productList = document.getElementById("productList");
const cartToggleButton = document.querySelector(".cart-toggle");
const shoppingCart = document.querySelector("#shopping-cart");
const cartItems = document.querySelector(".cart-items");
const emptyCartMessage = document.querySelector(".empty-cart-message");
const cart = {};
let products = [];

async function loadProducts() {
    try {
        const response = await fetch("./products.json");

        if (!response.ok) {
            throw new Error(`HTTP-fel: ${response.status}`);
        }

        products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error("Produkterna kunde inte hämtas:", error);
    }
}

function renderProducts(productData) {
    productList.textContent = "";

    productData.forEach(function (product) {
        const article = document.createElement("article");

        if (product.badge) {
            article.classList.add("product-card--badged");

            const badge = document.createElement("span");
            badge.classList.add("product-badge");
            badge.textContent = product.badge;
            article.appendChild(badge);
        }

        const heading = document.createElement("h2");
        heading.textContent = product.name;
        article.appendChild(heading);

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.imageAlt;
        article.appendChild(image);

        const description = document.createElement("p");
        description.textContent = product.description;
        article.appendChild(description);

        const price = document.createElement("p");
        price.textContent = `Pris: ${product.price} kr`;
        article.appendChild(price);

        const quantityLabel = document.createElement("label");
        quantityLabel.htmlFor = `quantity-${product.id}`;
        quantityLabel.textContent = "Antal";
        article.appendChild(quantityLabel);

        const quantityInput = document.createElement("input");
        quantityInput.id = `quantity-${product.id}`;
        quantityInput.type = "number";
        quantityInput.min = "1";
        quantityInput.value = "1";
        quantityInput.classList.add("product-quantity");
        article.appendChild(quantityInput);

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("add-to-cart");
        button.textContent = "Lägg i varukorg";
        button.addEventListener("click", function () {
            const quantity = Number(quantityInput.value);

            if (quantity < 1) {
                return;
            }

            addProductToCart(product.id, quantity);
            alert(`Vara lagd i varukorg: ${product.name}`);
        });
        article.appendChild(button);

        productList.appendChild(article);
    });
}

function addProductToCart(productId, quantity) {
    cart[productId] = (cart[productId] || 0) + quantity;
    updateCart();
}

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

    const productIds = Object.keys(cart);
    emptyCartMessage.classList.toggle("is-hidden", productIds.length > 0);

    productIds.forEach(function (productId) {
        const product = products.find(function (item) {
            return item.id === Number(productId);
        });

        if (!product) {
            return;
        }

        const cartItem = document.createElement("li");
        cartItem.textContent = `${product.name}: ${cart[productId]} st`;
        cartItems.appendChild(cartItem);
    });
}

cartToggleButton.addEventListener("click", toggleCart);

loadProducts();
