const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav");

menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");
});
