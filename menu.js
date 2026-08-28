const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav");

menuButton.addEventListener("click", function () {
    menuButton.textContent = menu.classList.toggle("open") ? "×" : "☰";
});
