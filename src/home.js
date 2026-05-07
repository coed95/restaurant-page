import chefImg from "./images/chef.jpg";

export default function loadHome() {
    const content = document.querySelector("#content");
    const home = document.createElement("div");
    const description = document.createElement("p");
    const subtitle = document.createElement("p");
    const image = document.createElement("img");
    const cta = document.createElement("p");
    const title = document.querySelector("#title");

    title.textContent = "Sushi Gin";
    description.textContent = "Fresh sushi, sashimi, and Japanese cuisine";
    subtitle.textContent = "Located in the heart of Tokyo";
    cta.textContent = "Order online or visit us";

    image.src = chefImg;
    image.alt = "Chef";
    image.classList.add("home-image");

    home.classList.add("page-card", "home-page");
    title.classList.add("home-title");
    description.classList.add("home-description");
    subtitle.classList.add("home-subtitle");
    cta.classList.add("home-cta");

    home.appendChild(description);
    home.appendChild(subtitle);
    home.appendChild(image);
    home.appendChild(cta);

    content.appendChild(home);
}