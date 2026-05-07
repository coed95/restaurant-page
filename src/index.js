import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const homeButton = document.querySelector("#home-btn");
const menuButton = document.querySelector("#menu-btn");
const contactButton = document.querySelector("#contact-btn");

function clearContent() {
    const content = document.querySelector("#content");
    content.textContent = "";
}

function setActiveButton(button) {
    const buttons = document.querySelectorAll("nav button");

    buttons.forEach((btn) => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

homeButton.addEventListener("click", () => {
    clearContent();
    loadHome();
    setActiveButton(homeButton);
});

menuButton.addEventListener("click", () => {
    clearContent();
    loadMenu();
    setActiveButton(menuButton);
});

contactButton.addEventListener("click", () => {
    clearContent();
    loadContact();
    setActiveButton(contactButton);
});

loadHome();
setActiveButton(homeButton);