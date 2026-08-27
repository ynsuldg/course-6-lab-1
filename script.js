const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const productName = button.dataset.name;
        alert(`Vara lagd i varukorg: ${productName}`);
    });
});
